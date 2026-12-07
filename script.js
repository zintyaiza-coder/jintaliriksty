// ==========================================
// 1. GALAKSI PENUH LAYAR, BINTANG, METEOR & BEAT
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
  const count = Math.floor((width * height) / 4800);
  stars = Array.from({ length: Math.max(130, count) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.1 + 0.45,
    speedY: Math.random() * 0.24 + 0.05,
    phase: Math.random() * Math.PI * 2,
    speedTwinkle: Math.random() * 0.04 + 0.015,
    hue: [190, 220, 265, 310, 175][Math.floor(Math.random() * 5)],
    sparkle: Math.random() > 0.85
  }));
}

function spawnMeteor() {
  meteors.push({
    x: Math.random() * width * 0.85,
    y: Math.random() * height * 0.35,
    vx: 5 + Math.random() * 4.2,
    vy: 2.6 + Math.random() * 2.5,
    alpha: 1,
    fade: 0.02 + Math.random() * 0.014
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

  const cx = width * 0.5;
  const cy = height * 0.45;
  const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.max(width, height) * 0.6);
  grad.addColorStop(0, `rgba(139, 92, 246, ${0.13 + beatEnergy * 0.13})`);
  grad.addColorStop(0.5, `rgba(34, 211, 238, ${0.06 + beatEnergy * 0.07})`);
  grad.addColorStop(1, "rgba(3, 4, 13, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  for (const s of stars) {
    s.y += s.speedY * (1 + beatEnergy * 1.5);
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

  if (Math.random() < 0.015) {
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
// 2. NASKAH LIRIK RAPI (PROPORSIONAL & TIDAK TERPOTONG)
// ==========================================
const LYRIC_STEPS = [
  {
    time: 0.9,
    typingSpeed: 44,
    text: "// Look at me now, I'm falling",
    tokens: [{ type: "comment", value: "// Look at me now, I'm falling" }],
    rings: ["me"],
    wavies: [],
    shake: "light",
    zoom: 1.04,
    tilt: { rx: 2.2, ry: -3.2, rz: -0.45 },
    status: 'status: "falling" // look.at(me, now)',
    ac: ['"me"', '"now"']
  },
  {
    time: 3.6,
    typingSpeed: 38,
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
    zoom: 1.07,
    tilt: { rx: 1.5, ry: 3.4, rz: 0.5 },
    status: "speech.stutter = true // cant.even(talk)",
    ac: ['"cant"', '"can\'t"']
  },
  {
    time: 6.8,
    typingSpeed: 40,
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
    zoom: 1.09,
    tilt: { rx: -1.8, ry: -3.0, rz: -0.6 },
    status: 'ground.shake("on") // keeps.shaking()',
    ac: ['"on"', '"shaking"']
  },
  {
    time: 9.2,
    typingSpeed: 44,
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
    zoom: 1.11,
    tilt: { rx: 2.0, ry: 2.8, rz: 0.55 },
    status: "> oh(); oh(); oh(); -> now()",
    ac: ['"oh"', '"now"']
  },
  {
    time: 11.8,
    typingSpeed: 36,
    text: 'all.I.wanna.be("yeah");',
    tokens: [
      { type: "fn", value: "all.I.wanna." },
      { type: "kw", value: "be" },
      { type: "punct", value: "(" },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: ");" }
    ],
    rings: ["be", "yeah"],
    wavies: [],
    shake: "heavy",
    zoom: 1.12,
    tilt: { rx: -2.0, ry: -3.5, rz: -0.7 },
    status: 'wish.set("somebody to you") // chorus',
    ac: ['"yeah"', '"wanna.be"']
  },
  {
    time: 13.4,
    typingSpeed: 36,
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
    rings: ["be"],
    wavies: [],
    shake: "heavy",
    zoom: 1.13,
    tilt: { rx: 1.8, ry: 3.6, rz: 0.65 },
    status: 'wish.confirm("yeah", "yeah") // chorus',
    ac: ['"yeah"', '"ever"']
  },
  {
    time: 15.3,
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
    zoom: 1.15,
    tilt: { rx: -1.5, ry: -2.8, rz: -0.5 },
    status: "> is(somebody).to(you) // ?",
    ac: ['"somebody"', '"you"']
  },
  {
    time: 17.2,
    typingSpeed: 34,
    text: "// All I wanna be, yeah, all I ever wanna be",
    tokens: [{ type: "comment", value: "// All I wanna be, yeah, all I ever wanna be" }],
    rings: ["be", "yeah"],
    wavies: [],
    shake: "heavy",
    zoom: 1.1,
    tilt: { rx: 2.1, ry: 3.1, rz: 0.5 },
    status: "> repeat: all.I.wanna.be // yeah",
    ac: ['"yeah"', '"wanna"']
  },
  {
    time: 19.6,
    typingSpeed: 38,
    text: '// yeah, yeah — is somebody to "you"',
    tokens: [{ type: "comment", value: '// yeah, yeah — is somebody to "you"' }],
    rings: ["you"],
    wavies: [],
    shake: "heavy",
    zoom: 1.14,
    tilt: { rx: -1.9, ry: -3.2, rz: -0.6 },
    status: "> is(somebody).to(you) // hope++",
    ac: ['"you"', '"somebody"']
  },
  {
    time: 23.0,
    typingSpeed: 38,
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
    zoom: 1.08,
    tilt: { rx: 1.6, ry: 3.0, rz: 0.45 },
    status: "> everybody.tryna(be: billionaire)",
    ac: ['"billionaire"', '"everybody"']
  },
  {
    time: 25.8,
    typingSpeed: 34,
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
    zoom: 1.1,
    tilt: { rx: -1.7, ry: -2.9, rz: -0.5 },
    status: "> look(you) -> care = 0 // just dont",
    ac: ['"dont"', '"don\'t"']
  },
  {
    time: 28.4,
    typingSpeed: 35,
    text: 'cuz all.I.wanna.be("yeah");',
    tokens: [
      { type: "kw", value: "cuz " },
      { type: "fn", value: "all.I.wanna." },
      { type: "kw", value: "be" },
      { type: "punct", value: "(" },
      { type: "str", value: '"yeah"' },
      { type: "punct", value: ");" }
    ],
    rings: ["be"],
    wavies: [],
    shake: "heavy",
    zoom: 1.12,
    tilt: { rx: 2.0, ry: 3.3, rz: 0.6 },
    status: "> all.I.wanna.be -> yeah",
    ac: ['"yeah"', '"wanna"']
  },
  {
    time: 30.1,
    typingSpeed: 35,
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
    rings: ["be"],
    wavies: [],
    shake: "heavy",
    zoom: 1.14,
    tilt: { rx: -1.8, ry: -3.4, rz: -0.6 },
    status: "> all.I.ever.wanna.be -> yeah, yeah",
    ac: ['"yeah"', '"ever"']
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
    zoom: 1.16,
    tilt: { rx: 1.4, ry: 2.4, rz: 0.4 },
    status: "> somebody.to(you) = true // you!",
    ac: ['"you"', '"somebody"']
  }
];

const linesContainer = document.getElementById("linesContainer");
const codeViewport = document.getElementById("codeViewport");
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

// Variabel Kamera Spring-Smoothing (Mengikuti Kursor & Baris Aktif Secara Halus)
const camCurrent = { x: 0, y: 0, scale: 1, rx: 0, ry: 0, rz: 0, scrollY: 0 };
const camTarget = { x: 0, y: 0, scale: 1, rx: 0, ry: 0, rz: 0, scrollY: 0 };

function buildLines() {
  linesContainer.innerHTML = "";
  lineElements = LYRIC_STEPS.map((step, idx) => {
    const row = document.createElement("div");
    row.className = "code-line upcoming";

    const num = document.createElement("span");
    num.className = "line-num";
    num.textContent = String(idx + 1).padStart(2, "0");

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

// Hitung target kamera berdasarkan posisi baris aktif + posisi kursor yang sedang mengetik
function updateCameraTargetFromCursor(stepIndex, charCount, totalChars) {
  const item = lineElements[stepIndex];
  const stepData = LYRIC_STEPS[stepIndex];
  if (!item || !stepData) return;

  // 1. Posisikan baris aktif tepat di tengah vertikal viewport (TIDAK PERNAH BABLAS KE ATAS)
  const vpHeight = codeViewport.clientHeight;
  const rowCenter = item.row.offsetTop + item.row.offsetHeight / 2;
  camTarget.scrollY = vpHeight * 0.44 - rowCenter;

  // 2. Kamera pan horizontal mengikuti progres kursor secara lembut (kiri -> kanan)
  const progress = totalChars > 0 ? charCount / totalChars : 0;
  const cursorPanX = (0.5 - progress) * 70; // bergerak halus mengikuti arah ketikan
  camTarget.x = cursorPanX;
  camTarget.y = 0;

  // 3. Zoom & 3D perspective tilt halus ala video referensi
  camTarget.scale = stepData.zoom || 1.08;
  camTarget.rx = stepData.tilt.rx;
  camTarget.ry = stepData.tilt.ry + (progress - 0.5) * 2.2;
  camTarget.rz = stepData.tilt.rz;

  // 4. Posisikan kotak Autocomplete tepat di bawah kursor ketik (bukan diam di tengah)
  const cursorEl = item.content.querySelector(".typing-cursor");
  if (cursorEl && !autocompleteBox.classList.contains("hidden")) {
    const vpRect = codeViewport.getBoundingClientRect();
    const curRect = cursorEl.getBoundingClientRect();
    const relX = Math.max(24, Math.min(vpRect.width - 190, curRect.left - vpRect.left));
    const relY = Math.max(40, Math.min(vpRect.height - 80, curRect.bottom - vpRect.top + 8));
    autocompleteBox.style.transform = `translate3d(${relX}px, ${relY}px, 0)`;
  }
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

  updateCameraTargetFromCursor(stepIndex, charCount, step.text.length);
}

function activateStep(index) {
  if (index === currentStep || index < 0 || index >= LYRIC_STEPS.length) return;
  currentStep = index;
  clearInterval(typingTimer);

  lineElements.forEach((item, idx) => {
    item.row.classList.toggle("active", idx === index);
    item.row.classList.toggle("past", idx < index);
    item.row.classList.toggle("upcoming", idx > index);
  });

  const stepData = LYRIC_STEPS[index];

  // Efek getar (shake) & pulse cahaya
  cameraRig.classList.remove("shake-light", "shake-heavy");
  void cameraRig.offsetWidth;
  if (stepData.shake === "heavy") {
    cameraRig.classList.add("shake-heavy");
    triggerBeatPulse(0.95);
  } else if (stepData.shake === "light") {
    cameraRig.classList.add("shake-light");
    triggerBeatPulse(0.5);
  }

  statusText.textContent = stepData.status;
  stepBadge.textContent = String(index + 1);

  if (stepData.ac && stepData.ac.length >= 2) {
    acPrimary.textContent = stepData.ac[0];
    acSecondary.textContent = stepData.ac[1];
    autocompleteBox.classList.remove("hidden");
  } else {
    autocompleteBox.classList.add("hidden");
  }

  let chars = 1;
  renderLineChars(index, chars);

  typingTimer = setInterval(() => {
    chars += 1;
    renderLineChars(index, chars);

    if (chars % 10 === 0) {
      triggerBeatPulse(0.24);
    }

    if (chars >= stepData.text.length) {
      clearInterval(typingTimer);
      setTimeout(() => {
        if (currentStep === index) {
          autocompleteBox.classList.add("hidden");
        }
      }, 650);
    }
  }, stepData.typingSpeed || 38);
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

// Loop 60fps untuk Kamera Smooth Spring Tracking + Sinkronisasi Waktu
function tick(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;

  // Interpolasi kamera super halus (tidak patah/kepaksa)
  const ease = 1 - Math.exp(-7.5 * dt);
  camCurrent.x += (camTarget.x - camCurrent.x) * ease;
  camCurrent.y += (camTarget.y - camCurrent.y) * ease;
  camCurrent.scale += (camTarget.scale - camCurrent.scale) * ease;
  camCurrent.rx += (camTarget.rx - camCurrent.rx) * ease;
  camCurrent.ry += (camTarget.ry - camCurrent.ry) * ease;
  camCurrent.rz += (camTarget.rz - camCurrent.rz) * ease;
  camCurrent.scrollY += (camTarget.scrollY - camCurrent.scrollY) * (1 - Math.exp(-9 * dt));

  linesContainer.style.transform = `translate3d(0, ${camCurrent.scrollY.toFixed(2)}px, 0)`;
  cameraRig.style.transform =
    `translate3d(${camCurrent.x.toFixed(2)}px, ${camCurrent.y.toFixed(2)}px, 0) ` +
    `scale(${camCurrent.scale.toFixed(4)}) ` +
    `rotateX(${camCurrent.rx.toFixed(2)}deg) ` +
    `rotateY(${camCurrent.ry.toFixed(2)}deg) ` +
    `rotateZ(${camCurrent.rz.toFixed(2)}deg)`;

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
