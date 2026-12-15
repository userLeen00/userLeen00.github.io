/* The HTUMUN page. Photos, stories and names come from the two HTUMUN entries in content.js */
const then = PROFILE.awards.find((a) => a.id === "mun25"), now = PROFILE.awards.find((a) => a.id === "mun26");
const paras = (a) => a.story.map((s) => `<p>${esc(s)}</p>`).join("");
$("#story25").innerHTML = paras(then) + `<p class="with">With ${then.crew.map((c) => `<strong>${esc(c)}</strong>`).join(" and ")}.</p>`;
$("#story26").innerHTML = paras(now);
$("#crew26").innerHTML = `${esc(now.crewTitle)}: ${now.crew.map((c) => `<strong>${esc(c)}</strong>`).join(", ")}.`;

// rows of photos that always fill the width, whatever their shape
function justified(sel, list) {
  const el = $(sel);
  el.innerHTML = list.map((p, i) => {
    const r = PHOTO_RATIO[p.src] || 1.33;
    return `<button type="button" class="jp" data-i="${i}" style="--r:${r}" aria-label="Open photo: ${esc(p.caption)}"><img src="${esc(p.src)}" alt="" loading="lazy">${stamp(p.date)}<span>${esc(p.caption)}</span></button>`;
  }).join("") + '<i class="jfill"></i>';
  el.addEventListener("click", (e) => { const b = e.target.closest(".jp"); if (b) openLightbox(list, +b.dataset.i); });
}
const before = now.photos.filter((p) => /photo-(1[7-9]|2[0-4])\.jpg/.test(p.src));
justified("#photos25", then.photos);
justified("#photosBefore", before);
justified("#photosDays", now.photos.filter((p) => !before.includes(p)));

$("#munReels").innerHTML = PROFILE.reels.filter((r) => MUN.videos.includes(r.src)).map((r) => reelHTML({ ...r, feature: !r.tall })).join("").replaceAll("data-autosound", "");
$("#munCert").addEventListener("click", () => openLightbox([{ src: now.certificate, caption: "My HTUMUN ’26 certificate, Deputy Head of Media" }], 0));
startReveal();
