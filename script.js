/* The page itself. Your words, photos and links live in content.js */
const ART = {
  network: `<svg class="art-net" viewBox="0 0 640 400" role="img" aria-label="One head office in Amman connected to five branches">
    ${[[110,80],[530,80],[70,270],[570,270],[320,350]].map(([x, y], i) => `<line x1="320" y1="180" x2="${x}" y2="${y}"/><circle class="pkt" r="5"><animateMotion dur="${2.4 + i * 0.35}s" repeatCount="indefinite" path="M320 180 L${x} ${y}"/></circle><g transform="translate(${x} ${y})"><circle r="30"/><text y="5">Branch ${i + 1}</text></g>`).join("")}
    <g class="hq" transform="translate(320 180)"><circle r="50"/><text y="-2">Amman</text><text y="18">HQ</text></g></svg>`,
};

const LANG_COLORS = { Python: "#3572A5", JavaScript: "#f1e05a", Java: "#b07219", PHP: "#4F5D95", C: "#a8b9cc", "C++": "#f34b7d", HTML: "#e34c26", CSS: "#663399", TypeScript: "#3178c6" };

/* ---------- two worlds ---------- */
$("#worlds").innerHTML = PROFILE.worlds.map((w) => {
  const big = w.clip
    ? `<figure class="tile big"><video src="${esc(w.clip.src)}" poster="${esc(w.clip.poster)}" muted loop playsinline preload="none" aria-label="${esc(w.clip.caption)}"></video><figcaption>${esc(w.clip.caption)}</figcaption></figure>`
    : `<button type="button" class="tile big" data-k="0"><img src="${esc(w.hero.src)}" alt="${esc(w.hero.caption)}" loading="lazy"><figcaption>${esc(w.hero.caption)}</figcaption></button>`;
  const off = w.clip ? 0 : 1;
  return `<article class="world ${w.kind} reveal">
    <div class="world-text">
      <div class="world-icons"><span>${ICONS[w.icon]}</span>${w.icon2 ? `<span>${ICONS[w.icon2]}</span>` : ""}</div>
      <p class="world-line">${esc(w.line)}</p>
      <h3>${esc(w.title)}</h3>
      <p>${esc(w.text)}</p>
      <dl class="facts">${w.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      <ul class="chips">${w.chips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <a class="btn btn-ghost" href="${esc(w.link.url)}">${esc(w.link.text)} <span aria-hidden="true">→</span></a>
    </div>
    <div class="mosaic">${big}${w.tiles.map((t, k) => `<button type="button" class="tile" data-k="${k + off}"><img src="${esc(t.src)}" alt="${esc(t.caption)}" loading="lazy"${t.focus ? ` style="object-position:${esc(t.focus)}"` : ""}><figcaption>${esc(t.caption)}</figcaption></button>`).join("")}</div>
  </article>`;
}).join("");
document.querySelectorAll(".world").forEach((el, i) => {
  const w = PROFILE.worlds[i], list = [...(w.hero ? [w.hero] : []), ...w.tiles];
  el.addEventListener("click", (e) => { const b = e.target.closest("button.tile"); if (b) openLightbox(list, +b.dataset.k); });
});

/* ---------- the road: the card on one side, its photos on the other ---------- */
$("#milestones").innerHTML = PROFILE.road.map((m, i) => `
  <li class="milestone ${m.kind} ${m.status}" data-i="${i}">
    <span class="node"></span>
    <article class="card">
      <div class="card-top"><span class="when">${esc(m.when)}</span></div>
      <h3>${esc(m.title)}</h3><div class="era">${esc(m.era)}</div><p>${esc(m.text)}</p>
      <ul class="chips">${m.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      ${m.link ? `<a class="more-link" href="${esc(m.link)}" ${ext(m.link)} aria-label="See more: ${esc(m.title)}">${/github\.com/.test(m.link) ? "See the code" : m.status === "next" ? "Say hi" : "See more"} <span aria-hidden="true">→</span></a>` : ""}
    </article>
    <div class="side n${m.pics.length}">${m.pics.length
      ? m.pics.map((p, k) => `<button type="button" class="pic p${k} ${(PHOTO_RATIO[p] || 1) < 0.95 ? "tall" : ""}" data-k="${k}" aria-label="Open photo: ${esc(captionOf(p) || m.title)}"><img src="${esc(p)}" alt="" loading="lazy"></button>`).join("")
      : `<p class="sticky">${esc(m.note || "")}</p>`}</div>
  </li>`).join("");
