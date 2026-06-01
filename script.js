/* ============================================================
   PARA TI  ·  javascript
   ============================================================ */

/* =====================================================
   CONFIGURACION  ·  cambia esto y ya
   El nombre que aparece arriba ("Para ...") se toma de aqui:
===================================================== */
const NOMBRE = "Majito, dueña de mi corazon";   // 
/* ===================================================== */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMobile = window.innerWidth < 600;

/* ---- poner el nombre en el encabezado ---- */
document.querySelectorAll(".js-nombre").forEach(el => { el.textContent = NOMBRE; });
document.title = "Para " + NOMBRE;

/* ============================================================
   1) FLORES DECORATIVAS  (hortensias + rosas rositas)
   ============================================================ */
function makeHydrangea() {
  const florets = [[50,50],[50,30],[68,44],[61,66],[39,66],[32,44]];
  let petals = "", centers = "";
  const off = 8, r = 7.5;
  florets.forEach(([cx, cy]) => {
    petals +=
      `<circle cx="${cx}" cy="${cy-off}" r="${r}"/>` +
      `<circle cx="${cx+off}" cy="${cy}" r="${r}"/>` +
      `<circle cx="${cx}" cy="${cy+off}" r="${r}"/>` +
      `<circle cx="${cx-off}" cy="${cy}" r="${r}"/>`;
    centers += `<circle cx="${cx}" cy="${cy}" r="3" fill="#fffafd" opacity=".9"/>`;
  });
  return `<svg viewBox="0 0 100 100" class="fsvg"><g fill="currentColor">${petals}</g>${centers}</svg>`;
}

function makeRose() {
  let s = '<svg viewBox="0 0 100 100" class="fsvg"><g fill="currentColor">';
  for (let i = 0; i < 6; i++) {
    s += `<ellipse cx="50" cy="27" rx="13" ry="20" opacity="0.5" transform="rotate(${i*60} 50 50)"/>`;
  }
  for (let i = 0; i < 6; i++) {
    s += `<ellipse cx="50" cy="34" rx="9.5" ry="14" opacity="0.85" transform="rotate(${i*60+30} 50 50)"/>`;
  }
  s += "</g>";
  s += '<circle cx="50" cy="50" r="8.5" fill="currentColor"/>';
  s += '<circle cx="50" cy="50" r="8.5" fill="#fffafd" opacity="0.16"/>';
  s += "</svg>";
  return s;
}

const decorData = [
  { t:"rosa",      cls:"c-rosa-fuerte", top:"4%",  left:"3%",  size:120, rot:-14, anim:"fa" },
  { t:"hortensia", cls:"c-lila",        top:"3%",  left:"82%", size:150, rot:10,  anim:"fb" },
  { t:"hortensia", cls:"c-rosa",        top:"30%", left:"-3%", size:130, rot:-6,  anim:"fa" },
  { t:"rosa",      cls:"c-rosa",        top:"24%", left:"90%", size:96,  rot:16,  anim:"fb" },
  { t:"rosa",      cls:"c-lila",        top:"52%", left:"86%", size:140, rot:-10, anim:"fa" },
  { t:"hortensia", cls:"c-rosa-fuerte", top:"58%", left:"-4%", size:120, rot:12,  anim:"fb" },
  { t:"hortensia", cls:"c-lila",        top:"80%", left:"84%", size:150, rot:-12, anim:"fa" },
  { t:"rosa",      cls:"c-rosa-fuerte", top:"86%", left:"2%",  size:130, rot:14,  anim:"fb" },
  { t:"rosa",      cls:"c-lila",        top:"94%", left:"70%", size:90,  rot:-8,  anim:"fa" },
  { t:"hortensia", cls:"c-rosa",        top:"96%", left:"22%", size:110, rot:8,   anim:"fb" }
];

const fscale = isMobile ? 0.6 : 1;   // flores mas chicas en celular
const decor = document.getElementById("decor");
decorData.forEach(d => {
  const el = document.createElement("div");
  el.className = `flower ${d.cls} ${reduceMotion ? "" : d.anim}`;
  el.style.top = d.top;
  el.style.left = d.left;
  el.style.width = Math.round(d.size * fscale) + "px";
  el.style.setProperty("--rot", d.rot + "deg");
  el.innerHTML = d.t === "rosa" ? makeRose() : makeHydrangea();
  decor.appendChild(el);
});

/* ============================================================
   2) PETALOS Y CORAZONES (svg helpers)
   ============================================================ */
const COLORS = ["#ff8fbf", "#f56aa6", "#b88de6", "#ffd2e6", "#e7d7fb"];
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

