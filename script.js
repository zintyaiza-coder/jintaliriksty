// ==========================================
// 1. GALAKSI, BINTANG & METEOR
// ==========================================
const canvas = document.getElementById("galaxyCanvas");
const ctx = canvas.getContext("2d");
const beatFlash = document.getElementById("beatFlash");

let w = 0;
let h = 0;
let dpr = 1;
let stars = [];
let meteors = [];
let energy = 0;

function resize() {
  const stage = document.getElementById("app");
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = stage.clientWidth;
  h = stage.clientHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function makeStars() {
  resize();
  const total = Math.floor((w * h) / 4800);
  stars = Array.from({ length: Math.max(130, total) }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2 + 0.45,
    vy: Math.random() * 0.22 + 0.05,
    phase: Math.random() * Math.PI * 2,
    twinkle: Math.random() * 0.04 + 0.015,
    hue: [190, 225, 265, 310, 175][Math.floor(Math.random() * 5)],
    cross: Math.random() > 0.84
  }));
}

function makeMeteor() {
  meteors.push({
    x: Math.random() * w * 0.85,
    y: Math.random() * h * 0.35,
    vx: 4.8 + Math.random() * 4,
    vy: 2.5 + Math.random() * 2.4,
    alpha: 1,
    fade: 0.02 + Math.random() * 0.014
  });
}

function drawCross(x, y, size, alpha, hue) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = `hsla(${hue}, 95%, 85%, 1)`;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(-size * 2.5, 0);
  ctx.lineTo(size * 2.5, 0);
  ctx.moveTo(0, -size * 2.5);
  ctx.lineTo(0, size * 2.5);
  ctx.stroke();
  ctx.restore();
}

function hitBeat(power = 0.75) {
  energy = Math.max(energy, power);
  beatFlash.classList.add("hit");
  setTimeout(() => beatFlash.classList.remove("hit"), 180);
}