$("#milestones").addEventListener("click", (e) => {
  const b = e.target.closest(".pic"); if (!b) return;
  const m = PROFILE.road[+b.closest(".milestone").dataset.i];
  openLightbox(m.pics.map((src) => ({ src, caption: captionOf(src) || m.title })), +b.dataset.k);
});
function layoutRoad(kind) {
  let n = 0;
  document.querySelectorAll(".milestone").forEach((el) => {
    const show = kind === "all" || el.classList.contains(kind) || el.classList.contains("both");
    el.hidden = !show;
    if (show) { el.classList.toggle("left", n % 2 === 0); el.classList.toggle("right", n % 2 === 1); n += 1; }
  });
  document.querySelectorAll("#roadFilter button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.kind === kind)));
}
layoutRoad("all");
$("#roadFilter").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { layoutRoad(b.dataset.kind); buildRoad(); } });

/* ---------- projects: real screenshots ---------- */
$("#workGrid").innerHTML = PROFILE.work.map((w, i) => {
  const s = w.shots || [];
  const visual = w.art ? `<div class="shot-stage">${ART[w.art]}</div>`
    : w.phone ? `<div class="phones">${s.map((p, k) => `<button type="button" class="phone" data-k="${k}" aria-label="Open: ${esc(p.caption)}"><img src="${esc(p.src)}" alt="${esc(p.caption)}" loading="lazy"></button>`).join("")}</div>`
    : `<div class="shot-stage"><button type="button" class="shot" data-k="0" aria-label="Open screenshot: ${esc(s[0].caption)}"><img src="${esc(s[0].src)}" alt="${esc(s[0].caption)}" loading="lazy"></button><span class="shot-cap">${esc(s[0].caption)}</span></div>
       ${s.length > 1 ? `<div class="thumbs" role="group" aria-label="${esc(w.title)} screenshots">${s.map((p, k) => `<button type="button" data-k="${k}" aria-label="${esc(p.caption)}" aria-pressed="${k === 0}"><img src="${esc(p.src)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}`;
  return `<article class="work reveal ${w.wide ? "wide" : ""}" data-i="${i}">
    <div class="work-visual">${visual}</div>
    <div class="work-body">
      <span class="work-type">${esc(w.type)}</span>
      <h3>${esc(w.title)}</h3><p>${esc(w.text)}</p>
      ${w.points ? `<ul class="points">${w.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      <ul class="chips">${w.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      ${w.link ? `<a class="more-link" href="${esc(w.link)}" ${ext(w.link)} aria-label="${esc(w.linkText || "View the code")}: ${esc(w.title)}">${esc(w.linkText || "View the code")} <span aria-hidden="true">→</span></a>` : `<span class="lock">${esc(w.lock || "")}</span>`}
    </div>
  </article>`;
}).join("");
$("#workGrid").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  const card = b.closest(".work"), w = PROFILE.work[+card.dataset.i], k = +b.dataset.k;
  if (!b.closest(".thumbs")) { openLightbox(w.shots, k); return; }
  const main = $(".shot", card), p = w.shots[k];
  main.dataset.k = k; main.setAttribute("aria-label", `Open screenshot: ${p.caption}`);
  $("img", main).src = p.src; $("img", main).alt = p.caption; $(".shot-cap", card).textContent = p.caption;
  card.querySelectorAll(".thumbs button").forEach((t) => t.setAttribute("aria-pressed", String(t === b)));
});

$("#reelGrid").innerHTML = PROFILE.reels.map(reelHTML).join("");

/* ---------- the HTUMUN door ---------- */
(() => {
  const now = PROFILE.awards.find((a) => a.id === "mun26"), then = PROFILE.awards.find((a) => a.id === "mun25");
  const pick = [then.photos[0], now.photos.find((p) => /photo-2\.jpg/.test(p.src)), now.photos.find((p) => /photo-18\.jpg/.test(p.src)), now.photos.find((p) => /photo-21\.jpg/.test(p.src))];
  $("#munFan").innerHTML = pick.map((p, k) => `<span class="fan f${k}"><img src="${esc(p.src)}" alt="" loading="lazy" style="object-position:${esc(p.focus || "50% 50%")}"></span>`).join("");
  $("#munCount").textContent = `${now.photos.length + then.photos.length} photos · ${MUN.videos.length} videos · 1 certificate`;
})();

/* ---------- awards ---------- */
let shown = 0;
$("#awardsList").innerHTML = PROFILE.awards.map((a, i) => {
  if (a.page) return "";
  const num = ++shown;
  const hasPhotos = a.photos && a.photos.length;
  const deck = hasPhotos ? `
    <div class="deck-wrap reveal">
      <div class="deck" tabindex="0" role="group" aria-roledescription="photo stack" aria-label="${esc(a.title)} photos, use arrow keys to flip">
        ${a.photos.map((p, j) => `<figure class="deck-card" data-j="${j}"><img src="${esc(p.src)}" alt="${esc(p.caption || a.title)}" loading="lazy" draggable="false"${p.focus ? ` style="object-position:${esc(p.focus)}"` : ""}>${stamp(p.date)}<figcaption>${esc(p.caption || "")}</figcaption></figure>`).join("")}
      </div>
      <div class="deck-ui">
        <button type="button" class="deck-prev" aria-label="Previous photo">‹</button>
        <span class="deck-count">1 / ${a.photos.length}</span>
        <button type="button" class="deck-next" aria-label="Next photo">›</button>
      </div>
      <span class="deck-hint mono">swipe or drag the photo</span>
    </div>` : "";
  return `
  <article class="award-scene ${hasPhotos ? "" : "solo"} ${num % 2 ? "" : "flip"}" id="award-${a.id}" data-award="${i}">
    <div class="award-main reveal">
      <div class="award-num">${a.label ? esc(a.label) : `No. ${String(num).padStart(2, "0")}`}</div>
      <div class="cert-frame">
        <button type="button" class="cert" aria-label="View the ${esc(a.title)} ${a.certificate ? "certificate" : "photo"} full size">
          ${a.badge ? `<span class="cert-badge ${a.kind}">★ ${esc(a.badge)}</span>` : ""}
          <img src="${esc(a.certificate || a.cover)}" alt="${a.certificate ? `${esc(a.title)} certificate awarded to ${esc(PROFILE.fullName)}` : esc(a.coverCaption || a.title)}" loading="lazy"${!a.certificate && a.coverFocus ? ` style="object-position:${esc(a.coverFocus)}"` : ""}>
        </button>
        ${a.moreCertificates ? `<div class="cert-more">${a.moreCertificates.map((m, k) => `<button type="button" data-c="${k + 1}" aria-label="Open ${esc(m.caption)}"><img src="${esc(m.src)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
      </div>
      <div class="award-info">
        <div class="award-meta"><span class="role">${esc(a.role)}</span><span>${esc(a.date)}</span></div>
        <h3>${esc(a.title)}</h3>
        <div class="issuer">${esc(a.issuer)}</div>
        ${(a.story || []).map((s) => `<p class="story">${esc(s)}</p>`).join("")}
        ${a.link ? `<a class="award-link" href="${esc(a.link.url)}" ${ext(a.link.url)}>${esc(a.link.text)} <span>→</span></a>` : ""}
        ${a.projects && a.projects.length ? `<div class="projects"><span class="mono">${esc(a.projectsTitle || "Projects")}</span><ul>${a.projects.map((p) => `<li><strong>${esc(p.name)}</strong><span>${esc(p.role || "")}</span></li>`).join("")}</ul></div>` : ""}
        ${a.thanks ? `<p class="thanks"><span class="mono">Special thanks</span><strong>${esc(a.thanks.name)}</strong> ${esc(a.thanks.text || "")}</p>` : ""}
        ${a.crew && a.crew.length ? `<div class="crew"><span class="mono">${esc(a.crewTitle || "Worked with")}</span><ul class="chips">${a.crew.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>` : ""}
      </div>
    </div>
    ${deck}
  </article>`;
}).join("");

/* the first few are open; the button (or a link to a hidden one) opens the rest */
(() => {
  const scenes = [...document.querySelectorAll(".award-scene")], btn = $("#awardsMore"), FIRST = 4;
  const set = (open) => {
    scenes.forEach((el, k) => { el.hidden = !open && k >= FIRST; });
    btn.textContent = open ? "Show fewer" : `Show all ${scenes.length} stories`;
    btn.setAttribute("aria-expanded", String(open));
  };
  btn.addEventListener("click", () => { const open = btn.getAttribute("aria-expanded") !== "true"; set(open); if (!open) scenes[FIRST - 1].scrollIntoView({ block: "center" }); });
  const jump = (hash) => { const el = hash.startsWith("#award-") && document.getElementById(hash.slice(1)); if (!el) return false; if (el.hidden) set(true); el.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" }); return true; };
  document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#award-"]'); if (a && jump(a.getAttribute("href"))) { e.preventDefault(); history.replaceState(null, "", a.getAttribute("href")); } });
  set(false);
  if (location.hash) addEventListener("load", () => jump(location.hash));
})();

/* ---------- stills: two rows you scroll sideways ---------- */
(() => {
  const seen = new Set();
  const queues = PROFILE.awards.map((a) => a.pics.slice(0, a.stillsMax || 14));
  const list = [...PROFILE.stills];
  if (PROFILE.includeAwardPhotosInStills) while (queues.some((q) => q.length)) queues.forEach((q) => { const p = q.shift(); if (p && !seen.has(p.src)) { seen.add(p.src); list.push({ src: p.src, date: p.date, focus: p.focus, caption: p.caption ? `${p.caption} · ${p.event}` : p.event }); } });
  if (!list.length) { $("#stills").remove(); return; }
  const rows = [[], []], w = [0, 0];
  list.forEach((p, i) => { const r = Math.max(0.6, Math.min(1.6, PHOTO_RATIO[p.src] || 1.33)), k = w[0] <= w[1] ? 0 : 1; rows[k].push({ p, i, r }); w[k] += r; });
  const strip = $("#stillsStrip");
  strip.innerHTML = rows.map((row) => `<div class="strip-row">${row.map(({ p, i, r }) => `<button type="button" class="still" data-i="${i}" style="--r:${r}" aria-label="Open photo: ${esc(p.caption || "")}"><img src="${esc(p.src)}" alt="" loading="lazy" draggable="false"${p.focus ? ` style="object-position:${esc(p.focus)}"` : ""}>${stamp(p.date)}<figcaption>${esc(p.caption || "")}</figcaption></button>`).join("")}</div>`).join("");
  const step = (d) => strip.scrollBy({ left: d * strip.clientWidth * 0.8, behavior: reduceMotion ? "auto" : "smooth" });
  $("#stillsPrev").addEventListener("click", () => step(-1));
  $("#stillsNext").addEventListener("click", () => step(1));
  const ends = () => { $("#stillsPrev").disabled = strip.scrollLeft < 8; $("#stillsNext").disabled = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 8; };
  strip.addEventListener("scroll", ends, { passive: true }); addEventListener("resize", ends); ends();
  let drag = null, moved = false; // drag with the mouse; fingers scroll by themselves
  strip.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button) return; drag = { x: e.clientX, left: strip.scrollLeft }; moved = false; });
  addEventListener("pointermove", (e) => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 6) { moved = true; strip.classList.add("dragging"); } strip.scrollLeft = drag.left - dx; });
  addEventListener("pointerup", () => { drag = null; strip.classList.remove("dragging"); });
  strip.addEventListener("click", (e) => { if (moved) { moved = false; return; } const b = e.target.closest(".still"); if (b) openLightbox(list, +b.dataset.i); });
})();

$("#roll").innerHTML = `<dl>${PROFILE.credits.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
$("#socials").innerHTML = PROFILE.socials.map((s) => `<a class="social" href="${esc(s.url)}" ${ext(s.url)}>${ICONS[s.icon] || ""}${esc(s.label)}</a>`).join("");

/* ---------- GitHub (live, with fallback) ---------- */
const prettyName = (n) => n.replace(/[-_]+/g, " ");
function renderRepos(repos, live) {
  const list = repos.filter((r) => !HIDE_REPOS.includes(r.name) && !r.fork && r.size !== 0);
  $("#repoGrid").innerHTML = list.map((r) => `
    <a class="repo reveal in" href="${esc(r.html_url)}" target="_blank" rel="noopener">
      <h3>${esc(prettyName(r.name))}</h3>
      <p>${esc(r.description || "Open the repository to see the code and notes.")}</p>
      <div class="repo-meta">
        ${r.language ? `<span><span class="lang-dot" style="background:${LANG_COLORS[r.language] || "#c9b6ff"}"></span>${esc(r.language)}</span>` : ""}
        ${r.pushed_at ? `<span>Updated ${new Date(r.pushed_at).toLocaleDateString(undefined, { month: "short", year: "numeric" })}</span>` : ""}
      </div>
    </a>`).join("");
  $("#ghSummary").textContent = `${list.length} public repositories${live ? ", loaded live from GitHub" : ""}.`;
  $("#ghLink").href = `https://github.com/${PROFILE.github}`;
}
renderRepos(REPO_FALLBACK, false);
fetch(`https://api.github.com/users/${PROFILE.github}/repos?per_page=100&sort=pushed`)
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then((repos) => { if (Array.isArray(repos) && repos.length) { renderRepos(repos, true); buildRoad(); } })
  .catch(() => {});

/* certificates: gentle 3D tilt + sheen, tap to view full size */
document.querySelectorAll(".award-scene").forEach((scene) => {
  const a = PROFILE.awards[+scene.dataset.award], cert = $(".cert", scene);
  const certs = a.certificate ? [{ src: a.certificate, caption: `${a.title} · certificate` }, ...(a.moreCertificates || [])] : [{ src: a.cover, date: a.stamp, caption: a.coverCaption || a.title }];
  cert.addEventListener("click", () => openLightbox(certs, 0));
  scene.querySelectorAll(".cert-more button").forEach((b) => b.addEventListener("click", () => openLightbox(certs, +b.dataset.c)));
  if (reduceMotion || matchMedia("(hover: none)").matches) return;
  cert.addEventListener("pointermove", (e) => {
    const r = cert.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    cert.style.setProperty("--rx", `${(0.5 - y) * 7}deg`); cert.style.setProperty("--ry", `${(x - 0.5) * 9}deg`); cert.style.setProperty("--sheen", `${120 - x * 140}%`);
  });
  cert.addEventListener("pointerleave", () => { cert.style.setProperty("--rx", "0deg"); cert.style.setProperty("--ry", "0deg"); cert.style.setProperty("--sheen", "120%"); });
});

/* photo stacks: the front photo flies to the back when you swipe it */
const TILT = [-2, 5, -6, 4, -4, 6, -3];
document.querySelectorAll(".award-scene").forEach((scene) => {
  const deck = $(".deck", scene);
  if (!deck) return;
  const award = PROFILE.awards[+scene.dataset.award];
  const cards = [...deck.querySelectorAll(".deck-card")], n = cards.length, count = $(".deck-count", scene);
  let order = cards.map((_, j) => j), busy = false;

  const layout = () => {
    order.forEach((j, k) => {
      const c = cards[j], depth = Math.min(k, 3);
      c.style.zIndex = n - k;
      c.style.opacity = k > 3 ? 0 : 1;
      c.style.transform = k === 0 ? "translate(0,0) rotate(-1.5deg)" : `translate(${depth * 16}px, ${depth * -12}px) rotate(${TILT[j % TILT.length]}deg) scale(${1 - depth * 0.045})`;
      c.setAttribute("aria-hidden", k === 0 ? "false" : "true");
    });
    count.textContent = `${order[0] + 1} / ${n}`;
  };
  const next = (dir = 1) => {
    if (busy || n < 2) return;
    busy = true;
    const front = cards[order[0]];
    front.classList.remove("dragging");
    front.style.transform = `translate(${dir * 115}%, -6%) rotate(${dir * 18}deg)`;
    setTimeout(() => { order.push(order.shift()); layout(); busy = false; }, reduceMotion ? 0 : 260);
  };
  const prev = () => { if (busy || n < 2) return; order.unshift(order.pop()); layout(); };

  $(".deck-next", scene).addEventListener("click", () => next(1));
  $(".deck-prev", scene).addEventListener("click", prev);
  deck.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(award.photos, order[0]); }
  });

  let drag = null;
  deck.addEventListener("pointerdown", (e) => {
    const card = e.target.closest(".deck-card");
    if (!card || +card.dataset.j !== order[0] || busy) return;
    drag = { card, x: e.clientX, y: e.clientY, dx: 0, dy: 0, id: e.pointerId };
    card.setPointerCapture(e.pointerId);
    card.classList.add("dragging");
  });
  deck.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag.dx = e.clientX - drag.x; drag.dy = e.clientY - drag.y;
    drag.card.style.transform = `translate(${drag.dx}px, ${drag.dy * 0.35}px) rotate(${-1.5 + drag.dx / 14}deg)`;
  });
  const end = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { card, dx, dy } = drag; drag = null;
    card.classList.remove("dragging");
    if (Math.abs(dx) > 70) next(Math.sign(dx));
    else { layout(); if (Math.abs(dx) < 6 && Math.abs(dy) < 6) openLightbox(award.photos, order[0]); }
  };
  deck.addEventListener("pointerup", end);
  deck.addEventListener("pointercancel", end);
  layout();
});

/* ---------- my camera: the photos shuffle by themselves; press the shutter to print one; tap it to flip ---------- */
(() => {
  const me = PROFILE.camera.portrait;
  $("#heroPhoto").innerHTML = `<img src="${esc(me.src)}" alt="${esc(PROFILE.fullName)}" style="object-position:${esc(me.focus || "50% 50%")}">${stamp(me.date)}<figcaption>${esc(me.caption)}</figcaption>`;

  const roll = PROFILE.camera.roll.map((src) => ALL_PICS.find((p) => p.src === src)).filter(Boolean);
  const cam = $("#cam"), slot = $("#printSlot"), print = $("#print"), lens = $("#lensPhoto"), counter = $("#camCount");
  if (!roll.length) { $("#camera").remove(); return; }
  let i = -1, busy = false, audio = null;

  const click = () => { // a tiny mechanical shutter sound, made in the browser
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.09].forEach((t, k) => {
        const len = 0.035, buf = audio.createBuffer(1, audio.sampleRate * len, audio.sampleRate), d = buf.getChannelData(0);
        for (let n = 0; n < d.length; n++) d[n] = (Math.random() * 2 - 1) * Math.pow(1 - n / d.length, 4);
        const src = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
        src.buffer = buf; f.type = "bandpass"; f.frequency.value = k ? 1900 : 3100; g.gain.value = 0.35;
        src.connect(f).connect(g).connect(audio.destination); src.start(audio.currentTime + t);
      });
    } catch {}
  };
  const flip = (on) => {
    print.classList.toggle("flipped", on);
    print.setAttribute("aria-pressed", String(print.classList.contains("flipped")));
    $("#printLink").hidden = false;
  };
  const setLink = (p) => { $("#printLink").href = p.page || `#award-${p.award}`; };
  const paint = (p) => {
    print.setAttribute("aria-label", `${p.caption}, ${p.date}. Flip the photo to read its story`);
    print.innerHTML = `<span class="print-face front"><img src="${esc(p.src)}" alt="" draggable="false" style="object-position:${esc(p.focus || "50% 50%")}">${stamp(p.date)}<span class="print-cap">${esc(p.caption)}</span></span>
      <span class="print-face back"><span class="back-date">${esc(p.date)}</span><span class="back-event">${esc(p.event)}</span><span class="back-note">${esc(p.note)}</span></span>`;
  };
  // every two seconds the next photo slides on top of the pile
  const shuffle = () => {
    i = (i + 1) % roll.length;
    const p = roll[i], up = roll[(i + 1) % roll.length], old = print.cloneNode(true);
    slot.querySelectorAll(".ghost").forEach((g) => g.remove());
    old.removeAttribute("id"); old.classList.add("ghost"); old.tabIndex = -1; old.setAttribute("aria-hidden", "true");
    slot.classList.remove("printing", "shuffle"); slot.classList.add("out");
    slot.prepend(old); setTimeout(() => old.remove(), 620);
    paint(p); setLink(p); counter.textContent = String(roll.length - i).padStart(2, "0");
    void slot.offsetWidth; slot.classList.add("shuffle");
    lens.src = up.src; lens.style.objectPosition = up.focus || "50% 50%";
  };
  const shoot = (byHand) => {
    if (busy) return;
    slot.classList.remove("shuffle");
    busy = true;
    i = (i + 1) % roll.length;
    const p = roll[i], upNext = roll[(i + 1) % roll.length];
    if (byHand) {
      click(); cam.classList.add("pressed"); setTimeout(() => cam.classList.remove("pressed"), 180);
      if (!reduceMotion) { const f = document.createElement("div"); f.className = "screen-flash"; document.body.appendChild(f); setTimeout(() => f.remove(), 600); }
    }
    flip(false);
    paint(p);
    setLink(p);
    counter.textContent = String(roll.length - i).padStart(2, "0");
    slot.classList.remove("out", "printing"); void slot.offsetWidth; slot.classList.add("printing");
    setTimeout(() => { slot.classList.add("out"); lens.src = upNext.src; lens.style.objectPosition = upNext.focus || "50% 50%"; busy = false; }, reduceMotion ? 0 : 1500);
  };
  cam.addEventListener("click", () => shoot(true));

  // tap or swipe the photo to flip it
  let x0 = null;
  print.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  print.addEventListener("pointerup", (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 30) { flip(); print.dataset.swiped = "1"; } x0 = null; });
  print.addEventListener("click", () => { if (print.dataset.swiped) { delete print.dataset.swiped; return; } flip(); });

  // the shuffle waits while you look: not on hover, not when a photo is flipped, not off screen
  roll.forEach((p) => { const im = new Image(); p.preload = () => { im.src = p.src; }; });
  let paused = reduceMotion, visible = false, hold = 0;
  const btn = $("#camPause");
  const label = () => { btn.textContent = paused ? "▶ Shuffle" : "❚❚ Pause"; btn.setAttribute("aria-label", paused ? "Start shuffling the photos" : "Pause the photos"); };
  btn.addEventListener("click", () => { paused = !paused; if (!paused) { flip(false); hold = 0; } label(); }); label();
  cam.addEventListener("click", () => { hold = Date.now() + 5000; });
  let over = false;
  slot.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") over = true; });
  slot.addEventListener("pointerleave", () => { over = false; });
  lens.src = roll[0].src;
  new IntersectionObserver((en) => {
    visible = en[en.length - 1].isIntersecting;
    if (visible && i < 0) { shoot(false); hold = Date.now() + 3000; }
  }, { threshold: 0.35 }).observe(cam);
  setInterval(() => {
    roll[(i + 2) % roll.length].preload();
    if (paused || !visible || over || busy || document.hidden || !lb.el.hidden || print.classList.contains("flipped") || print.matches(":focus-visible") || Date.now() < hold) return;
    shuffle();
  }, (PROFILE.camera.every || 2) * 1000);
})();

