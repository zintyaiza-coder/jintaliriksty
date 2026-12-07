// ==========================================
// 1. PARTIKEL GALAKSI & METEOR
// ==========================================
const canvas = document.getElementById("galaxyCanvas");
const ctx = canvas.getContext("2d");
const beatFlash = document.getElementById("beatFlash");

let w = 0;
let h = 0;
let stars = [];
let meteors = [];
let energy = 0;

function resize() {
  const stage = document.getElementById("app");
  w = canvas.width = stage.clientWidth;
  h = canvas.height = stage.clientHeight;
}

function makeStars() {
  resize();
  const total = Math.floor((w * h) / 5200);
  stars = Array.from({ length: Math.max(120, total) }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2 + 0.45,
    vy: Math.random() * 0.22 + 0.05,
    phase: Math.random() * Math.PI * 2,
    twinkle: Math.random() * 0.04 + 0.015,
    hue: [190, 225, 265, 310, 175][Math.floor(Math.random() * 5)],
    cross: Math.random() > 0.85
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
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-size * 2.4, 0);
  ctx.lineTo(size * 2.4, 0);
  ctx.moveTo(0, -size * 2.4);
  ctx.lineTo(0, size * 2.4);
  ctx.stroke();
  ctx.restore();
}

function hitBeat(power = 0.7) {
  energy = Math.max(energy, power);
  beatFlash.classList.add("active");
  setTimeout(() => beatFlash.classList.remove("active"), 170);
}

function loopGalaxy() {
  ctx.clearRect(0, 0, w, h);

  const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 16, w * 0.5, h * 0.45, Math.max(w, h) * 0.6);
  grad.addColorStop(0, `rgba(139, 92, 246, ${0.13 + energy * 0.13})`);
  grad.addColorStop(0.5, `rgba(34, 211, 238, ${0.06 + energy * 0.07})`);
  grad.addColorStop(1, "rgba(4, 5, 17, 0)");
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

  if (Math.random() < 0.014) makeMeteor();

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
// 2. NASKAH LIRIK & TEMPO
// ==========================================
const STEPS = [
  {
    time: 0.9,
    speed: 44,
    text: "// Look at me now, I'm falling",
    tokens: [{ type: "comment", value: "// Look at me now, I'm falling" }],
    ovals: ["me"],
    wavies: [],
    shake: "light",
    zoom: 1.42,
    tilt: { rx: 2.2, ry: -2.6, rz: -0.5 },
    status: 'status: "falling" // look.at(me, now)',
    ac: ['"me"', '"now"']
  },
  {
    time: 3.6,
    speed: 38,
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
    zoom: 1.46,
    tilt: { rx: 1.6, ry: 2.8, rz: 0.55 },
    status: "speech.stutter = true // cant.even(talk)",
    ac: ['"cant"', '"can\'t"']
  },
  {
    time: 6.8,
    speed: 40,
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
    zoom: 1.5,
    tilt: { rx: -1.8, ry: -2.6, rz: -0.65 },
    status: 'ground.shake("on") // keeps.shaking()',
    ac: ['"on"', '"shaking"']
  },
  {
    time: 9.2,
    speed: 44,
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
    zoom: 1.54,
    tilt: { rx: 2.0, ry: 2.5, rz: 0.6 },
    status: "> oh(); oh(); oh(); -> now()",
    ac: ['"oh"', '"now"']
  },
  {
    time: 11.8,
    speed: 35,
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
    zoom: 1.56,
    tilt: { rx: -2.0, ry: -3.0, rz: -0.7 },
    status: 'wish.set("somebody to you") // chorus',
    ac: ['"yeah"', '"wanna.be"']
  },
  {
    time: 13.4,
    speed: 35,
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
    zoom: 1.58,
    tilt: { rx: 1.8, ry: 3.1, rz: 0.7 },
    status: 'wish.confirm("yeah", "yeah") // chorus',
    ac: ['"yeah"', '"ever"']
  },
  {
    time: 15.3,
    speed: 40,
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
    zoom: 1.6,
    tilt: { rx: -1.6, ry: -2.5, rz: -0.6 },
    status: "> is(somebody).to(you) // ?",
    ac: ['"somebody"', '"you"']
  },
  {
    time: 17.2,
    speed: 34,
    text: "// All I wanna be, yeah, all I ever wanna be",
    tokens: [{ type: "comment", value: "// All I wanna be, yeah, all I ever wanna be" }],
    ovals: ["be", "yeah"],
    wavies: [],
    shake: "heavy",
    zoom: 1.48,
    tilt: { rx: 2.0, ry: 2.8, rz: 0.6 },
    status: "> repeat: all.I.wanna.be // yeah",
    ac: ['"yeah"', '"wanna"']
  },
  {
    time: 19.6,
    speed: 38,
    text: '// yeah, yeah — is somebody to "you"',
    tokens: [{ type: "comment", value: '// yeah, yeah — is somebody to "you"' }],
    ovals: ["you"],
    wavies: [],
    shake: "heavy",
    zoom: 1.55,
    tilt: { rx: -1.9, ry: -2.9, rz: -0.65 },
    status: "> is(somebody).to(you) // hope++",
    ac: ['"you"', '"somebody"']
  },
  {
    time: 23.0,
    speed: 38,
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
    zoom: 1.46,
    tilt: { rx: 1.6, ry: 2.7, rz: 0.5 },
    status: "> everybody.tryna(be: billionaire)",
    ac: ['"billionaire"', '"everybody"']
  },
  {
    time: 25.8,
    speed: 34,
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
    zoom: 1.5,
    tilt: { rx: -1.7, ry: -2.7, rz: -0.55 },
    status: "> look(you) -> care = 0 // just dont",
    ac: ['"dont"', '"don\'t"']
  },
  {
    time: 28.4,
    speed: 35,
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
    zoom: 1.54,
    tilt: { rx: 2.0, ry: 2.9, rz: 0.65 },
    status: "> all.I.wanna.be -> yeah",
    ac: ['"yeah"', '"wanna"']
  },
  {
    time: 30.1,
    speed: 35,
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
    zoom: 1.58,
    tilt: { rx: -1.8, ry: -3.0, rz: -0.65 },
    status: "> all.I.ever.wanna.be -> yeah, yeah",
    ac: ['"yeah"', '"ever"']
  },
  {
    time: 31.8,
    speed: 40,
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
    zoom: 1.62,
    tilt: { rx: 1.4, ry: 2.2, rz: 0.45 },
    status: "> somebody.to(you) = true // you!",
    ac: ['"you"', '"somebody"']
  }
];

