/* The projects page. Words and screenshots come from PROFILE.work in content.js */
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const ART = {
  network: `<svg class="art-net" viewBox="0 0 640 400" role="img" aria-label="One head office in Amman connected to five branches">
    ${[[110,80],[530,80],[70,270],[570,270],[320,350]].map(([x, y], i) => `<line x1="320" y1="180" x2="${x}" y2="${y}"/><circle class="pkt" r="5"><animateMotion dur="${2.4 + i * 0.35}s" repeatCount="indefinite" path="M320 180 L${x} ${y}"/></circle><g transform="translate(${x} ${y})"><circle r="30"/><text y="5">Branch ${i + 1}</text></g>`).join("")}
    <g class="hq" transform="translate(320 180)"><circle r="50"/><text y="-2">Amman</text><text y="18">HQ</text></g></svg>`,
};

/* ---------- projects: real screenshots ---------- */
$("#workGrid").innerHTML = PROFILE.work.map((w, i) => {
  const s = w.shots || [];
  const visual = w.art ? `<div class="shot-stage">${ART[w.art]}</div>`
    : w.phone ? `<div class="phones">${s.map((p, k) => `<button type="button" class="phone" data-k="${k}" aria-label="Open: ${esc(p.caption)}"><img src="${esc(p.src)}" alt="${esc(p.caption)}" loading="lazy"></button>`).join("")}</div>`
    : `<div class="shot-stage"><button type="button" class="shot" data-k="0" aria-label="Open screenshot: ${esc(s[0].caption)}"><img src="${esc(s[0].src)}" alt="${esc(s[0].caption)}" loading="lazy"></button><span class="shot-cap">${esc(s[0].caption)}</span></div>
       ${s.length > 1 ? `<div class="thumbs" role="group" aria-label="${esc(w.title)} screenshots">${s.map((p, k) => `<button type="button" data-k="${k}" aria-label="${esc(p.caption)}" aria-pressed="${k === 0}"><img src="${esc(p.src)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}`;
  return `<article class="work reveal ${w.wide ? "wide" : ""}" id="${slug(w.title)}" data-i="${i}">
    <div class="work-visual">${visual}</div>
    <div class="work-body">
      <span class="work-type">${esc(w.type)}</span>
      <h3>${esc(w.title)}</h3><p>${esc(w.text)}</p>
      ${w.points ? `<ul class="points">${w.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      <ul class="chips">${w.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      ${w.download ? `<a class="btn btn-primary dl" href="${esc(w.download)}" aria-label="Download ${esc(w.title)}">Download it <span aria-hidden="true">↓</span></a>` : ""}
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
startReveal();
if (location.hash) addEventListener("load", () => { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView({ block: "start", behavior: "auto" }); });