/* ---------- the photo album: one spread per event ---------- */
(() => {
  const pages = PROFILE.awards.filter((a) => a.pics.length || a.certificate), book = $("#book"), tabs = $("#albumTabs");
  if (!pages.length) { $("#album").remove(); return; }
  const SHORT = (a) => a.short || a.title;
  // the certificate is always glued in first
  const inBook = (a) => [...(a.certificate ? [{ src: a.certificate, caption: "My certificate", date: "", cert: true }] : []), ...a.pics, ...(a.moreCertificates || [])];
  let at = 0, turning = false;
  const snap = (p, k) => `<button type="button" class="snap s${k} ${p.cert ? "is-cert" : ""}" data-k="${k}" aria-label="Open photo: ${esc(p.caption)}, ${esc(p.date)}"><img src="${esc(p.src)}" alt="" loading="lazy" style="object-position:${esc(p.focus || "50% 50%")}">${stamp(p.date)}<span>${esc(p.caption)}</span></button>`;
  const draw = () => {
    const a = pages[at], all = inBook(a), pics = all.slice(0, 4), right = pics.slice(1);
    $("#pageL").innerHTML = `<span class="page-date">${esc(a.stamp || a.date)}</span><h3>${esc(a.title)}</h3><p>${esc((a.story || [])[0] || "")}</p>${right.length ? snap(pics[0], 0) : ""}<a href="${a.page || `#award-${a.id}`}">the whole story →</a>`;
    $("#pageR").className = `page page-r n${right.length || 1}`;
    $("#pageR").innerHTML = (right.length ? right.map((p, k) => snap(p, k + 1)) : [snap(pics[0], 0)]).join("") + (all.length > 4 ? `<button type="button" class="more" data-k="4">+ ${all.length - 4} more, tap to see them</button>` : "");
    $("#albumCount").textContent = `${at + 1} / ${pages.length}`;
    tabs.querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-current", k === at ? "true" : "false"));
  };
  const go = (to) => {
    to = (to + pages.length) % pages.length;
    if (turning || to === at) return;
    if (reduceMotion) { at = to; draw(); return; }
    const fwd = to > at; turning = true;
    book.classList.add(fwd ? "out-r" : "out-l");
    setTimeout(() => {
      at = to; draw();
      book.classList.remove("out-r", "out-l"); book.classList.add(fwd ? "in-l" : "in-r");
      setTimeout(() => { book.classList.remove("in-l", "in-r"); turning = false; }, 380);
    }, 300);
  };
  tabs.innerHTML = pages.map((a, k) => `<button type="button" data-k="${k}">${esc(SHORT(a))}</button>`).join("");
  tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) go(+b.dataset.k); });
  $("#albumPrev").addEventListener("click", () => go(at - 1));
  $("#albumNext").addEventListener("click", () => go(at + 1));
  book.addEventListener("click", (e) => { const b = e.target.closest("button[data-k]"); if (b) openLightbox(inBook(pages[at]), +b.dataset.k); });
  let x0 = null;
  book.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  book.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 60) go(at + (dx < 0 ? 1 : -1)); });
  draw();
})();

