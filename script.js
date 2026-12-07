// ==========================================
// 1. BACKGROUND GALAKSI RAMAI & BERWARNA
// ==========================================
const canvas = document.getElementById("galaxyCanvas");
const ctx = canvas.getContext("2d");

let w = 0;
let h = 0;
let dpr = 1;
let stars = [];
let dustOrbs = [];
let meteors = [];

function resize() {
  const stage = document.getElementById("app");
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = stage.clientWidth;
  h = stage.clientHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function makeGalaxyScene() {
  resize();

  // Bintang berkelap-kelip & bintang bersilang (+)
  const starCount = Math.floor((w * h) / 3600);
  stars = Array.from({ length: Math.max(170, starCount) }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2.2 + 0.5,
    vy: Math.random() * 0.22 + 0.05,
    vx: (Math.random() - 0.5) * 0.14,
    phase: Math.random() * Math.PI * 2,
    twinkle: Math.random() * 0.045 + 0.015,
    hue: [185, 215, 268, 318, 45][Math.floor(Math.random() * 5)],
    cross: Math.random() > 0.78
  }));

  // Partikel bokeh & debu warna-warni galaksi agar tidak sepi
  const orbCount = Math.floor((w * h) / 28000);
  dustOrbs = Array.from({ length: Math.max(24, orbCount) }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 14 + 5,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.22,
    hue: [275, 195, 325, 235][Math.floor(Math.random() * 4)],
    alpha: Math.random() * 0.14 + 0.05
  }));
}

function makeMeteor() {
  meteors.push({
    x: Math.random() * w * 0.88,
    y: Math.random() * h * 0.35,
    vx: 4.8 + Math.random() * 3.8,
    vy: 2.5 + Math.random() * 2.2,
    alpha: 1,
    fade: 0.018 + Math.random() * 0.012
  });
}

function drawCross(x, y, size, alpha, hue) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = `hsla(${hue}, 96%, 86%, 1)`;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-size * 2.6, 0);
  ctx.lineTo(size * 2.6, 0);
  ctx.moveTo(0, -size * 2.6);
  ctx.lineTo(0, size * 2.6);
  ctx.stroke();
  ctx.restore();
}

function loopGalaxy() {
  ctx.clearRect(0, 0, w, h);

  // Bokeh warna lembut di latar galaksi
  for (const o of dustOrbs) {
    o.x += o.vx;
    o.y += o.vy;
    if (o.x < -30) o.x = w + 30;
    if (o.x > w + 30) o.x = -30;
    if (o.y < -30) o.y = h + 30;
    if (o.y > h + 30) o.y = -30;

    const g = ctx.createRadialGradient(o.x, o.y, 1, o.x, o.y, o.r);
    g.addColorStop(0, `hsla(${o.hue}, 90%, 72%, ${o.alpha})`);
    g.addColorStop(1, `hsla(${o.hue}, 90%, 60%, 0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bintang berkelap-kelip
  for (const s of stars) {
    s.y += s.vy;
    s.x += s.vx;
    if (s.y > h + 12) {
      s.y = -12;
      s.x = Math.random() * w;
    }
    if (s.x < -12) s.x = w + 12;
    if (s.x > w + 12) s.x = -12;

    s.phase += s.twinkle;
    const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
    if (s.cross) {
      drawCross(s.x, s.y, s.r * 1.4, a * 0.9, s.hue);
    } else {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${s.hue}, 94%, 86%, ${a})`;
      ctx.fill();
    }
  }

  // Bintang jatuh berkala
  if (Math.random() < 0.016) makeMeteor();

  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i];
    m.x += m.vx;
    m.y += m.vy;
    m.alpha -= m.fade;
    if (m.alpha <= 0) {
      meteors.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.globalAlpha = m.alpha;
    const tail = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 9, m.y - m.vy * 9);
    tail.addColorStop(0, "#ffffff");
    tail.addColorStop(0.45, "#67e8f9");
    tail.addColorStop(1, "rgba(236, 72, 153, 0)");
    ctx.strokeStyle = tail;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(m.x, m.y);
    ctx.lineTo(m.x - m.vx * 9, m.y - m.vy * 9);
    ctx.stroke();
    ctx.restore();
  }

  requestAnimationFrame(loopGalaxy);
}

window.addEventListener("resize", makeGalaxyScene);
makeGalaxyScene();
loopGalaxy();

// ==========================================
// 2. LIRIK, TEMPO & KAMERA HALUS (TANPA GEMPA)
// ==========================================
const AUDIO_OFFSET = 0.0;

