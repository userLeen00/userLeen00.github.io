/* Sound for every page: background music, projector while the road scrolls, little tune at each stop,
   and videos marked data-autosound that play by themselves when you reach them.
   Browsers only allow sound after a click, so nothing plays before the visitor says yes. */
const Sound = (() => {
  const DIR = "assets/sounds/", VOL = { music: 0.5, film: 0.5, notes: 0.1, shutter: 0.55, video: 0.75 };
  const keep = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  let on = keep.get("sound") === "on", ctx = null, music = null, musicGain = null, film = null, loud = 0, holdMusic = false;
  const bufs = {};
  const load = (n) => (bufs[n] = bufs[n] || fetch(`${DIR}${n}.mp3`).then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b)).catch(() => null));

  function wake() { // must run inside a click the first time
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      ctx = new AC();
      music = new Audio(`${DIR}music.mp3?v=3`); music.loop = true; music.preload = "auto";
      musicGain = ctx.createGain(); musicGain.gain.value = 0;
      ctx.createMediaElementSource(music).connect(musicGain).connect(ctx.destination);
      const at = parseFloat(store.get("musicAt") || "0"); if (at) music.addEventListener("loadedmetadata", () => { music.currentTime = Math.min(at, music.duration - 1); }, { once: true });
      load("shutter"); if (document.getElementById("road-wrap")) load("projector");
    }
    if (ctx.state !== "running") ctx.resume();
    return true;
  }
  const ramp = (g, v, s) => { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(v, t, s / 3); };

  const talking = () => [...document.querySelectorAll("video")].some((v) => !v.paused && !v.ended && !v.muted && v.volume > 0);
  let stopTimer = 0;
  function mix() { // music steps back completely while a video talks
    if (!ctx) return;
    const play = on && !holdMusic && !document.hidden && !talking();
    clearTimeout(stopTimer);
    if (play) { music.play().catch(() => {}); ramp(musicGain, VOL.music, 1.8); }
    else { ramp(musicGain, 0, 0.6); stopTimer = setTimeout(() => music.pause(), 900); }
  }
  ["play", "pause", "ended", "volumechange"].forEach((n) => document.addEventListener(n, (e) => { if (e.target.tagName === "VIDEO") mix(); }, true));
  document.addEventListener("visibilitychange", mix);
  addEventListener("pagehide", () => { if (music) store.set("musicAt", String(music.currentTime)); });

  const intro = []; // the sounds of the opening, so Skip can stop them
  function hushIntro() { intro.splice(0).forEach((h) => { ramp(h.g, 0, 0.15); h.s.stop(ctx.currentTime + 0.5); }); }

  /* ---------- one-shots ---------- */
  async function hit(name, vol, at = 0) {
    if (!on || !ctx) return null;
    const b = await load(name); if (!b) return null;
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; g.gain.value = vol; s.connect(g).connect(ctx.destination); s.start(at); return { s, g, t: at || ctx.currentTime };
  }
  // the little tune: four music-box notes, in the same key as the piano
  const E = [329.63, 369.99, 415.3, 493.88, 554.37, 659.26, 739.99, 830.61, 987.77, 1108.73, 1318.51];
  const TUNES = [[5, 7, 8, 7], [4, 5, 7, 8], [8, 7, 5, 7], [5, 8, 9, 8], [7, 8, 10, 9], [9, 8, 7, 5]];
  let lastTune = 0, tuneNo = 0;
  function tune() {
    if (!on || !ctx || talking() || document.hidden || ctx.currentTime - lastTune < 1.6) return;
    lastTune = ctx.currentTime;
    const t0 = ctx.currentTime + 0.03;
    TUNES[tuneNo++ % TUNES.length].forEach((k, i) => {
      const t = t0 + [0, 0.22, 0.44, 0.78][i];
      [[1, 1, 1.5], [3.01, 0.22, 0.45], [5.4, 0.07, 0.16]].forEach(([m, a, d]) => {
        const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = E[k] * m;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(VOL.notes * a, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + d + 0.05);
      });
    });
  }

  /* ---------- the road: the projector runs only while you scroll ---------- */
  async function startFilm() {
    if (film || !ctx) return; film = {};
    const b = await load("projector"); if (!b) return;
    const s = ctx.createBufferSource(); film.g = ctx.createGain(); film.g.gain.value = 0;
    s.buffer = b; s.loop = true; s.loopStart = 0.5; s.loopEnd = 5.9; film.s = s; s.connect(film.g).connect(ctx.destination); s.start();
  }
  const road = document.getElementById("road-wrap");
  let y = scrollY, still = 0;
  if (road) {
    addEventListener("scroll", () => {
      const dy = Math.abs(scrollY - y); y = scrollY;
      if (!on || !ctx) return;
      const r = road.getBoundingClientRect(), here = r.top < innerHeight * 0.7 && r.bottom > innerHeight * 0.3;
      if (here) startFilm();
      if (!film || !film.g) return;
      const v = here && !talking() ? Math.min(1, 0.35 + dy / 60) * VOL.film : 0;
      film.s.playbackRate.setTargetAtTime(0.92 + Math.min(0.22, dy / 400), ctx.currentTime, 0.12);
      ramp(film.g, v, 0.15);
      clearTimeout(still); still = setTimeout(() => film.g && ramp(film.g, 0, 0.45), 160);
    }, { passive: true });
    const stops = new IntersectionObserver((en) => { if (en.some((e) => e.isIntersecting)) tune(); }, { rootMargin: "-46% 0px -46% 0px" });
    addEventListener("DOMContentLoaded", () => road.querySelectorAll(".milestone, .year-head").forEach((m) => stops.observe(m)));
  }

  /* ---------- videos that speak when you reach them ---------- */
  const seen = new Map();
  function check(v) {
    if (on && ctx && seen.get(v) && !v.dataset.done && v.paused && !document.hidden) {
      v.volume = VOL.video; v.muted = false; v._auto = true; v.play().catch(() => { v._auto = false; });
    } else if (!seen.get(v) && !v.paused) { v._byUs = true; v.pause(); }
  }
  const vio = new IntersectionObserver((en) => en.forEach((e) => { seen.set(e.target, e.intersectionRatio >= 0.6); check(e.target); }), { threshold: [0, 0.3, 0.6, 0.9] });
  addEventListener("DOMContentLoaded", () => document.querySelectorAll("video[data-autosound]").forEach((v) => {
    vio.observe(v);
    v.addEventListener("pause", () => { if (!v._byUs && !v.ended) v.dataset.done = "1"; v._byUs = false; }); // you paused it, so it stays paused
    v.addEventListener("ended", () => { v.dataset.done = "1"; });
  }));

  /* ---------- the button ---------- */
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "sound-btn"; btn.id = "soundBtn";
  btn.innerHTML = '<span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><svg class="speaker" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/></svg><span class="sound-word"></span>';
  document.querySelector(".nav").append(btn);
  const paint = () => { btn.setAttribute("aria-pressed", String(on)); btn.setAttribute("aria-label", "Sound"); btn.title = on ? "Turn the sound off" : "Turn the sound on"; btn.querySelector(".sound-word").textContent = on ? "Sound on" : "Sound off"; };
  function set(v) {
    on = v; keep.set("sound", v ? "on" : "off"); paint();
    if (on) { if (!wake()) return; }
    else {
      document.querySelectorAll("video").forEach((x) => { if (!x.paused && !x.muted) { x._byUs = true; x.pause(); } });
      if (film && film.g) ramp(film.g, 0, 0.15);
      hushIntro();
    }
    mix(); seen.forEach((_, x) => check(x));
  }
  btn.addEventListener("click", () => { set(!on); if (on) hit("shutter", VOL.shutter); });
  paint();

  // came from another page with the sound on: continue, or wait for the first touch if the browser asks for one
  if (on) {
    const go = () => { if (on) { wake(); mix(); seen.forEach((_, v) => check(v)); } ["pointerdown", "keydown"].forEach((n) => removeEventListener(n, go, true)); };
    ["pointerdown", "keydown"].forEach((n) => addEventListener(n, go, true));
    if (navigator.userActivation && navigator.userActivation.hasBeenActive) go();
    else if (!document.getElementById("intro") || store.get("introSeen")) { wake(); mix(); }
  }

  return {
    set, tune,
    get on() { return on; },
    shutter: () => hit("shutter", VOL.shutter),
    // the 3, 2, 1. Resolves when the sound really starts, so picture and sound stay together
    // "after" seconds later the walk and the camera click follow on the same clock, so every step lands on its frame
    async countdown(after) {
      holdMusic = true; set(true); const ready = load("walkin");
      const late = new Promise((r) => setTimeout(() => r(null), 2500));
      await Promise.race([Promise.all([load("countdown"), ready]), late]);
      const h = await Promise.race([hit("countdown", 0.8), late]); if (!h) return;
      intro.push(h); hit("walkin", 0.9, h.t + after).then((w) => w && intro.push(w));
    },
    hushIntro() { hushIntro(); },
    music() { holdMusic = false; mix(); },
    _state: () => ({ on, ctx: ctx && ctx.state, music: music && !music.paused, gain: musicGain && musicGain.gain.value, film: film && film.g ? film.g.gain.value : 0, tunes: tuneNo }),
  };
})();