function loopGalaxy() {
  ctx.clearRect(0, 0, w, h);

  const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 16, w * 0.5, h * 0.45, Math.max(w, h) * 0.6);
  grad.addColorStop(0, `rgba(139, 92, 246, ${0.14 + energy * 0.14})`);
  grad.addColorStop(0.5, `rgba(34, 211, 238, ${0.07 + energy * 0.08})`);
  grad.addColorStop(1, "rgba(4, 5, 18, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  for (const s of stars) {
    s.y += s.vy * (1 + energy * 1.5);
    if (s.y > h + 10) {
      s.y = -10;
      s.x = Math.random() * w;
    }
    s.phase += s.twinkle;
    const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
    if (s.cross) {
      drawCross(s.x, s.y, s.r * 1.35, a * 0.85, s.hue);
    } else {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * (1 + energy * 0.25), 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${s.hue}, 92%, 85%, ${a})`;
      ctx.fill();
    }
  }

  if (Math.random() < 0.015) makeMeteor();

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
    const tail = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 8, m.y - m.vy * 8);
    tail.addColorStop(0, "#ffffff");
    tail.addColorStop(0.45, "#67e8f9");
    tail.addColorStop(1, "rgba(168, 85, 247, 0)");
    ctx.strokeStyle = tail;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(m.x, m.y);
    ctx.lineTo(m.x - m.vx * 8, m.y - m.vy * 8);
    ctx.stroke();
    ctx.restore();
  }

  energy *= 0.91;
  requestAnimationFrame(loopGalaxy);
}

window.addEventListener("resize", makeStars);
makeStars();
loopGalaxy();

// ==========================================
// 2. LIRIK, TEMPO & EFEK ZOOM KAMERA ALA REFERENSI
// ==========================================
const STEPS = [
  {
    time: 0.9,
    duration: 1.8,
    text: "// Look at me now, I'm falling",
    tokens: [{ type: "comment", value: "// Look at me now, I'm falling" }],
    ovals: ["me"],
    wavies: [],
    shake: "light",
    zoomStart: 1.38,
    zoomEnd: 1.62,
    panTrack: 0.65,
    status: 'status: "falling" // look.at(me, now)',
    ac: ['"me"', '"now"']
  },
  {
    time: 3.6,
    duration: 2.2,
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
    shake: "light",
    zoomStart: 1.45,
    zoomEnd: 1.72,
    panTrack: 0.72,
    status: "speech.stutter = true // cant.even(talk)",
    ac: ['"cant"', '"can\'t"']
  },
  {
    time: 6.8,
    duration: 2.0,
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
    shake: "heavy",
    zoomStart: 1.52,
    zoomEnd: 1.78,
    panTrack: 0.75,
    status: 'ground.shake("on") // keeps.shaking()',
    ac: ['"on"', '"shaking"']
  },
  {
    time: 9.2,
    duration: 1.6,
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
    shake: "heavy",
    zoomStart: 1.48,
    zoomEnd: 1.68,
    panTrack: 0.62,
    status: "> oh(); oh(); oh(); -> now()",
    ac: ['"oh"', '"now"']
  },
  {
    time: 11.8,
    duration: 1.4,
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
    shake: "heavy",
    zoomStart: 1.56,
    zoomEnd: 1.82,
    panTrack: 0.7,
    status: 'wish.set("somebody to you") // chorus',
    ac: ['"yeah"', '"wanna.be"']
  },
  {
    time: 13.4,
    duration: 1.6,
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
    shake: "heavy",
    zoomStart: 1.58,
    zoomEnd: 1.84,
    panTrack: 0.74,
    status: 'wish.confirm("yeah", "yeah") // chorus',
    ac: ['"yeah"', '"ever"']
  },
  {
    time: 15.3,
    duration: 1.5,
    text: 'is.somebody.to("you");',
    tokens: [
      { type: "fn", value: "is.somebody.to" },
      { type: "punct", value: "(" },
      { type: "str", value: '"you"' },
      { type: "punct", value: ");" }
    ],
    ovals: ["you"],
    wavies: [],
    shake: "heavy",
    zoomStart: 1.6,
    zoomEnd: 1.86,
    panTrack: 0.68,
    status: "> is(somebody).to(you) // ?",
    ac: ['"somebody"', '"you"']
  },
  {
    time: 17.2,
    duration: 1.9,
    text: "// All I wanna be, yeah, all I ever wanna be",
    tokens: [{ type: "comment", value: "// All I wanna be, yeah, all I ever wanna be" }],
    ovals: ["be", "yeah"],
    wavies: [],
    shake: "heavy",
    zoomStart: 1.44,
    zoomEnd: 1.68,
    panTrack: 0.75,
    status: "> repeat: all.I.wanna.be // yeah",
    ac: ['"yeah"', '"wanna"']
  },
  {
    time: 19.6,
    duration: 1.8,
    text: '// yeah, yeah — is somebody to "you"',
    tokens: [{ type: "comment", value: '// yeah, yeah — is somebody to "you"' }],
    ovals: ["you"],
    wavies: [],
    shake: "heavy",
    zoomStart: 1.52,
    zoomEnd: 1.76,
    panTrack: 0.7,
    status: "> is(somebody).to(you) // hope++",
    ac: ['"you"', '"somebody"']
  },
  {
    time: 23.0,
    duration: 1.9,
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
    shake: "light",
    zoomStart: 1.46,
    zoomEnd: 1.7,
    panTrack: 0.72,
    status: "> everybody.tryna(be: billionaire)",
    ac: ['"billionaire"', '"everybody"']
  },
  {
    time: 25.8,
    duration: 2.0,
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
    shake: "light",
    zoomStart: 1.5,
    zoomEnd: 1.76,
    panTrack: 0.76,
    status: "> look(you) -> care = 0 // just dont",
    ac: ['"dont"', '"don\'t"']
  },
  {
    time: 28.4,
    duration: 1.4,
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
    shake: "heavy",
    zoomStart: 1.54,
    zoomEnd: 1.78,
    panTrack: 0.68,
    status: "> all.I.wanna.be -> yeah",
    ac: ['"yeah"', '"wanna"']
  },
  {
    time: 30.1,
    duration: 1.5,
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
    shake: "heavy",
    zoomStart: 1.58,
    zoomEnd: 1.82,
    panTrack: 0.74,
    status: "> all.I.ever.wanna.be -> yeah, yeah",
    ac: ['"yeah"', '"ever"']
  },
  {
    time: 31.8,
    duration: 1.5,
    text: 'is.somebody.to("you");',
    tokens: [
      { type: "fn", value: "is.somebody.to" },
      { type: "punct", value: "(" },
      { type: "str", value: '"you"' },
      { type: "punct", value: ");" }
    ],
    ovals: ["you"],
    wavies: [],
    shake: "heavy",
    zoomStart: 1.62,
    zoomEnd: 1.88,
    panTrack: 0.65,
    status: "> somebody.to(you) = true // you!",
    ac: ['"you"', '"somebody"']
  }
];

const linesList = document.getElementById("linesList");
const cameraRig = document.getElementById("cameraRig");
const statusMsg = document.getElementById("statusMsg");
const stepCounter = document.getElementById("stepCounter");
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

// Hitung posisi zoom & pan kamera mengikuti kursor seperti di video referensi
function computeCameraGoal(stepIdx, charCount, totalLen) {
  const item = rows[stepIdx];
  const step = STEPS[stepIdx];
  if (!item || !step) return;

  const stageW = window.innerWidth;
  const stageH = window.innerHeight;
  const progress = totalLen > 0 ? Math.min(1, charCount / totalLen) : 0;

  // Zoom perlahan membesar dari zoomStart ke zoomEnd saat baris berjalan
  const zoom = step.zoomStart + (step.zoomEnd - step.zoomStart) * progress;

  const rowHeight = 58; // 44px + 14px gap
  const rowCenterLocal = 124 + stepIdx * rowHeight + 22;

  const caretEl = item.textEl.querySelector(".caret");
  const caretOffset = caretEl ? caretEl.offsetLeft : charCount * 13;

  // Geser horizontal & vertikal lembut sehingga kursor/kata aktif selalu berada di area pandang
  const focusX = 76 + caretOffset * (step.panTrack || 0.7);
  const targetScreenX = Math.min(stageW * 0.42, Math.max(150, stageW * 0.28));
  const targetScreenY = stageH * 0.46;

  goal.scale = zoom;
  goal.x = targetScreenX - focusX * zoom;
  goal.y = targetScreenY - rowCenterLocal * zoom;

  if (!acBox.classList.contains("hidden")) {
    const popupX = Math.max(32, Math.min(stageW * 0.45, 36 + caretOffset));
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
  if (ch === " " || ch === ",") return Math.max(30, ms * 1.4);
  if (ch === "." || ch === ";") return Math.max(38, ms * 1.6);
  return Math.max(20, Math.min(95, ms * (0.85 + Math.random() * 0.3)));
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

  cameraRig.classList.remove("shake-light", "shake-heavy");
  void cameraRig.offsetWidth;
  if (step.shake === "heavy") {
    cameraRig.classList.add("shake-heavy");
    hitBeat(0.95);
  } else if (step.shake === "light") {
    cameraRig.classList.add("shake-light");
    hitBeat(0.55);
  }

  statusMsg.textContent = step.status;
  stepCounter.textContent = String(idx + 1);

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
    if (currentChars % 10 === 0) hitBeat(0.24);

    if (currentChars < step.text.length) {
      typeTimeout = setTimeout(nextChar, getCharDelay(step, currentChars));
    } else {
      setTimeout(() => {
        if (activeIdx === idx) acBox.classList.add("hidden");
      }, 600);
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

  // Interpolasi halus berkelanjutan agar zoom & pan kamera mengalir mulus tanpa patah
  const smooth = 1 - Math.exp(-6.2 * dt);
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