const RAW_STEPS = [
  {
    time: 0.85,
    duration: 1.65,
    text: "// Look at me now, I'm falling",
    tokens: [{ type: "comment", value: "// Look at me now, I'm falling" }],
    ovals: ["me"],
    wavies: [],
    pulse: false,
    zoomStart: 1.42,
    zoomEnd: 1.85,
    panTrack: 0.72,
    status: 'status: "falling" // look.at(me, now)',
    ac: ['"me"', '"now"']
  },
  {
    time: 3.5,
    duration: 2.05,
    text: "i.cant(even.talk()), still.stuttering();",
    tokens: [
      { type: "fn", value: "i.cant" },
      { type: "punct", value: "(" },
      { type: "fn", value: "even.talk" },
      { type: "punct", value: "()), " },
      { type: "fn", value: "still.stuttering" },
      { type: "punct", value: "();" }
    ],
    ovals: [],
    wavies: ["still.stuttering"],
    pulse: false,
    zoomStart: 1.5,
    zoomEnd: 1.98,
    panTrack: 0.78,
    status: "speech.stutter = true // cant.even(talk)",
    ac: ['"cant"', '"can\'t"']
  },
  {
    time: 6.65,
    duration: 1.85,
    text: 'this.ground.im("on", it.keeps.shaking());',
    tokens: [
      { type: "kw", value: "this" },
      { type: "punct", value: "." },
      { type: "fn", value: "ground.im" },
      { type: "punct", value: "(" },
      { type: "str", value: '"on"' },
      { type: "punct", value: ", " },
      { type: "fn", value: "it.keeps.shaking" },
      { type: "punct", value: "());" }
    ],
    ovals: ["ground"],
    wavies: [],
    pulse: true,
    zoomStart: 1.58,
    zoomEnd: 2.06,
    panTrack: 0.8,
    status: 'ground.shake("on") // keeps.shaking()',
    ac: ['"on"', '"shaking"']
  },
  {
    time: 9.05,
    duration: 1.5,
    text: '["oh", "oh", "oh"].now();',
    tokens: [
      { type: "punct", value: "[" },
      { type: "str", value: '"oh"' },
      { type: "punct", value: ", " },
      { type: "str", value: '"oh"' },
      { type: "punct", value: ", " },
      { type: "str", value: '"oh"' },
      { type: "punct", value: "]." },
      { type: "fn", value: "now" },
      { type: "punct", value: "();" }
    ],
    ovals: [],
    wavies: [],
    pulse: false,
    zoomStart: 1.5,
    zoomEnd: 1.92,
    panTrack: 0.7,
    status: "> oh(); oh(); oh(); -> now()",
    ac: ['"oh"', '"now"']
  },
  {
    time: 11.65,
    duration: 1.3,
    text: 'all.I.wanna.be("yeah");',
    tokens: [
      { type: "fn", value: "all.I.wanna." },
      { type: "kw", value: "be" },
      { type: "punct", value: "(" },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: ");" }
    ],
    ovals: ["be", "yeah"],
    wavies: [],
    pulse: true,
    zoomStart: 1.6,
    zoomEnd: 2.1,
    panTrack: 0.76,
    status: 'wish.set("somebody to you") // chorus',
    ac: ['"yeah"', '"wanna.be"']
  },
  {
    time: 13.25,
    duration: 1.45,
    text: 'all.I.ever.wanna.be("yeah", "yeah");',
    tokens: [
      { type: "fn", value: "all.I.ever.wanna." },
      { type: "kw", value: "be" },
      { type: "punct", value: "(" },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: ", " },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: ");" }
    ],
    ovals: ["be"],
    wavies: [],
    pulse: false,
    zoomStart: 1.62,
    zoomEnd: 2.14,
    panTrack: 0.8,
    status: 'wish.confirm("yeah", "yeah") // chorus',
    ac: ['"yeah"', '"ever"']
  },
  {
    time: 15.15,
    duration: 1.35,
    text: 'is.somebody.to("you");',
    tokens: [
      { type: "fn", value: "is.somebody.to" },
      { type: "punct", value: "(" },
      { type: "str", value: '"you"' },
      { type: "punct", value: ");" }
    ],
    ovals: ["you"],
    wavies: [],
    pulse: true,
    zoomStart: 1.64,
    zoomEnd: 2.16,
    panTrack: 0.75,
    status: "> is(somebody).to(you) // ?",
    ac: ['"somebody"', '"you"']
  },
  {
    time: 17.05,
    duration: 1.8,
    text: "// All I wanna be, yeah, all I ever wanna be",
    tokens: [{ type: "comment", value: "// All I wanna be, yeah, all I ever wanna be" }],
    ovals: ["be", "yeah"],
    wavies: [],
    pulse: false,
    zoomStart: 1.48,
    zoomEnd: 1.96,
    panTrack: 0.8,
    status: "> repeat: all.I.wanna.be // yeah",
    ac: ['"yeah"', '"wanna"']
  },
  {
    time: 19.45,
    duration: 1.7,
    text: '// yeah, yeah — is somebody to "you"',
    tokens: [{ type: "comment", value: '// yeah, yeah — is somebody to "you"' }],
    ovals: ["you"],
    wavies: [],
    pulse: false,
    zoomStart: 1.56,
    zoomEnd: 2.05,
    panTrack: 0.76,
    status: "> is(somebody).to(you) // hope++",
    ac: ['"you"', '"somebody"']
  },
  {
    time: 22.85,
    duration: 1.8,
    text: '"everybody".tryna.be(a.billionaire);',
    tokens: [
      { type: "str", value: '"everybody"' },
      { type: "punct", value: "." },
      { type: "fn", value: "tryna.be" },
      { type: "punct", value: "(" },
      { type: "fn", value: "a.billionaire" },
      { type: "punct", value: ");" }
    ],
    ovals: [],
    wavies: ["billionaire"],
    pulse: false,
    zoomStart: 1.5,
    zoomEnd: 1.98,
    panTrack: 0.78,
    status: "> everybody.tryna(be: billionaire)",
    ac: ['"billionaire"', '"everybody"']
  },
  {
    time: 25.6,
    duration: 1.9,
    text: 'but(every.time, I.look(at(you), I.just("dont", care)));',
    tokens: [
      { type: "kw", value: "but" },
      { type: "punct", value: "(" },
      { type: "fn", value: "every.time" },
      { type: "punct", value: ", " },
      { type: "fn", value: "I.look" },
      { type: "punct", value: "(" },
      { type: "fn", value: "at" },
      { type: "punct", value: "(" },
      { type: "fn", value: "you" },
      { type: "punct", value: "), " },
      { type: "fn", value: "I.just" },
      { type: "punct", value: "(" },
      { type: "str", value: '"dont"' },
      { type: "punct", value: ", " },
      { type: "fn", value: "care" },
      { type: "punct", value: ")));" }
    ],
    ovals: ["you"],
    wavies: ["care"],
    pulse: false,
    zoomStart: 1.54,
    zoomEnd: 2.05,
    panTrack: 0.82,
    status: "> look(you) -> care = 0 // just dont",
    ac: ['"dont"', '"don\'t"']
  },
  {
    time: 28.25,
    duration: 1.3,
    text: 'cuz all.I.wanna.be("yeah");',
    tokens: [
      { type: "kw", value: "cuz " },
      { type: "fn", value: "all.I.wanna." },
      { type: "kw", value: "be" },
      { type: "punct", value: "(" },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: ");" }
    ],
    ovals: ["be"],
    wavies: [],
    pulse: true,
    zoomStart: 1.58,
    zoomEnd: 2.08,
    panTrack: 0.75,
    status: "> all.I.wanna.be -> yeah",
    ac: ['"yeah"', '"wanna"']
  },
  {
    time: 29.9,
    duration: 1.4,
    text: 'all.I.ever.wanna.be("yeah", "yeah");',
    tokens: [
      { type: "fn", value: "all.I.ever.wanna." },
      { type: "kw", value: "be" },
      { type: "punct", value: "(" },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: ", " },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: ");" }
    ],
    ovals: ["be"],
    wavies: [],
    pulse: false,
    zoomStart: 1.62,
    zoomEnd: 2.12,
    panTrack: 0.8,
    status: "> all.I.ever.wanna.be -> yeah, yeah",
    ac: ['"yeah"', '"ever"']
  },
  {
    time: 31.65,
    duration: 1.45,
    text: 'is.somebody.to("you");',
    tokens: [
      { type: "fn", value: "is.somebody.to" },
      { type: "punct", value: "(" },
      { type: "str", value: '"you"' },
      { type: "punct", value: ");" }
    ],
    ovals: ["you"],
    wavies: [],
    pulse: true,
    zoomStart: 1.66,
    zoomEnd: 2.18,
    panTrack: 0.72,
    status: "> somebody.to(you) = true // you!",
    ac: ['"you"', '"somebody"']
  }
];