const linesTrack = document.getElementById("linesTrack");
const cameraRig = document.getElementById("cameraRig");
const consoleMsg = document.getElementById("consoleMsg");
const stepNum = document.getElementById("stepNum");
const acPopup = document.getElementById("acPopup");
const acTop = document.getElementById("acTop");
const acBot = document.getElementById("acBot");
const audioEl = document.getElementById("bgMusic");
const playBtn = document.getElementById("playBtn");
const restartBtn = document.getElementById("restartBtn");
const timeReadout = document.getElementById("timeReadout");

let rows = [];
let activeIdx = -1;
let typeTimer = null;
let clock = 0;
let playing = false;
let prevNow = performance.now();

const camNow = { x: 0, y: 0, scale: 1.42, rx: 0, ry: 0, rz: 0 };
const camGoal = { x: 0, y: 0, scale: 1.42, rx: 0, ry: 0, rz: 0 };

function buildRows() {
  linesTrack.innerHTML = "";
  rows = STEPS.map((step, i) => {
    const el = document.createElement("div");
    el.className = "code-row dimmed";

    const idx = document.createElement("span");
    idx.className = "row-idx";
    idx.textContent = String(i + 1);

    const textEl = document.createElement("div");
    textEl.className = "row-text";

    el.appendChild(idx);
    el.appendChild(textEl);
    linesTrack.appendChild(el);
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
      wrap.className = "oval-word";
      wrap.textContent = part;
      if (isWavy) wrap.classList.add("wavy-word");
      if (done) wrap.appendChild(makeOvalSvg());
      frag.appendChild(wrap);
    } else if (isWavy) {
      const wSpan = document.createElement("span");
      wSpan.className = "wavy-word";
      wSpan.textContent = part;
      frag.appendChild(wSpan);
    } else {
      frag.appendChild(document.createTextNode(part));
    }
  }
  return frag;
}