/* ---------- HUD ticks ---------- */
(() => {
  let t = "";
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2, r2 = i % 6 ? 196 : 206;
    t += `<line x1="${200 + Math.cos(a) * 190}" y1="${200 + Math.sin(a) * 190}" x2="${200 + Math.cos(a) * r2}" y2="${200 + Math.sin(a) * r2}"/>`;
  }
  $(".hud .ticks").innerHTML = t;
})();

/* ---------- starfield ---------- */
(() => {
  const c = $("#stars"), ctx = c.getContext("2d");
  let stars = [], w, h;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = c.offsetWidth; h = c.offsetHeight;
    c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.floor((w * h) / 6000) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.2 + 0.2, a: Math.random() * 6, s: Math.random() * 0.015 + 0.003, v: Math.random() * 0.15 + 0.02 }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.a += s.s; s.y -= s.v; if (s.y < 0) s.y = h;
      ctx.globalAlpha = 0.25 + Math.abs(Math.sin(s.a)) * 0.6;
      ctx.fillStyle = s.r > 1.1 ? "#f2a7c3" : "#fbeef2";
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  };
  resize(); draw();
  addEventListener("resize", () => { resize(); if (reduceMotion) draw(); });
})();

startReveal();

/* ---------- the road path ---------- */
const wrap = $("#road-wrap"), svg = $("#roadSvg"), path = $("#roadPath"), ghost = $("#roadGhost");
let pathLen = 0;
function buildRoad() {
  const box = wrap.getBoundingClientRect();
  svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
  $("#roadGrad").setAttribute("y2", box.height); // userSpaceOnUse so a straight (mobile) line still gets a stroke
  const pts = [...wrap.querySelectorAll(".milestone:not([hidden]) .node")].map((n) => { const r = n.getBoundingClientRect(); return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 }; });
  if (!pts.length) return;
  const mobile = innerWidth <= 780;
  const cx = mobile ? pts[0].x : box.width / 2;
  const swingMax = mobile ? 0 : Math.min(100, innerWidth * 0.07) * 1.15; // stays inside the gutter between cards
  let d = `M ${cx} 0`, prev = { x: cx, y: 0 };
  pts.forEach((p, i) => {
    const swing = (i % 2 ? -1 : 1) * swingMax, dy = p.y - prev.y;
    d += ` C ${prev.x + swing} ${prev.y + dy * 0.35}, ${p.x + swing} ${p.y - dy * 0.45}, ${p.x} ${p.y}`;
    prev = p;
  });
  d += ` C ${prev.x} ${prev.y + 80}, ${cx} ${box.height - 60}, ${cx} ${box.height}`;
  path.setAttribute("d", d); ghost.setAttribute("d", d);
  pathLen = path.getTotalLength();
  path.style.strokeDasharray = pathLen;
  drawRoad();
}
function drawRoad() {
  if (!pathLen) return;
  const r = wrap.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * 0.65 - r.top) / r.height));
  path.style.strokeDashoffset = reduceMotion ? 0 : pathLen * (1 - p);
}