const STEPS = RAW_STEPS.map((s) => ({
  ...s,
  time: Math.max(0, s.time + AUDIO_OFFSET)
}));

const linesList = document.getElementById("linesList");
const cameraRig = document.getElementById("cameraRig");
const statusMsg = document.getElementById("statusMsg");
const stepBadge = document.getElementById("stepBadge");
const acBox = document.getElementById("acBox");
const acFirst = document.getElementById("acFirst");
const acSecond = document.getElementById("acSecond");
const audioEl = document.getElementById("bgMusic");
const playBtn = document.getElementById("playBtn");
const restartBtn = document.getElementById("restartBtn");
const timeBadge = document.getElementById("timeBadge");

let rows = [];
let activeIdx = -1;
let currentChars = 0;
let typeTimeout = null;
let clock = 0;
let playing = false;
let prevNow = performance.now();

const cam = { x: 0, y: 0, scale: 1.45 };
const goal = { x: 0, y: 0, scale: 1.45 };

function triggerGentlePulse() {
  cameraRig.classList.remove("gentle-pulse");
  void cameraRig.offsetWidth;
  cameraRig.classList.add("gentle-pulse");
}

function buildRows() {
  linesList.innerHTML = "";
  rows = STEPS.map((step, i) => {
    const el = document.createElement("div");
    el.className = "line-row dimmed";

    const num = document.createElement("span");
    num.className = "line-num";
    num.textContent = String(i + 1);

    const textEl = document.createElement("div");
    textEl.className = "line-text";

    el.appendChild(num);
    el.appendChild(textEl);
    linesList.appendChild(el);
    return { el, textEl, step };
  });
}

function makeOvalSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "oval-svg");
  svg.setAttribute("viewBox", "0 0 120 48");
  svg.setAttribute("preserveAspectRatio", "none");
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M 10 24 C 12 7, 108 6, 110 24 C 112 42, 14 42, 12 23");
  svg.appendChild(p);
  return svg;
}

function decorateChunk(chunk, step, done) {
  const frag = document.createDocumentFragment();
  const specials = [...new Set([...(step.ovals || []), ...(step.wavies || [])])].filter(Boolean);
  if (!specials.length) {
    frag.appendChild(document.createTextNode(chunk));
    return frag;
  }

  const escaped = specials.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = chunk.split(re);

  for (const part of parts) {
    if (!part) continue;
    const isOval = (step.ovals || []).includes(part);
    const isWavy = (step.wavies || []).includes(part);

    if (isOval) {
      const wrap = document.createElement("span");
      wrap.className = "oval-wrap";
      wrap.textContent = part;
      if (isWavy) wrap.classList.add("wavy-err");
      if (done) wrap.appendChild(makeOvalSvg());
      frag.appendChild(wrap);
    } else if (isWavy) {
      const wSpan = document.createElement("span");
      wSpan.className = "wavy-err";
      wSpan.textContent = part;
      frag.appendChild(wSpan);
    } else {
      frag.appendChild(document.createTextNode(part));
    }
  }
  return frag;
}

function computeCameraGoal(stepIdx, charCount, totalLen) {
  const item = rows[stepIdx];
  const step = STEPS[stepIdx];
  if (!item || !step) return;

  const stageW = window.innerWidth;
  const stageH = window.innerHeight;
  const progress = totalLen > 0 ? Math.min(1, charCount / totalLen) : 0;

  const zoom = step.zoomStart + (step.zoomEnd - step.zoomStart) * progress;
  const rowHeight = 58;
  const rowCenterLocal = 124 + stepIdx * rowHeight + 22;

  const caretEl = item.textEl.querySelector(".caret");
  const caretOffset = caretEl ? caretEl.offsetLeft : charCount * 13.5;

  const focusX = 72 + caretOffset * (step.panTrack || 0.75);
  const targetScreenX = Math.min(stageW * 0.42, Math.max(160, stageW * 0.28));
  const targetScreenY = stageH * 0.46;

  goal.scale = zoom;
  goal.x = targetScreenX - focusX * zoom;
  goal.y = targetScreenY - rowCenterLocal * zoom;

  // Popup autocomplete diletakkan stabil di bawah baris aktif agar tidak ikut bergetar
  if (!acBox.classList.contains("hidden")) {
    const popupX = Math.max(32, Math.min(stageW * 0.46, 36 + caretOffset));
    const popupY = stepIdx * rowHeight + 44;
    acBox.style.transform = `translate3d(${popupX}px, ${popupY}px, 0)`;
  }
}

