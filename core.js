/* Shared by every page: small helpers, photo list, photo viewer, reveal on scroll */
const ICONS = {
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.6l1.4-2h7l1.4 2h1.6A2.5 2.5 0 0 1 21 8.5v9A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z"/><circle cx="12" cy="13" r="4"/></svg>',
  chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
  laurel: '<svg class="laurel" viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M42 72C22 64 12 46 14 22"/><path d="M78 72c20-8 30-26 28-50"/>' +
    [[16,30,-50],[18,42,-40],[22,53,-28],[29,62,-15],[38,68,-2]].map(([x,y,r]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="3.2" transform="rotate(${r} ${x} ${y})"/><ellipse cx="${120 - x}" cy="${y}" rx="7" ry="3.2" transform="rotate(${-r} ${120 - x} ${y})"/>`).join("") +
    '<path d="M60 20l3.5 7.2 7.9 1.1-5.7 5.6 1.3 7.9L60 38l-7 3.8 1.3-7.9-5.7-5.6 7.9-1.1z" fill="currentColor" fill-opacity=".2"/></svg>',
};

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ext = (u) => (/^https?:/.test(u) ? 'target="_blank" rel="noopener"' : "");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {
  get(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, v); } catch {} },
};


document.querySelectorAll("[data-bind]").forEach((el) => { const v = PROFILE[el.dataset.bind]; if (v) el.textContent = v; });
document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

/* ---------- photos: every photo knows its date, caption and event ---------- */
PROFILE.awards.forEach((a) => {
  a.pics = [...(a.cover ? [{ src: a.cover, caption: a.coverCaption, focus: a.coverFocus }] : []), ...(a.photos || [])]
    .map((p) => Object.assign(p, { date: p.date || a.stamp || "", event: a.title, award: a.id, page: a.page || "", note: p.note || (a.story || [])[0] || "" }));
});
const ALL_PICS = PROFILE.awards.flatMap((a) => a.pics);
const stamp = (d) => (d ? `<span class="stamp" aria-hidden="true">${esc(d)}</span>` : "");

const captionOf = (src) => { const p = ALL_PICS.find((x) => x.src === src) || PROFILE.work.flatMap((w) => w.shots || []).find((x) => x.src === src); return p ? p.caption : ""; };
const reelHTML = (r) => {
  const media = r.embed
    ? `<iframe src="${esc(r.embed)}" title="${esc(r.title)}" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`
    : `<video src="${esc(r.src)}" controls preload="none" ${r.feature ? "data-autosound" : ""} playsinline poster="${esc(r.poster || "")}" aria-label="${esc(r.title)}"></video>`;
  return `<figure class="reel-item ${r.feature ? "feature" : ""} ${r.tall ? "tall" : ""}"><div class="reel">${media}</div><figcaption class="reel-cap"><strong>${esc(r.title)}</strong><span>${esc(r.note)}</span>${r.text ? `<p>${esc(r.text)}</p>` : ""}</figcaption></figure>`;
};
// only one video talks at a time
document.addEventListener("play", (e) => { if (e.target.muted) return; document.querySelectorAll("video[controls]").forEach((v) => { if (v !== e.target) v.pause(); }); }, true);

/* ---------- lightbox ---------- */
const lb = { el: $("#lightbox"), img: $("#lbImg"), cap: $("#lbCap"), list: [], i: 0, last: null };
function lbShow() { const it = lb.list[lb.i]; lb.img.src = it.src; lb.img.alt = it.caption || ""; lb.cap.textContent = [it.caption, it.date].filter(Boolean).join(" · "); const many = lb.list.length > 1; $("#lbPrev").hidden = !many; $("#lbNext").hidden = !many; }
function openLightbox(list, i) { lb.list = list; lb.i = i; lb.last = document.activeElement; lbShow(); lb.el.hidden = false; document.body.style.overflow = "hidden"; $("#lbClose").focus(); }
function closeLightbox() { lb.el.hidden = true; document.body.style.overflow = ""; lb.last && lb.last.focus && lb.last.focus(); }
const lbStep = (d) => { lb.i = (lb.i + d + lb.list.length) % lb.list.length; lbShow(); };
$("#lbClose").addEventListener("click", closeLightbox);
$("#lbPrev").addEventListener("click", () => lbStep(-1));
$("#lbNext").addEventListener("click", () => lbStep(1));
lb.el.addEventListener("click", (e) => { if (e.target === lb.el) closeLightbox(); });
addEventListener("keydown", (e) => {
  if (lb.el.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") lbStep(1);
  if (e.key === "ArrowLeft") lbStep(-1);
});

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  io.unobserve(e.target);
}), { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
// the page scripts call this once everything is on the page
function startReveal() {
  document.querySelectorAll(".reveal, .milestone").forEach((el) => io.observe(el));
  const clips = document.querySelectorAll("video[loop]"); // short silent clips play only while you can see them
  if (!reduceMotion) { const cio = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause(); }), { threshold: 0.3 }); clips.forEach((c) => cio.observe(c)); }
}


