// Blessings wall: each wish is one small file in Vercel Blob (private store).
// To remove a wish: Vercel dashboard → Storage → your Blob store → wishes/ → delete the file.
import { put, list, get } from "@vercel/blob";

const MAX_NAME = 40, MAX_WISH = 280, SHOW = 100, MAX_TOTAL = 1000;
const json = (body, status = 200, cache = "no-store") =>
  Response.json(body, { status, headers: { "Cache-Control": cache } });
const clean = (v, max) => String(v || "").replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);

export async function GET() {
  try {
    const { blobs } = await list({ prefix: "wishes/", limit: MAX_TOTAL });
    const newest = blobs.sort((a, b) => b.pathname.localeCompare(a.pathname)).slice(0, SHOW);
    const wishes = await Promise.all(newest.map(async b => {
      const file = await get(b.pathname, { access: "private" });
      if (!file) return null;
      const id = b.pathname.slice("wishes/".length);
      return { ...(await new Response(file.stream).json()), id };
    }));
    // each like is one tiny file: likes/<wish id>/<random>
    const likes = {};
    for (const b of (await list({ prefix: "likes/", limit: MAX_TOTAL })).blobs) {
      const id = b.pathname.split("/")[1];
      likes[id] = (likes[id] || 0) + 1;
    }
    return json({ wishes: wishes.filter(Boolean).map(w => ({ ...w, likes: likes[w.id] || 0 })), total: blobs.length });
  } catch (err) {
    console.error(err);
    return json({ error: "unavailable" }, 500);
  }
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    if (body.website) return json({ ok: true }); // hidden field that only bots fill in
    if (body.like) {
      const id = String(body.like);
      if (!/^[\w.-]{1,80}$/.test(id)) return json({ error: "Unknown wish." }, 400);
      if ((await list({ prefix: "likes/", limit: MAX_TOTAL })).blobs.length < MAX_TOTAL)
        await put(`likes/${id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, "1", { access: "private" });
      return json({ ok: true }, 201);
    }
    const name = clean(body.name, MAX_NAME), wish = clean(body.wish, MAX_WISH);
    if (!name || !wish) return json({ error: "Please add your name and your wish." }, 400);
    const { blobs } = await list({ prefix: "wishes/", limit: MAX_TOTAL });
    if (blobs.length >= MAX_TOTAL) return json({ error: "The blessings wall is full." }, 429);
    const entry = { name, wish, at: new Date().toISOString() };
    const saved = await put(`wishes/${Date.now()}.json`, JSON.stringify(entry), { access: "private", addRandomSuffix: true, contentType: "application/json" });
    return json({ ok: true, entry: { ...entry, id: saved.pathname.slice("wishes/".length), likes: 0 } }, 201);
  } catch (err) {
    console.error(err);
    return json({ error: "Could not save your wish. Please try again." }, 500);
  }
}