function renderChars(stepIdx, count) {
  const { textEl, step } = rows[stepIdx];
  textEl.innerHTML = "";

  let left = count;
  for (const tok of step.tokens) {
    if (left <= 0) break;
    const part = tok.value.slice(0, left);
    const full = part.length === tok.value.length;
    left -= part.length;

    const span = document.createElement("span");
    span.className = `tok-${tok.type}`;
    span.appendChild(decorateChunk(part, step, full));
    textEl.appendChild(span);
  }

  if (count <= step.text.length) {
    const caret = document.createElement("span");
    caret.className = "caret";
    textEl.appendChild(caret);
  }

  computeCameraGoal(stepIdx, count, step.text.length);
}

function getCharDelay(step, idx) {
  const len = Math.max(1, step.text.length);
  const ms = ((step.duration || 1.6) * 1000) / len;
  const ch = step.text[idx - 1] || "";
  if (ch === " " || ch === ",") return Math.max(34, ms * 1.48);
  if (ch === "." || ch === ";") return Math.max(42, ms * 1.65);
  return Math.max(22, Math.min(100, ms * (0.86 + Math.random() * 0.28)));
}

function runStep(idx) {
  if (idx === activeIdx || idx < 0 || idx >= STEPS.length) return;
  activeIdx = idx;
  clearTimeout(typeTimeout);

  rows.forEach((r, i) => {
    r.el.classList.toggle("active", i === idx);
    r.el.classList.toggle("dimmed", i !== idx);
  });

  const step = STEPS[idx];
  if (step.pulse) {
    triggerGentlePulse();
  }

  statusMsg.textContent = step.status;
  stepBadge.textContent = String(idx + 1);

  if (step.ac && step.ac.length >= 2) {
    acFirst.textContent = step.ac[0];
    acSecond.textContent = step.ac[1];
    acBox.classList.remove("hidden");
  } else {
    acBox.classList.add("hidden");
  }

  currentChars = 1;
  renderChars(idx, currentChars);

  const nextChar = () => {
    if (activeIdx !== idx) return;
    currentChars += 1;
    renderChars(idx, currentChars);

    if (currentChars < step.text.length) {
      typeTimeout = setTimeout(nextChar, getCharDelay(step, currentChars));
    } else {
      setTimeout(() => {
        if (activeIdx === idx) acBox.classList.add("hidden");
      }, 650);
    }
  };

  typeTimeout = setTimeout(nextChar, getCharDelay(step, currentChars));
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function resetStage() {
  clearTimeout(typeTimeout);
  activeIdx = -1;
  currentChars = 0;
  clock = 0;
  acBox.classList.add("hidden");
  buildRows();
  runStep(0);
}

playBtn.addEventListener("click", async () => {
  if (!playing) {
    playing = true;
    playBtn.textContent = "⏸ Jeda";
    try {
      await audioEl.play();
    } catch {
      statusMsg.textContent = "visual sync aktif (pastikan lagu1.mp3 ada di folder)";
    }
  } else {
    playing = false;
    playBtn.textContent = "▶ Lanjut";
    audioEl.pause();
    clearTimeout(typeTimeout);
  }
});

restartBtn.addEventListener("click", async () => {
  audioEl.currentTime = 0;
  resetStage();
  playing = true;
  playBtn.textContent = "⏸ Jeda";
  try {
    await audioEl.play();
  } catch {}
});

function tick(now) {
  const dt = Math.min(0.05, (now - prevNow) / 1000);
  prevNow = now;

  // Glide halus berkelanjutan agar peralihan kamera mulus tanpa patah atau gempa
  const smooth = 1 - Math.exp(-5.2 * dt);
  cam.x += (goal.x - cam.x) * smooth;
  cam.y += (goal.y - cam.y) * smooth;
  cam.scale += (goal.scale - cam.scale) * smooth;

  cameraRig.style.transform =
    `translate3d(${cam.x.toFixed(1)}px, ${cam.y.toFixed(1)}px, 0) scale(${cam.scale.toFixed(4)})`;

  if (!audioEl.paused && audioEl.currentTime > 0) {
    clock = audioEl.currentTime;
  } else if (playing) {
    clock += dt;
  } else {
    clock += dt * 0.9;
  }

  timeBadge.textContent = fmtTime(clock);

  let desired = 0;
  for (let i = 0; i < STEPS.length; i++) {
    if (clock >= STEPS[i].time) desired = i;
  }
  if (desired !== activeIdx) runStep(desired);

  requestAnimationFrame(tick);
}

buildRows();
runStep(0);
requestAnimationFrame(tick);