function heartSVG(color) {
  return `<svg viewBox="0 0 32 29" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">
    <path d="M16 29s-13-8.4-13-17.5C3 6.4 6.4 3 10.5 3 13 3 15 4.6 16 6.1 17 4.6 19 3 21.5 3 25.6 3 29 6.4 29 11.5 29 20.6 16 29 16 29z" fill="${color}"/>
  </svg>`;
}
function petalSVG(color) {
  return `<svg viewBox="0 0 20 28" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">
    <path d="M10 0C3 8 0 18 10 28 20 18 17 8 10 0Z" fill="${color}"/>
  </svg>`;
}

/* ---- corazon que flota al tocar la pantalla ---- */
function flyHeart(x, y) {
  const el = document.createElement("div");
  el.className = "fly";
  const size = 18 + Math.random() * 20;
  el.style.width = el.style.height = size + "px";
  el.style.left = x + "px";
  el.style.top = y + "px";
  el.innerHTML = Math.random() > .5 ? heartSVG(pick(COLORS)) : petalSVG(pick(COLORS));
  el.style.animation = `floatUp ${1.1 + Math.random() * .8}s ease-out forwards`;
  document.body.appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}

document.addEventListener("click", e => {
  if (reduceMotion) return;
  flyHeart(e.clientX, e.clientY);
}, { passive: true });

/* ---- explosion de corazones (cuando dice que SI o se rompe el termometro) ---- */
function burst(cx, cy) {
  const n = 26;
  for (let i = 0; i < n; i++) {
    const el = document.createElement("div");
    el.className = "fly";
    const size = 16 + Math.random() * 22;
    el.style.width = el.style.height = size + "px";
    el.style.left = cx + "px";
    el.style.top = cy + "px";
    const ang = Math.random() * Math.PI * 2;
    const dist = 90 + Math.random() * 180;
    el.style.setProperty("--tx", Math.cos(ang) * dist + "px");
    el.style.setProperty("--ty", Math.sin(ang) * dist + "px");
    el.style.setProperty("--r", (Math.random() * 360 - 180) + "deg");
    el.innerHTML = heartSVG(pick(COLORS));
    el.style.animation = `burst ${.9 + Math.random() * .7}s ease-out forwards`;
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}

/* ---- lluvia suave de petalos de fondo ---- */
function spawnFallingPetal() {
  const bg = document.getElementById("petalsBg");
  const el = document.createElement("div");
  el.className = "petal-fall";
  const size = 10 + Math.random() * 16;
  el.style.width = size + "px";
  el.style.height = size * 1.3 + "px";
  el.style.left = Math.random() * 100 + "vw";
  el.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
  el.innerHTML = petalSVG(pick(COLORS));
  el.style.opacity = .8;
  const dur = 8 + Math.random() * 7;
  el.style.animation = `fall ${dur}s linear forwards`;
  bg.appendChild(el);
  setTimeout(() => el.remove(), dur * 1000 + 200);
}
if (!reduceMotion) {
  setInterval(spawnFallingPetal, isMobile ? 1100 : 850);
  for (let i = 0; i < 6; i++) setTimeout(spawnFallingPetal, i * 400);
}

/* ============================================================
   3) HERO  ·  maquina de escribir
   ============================================================ */
const frases = [
  "muchisimo.",
  "mas que al café frío.",
  "sin remedio.",
  "hasta el infinito.",
  "y un poquito más.",
  "exageradamente.",
  "todos los dias."
];
const typerEl = document.getElementById("typer");

if (reduceMotion) {
  typerEl.textContent = frases[0];
} else {
  let fi = 0, ci = 0, borrando = false;
  function typeLoop() {
    const f = frases[fi];
    if (!borrando) {
      typerEl.textContent = f.slice(0, ++ci);
      if (ci === f.length) { borrando = true; return setTimeout(typeLoop, 1500); }
    } else {
      typerEl.textContent = f.slice(0, --ci);
      if (ci === 0) { borrando = false; fi = (fi + 1) % frases.length; }
    }
    setTimeout(typeLoop, borrando ? 45 : 80);
  }
  typeLoop();
}

/* ============================================================
   4) ¿ME AMAS?  ·  boton SI y boton NO escurridizo
   ============================================================ */
const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");
const reveal = document.getElementById("loveReveal");

const noLabels = [
  "No", "¿Segura?", "Piensalo bien", "No insistas",
  "Te va a costar", "El boton corre", "Atrapame", "Jamas",
  "Imposible", "Ya rindete"
];
let noCount = 0;

function dodge(e) {
  if (e) e.preventDefault();
  noCount++;
  btnNo.textContent = noLabels[Math.min(noCount, noLabels.length - 1)];

  const scale = Math.min(1 + noCount * 0.07, 1.55);
  btnSi.style.transform = `scale(${scale})`;

  btnNo.style.position = "fixed";
  btnNo.style.zIndex = "60";
  const bw = btnNo.offsetWidth || 90;
  const bh = btnNo.offsetHeight || 50;
  const maxX = Math.max(16, window.innerWidth - bw - 16);
  const maxY = Math.max(16, window.innerHeight - bh - 16);
  btnNo.style.left = (16 + Math.random() * (maxX - 16)) + "px";
  btnNo.style.top = (16 + Math.random() * (maxY - 16)) + "px";
}
btnNo.addEventListener("mouseover", dodge);
btnNo.addEventListener("touchstart", dodge, { passive: false });
btnNo.addEventListener("click", dodge);

btnSi.addEventListener("click", () => {
  reveal.classList.remove("hidden");
  requestAnimationFrame(() => reveal.classList.add("show"));
  const r = btnSi.getBoundingClientRect();
  if (!reduceMotion) burst(r.left + r.width / 2, r.top + r.height / 2);
  btnSi.textContent = "Lo sabia";
});

/* ============================================================
   5) RAZONES POR LAS QUE TE AMO  (10 en bucle)
   ============================================================ */
const razones = [
  "Porque alegras mis días",
  "Porque tu sonrisa es la más bella del mundo",
  "Porque cuando te concentras haces esos 3 soniditos con tu boca jsjsj",
  "Porque me cocinas y me tratas muy lindo",
  "Porque me vas a dejar a mi casita",
  "Porque la pasamos muy bien juntos",
  "Porque si, no tiene que haber alguna razon en especifico para amarte, solo te amo",
  "Porque eres la mujer mas preciosa del mundo",
  "Porque eres muy tierna",
  "Porque le das sentido a todas las canciones de amor"
];
const reasonText = document.getElementById("reasonText");
const reasonNum = document.getElementById("reasonNum");
const btnReason = document.getElementById("btnReason");

let rIndex = 0;
function nextReason() {
  const frase = razones[rIndex];
  const num = rIndex + 1;
  reasonText.classList.add("swap");
  setTimeout(() => {
    reasonNum.textContent = num;
    reasonText.textContent = frase;
    reasonText.classList.remove("swap");
  }, 220);
  rIndex = (rIndex + 1) % razones.length;   // vuelve a empezar al llegar a 10
}
btnReason.addEventListener("click", nextReason);

/* ============================================================
   6) AMOR-O-METRO  ·  termometro que sube y se rompe
   ============================================================ */
const meterNum = document.getElementById("meterNum");
const meterNote = document.getElementById("meterNote");
const thermo = document.getElementById("thermo");
const thermoFill = document.getElementById("thermoFill");
let meterDone = false;

function runMeter() {
  if (meterDone) return;
  meterDone = true;

  if (reduceMotion) {
    thermoFill.style.height = "100%";
    meterNum.textContent = "INFINITO";
    meterNote.textContent = "se rompio el amor-ometro. claramente jsjsjs.";
    return;
  }

  // el termometro sube
  requestAnimationFrame(() => { thermoFill.style.height = "100%"; });

  const target = 1000000;
  const start = performance.now();
  const dur = 2600;
  function step(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    meterNum.textContent = Math.floor(eased * target).toLocaleString("es-MX") + "\u00B0";
    if (p < 1) {
      requestAnimationFrame(step);
    } else {
      breakThermo();
    }
  }
  requestAnimationFrame(step);
}

function breakThermo() {
  thermo.classList.add("broke");
  meterNum.textContent = "INFINITO";
  meterNote.textContent = "Se rompio el amor-omermometro, era de esperarse.";
  const r = thermo.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + 4);
}

