// ==========================================
// 1. GALAKSI, BINTANG, METEOR & BEAT PULSE
// ==========================================
const canvas = document.getElementById("galaxyCanvas");
const ctx = canvas.getContext("2d");
const warpFlash = document.getElementById("warpFlash");

let width = 0;
let height = 0;
let stars = [];
let meteors = [];
let beatEnergy = 0;

function resizeCanvas() {
  const stage = document.getElementById("app");
  width = canvas.width = stage.clientWidth;
  height = canvas.height = stage.clientHeight;
}

function initGalaxy() {
  resizeCanvas();
  const count = Math.floor((width * height) / 3400);
  stars = Array.from({ length: Math.max(95, count) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2 + 0.45,
    speedY: Math.random() * 0.28 + 0.06,
    phase: Math.random() * Math.PI * 2,
    speedTwinkle: Math.random() * 0.045 + 0.015,
    hue: [190, 220, 265, 310, 175][Math.floor(Math.random() * 5)],
    sparkle: Math.random() > 0.84
  }));
}

function spawnMeteor() {
  meteors.push({
    x: Math.random() * width * 0.85,
    y: Math.random() * height * 0.35,
    vx: 4.5 + Math.random() * 3.8,
    vy: 2.5 + Math.random() * 2.4,
    alpha: 1,
    fade: 0.022 + Math.random() * 0.014
  });
}