// Frame kamera menjaga awal & bagian aktif lirik selalu terlihat jelas sejak mulai diketik
function trackCloseUpCamera(stepIdx, charCount, totalLen) {
  const item = rows[stepIdx];
  const step = STEPS[stepIdx];
  if (!item || !step) return;

  const stageW = window.innerWidth;
  const stageH = window.innerHeight;
  const zoom = step.zoom || 1.48;

  const rowHeight = 58; // min-height 44px + gap 14px
  const rowCenterLocal = 122 + stepIdx * rowHeight + 22;

  const cursorEl = item.textEl.querySelector(".caret");
  const cursorX = cursorEl ? cursorEl.offsetLeft : Math.min(220, charCount * 12);
  const progress = totalLen > 0 ? charCount / totalLen : 0;

  // Geser X halus mengikuti kursor tapi tetap menahan bagian depan baris agar tidak lari ke luar layar
  const focusX = 95 + cursorX * 0.42;
  const targetScreenX = Math.min(stageW * 0.42, Math.max(150, stageW * 0.24));
  const targetScreenY = stageH * 0.44;

  camGoal.scale = zoom;
  camGoal.x = targetScreenX - focusX * zoom;
  camGoal.y = targetScreenY - rowCenterLocal * zoom;

  camGoal.rx = step.tilt.rx;
  camGoal.ry = step.tilt.ry + (progress - 0.5) * 1.8;
  camGoal.rz = step.tilt.rz;

  if (!acPopup.classList.contains("hidden")) {
    const popupX = Math.max(24, Math.min(360, cursorX + 18));
    const popupY = stepIdx * rowHeight + 44;
    acPopup.style.transform = `translate3d(${popupX}px, ${popupY}px, 0)`;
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

  trackCloseUpCamera(stepIdx, count, step.text.length);
}

function runStep(idx) {
  if (idx === activeIdx || idx < 0 || idx >= STEPS.length) return;
  activeIdx = idx;
  clearInterval(typeTimer);

  rows.forEach((r, i) => {
    r.el.classList.toggle("focused", i === idx);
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
    hitBeat(0.5);
  }

  consoleMsg.textContent = step.status;
  stepNum.textContent = String(idx + 1);

  if (step.ac && step.ac.length >= 2) {
    acTop.textContent = step.ac[0];
    acBot.textContent = step.ac[1];
    acPopup.classList.remove("hidden");
  } else {
    acPopup.classList.add("hidden");
  }

  let chars = 1;
  renderChars(idx, chars);

  // Langsung snap posisi vertikal/horizontal awal baris supaya tidak telat saat baris baru mulai
  camNow.y = camGoal.y;
  camNow.x = camGoal.x;

  typeTimer = setInterval(() => {
    chars += 1;
    renderChars(idx, chars);
    if (chars % 10 === 0) hitBeat(0.24);

    if (chars >= step.text.length) {
      clearInterval(typeTimer);
      setTimeout(() => {
        if (activeIdx === idx) acPopup.classList.add("hidden");
      }, 650);
    }
  }, step.speed || 38);
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function resetStage() {
  clearInterval(typeTimer);
  activeIdx = -1;
  clock = 0;
  acPopup.classList.add("hidden");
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
      consoleMsg.textContent = "visual sync aktif (pastikan lagu1.mp3 ada di folder)";
    }
  } else {
    playing = false;
    playBtn.textContent = "▶ Lanjut";
    audioEl.pause();
    clearInterval(typeTimer);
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

  const k = 1 - Math.exp(-10 * dt);
  camNow.x += (camGoal.x - camNow.x) * k;
  camNow.y += (camGoal.y - camNow.y) * k;
  camNow.scale += (camGoal.scale - camNow.scale) * k;
  camNow.rx += (camGoal.rx - camNow.rx) * k;
  camNow.ry += (camGoal.ry - camNow.ry) * k;
  camNow.rz += (camGoal.rz - camNow.rz) * k;

  cameraRig.style.transform =
    `translate3d(${camNow.x.toFixed(1)}px, ${camNow.y.toFixed(1)}px, 0) ` +
    `scale(${camNow.scale.toFixed(3)}) ` +
    `rotateX(${camNow.rx.toFixed(2)}deg) ` +
    `rotateY(${camNow.ry.toFixed(2)}deg) ` +
    `rotateZ(${camNow.rz.toFixed(2)}deg)`;

  if (!audioEl.paused && audioEl.currentTime > 0) {
    clock = audioEl.currentTime;
  } else if (playing) {
    clock += dt;
  } else {
    clock += dt * 0.9;
  }

  timeReadout.textContent = fmtTime(clock);

  let next = 0;
  for (let i = 0; i < STEPS.length; i++) {
    if (clock >= STEPS[i].time) next = i;
  }
  if (next !== activeIdx) runStep(next);

  requestAnimationFrame(tick);
}

buildRows();
runStep(0);
requestAnimationFrame(tick);
