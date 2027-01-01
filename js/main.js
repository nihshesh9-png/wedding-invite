(() => {
  const C = window.WEDDING, $ = id => document.getElementById(id);
  const names = `${C.partner1} & ${C.partner2}`;
  document.title = `${names} — Wedding Invitation`;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- text ----
  for (const [a, b] of [["c1", "c2"], ["p1", "p2"], ["f1", "f2"]]) { $(a).textContent = C.partner1; $(b).textContent = C.partner2; }
  const whenLine = `${C.dateText.replace(/^\w+,\s*/, "")} · ${C.city || ""}`.replace(/ · $/, "");
  $("hWhen").textContent = whenLine;
  { const cw = $("cWhen"); cw.textContent = C.dateText.replace(/^\w+,\s*/, ""); if (C.city) { const b = document.createElement("b"); b.textContent = "◆"; cw.append(b, C.city); } }
  $("hint").textContent = C.introHint || "Tap to open";
  if (C.coverLine) $("coverLine").textContent = C.coverLine; else $("coverLine").parentElement.remove();
  if (C.blessing) $("blessing").textContent = C.blessing; else $("blessing").remove();
  $("footNote").textContent = C.footerNote || "";

  // personal greeting: add #sharma-family to the link → "Dear Sharma Family"
  const tag = decodeURIComponent(location.hash.slice(1)).replace(/[^A-Za-z0-9-]/g, "");
  const guest = tag.split("-").filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join(" ").slice(0, 60);
  if (guest) {
    const g = $("greet"); g.textContent = `Dear ${guest}`; g.hidden = false;
    const sm = document.createElement("small"); sm.textContent = "an invitation, just for you"; g.appendChild(sm);
    $("guest").textContent = `${guest}, you are warmly invited`; $("guest").hidden = false;
  }

  // hero photo
  if (C.heroPhoto) { $("heroImg").src = C.heroPhoto; } else document.querySelector(".hero-ph").remove();

  // petals
  const pt = $("petals");
  const pc = ["#f3b6d3", "#e9c4e6", "#f7d3e0", "#d8b6ee"];
  for (let i = 0; i < 18; i++) {
    const e = document.createElement("i");
    e.style.left = Math.random() * 100 + "%";
    e.style.background = pc[i % pc.length];
    e.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
    e.style.animationDuration = 9 + Math.random() * 9 + "s";
    e.style.animationDelay = -Math.random() * 18 + "s";
    e.style.scale = (.6 + Math.random() * .7).toFixed(2);
    pt.appendChild(e);
  }

  // countdown
  const target = new Date(C.date).getTime(), cd = $("countdown");
  const tick = () => {
    let d = Math.max(0, target - Date.now()) / 1000;
    cd.innerHTML = [["Days", 86400], ["Hours", 3600], ["Mins", 60], ["Secs", 1]].map(([l, s]) => {
      const v = Math.floor(d / s); d -= v * s; return `<div><b>${String(v).padStart(2, "0")}</b><small>${l}</small></div>`;
    }).join("");
  };
  if (isNaN(target)) cd.remove(); else { tick(); setInterval(tick, 1000); }

  // ---- invitation letter ----
  $("dear").textContent = C.letterGreeting || "";
  $("letterBody").textContent = C.letter || "";
  (C.families || []).forEach(f => {
    const d = document.createElement("div");
    const h = document.createElement("h3"); h.textContent = f.partner || "";
    const b = document.createElement("b"); b.textContent = f.label || "";
    d.append(h, b);
    [].concat(f.names).filter(Boolean).forEach(n => { const p = document.createElement("p"); p.textContent = n; d.appendChild(p); });
    $("fams").appendChild(d);
  });
  // sealed card: tap the seal and the two doors swing open
  const gate = $("gate");
  $("sealMono").textContent = C.monogram || `${C.partner1[0]} & ${C.partner2[0]}`;
  const burst = (host, x, y, n, colors, chars) => {
    for (let i = 0; i < n; i++) {
      const e = document.createElement("span"); e.className = chars ? "mini" : "burst";
      if (chars) e.textContent = chars; else e.style.background = colors[i % colors.length];
      e.style.left = x + "px"; e.style.top = y + "px"; host.appendChild(e);
      const ang = Math.random() * Math.PI * 2, dist = 70 + Math.random() * 130;
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 40;
      const an = e.animate([{ transform: "translate(-50%,-50%) scale(.4) rotate(0)", opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 80}px)) scale(1) rotate(${Math.random() * 540}deg)`, opacity: 0 }],
        { duration: 1300 + Math.random() * 700, easing: "cubic-bezier(.2,.6,.4,1)" });
      an.onfinish = () => e.remove();
    }
  };
  const openGate = () => {
    if (gate.classList.contains("open")) return;
    gate.classList.add("open");
    if (!reduce) burst(gate, gate.clientWidth / 2, gate.clientHeight * .46, 22, ["#f3b6d3", "#e9c4e6", "#f7d3e0", "#d8b6ee", "#f1d38a"]);
  };
  $("seal").addEventListener("click", openGate);
  gate.addEventListener("click", e => { if (e.target.classList.contains("door")) openGate(); });
  if (reduce) gate.classList.add("open");
  // opens by itself if nobody taps it for a while, so no one misses the letter
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { setTimeout(openGate, 6000); o.disconnect(); } }, { threshold: .6 }).observe(gate);

  // ---- save the date calendar (venue-local date parts) ----
  const parts = iso => { const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(iso || ""); return m ? m.slice(1).map(Number) : null; };
  const W = parts(C.date);
  if (W) {
    const [y, mo, day] = W;
    const monthName = new Date(Date.UTC(y, mo - 1, 1)).toLocaleString("en-GB", { month: "long", timeZone: "UTC" });
    $("calMonth").textContent = monthName; $("calYear").textContent = y;
    $("mono").textContent = C.monogram || `${C.partner1[0]} & ${C.partner2[0]}`;
    const first = new Date(Date.UTC(y, mo - 1, 1)).getUTCDay(), len = new Date(Date.UTC(y, mo, 0)).getUTCDate();
    const meh = (C.events || []).map(e => parts(e.start)).filter(p => p && p[0] === y && p[1] === mo && p[2] !== day).map(p => p[2]);
    let html = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(w => `<span class="wd">${w}</span>`).join("");
    for (let i = 0; i < first; i++) html += "<span></span>";
    for (let d = 1; d <= len; d++) html += `<span class="${d === day ? "wed" : meh.includes(d) ? "meh" : ""}">${d}</span>`;
    $("calGrid").innerHTML = html;
    if (!meh.length) document.querySelector(".k-ring").nextSibling?.remove(), document.querySelector(".k-ring").remove();
    $("bigDate").textContent = C.dateText;

    // a heart hops across the dates and lands on the wedding day; tap a date to send it there
    const grid = $("calGrid"), heartEl = document.createElement("span");
    heartEl.className = "flyheart"; heartEl.textContent = "♥"; heartEl.setAttribute("aria-hidden", "true"); grid.appendChild(heartEl);
    const cells = [...grid.querySelectorAll("span:not(.wd):not(.flyheart)")].filter(c => c.textContent);
    const wedCell = cells.find(c => c.classList.contains("wed"));
    const at = c => [c.offsetLeft + c.offsetWidth / 2, c.offsetTop + c.offsetHeight / 2];
    let cur = null, hopping = false;
    const hop = (path, done) => {
      if (!path.length) return done && done();
      hopping = true;
      const from = cur ? at(cur) : at(path[0]), to = at(path[0]);
      const mid = [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 46];
      wedCell.classList.remove("landed");
      const a = heartEl.animate([
        { transform: `translate(${from[0]}px, ${from[1]}px) scale(${cur ? 1 : .2})`, opacity: cur ? 1 : 0 },
        { transform: `translate(${mid[0]}px, ${mid[1]}px) scale(.8)`, opacity: 1 },
        { transform: `translate(${to[0]}px, ${to[1]}px) scale(1.1)`, opacity: 1 },
        { transform: `translate(${to[0]}px, ${to[1]}px) scale(1)`, opacity: 1 }], { duration: 520, easing: "ease-in-out", fill: "forwards" });
      a.onfinish = () => { cur = path[0]; hop(path.slice(1), done); };
    };
    const land = () => { hopping = false; wedCell.classList.add("landed"); burst(grid, ...at(wedCell), 8, null, "♥"); };
    const tour = () => {
      if (hopping) return;
      const pick = () => cells[Math.floor(Math.random() * cells.length)];
      hop([pick(), pick(), pick(), wedCell], land);
    };
    if (reduce) { heartEl.style.cssText += `opacity:1;transform:translate(${at(wedCell)[0]}px,${at(wedCell)[1]}px)`; wedCell.classList.add("landed"); }
    else new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { setTimeout(tour, 500); o.disconnect(); } }, { threshold: .5 }).observe(grid);
    grid.addEventListener("click", e => {
      const c = e.target.closest("span"); if (!c || !cells.includes(c) || hopping) return;
      if (c === wedCell) { if (!reduce) { burst(grid, ...at(wedCell), 10, null, "♥"); heartEl.animate([{ scale: 1 }, { scale: 1.35 }, { scale: 1 }], { duration: 500, composite: "add" }); } return; }
      if (reduce) return;
      hop([c], () => setTimeout(() => hop([wedCell], land), 450));
    });
  }
  // Google Calendar link (opens outside the page)
  const gcal = (title, startIso, hours, where) => {
    const st = new Date(startIso); if (isNaN(st)) return "";
    const f = d => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
    const en = new Date(st.getTime() + (hours || 4) * 3600e3);
    return "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      `&text=${encodeURIComponent(title)}&dates=${f(st)}/${f(en)}&location=${encodeURIComponent(where || "")}`;
  };
  const venueFull = [C.venue.name, C.venue.address].filter(Boolean).join(", ");
  $("calBtn").href = gcal(`Wedding of ${names}`, C.date, 6, venueFull);

  // ---- celebrations ----
  // each celebration is a little moving scene built from cut-out layers
  const ART = {
    haldi:   { ratio: "820 / 504", layers: ["base", "spoon"], bits: ["", "", "", "", "", "", "", ""] },
    mehendi: { ratio: "912 / 588", layers: ["swirl", "body"], bits: ["", "", "", "", "", ""] },
    vivah:   { ratio: "844 / 556", layers: ["base", "flame"], bits: ["", "", "", "", "", "", "", "", ""] },
    sangeet: { ratio: "844 / 556", layers: ["base", "stickl", "stickr"], bits: ["♪", "♫", "♪", "♬", "♫", "♪"] }
  };
  (C.events || []).forEach(e => {
    const a = document.createElement("article"); a.className = "ev rv";
    const scenes = [].concat(e.art || []).filter(n => ART[n]).map(n => {
      const art = ART[n], wrap = document.createElement("div");
      wrap.className = `scene s-${n}`; wrap.setAttribute("role", "button"); wrap.tabIndex = 0;
      wrap.setAttribute("aria-label", `${e.name}: tap to celebrate`);
      const stage = document.createElement("div"); stage.className = "stage"; stage.style.aspectRatio = art.ratio;
      art.layers.forEach(l => { const im = document.createElement("img"); im.src = `assets/img/ev-${n}-${l}.webp`; im.alt = ""; im.className = `l-${l}`; stage.appendChild(im); });
      art.bits.forEach((ch, i) => { const s = document.createElement("span"); s.className = "bit"; s.textContent = ch; s.style.setProperty("--i", i); s.style.setProperty("--x", `${(i * 37 + 11) % 100}`); stage.appendChild(s); });
      wrap.appendChild(stage);
      return wrap;
    });
    const tip = document.createElement("p"); tip.className = "scene-tip"; tip.textContent = "Tap to celebrate";
    const txt = document.createElement("div"); txt.className = "txt";
    const h = document.createElement("h3"); h.textContent = e.name; h.style.color = e.color || "";
    const w = document.createElement("p"); w.className = "w"; w.textContent = e.when || "";
    const tbc = e.placeholder || !e.place;
    const pl = document.createElement("p"); pl.className = "pl" + (tbc ? " tbc" : ""); pl.textContent = tbc ? (e.place || "Venue to be confirmed") : e.place;
    const bl = document.createElement("p"); bl.className = "bl"; bl.textContent = e.blurb || "";
    txt.append(h, w, pl, bl);
    if (e.programme) {
      const ul = document.createElement("ul"); ul.className = "prog";
      const ICONS = {
        tel: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>',
        haldi: '<path d="M4 12h16c0 5-4 8-8 8s-8-3-8-8z"/><path d="M13 12l5-8"/>',
        chaak: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.500"/><path d="M12 4v5.500M12 14.500V20M4 12h5.500M14.500 12H20"/>',
        sangeet: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
        bhaat: '<path d="M4 10h16v10H4z"/><path d="M3 7h18v3H3zM12 7v13"/><path d="M12 7c-5 0-5-5 0 0 5-5 5 0 0 0"/>',
        baraat: '<path d="M5 19c0-7 3-12 7-14 4 2 7 7 7 14"/><path d="M3 19h18"/><path d="M12 5V2"/><circle cx="12" cy="13" r="2"/>',
        dinner: '<path d="M7 3v18M4.5 3v5a2.5 2.5 0 0 0 5 0V3"/><path d="M17 21V3c-2.500 1.500-3.500 5-3.500 9H17"/>',
        doli: '<path d="M2 5h20"/><path d="M6 5v3M18 5v3"/><path d="M5 19v-6c2-6 12-6 14 0v6z"/><path d="M10 19v-4a2 2 0 0 1 4 0v4"/>'
      };
      e.programme.forEach(([icon, title, note]) => {
        const li = document.createElement("li"), i = document.createElement("i"), d = document.createElement("div"), b = document.createElement("b"), s = document.createElement("span");
        i.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[icon] || ""}</svg>`; b.textContent = title; s.textContent = note; d.append(b, s); li.append(i, d); ul.appendChild(li);
      });
      txt.insertBefore(ul, pl);
    }
    if (e.dress) { const dr = document.createElement("span"); dr.className = "dr"; dr.textContent = `Colour theme: ${e.dress}`; txt.appendChild(dr); }
    const acts = document.createElement("div"); acts.className = "acts";
    const link = e.mapsLink || (e.venue ? C.venue.mapsLink : "");
    if (link && !tbc) { const l = document.createElement("a"); l.className = "btn"; l.href = link; l.target = "_blank"; l.rel = "noopener"; l.textContent = "Directions"; acts.appendChild(l); }
    const g = gcal(`${e.name} · ${names}`, e.start, e.hours, tbc ? "" : (e.venue ? venueFull : e.place));
    if (g) { const l = document.createElement("a"); l.className = "btn"; l.href = g; l.target = "_blank"; l.rel = "noopener"; l.textContent = "Add to calendar"; acts.appendChild(l); }
    if (!e.noButtons) txt.appendChild(acts);
    if (scenes.length > 1) { const pair = document.createElement("div"); pair.className = "pair"; pair.append(...scenes); a.append(pair); }
    else a.append(...scenes);
    if (scenes.length) a.append(tip);
    a.append(txt);
    $("evList").appendChild(a);
    const show = () => a.classList.add("shown");
    if (reduce || !scenes.length) show();
    if (reduce) return;
    scenes.forEach(wrap => {
      // moves only while on screen
      new IntersectionObserver(es => { wrap.classList.toggle("live", es[0].isIntersecting); if (es[0].isIntersecting) setTimeout(show, 500); }, { threshold: .25 }).observe(wrap);
      let timer;
      const party = () => {
        clearTimeout(timer); wrap.classList.add("party"); timer = setTimeout(() => wrap.classList.remove("party"), 2600);
        burst(wrap, wrap.clientWidth / 2, wrap.clientHeight / 2, 14, ["#f7e2a6", "#f3b6d3", "#f6a623", e.color || "#a0257a"]);
      };
      wrap.addEventListener("click", party);
      wrap.addEventListener("keydown", ev => (ev.key === "Enter" || ev.key === " ") && (ev.preventDefault(), party()));
    });
  });

  // ---- little moments + lightbox ----
  const shots = [];
  let lbK = 0;
  const lb = $("lightbox"), lbImg = lb.querySelector("img");
  const showLb = k => { lbK = (k + shots.length) % shots.length; lbImg.src = shots[lbK]; $("lbCount").textContent = `${lbK + 1} / ${shots.length}`; lb.hidden = false; };
  $("lbPrev").onclick = e => { e.stopPropagation(); showLb(lbK - 1); };
  $("lbNext").onclick = e => { e.stopPropagation(); showLb(lbK + 1); };
  lb.onclick = e => { if (e.target === lb || e.target.classList.contains("lb-x")) lb.hidden = true; };
  document.addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") lb.hidden = true; if (e.key === "ArrowRight") showLb(lbK + 1); if (e.key === "ArrowLeft") showLb(lbK - 1); });
  let sx = 0; lb.addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
  lb.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) showLb(lbK + (dx < 0 ? 1 : -1)); });
  const items = (C.gallery || []).map(g => typeof g === "string" ? { src: g } : g).filter(g => g && g.src);
  const loads = items.map(g => new Promise(res => { const im = new Image(); im.onload = () => res(g); im.onerror = () => res(null); im.src = g.src; }));
  Promise.all(loads).then(list => {
    list.filter(Boolean).forEach((g, i) => {
      const k = shots.push(g.src) - 1;
      const f = document.createElement("figure"); f.className = "arch rv"; f.tabIndex = 0;
      f.setAttribute("role", "button"); f.setAttribute("aria-label", `Photo ${k + 1}: tap to unveil, tap again to enlarge`);
      f.innerHTML = '<span class="pinl"></span><span class="pinr"></span><div class="ph"><div class="veil"></div></div>';
      const im = new Image(); im.src = g.src; im.alt = g.caption ? `Nihshesh and Khyati, ${g.caption}` : `Photo ${k + 1}`; im.loading = "lazy";
      f.querySelector(".ph").prepend(im);
      if (g.caption) { const fc = document.createElement("figcaption"); fc.textContent = g.caption; f.appendChild(fc); }
      const unveil = () => f.classList.add("unveiled");
      const act = () => f.classList.contains("unveiled") ? showLb(k) : unveil();
      f.onclick = act; f.onkeydown = e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), act());
      $("moments").appendChild(f); watch(f);
      if (reduce) unveil();
      else new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { setTimeout(unveil, 1400 + i * 450); o.disconnect(); } }, { threshold: .6 }).observe(f);
    });
    if (shots.length) $("gallery").hidden = false;
  });

  // ---- venue ----
  $("cityName").textContent = C.city || "";
  $("venueName").textContent = C.venue.name; $("venueAddr").textContent = C.venue.address;
  $("mapBtn").href = C.venue.mapsLink;

  // ---- contacts ----
  $("deadline").textContent = (C.rsvp || {}).deadlineText || "";
  (C.contacts || []).filter(c => c && c.phone).forEach(c => {
    const a = document.createElement("a"); a.href = `tel:${c.phone.replace(/[^\d+]/g, "")}`;
    a.textContent = c.phone;
    const s = document.createElement("small"); s.textContent = c.name ? `${c.name} · tap to call` : "Tap to call"; a.appendChild(s);
    $("contacts").appendChild(a);
  });
  // ---- blessings wall: wishes everyone with the link can read ----
  const post = $("rPost"), msg = $("postMsg");
  let live = false; // true once the server answers (not in a preview)
  let total = 0;
  const liked = new Set(JSON.parse(localStorage.getItem("likedWishes") || "[]"));
  const ago = iso => {
    const s = (Date.now() - new Date(iso || Date.now())) / 1000;
    for (const [unit, size] of [["month", 2592000], ["day", 86400], ["hour", 3600], ["minute", 60]])
      if (s >= size) { const n = Math.floor(s / size); return `${n} ${unit}${n > 1 ? "s" : ""} ago`; }
    return "just now";
  };
  const refresh = () => {
    $("wishbox").hidden = !total;
    $("wcount").textContent = `♡ ${total} beautiful ${total === 1 ? "wish" : "wishes"} shared ♡`;
    const all = $("wishbox").classList.contains("all");
    $("wAll").textContent = all ? "Show as a slider" : `View all ${total} ${total === 1 ? "wish" : "wishes"} ♡`;
  };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  const addWish = (w, first) => {
    const card = el("figure", "wish"), av = el("i", "av", Array.from(w.name)[0].toUpperCase()), like = el("button", "like");
    av.setAttribute("aria-hidden", "true");
    let likes = w.likes || 0;
    const paint = () => { const on = liked.has(w.id); like.textContent = `${on ? "♥" : "♡"} ${likes}`; like.setAttribute("aria-pressed", on); };
    like.type = "button"; like.setAttribute("aria-label", `Like the wish from ${w.name}`); paint();
    like.onclick = () => {
      if (liked.has(w.id)) return;
      liked.add(w.id); likes++; paint();
      if (!live || !w.id) return;
      localStorage.setItem("likedWishes", JSON.stringify([...liked]));
      fetch("api/wishes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ like: w.id }) }).catch(() => {});
    };
    card.append(av, el("figcaption", "", w.name), el("time", "", `◷ ${ago(w.at)}`), el("blockquote", "", w.wish), like);
    $("wall")[first ? "prepend" : "append"](card);
    if (first) { total++; refresh(); $("wall").scrollTo({ left: 0, top: 0, behavior: "smooth" }); }
  };
  const slide = dir => $("wall").scrollBy({ left: dir * ($("wall").firstElementChild?.offsetWidth + 12 || 260), behavior: "smooth" });
  $("wPrev").onclick = () => slide(-1); $("wNext").onclick = () => slide(1);
  $("wAll").onclick = () => { $("wishbox").classList.toggle("all"); refresh(); };
  const say = t => { msg.textContent = t; msg.hidden = false; };
  $("rName").addEventListener("input", () => { const typed = $("rName").value.trim(); $("dearText").textContent = typed ? `Dear ${typed}` : "Dear guest"; });
  const ready = fetch("api/wishes").then(res => res.ok ? res.json() : Promise.reject()).then(d => {
    live = true; (d.wishes || []).forEach(w => addWish(w)); total = d.total || 0; refresh();
  }).catch(() => {});
  post.addEventListener("click", async () => {
    const name = $("rName").value.trim(), wish = $("rNote").value.trim();
    if (!name || !wish) return say("Please add your name and your blessing.");
    post.disabled = true; say("Posting…");
    try {
      await ready;
      if (!live) {
        addWish({ name, wish }, true); $("rNote").value = "";
        say("Preview only: this wish is not saved. Others will see wishes once the site is live.");
      } else {
        const res = await fetch("api/wishes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, wish, website: $("rTrap").value }) });
        const d = await res.json();
        if (!res.ok) throw new Error(d.error);
        if (d.entry) addWish(d.entry, true);
        $("rNote").value = "";
        say("Thank you! Your blessing is now on this page for everyone to see.");
      }
    } catch (err) { say(err.message || "Could not save your wish. Please try again."); }
    post.disabled = false;
  });

  // ---- accept the invitation ----
  const acc = $("acceptBtn");
  const wa = (C.rsvp || {}).whatsapp;
  if (guest) $("aName").value = guest;
  if (!wa) { $("accName").remove(); $("accHint").remove(); $("accWa").remove(); }
  else $("aName").addEventListener("input", () => { $("accWarn").hidden = true; });
  acc.addEventListener("click", () => {
    const card = $("acceptCard");
    if (wa) { // the guest's own WhatsApp opens with the message ready; they tap Send
      const name = $("aName").value.trim();
      if (!name) { $("accWarn").hidden = false; $("aName").focus(); return; }
      const url = `https://wa.me/${wa}?text=${encodeURIComponent(`Namaste! ${name} accepts the invitation to the wedding of ${names} on ${C.dateText}.`)}`;
      $("accWa").href = url; $("accName").hidden = true;
      // keep the name even if they never press Send (keepalive: finishes while WhatsApp opens)
      fetch("api/accept", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name }) }).catch(() => {});
      window.open(url, "_blank", "noopener");
    }
    acc.hidden = true; $("acceptDone").hidden = false; card.classList.add("accepted");
    if (reduce) return;
    for (let i = 0; i < 70; i++) { // petal shower
      const p = document.createElement("i"); p.className = "shower";
      p.style.cssText = `left:${Math.random() * 100}vw;animation-delay:${Math.random() * 1.6}s;background:${["#f28c18", "#f5b700", "#e46a93", "#c56bb4"][i % 4]}`;
      document.body.appendChild(p); setTimeout(() => p.remove(), 5200);
    }
    const colors = ["#f3b6d3", "#e9c4e6", "#a0257a", "#f1d38a"];
    const at = () => burst(card, card.clientWidth / 2, card.clientHeight * .55, 26, colors);
    at(); setTimeout(at, 450);
    for (let i = 0; i < 3; i++) setTimeout(() => burst(card, card.clientWidth * (.2 + i * .3), card.clientHeight * .5, 4, colors, "♥"), 200 + i * 250);
  });

  // ---- butterflies ----
  if (!reduce) [["hero", "8%", "38%", 0], ["events", "70%", "6%", -5], ["gallery", "10%", "4%", -9], ["venue", "62%", "12%", -3]].forEach(([id, x, y, d]) => {
    const b = document.createElement("span"); b.className = "bfly"; b.innerHTML = "<i></i><i></i>";
    b.style.left = x; b.style.top = y; b.style.animationDelay = d + "s"; $(id).appendChild(b);
  });
  // gentle parallax on the couple's photo
  const hp = document.querySelector(".hero-ph");
  if (hp && !reduce) addEventListener("scroll", () => { const y = Math.min(scrollY, 900); hp.style.transform = `translateY(${y * -0.08}px) scale(${1 + y * 0.00008})`; }, { passive: true });

  // ---- scroll reveal ----
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .18 });
  function watch(el) { if (reduce) el.classList.add("in"); else io.observe(el); }
  document.querySelectorAll(".rv, .cal, .map").forEach(watch);

  // ---- music ----
  const bgm = $("bgm"), mb = $("musicBtn");
  if (C.music) {
    bgm.src = C.music; bgm.volume = 0;
    const MAXV = 0.3;
    bgm.addEventListener("play", () => {
      if (bgm.volume >= MAXV) return;
      const t0 = performance.now();
      const step = () => { const k = Math.min(1, (performance.now() - t0) / 3000); bgm.volume = MAXV * k; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { once: true });
    let wasOn = false;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { wasOn = !bgm.paused; bgm.pause(); } else if (wasOn) bgm.play().catch(() => {});
    });
    mb.onclick = () => {
      if (bgm.paused) bgm.play().catch(() => {}); else bgm.pause();
      const off = bgm.paused; mb.classList.toggle("off", off); mb.setAttribute("aria-label", off ? "Turn music on" : "Turn music off");
    };
  } else if (C.tune && window.Tune) {
    mb.onclick = () => { const on = Tune.toggle(); mb.classList.toggle("off", !on); mb.setAttribute("aria-label", on ? "Turn music off" : "Turn music on"); };
  }

  // ---- opening: untie the ribbon, curtains close and part ----
  const cover = $("cover"), curt = $("curtains"), inv = $("invite");
  let opened = false;
  const showInvite = () => {
    document.body.classList.remove("locked");
    inv.classList.add("show"); inv.removeAttribute("aria-hidden");
    window.scrollTo(0, 0);
    if (C.music || (C.tune && window.Tune)) mb.hidden = false;
  };
  const startMusic = () => {
    if (C.music) bgm.play().catch(() => { mb.classList.add("off"); mb.setAttribute("aria-label", "Turn music on"); });
    else if (C.tune && window.Tune) Tune.start();
  };
  const finishOpen = () => {
    cover.classList.add("untie");
    setTimeout(() => curt.classList.add("closed"), 750);
    setTimeout(() => { cover.remove(); showInvite(); curt.classList.remove("closed"); }, 1450);
    setTimeout(() => curt.remove(), 2800);
  };

  {
  // ---- the ribbon: stretches with the finger, snaps open when pulled far enough ----
  const box = cover.querySelector(".cover-in"), rEl = $("ribbon"), svg = $("ribbonSvg"), bw = $("bowwrap");
  const NS = "http://www.w3.org/2000/svg";
  const mk = (attrs) => { const p = document.createElementNS(NS, "path"); p.setAttribute("fill", "none"); for (const k in attrs) p.setAttribute(k, attrs[k]); svg.appendChild(p); return p; };
  // pearl strings hang in swags from the edges to the bow, behind the ribbon
  // two strands each side: the upper one has larger pearls; each is a gold setting, a pearl and a glint
  const swags = [0, 1, 2, 3].map(i => {
    const big = i < 2, gap = big ? "0 9" : "0 6.8", w = big ? 7.4 : 5.4;
    return [["#b98a45", w], ["#f7e6c4", w - 2], ["#fffdf6", w * .3]].map(([c, k]) =>
      mk({ stroke: c, "stroke-width": k.toFixed(1), "stroke-linecap": "round", "stroke-dasharray": gap }));
  });
  // satin band: soft dark edge, body, broad sheen toward the top edge, fine bright line
  const layers = [["#894759", 1, 0], ["#d37a8b", .9, 0], ["#a85263", .3, .3], ["#eb9ca9", .48, -.1], ["#f7b0ba", .22, -.16], ["#fff", .05, -.42]].map(([c, k, o]) =>
    [mk({ stroke: c, "stroke-linecap": "butt", ...(o ? { filter: "url(#rsoft)" } : {}), ...(c === "#fff" ? { "stroke-opacity": ".7" } : {}) }), k, o]);
  svg.insertAdjacentHTML("afterbegin", '<defs><filter id="rsoft" x="-5%" y="-50%" width="110%" height="200%"><feGaussianBlur stdDeviation="2"/></filter></defs>');
  let W = 0, H = 0, Y0 = 0, RW = 37;
  const measure = () => { W = box.clientWidth; H = box.clientHeight; Y0 = rEl.offsetTop + rEl.offsetHeight / 2; svg.setAttribute("viewBox", `0 0 ${W} ${H}`); };
  measure(); new ResizeObserver(measure).observe(box);
  const cubic = (p0, p1, p2, p3, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t;
    return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]; });
  const half = (A, F, dir) => cubic(A, [A[0] + (F[0] - A[0]) * .45, A[1]], [F[0] - (F[0] - A[0]) * .4, F[1]], F, 28);
  const dOf = pts => "M" + pts.map(p => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L");
  const offset = (pts, o) => pts.map((p, i) => { const q = pts[Math.min(pts.length - 1, i + 1)], r = pts[Math.max(0, i - 1)];
    const dx = q[0] - r[0], dy = q[1] - r[1], l = Math.hypot(dx, dy) || 1; return [p[0] - dy / l * o, p[1] + dx / l * o]; });
  const len = pts => pts.reduce((a, p, i) => i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0, 0);
  const sag = (A, B, h, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; // hanging curve A -> B
    return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t + Math.sin(t * Math.PI) * h]; });
  const draw = (parts, bow, fade = 1) => {
    const total = parts.reduce((a, p) => a + len(p), 0);
    const w = RW * Math.max(.7, 1 - Math.max(0, total - (W + 60)) / W * .9);   // thins as it stretches
    layers.forEach(([p, k, o]) => { p.setAttribute("d", parts.map(pt => dOf(o ? offset(pt, o * w) : pt)).join(" ")); p.setAttribute("stroke-width", (w * k).toFixed(2)); });
    if (bow) {
      swags.forEach((paths, i) => {
        const side = i % 2, low = i >> 1, way = side ? 1 : -1;
        const A = [side ? W - 20 : 20, Y0 + [24, 42][low]];           // at the card edge
        const B = [bow[0] + way * [44, 58][low], bow[1] + [44, 70][low]]; // tucked behind the bow
        const d = dOf(sag(A, B, [9, 14][low] * fade));
        paths.forEach((p, n) => { p.setAttribute("d", d); if (n === 2) p.setAttribute("transform", "translate(-0.8 -1)"); });
      });
    } else swags.forEach(paths => paths.forEach(p => p.setAttribute("d", "")));
  };
  const rubber = (v, m) => m * Math.tanh(v / m);
  let gx = 0, dx = 0, dy = 0, vx = 0, vy = 0, dragging = false, snapping = false, t0 = performance.now(), start = null, last = null;
  const bowAt = pts => { // bow sits on the ribbon near the middle, sliding with the pull
    const fall = Math.exp(-(((gx - W / 2) / (W * .3)) ** 2)), tx = W / 2 + dx * fall;
    let best = pts[0], k = 0; pts.forEach((p, i) => { if (Math.abs(p[0] - tx) < Math.abs(best[0] - tx)) { best = p; k = i; } });
    const q = pts[Math.min(pts.length - 1, k + 1)], r = pts[Math.max(0, k - 1)];
    const ang = Math.atan2(q[1] - r[1], q[0] - r[0]) * 180 / Math.PI;
    bw.style.transform = `translate(${(best[0] - W / 2).toFixed(1)}px, ${(best[1] - Y0).toFixed(1)}px) rotate(${(ang * .7 + dx * .02).toFixed(2)}deg)`;
    return best;
  };
  const frame = now => {
    if (snapping || opened && !dragging && !snapping) return;
    if (!dragging) {
      vx += -0.09 * dx - 0.16 * vx; vy += -0.09 * dy - 0.16 * vy; dx += vx; dy += vy;
      gx += (W / 2 - gx) * .04;
    }
    const sway = dragging ? 0 : 4 * Math.sin((now - t0) / 650);
    const F = [gx + dx, Y0 + dy + sway];
    const pts = half([-30, Y0], F).concat(half([W + 30, Y0], F).reverse().slice(1));
    draw([pts], bowAt(pts));
    requestAnimationFrame(frame);
  };
  gx = W / 2; requestAnimationFrame(frame);

  const snap = () => {
    if (snapping) return; snapping = true;
    try { navigator.vibrate && navigator.vibrate(15); } catch (_) {}
    startMusic();
    const F = [gx + dx, Y0 + dy], s0 = performance.now();
    cover.classList.add("untie");
    const step = now => {
      const k = Math.min(1, (now - s0) / 650), e = 1 - (1 - k) ** 3;
      const L = [F[0] - (F[0] + 90) * e, F[1] + (Y0 + 140 - F[1]) * e + Math.sin(e * Math.PI) * 30];
      const R = [F[0] + (W + 90 - F[0]) * e, F[1] + (Y0 + 140 - F[1]) * e + Math.sin(e * Math.PI) * 30];
      draw([half([-30, Y0], L), half([W + 30, Y0], R)], null);
      svg.style.opacity = String(1 - Math.max(0, k - .6) / .4);
      if (k < 1) requestAnimationFrame(step); else svg.style.visibility = "hidden";
    };
    requestAnimationFrame(step);
    setTimeout(finishOpen, 350);
  };
  const open = () => { // tap or keyboard: the ribbon gets a quick tug, then snaps
    if (opened) return; opened = true;
    if (reduce) { startMusic(); cover.remove(); curt.remove(); showInvite(); return; }
    const s0 = performance.now(), fx = dx, fy = dy;
    const tug = now => { const k = Math.min(1, (now - s0) / 260), e = k * (2 - k); dx = fx * (1 - e); dy = fy + (120 - fy) * e;
      const F = [gx + dx, Y0 + dy]; const pts = half([-30, Y0], F).concat(half([W + 30, Y0], F).reverse().slice(1)); draw([pts], bowAt(pts));
      if (k < 1) requestAnimationFrame(tug); else snap(); };
    requestAnimationFrame(tug);
  };
  const local = e => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  $("skipBtn").addEventListener("click", e => {
    e.stopPropagation(); if (opened && snapping) return;
    opened = true; snapping = true; startMusic(); cover.remove(); curt.remove(); showInvite();
  });
  cover.addEventListener("pointerdown", e => {
    if (opened || snapping || e.target.closest(".skip")) return;
    const [x, y] = local(e);
    start = { x, y, t: performance.now(), near: Math.abs(y - Y0) < 120 && x > -20 && x < W + 20 };
    if (start.near) {
      dragging = true; gx = Math.min(W - 30, Math.max(30, x)); dx = 0; dy = 0; vx = vy = 0; last = { x, y, t: start.t };
      try { cover.setPointerCapture(e.pointerId); } catch (_) {}
    }
    e.preventDefault();
  });
  cover.addEventListener("pointermove", e => {
    if (!dragging) return;
    const [x, y] = local(e), now = performance.now();
    dx = rubber(x - start.x, 150); dy = rubber(y - start.y, 200);
    vx = (x - last.x) / Math.max(8, now - last.t) * 8; vy = (y - last.y) / Math.max(8, now - last.t) * 8; last = { x, y, t: now };
    if (Math.hypot(x - start.x, y - start.y) > 300) { dragging = false; opened = true; snap(); }
    e.preventDefault();
  });
  const release = e => {
    if (!start || e.target.closest && e.target.closest(".skip")) { start = null; return; }
    const [x, y] = local(e), moved = Math.hypot(x - start.x, y - start.y), quick = performance.now() - start.t < 350;
    const wasDragging = dragging; dragging = false; start = null;
    if (opened) return;
    if (moved < 10 && quick) { open(); return; }
    if (wasDragging && Math.hypot(dx, dy) > 95) { opened = true; snap(); return; }
    vx *= .6; vy *= .6; // springs back with a wobble
  };
  cover.addEventListener("pointerup", release);
  cover.addEventListener("pointercancel", e => { dragging = false; start = null; });
  cover.addEventListener("contextmenu", e => e.preventDefault());
  cover.addEventListener("keydown", e => !e.target.closest(".skip") && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open()));
  }
})();
