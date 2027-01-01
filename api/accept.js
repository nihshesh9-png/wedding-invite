// Saves the name of everyone who taps "Accept Invitation": one small file each in Vercel Blob (private store).
// To see them: Vercel dashboard → Storage → your Blob store → accepted/ (the name is in the file name).
// There is deliberately no GET, so visitors cannot read the guest list.
import { put, list } from "@vercel/blob";

const MAX_TOTAL = 1000;

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const name = String(body.name || "").replace(/[^\p{L}\p{M}\p{N} .&'-]+/gu, " ").replace(/\s+/g, " ").trim().slice(0, 40);
    if (!name) return Response.json({ error: "Name missing." }, { status: 400 });
    if ((await list({ prefix: "accepted/", limit: MAX_TOTAL })).blobs.length >= MAX_TOTAL)
      return Response.json({ error: "List is full." }, { status: 429 });
    const at = new Date().toISOString();
    await put(`accepted/${at.slice(0, 10)} ${name}.txt`, `${name}\nAccepted: ${at}\n`, { access: "private", addRandomSuffix: true, contentType: "text/plain; charset=utf-8" });
    return Response.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Could not save." }, { status: 500 });
  }
}
