/* The certificates page. Everything comes from PROFILE.awards in content.js */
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
/* quick list at the top */
$("#jump").innerHTML = PROFILE.awards.filter((a) => !a.page).map((a) => `<a href="#award-${a.id}">${esc(a.short || a.title)}</a>`).join("");
startReveal();
if (location.hash) addEventListener("load", () => { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView({ block: "start", behavior: "auto" }); });