/* ---------- Mini Leen, the narrator ---------- */
const narrator = $("#narrator"), bubble = $("#bubble"), textEl = $("#bubbleText"), character = $("#character");
let scene = "hero", lineIdx = {}, typing = null, bubbleOpen = true;
const POSES = { hero: "pose-wave", camera: "pose-photo", credits: "pose-wave", craft: "pose-photo", screening: "pose-photo", awards: "pose-wave", mun: "pose-photo", stills: "pose-photo" };

function setPose(name) { character.classList.remove("pose-wave", "pose-photo"); if (name) character.classList.add(name); }
let tuck = null;
function say(line) {
  clearInterval(typing); clearTimeout(tuck);
  bubble.classList.remove("closed"); bubbleOpen = true;
  character.classList.add("talking");
  // tuck the bubble away after a while so it never sits on top of content; she comes back on the next scene or tap
  const done = () => { character.classList.remove("talking"); tuck = setTimeout(() => bubble.classList.add("closed"), 6000 + line.length * 40); };
  if (reduceMotion) { textEl.textContent = line; done(); return; }
  let i = 0;
  textEl.innerHTML = '<span class="caret"></span>';
  typing = setInterval(() => {
    i += 1;
    textEl.innerHTML = esc(line.slice(0, i)) + '<span class="caret"></span>';
    if (i >= line.length) { clearInterval(typing); textEl.textContent = line; done(); }
  }, 24);
}
function speakScene(name, advance) {
  const lines = PROFILE.narrator[name];
  if (!lines || !lines.length) return;
  if (advance) lineIdx[name] = ((lineIdx[name] ?? 0) + 1) % lines.length;
  else if (lineIdx[name] !== undefined) return; // already introduced this scene
  else lineIdx[name] = 0;
  setPose(POSES[name] || "");
  say(lines[lineIdx[name]]);
}
// a scene is "current" when it crosses the middle of the screen (works for very tall sections too)
const sceneIO = new IntersectionObserver((entries) => {
  const vis = entries.find((e) => e.isIntersecting);
  if (!vis) return;
  scene = vis.target.dataset.scene;
  if (bubbleOpen) speakScene(scene, false);
}, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

character.addEventListener("click", () => {
  if (character.classList.contains("pose-photo")) {
    character.classList.remove("flashing"); void character.offsetWidth; character.classList.add("flashing");
    if (!reduceMotion) { const f = document.createElement("div"); f.className = "screen-flash"; document.body.appendChild(f); setTimeout(() => f.remove(), 600); }
  }
  speakScene(scene, true);
});
$("#bubbleClose").addEventListener("click", (e) => { e.stopPropagation(); clearInterval(typing); clearTimeout(tuck); character.classList.remove("talking"); bubble.classList.add("closed"); bubbleOpen = false; });

function startNarrator() {
  narrator.classList.remove("hidden-start");
  document.querySelectorAll("[data-scene]").forEach((el) => sceneIO.observe(el));
}

/* ---------- opening titles ---------- */
(() => {
  const intro = $("#intro");
  narrator.classList.add("hidden-start");
  const finish = () => {
    if (intro.classList.contains("done")) return;
    intro.classList.add("done"); document.body.classList.remove("intro-on");
    store.set("introSeen", "1");
    setTimeout(startNarrator, 700);
  };
  if (reduceMotion || store.get("introSeen")) { intro.classList.add("done"); startNarrator(); return; }
  document.body.classList.add("intro-on");
  $("#introSkip").addEventListener("click", finish);
  const num = $("#leaderNum");
  [3, 2, 1].forEach((n, i) => setTimeout(() => { num.textContent = n; }, i * 650));
  setTimeout(() => intro.classList.add("titles"), 3 * 650);
  setTimeout(finish, 3 * 650 + 2600);
})();

/* ---------- scroll & pointer ---------- */
const nav = $(".nav"), bar = $("#progressBar"), glow = $(".cursor-glow");
let ticking = false;
addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (scrollY / max) * 100 + "%";
    nav.classList.toggle("scrolled", scrollY > 30);
    drawRoad();
    ticking = false;
  });
}, { passive: true });
addEventListener("pointermove", (e) => {
  glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
  const card = e.target.closest(".card");
  if (card) { const r = card.getBoundingClientRect(); card.style.setProperty("--mx", e.clientX - r.left + "px"); card.style.setProperty("--my", e.clientY - r.top + "px"); }
});
addEventListener("load", buildRoad);
addEventListener("resize", () => { clearTimeout(buildRoad.t); buildRoad.t = setTimeout(buildRoad, 150); });
document.fonts && document.fonts.ready.then(buildRoad);
buildRoad();