/* ============================================================
   7) CARTITA  (se escribe sola al verla)
   ============================================================ */
const carta =
"Se que no soy experto en palabras bonitas, pero contigo me sale todo a lo que no estoy acostumbrado.\n\n" +
"Gracias por reirte de mis chistes malos, por aguantarme y por hacer que hasta los días aburridos se vuelvan buenos.\n\n" +
"Te adoro, eres mi princesita, mi pastelito, mi solecito. Te amo hoy, ma\u00F1ana y todos los días.\n\n" +
"Te amo. Y no pienso dejar de decirlo.";

const letterEl = document.getElementById("letterText");
let letterDone = false;

function typeLetter() {
  if (letterDone) return;
  letterDone = true;
  if (reduceMotion) { letterEl.textContent = carta; return; }
  let i = 0;
  (function tick() {
    letterEl.textContent = carta.slice(0, i++);
    if (i <= carta.length) setTimeout(tick, 22);
  })();
}

/* ============================================================
   8) ANIMACIONES AL HACER SCROLL
   ============================================================ */
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in");
    if (entry.target.classList.contains("meter-card")) runMeter();
    if (entry.target.classList.contains("letter-card")) typeLetter();
  });
}, { threshold: 0.3 });

document.querySelectorAll(".card").forEach(c => io.observe(c));