function drawSparkle(x, y, size, alpha, hue) {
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

function triggerBeatPulse(intensity = 0.7) {
  beatEnergy = Math.max(beatEnergy, intensity);
  warpFlash.classList.add("beat-hit");
  setTimeout(() => warpFlash.classList.remove("beat-hit"), 190);
}

function renderGalaxy() {
  ctx.clearRect(0, 0, width, height);

  // Pusaran cahaya galaksi di tengah
  const cx = width * 0.5;
  const cy = height * 0.45;
  const grad = ctx.createRadialGradient(cx, cy, 15, cx, cy, Math.max(width, height) * 0.65);
  grad.addColorStop(0, `rgba(139, 92, 246, ${0.14 + beatEnergy * 0.14})`);
  grad.addColorStop(0.5, `rgba(34, 211, 238, ${0.07 + beatEnergy * 0.08})`);
  grad.addColorStop(1, "rgba(4, 5, 16, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  for (const s of stars) {
    s.y += s.speedY * (1 + beatEnergy * 1.6);
    if (s.y > height + 12) {
      s.y = -12;
      s.x = Math.random() * width;
    }
    s.phase += s.speedTwinkle;
    const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));

    if (s.sparkle) {
      drawSparkle(s.x, s.y, s.r * 1.35, alpha * 0.85, s.hue);
    } else {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * (1 + beatEnergy * 0.25), 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${s.hue}, 92%, 85%, ${alpha})`;
      ctx.fill();
    }
  }

  if (Math.random() < 0.013) {
    spawnMeteor();
  }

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

  beatEnergy *= 0.91;
  requestAnimationFrame(renderGalaxy);
}

window.addEventListener("resize", initGalaxy);
initGalaxy();
renderGalaxy();

// ==========================================
// 2. LIRIK & TEMPO SINKRON VIDEO REFERENSI
// ==========================================
const LYRIC_STEPS = [
  {
    time: 0.9,
    typingSpeed: 46,
    text: "// Look at me now, I'm falling",
    tokens: [{ type: "comment", value: "// Look at me now, I'm falling" }],
    rings: ["me"],
    wavies: [],
    shake: "light",
    cam: { scale: 1.05, x: -4, y: 10, rotate: -0.5 },
    status: 'status: "falling" // look.at(me, now)',
    ac: ['"me"', '"now"']
  },
  {
    time: 3.6,
    typingSpeed: 40,
    text: "i.cant(even.talk()), still.stuttering();",
    tokens: [
      { type: "fn", value: "i.cant" },
      { type: "punct", value: "(" },
      { type: "fn", value: "even.talk" },
      { type: "punct", value: "()), " },
      { type: "fn", value: "still.stuttering" },
      { type: "punct", value: "();" }
    ],
    rings: [],
    wavies: ["still.stuttering"],
    shake: "light",
    cam: { scale: 1.1, x: 10, y: -16, rotate: 0.7 },
    status: "speech.stutter = true // cant.even(talk)",
    ac: ['"cant"', '"can\'t"']
  },
  {
    time: 6.8,
    typingSpeed: 42,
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
    rings: ["ground"],
    wavies: [],
    shake: "heavy",
    cam: { scale: 1.13, x: -12, y: -44, rotate: -0.9 },
    status: 'ground.shake("on") // keeps.shaking()',
    ac: ['"on"', '"shaking"']
  },
  {
    time: 9.2,
    typingSpeed: 45,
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
    rings: [],
    wavies: [],
    shake: "heavy",
    cam: { scale: 1.15, x: 8, y: -74, rotate: 0.8 },
    status: "> oh(); oh(); oh(); -> now()",
    ac: ['"oh"', '"now"']
  },
  {
    time: 11.8,
    typingSpeed: 34,
    text: 'all.I.wanna.be("yeah"); all.I.ever.wanna.be("yeah", "yeah");',
    tokens: [
      { type: "fn", value: "all.I.wanna." },
      { type: "kw", value: "be" },
      { type: "punct", value: "(" },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: "); " },
      { type: "fn", value: "all.I.ever.wanna." },
      { type: "kw", value: "be" },
      { type: "punct", value: "(" },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: ", " },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: ");" }
    ],
    rings: ["be", "yeah"],
    wavies: [],
    shake: "heavy",
    cam: { scale: 1.16, x: -14, y: -108, rotate: -1.1 },
    status: 'wish.set("somebody to you") // chorus',
    ac: ['"yeah"', '"wanna.be"']
  },
  {
    time: 15.3,
    typingSpeed: 42,
    text: 'is.somebody.to("you");',
    tokens: [
      { type: "fn", value: "is.somebody.to" },
      { type: "punct", value: "(" },
      { type: "str", value: '"you"' },
      { type: "punct", value: ");" }
    ],
    rings: ["you"],
    wavies: [],
    shake: "heavy",
    cam: { scale: 1.18, x: 12, y: -138, rotate: 1.0 },
    status: "> is(somebody).to(you) // ?",
    ac: ['"somebody"', '"somebody()"']
  },
  {
    time: 17.2,
    typingSpeed: 35,
    text: "// All I wanna be, yeah, all I ever wanna be, yeah, yeah",
    tokens: [{ type: "comment", value: "// All I wanna be, yeah, all I ever wanna be, yeah, yeah" }],
    rings: ["be", "yeah"],
    wavies: [],
    shake: "heavy",
    cam: { scale: 1.14, x: -10, y: -172, rotate: -0.8 },
    status: "> repeat: all.I.wanna.be // yeah, yeah",
    ac: ['"yeah"', '"ever"']
  },
  {
    time: 20.8,
    typingSpeed: 42,
    text: "// Is somebody to you",
    tokens: [{ type: "comment", value: "// Is somebody to you" }],
    rings: ["you"],
    wavies: [],
    shake: "heavy",
    cam: { scale: 1.17, x: 9, y: -206, rotate: 0.9 },
    status: "> is(somebody).to(you) // hope++",
    ac: ['"you"', '"somebody"']
  },
  {
    time: 23.0,
    typingSpeed: 40,
    text: '"everybody".tryna.be(a.billionaire);',
    tokens: [
      { type: "str", value: '"everybody"' },
      { type: "punct", value: "." },
      { type: "fn", value: "tryna.be" },
      { type: "punct", value: "(" },
      { type: "fn", value: "a.billionaire" },
      { type: "punct", value: ");" }
    ],
    rings: [],
    wavies: ["billionaire"],
    shake: "light",
    cam: { scale: 1.12, x: -12, y: -242, rotate: -0.7 },
    status: "> everybody.tryna(be: billionaire)",
    ac: ['"billionaire"', '"everybody"']
  },
  {
    time: 25.8,
    typingSpeed: 36,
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
    rings: ["you"],
    wavies: ["care"],
    shake: "light",
    cam: { scale: 1.15, x: 11, y: -278, rotate: 0.8 },
    status: "> look(you) -> care = 0 // just dont",
    ac: ['"dont"', '"don\'t"']
  },
  {
    time: 28.4,
    typingSpeed: 34,
    text: 'cuz all.I.wanna.be("yeah"); all.I.ever.wanna.be("yeah", "yeah");',
    tokens: [
      { type: "kw", value: "cuz " },
      { type: "fn", value: "all.I.wanna." },
      { type: "kw", value: "be" },
      { type: "punct", value: "(" },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: "); " },
      { type: "fn", value: "all.I.ever.wanna." },
      { type: "kw", value: "be" },
      { type: "punct", value: "(" },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: ", " },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: ");" }
    ],
    rings: ["be"],
    wavies: [],
    shake: "heavy",
    cam: { scale: 1.18, x: -13, y: -314, rotate: -1.0 },
    status: "> all.I.wanna.be -> yeah, yeah",
    ac: ['"yeah"', '"wanna"']
  },
  {
    time: 31.8,
    typingSpeed: 40,
    text: 'is.somebody.to("you");',
    tokens: [
      { type: "fn", value: "is.somebody.to" },
      { type: "punct", value: "(" },
      { type: "str", value: '"you"' },
      { type: "punct", value: ");" }
    ],
    rings: ["you"],
    wavies: [],
    shake: "heavy",
    cam: { scale: 1.2, x: 6, y: -348, rotate: 0.6 },
    status: "> somebody.to(you) = true // you!",
    ac: ['"you"', '"somebody"']
  }
];

const linesContainer = document.getElementById("linesContainer");
const cameraRig = document.getElementById("cameraRig");
const statusText = document.getElementById("statusText");
const stepBadge = document.getElementById("stepBadge");
const autocompleteBox = document.getElementById("autocompleteBox");
const acPrimary = document.getElementById("acPrimary");
const acSecondary = document.getElementById("acSecondary");
const audioEl = document.getElementById("bgMusic");
const playBtn = document.getElementById("playBtn");
const restartBtn = document.getElementById("restartBtn");
const timeBadge = document.getElementById("timeBadge");

let lineElements = [];
let currentStep = -1;
let typingTimer = null;
let clockSec = 0;
let isPlaying = false;
let lastFrame = performance.now();

function buildLines() {
  linesContainer.innerHTML = "";
  lineElements = LYRIC_STEPS.map((step, idx) => {
    const row = document.createElement("div");
    row.className = "code-line inactive";

    const num = document.createElement("span");
    num.className = "line-num";
    num.textContent = String(idx + 1);

    const content = document.createElement("div");
    content.className = "line-content";

    row.appendChild(num);
    row.appendChild(content);
    linesContainer.appendChild(row);
    return { row, content, step };
  });
}

function makeRingSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "ring-svg");
  svg.setAttribute("viewBox", "0 0 120 48");
  svg.setAttribute("preserveAspectRatio", "none");

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M 10 24 C 12 7, 108 6, 110 24 C 112 42, 14 42, 12 23");
  svg.appendChild(path);
  return svg;
}

function renderTextWithDecorations(chunkText, stepData, isComplete) {
  const frag = document.createDocumentFragment();
  const rings = stepData.rings || [];
  const wavies = stepData.wavies || [];

  // Pecah berdasarkan kata yang perlu diberi lingkaran atau wavy underline
  const specials = [...new Set([...rings, ...wavies])].filter(Boolean);
  if (!specials.length) {
    frag.appendChild(document.createTextNode(chunkText));
    return frag;
  }

  const escaped = specials.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = chunkText.split(regex);

  for (const part of parts) {
    if (!part) continue;
    const hasRing = rings.includes(part);
    const hasWavy = wavies.includes(part);

    if (hasRing) {
      const wrap = document.createElement("span");
      wrap.className = "ring-wrap";
      wrap.textContent = part;
      if (hasWavy) wrap.classList.add("wavy-line");
      if (isComplete) wrap.appendChild(makeRingSvg());
      frag.appendChild(wrap);
    } else if (hasWavy) {
      const wSpan = document.createElement("span");
      wSpan.className = "wavy-line";
      wSpan.textContent = part;
      frag.appendChild(wSpan);
    } else {
      frag.appendChild(document.createTextNode(part));
    }
  }

  return frag;
}

function renderLineChars(stepIndex, charCount) {
  const { content, step } = lineElements[stepIndex];
  content.innerHTML = "";

  let left = charCount;
  for (const tok of step.tokens) {
    if (left <= 0) break;
    const slice = tok.value.slice(0, left);
    const fullTok = slice.length === tok.value.length;
    left -= slice.length;

    const tokEl = document.createElement("span");
    tokEl.className = `tok-${tok.type}`;
    tokEl.appendChild(renderTextWithDecorations(slice, step, fullTok));
    content.appendChild(tokEl);
  }

  if (charCount <= step.text.length) {
    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";
    content.appendChild(cursor);
  }
}

function applyStepVisuals(stepData, index) {
  const { cam, shake, status, ac } = stepData;

  cameraRig.style.transform = `scale(${cam.scale}) translate3d(${cam.x}px, ${cam.y}px, 0) rotate(${cam.rotate}deg)`;

  const scrollY = -Math.max(0, index - 1) * 44;
  linesContainer.style.transform = `translate3d(0, ${scrollY}px, 0)`;

  cameraRig.classList.remove("shake-light", "shake-heavy");
  void cameraRig.offsetWidth;

  if (shake === "heavy") {
    cameraRig.classList.add("shake-heavy");
    triggerBeatPulse(0.95);
  } else if (shake === "light") {
    cameraRig.classList.add("shake-light");
    triggerBeatPulse(0.5);
  }

  statusText.textContent = status;
  stepBadge.textContent = String(index + 1);

  if (ac && ac.length >= 2) {
    acPrimary.textContent = ac[0];
    acSecondary.textContent = ac[1];
    autocompleteBox.classList.remove("hidden");
    autocompleteBox.style.top = `${Math.min(260, 88 + index * 32)}px`;
  } else {
    autocompleteBox.classList.add("hidden");
  }
}

function activateStep(index) {
  if (index === currentStep || index < 0 || index >= LYRIC_STEPS.length) return;
  currentStep = index;
  clearInterval(typingTimer);

  lineElements.forEach((item, idx) => {
    item.row.classList.toggle("active", idx === index);
    item.row.classList.toggle("inactive", idx !== index);
  });

  const stepData = LYRIC_STEPS[index];
  applyStepVisuals(stepData, index);

  let chars = 1;
  renderLineChars(index, chars);

  typingTimer = setInterval(() => {
    chars += 1;
    renderLineChars(index, chars);

    if (chars % 10 === 0) {
      triggerBeatPulse(0.26);
    }

    if (chars >= stepData.text.length) {
      clearInterval(typingTimer);
      setTimeout(() => {
        if (currentStep === index) {
          autocompleteBox.classList.add("hidden");
        }
      }, 750);
    }
  }, stepData.typingSpeed || 40);
}

function formatTime(sec) {
  const total = Math.max(0, Math.floor(sec));
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function resetAll() {
  clearInterval(typingTimer);
  currentStep = -1;
  clockSec = 0;
  linesContainer.style.transform = "translate3d(0, 0, 0)";
  cameraRig.style.transform = "scale(1) translate3d(0, 0, 0) rotate(0deg)";
  autocompleteBox.classList.add("hidden");
  buildLines();
  activateStep(0);
}

playBtn.addEventListener("click", async () => {
  if (!isPlaying) {
    isPlaying = true;
    playBtn.textContent = "⏸ Jeda";
    try {
      await audioEl.play();
    } catch {
      statusText.textContent = "visual sync aktif (pastikan lagu1.mp3 ada di folder)";
    }
  } else {
    isPlaying = false;
    playBtn.textContent = "▶ Lanjut";
    audioEl.pause();
    clearInterval(typingTimer);
  }
});

restartBtn.addEventListener("click", async () => {
  audioEl.currentTime = 0;
  resetAll();
  isPlaying = true;
  playBtn.textContent = "⏸ Jeda";
  try {
    await audioEl.play();
  } catch {
    // Abaikan jika file audio belum diputar
  }
});

function tick(now) {
  const dt = (now - lastFrame) / 1000;
  lastFrame = now;

  if (!audioEl.paused && audioEl.currentTime > 0) {
    clockSec = audioEl.currentTime;
  } else if (isPlaying) {
    clockSec += dt;
  } else {
    clockSec += dt * 0.9;
  }

  timeBadge.textContent = formatTime(clockSec);

  let desired = 0;
  for (let i = 0; i < LYRIC_STEPS.length; i++) {
    if (clockSec >= LYRIC_STEPS[i].time) {
      desired = i;
    }
  }

  if (desired !== currentStep) {
    activateStep(desired);
  }

  requestAnimationFrame(tick);
}

buildLines();
activateStep(0);
requestAnimationFrame(tick);
