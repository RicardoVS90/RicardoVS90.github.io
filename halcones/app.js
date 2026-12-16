import * as api from "./halcones-api.js";

const AV_LOGO = "/arca/img/logos/aventureros.png";
const CQ_LOGO = "/arca/img/logos/conquistadores.png";
const CLUB_LOGO = "img/logo-club.webp";

const CLUB_DATA = {
  aventureros: {
    id: "aventureros",
    nombre: "Aventureros",
    edades: "6 a 9 años",
    logo: AV_LOGO,
    descripcion:
      "Para los más chicos. Aprenden jugando: historias bíblicas, manualidades, canciones, salidas y especialidades pensadas para su edad. Los padres también participan y acompañan.",
    clases: [
      { edad: 6, nombre: "Abejitas laboriosas" },
      { edad: 7, nombre: "Rayitos de sol" },
      { edad: 8, nombre: "Constructores" },
      { edad: 9, nombre: "Manos ayudadoras" },
    ],
    voto: "Por amor a Jesús, haré siempre lo mejor.",
    ley: "Jesús me ayuda a ser obediente, puro, reverente, bondadoso y colaborador.",
  },
  conquistadores: {
    id: "conquistadores",
    nombre: "Conquistadores",
    edades: "10 a 15 años",
    logo: CQ_LOGO,
    descripcion:
      "Para preadolescentes y adolescentes. Campamentos, caminatas, nudos y vida en la naturaleza, especialidades, marchas, servicio a la comunidad y mucha amistad, siempre con Jesús en el centro.",
    clases: [
      { edad: 10, nombre: "Amigo" },
      { edad: 11, nombre: "Compañero" },
      { edad: 12, nombre: "Explorador" },
      { edad: 13, nombre: "Pionero" },
      { edad: 14, nombre: "Excursionista" },
      { edad: 15, nombre: "Guía" },
    ],
    voto: "Por la gracia de Dios, seré puro, bondadoso y leal; guardaré la Ley del Conquistador; seré siervo de Dios y amigo de la humanidad.",
    ley: "La Ley del Conquistador me ordena: observar la devoción matutina, cumplir fielmente con la parte que me corresponde, cuidar mi cuerpo, tener una conciencia limpia, ser cortés y obediente, andar con reverencia en la casa de Dios, tener una canción en el corazón e ir donde Dios mande.",
    lema: "El amor de Cristo me motiva.",
    blanco: "El mensaje del advenimiento a todo el mundo en mi generación.",
    objetivo: "Salvar del pecado y guiar en el servicio.",
  },
  votoBiblia:
    "Prometo fidelidad a la Biblia, a su mensaje de un Salvador crucificado, resucitado y listo a venir, dador de vida y libertad a los que creen en Él.",
};

const PILARES = [
  { ico: "🙏", titulo: "Espiritual", texto: "Conocer a Dios, la Biblia y vivir sus valores." },
  { ico: "🧠", titulo: "Mental", texto: "Especialidades, habilidades y aprender cosas útiles." },
  { ico: "💪", titulo: "Físico", texto: "Vida al aire libre, ejercicio, salud y buenos hábitos." },
  { ico: "🤝", titulo: "Social", texto: "Amistad, trabajo en equipo y servicio a los demás." },
];

const ACTIVIDADES = [
  { ico: "⛺", titulo: "Campamentos", dorso: "Dormimos en carpa, cocinamos al aire libre y compartimos fogatas, cantos y devociones." },
  { ico: "🥾", titulo: "Caminatas", dorso: "Salimos a recorrer senderos y lugares nuevos, aprendiendo a cuidarnos y a cuidar la naturaleza." },
  { ico: "🏅", titulo: "Especialidades", dorso: "Aprendemos sobre naturaleza, artes, ciencia, salud y oficios, y ganamos insignias por cada una." },
  { ico: "🪢", titulo: "Nudos y amarras", dorso: "Nudos útiles para acampar y para armar construcciones con troncos y sogas." },
  { ico: "🥁", titulo: "Marchas y desfiles", dorso: "Orden cerrado, banda y presentaciones en eventos de la iglesia y de la ciudad." },
  { ico: "🧭", titulo: "Orientación", dorso: "Brújula, mapas y señales para no perdernos nunca en una excursión." },
  { ico: "🎨", titulo: "Manualidades", dorso: "Trabajos con las manos que despiertan la creatividad y el ingenio." },
  { ico: "❤️", titulo: "Servicio", dorso: "Ayudamos a la comunidad: visitas, colectas, limpieza y obras solidarias." },
  { ico: "📖", titulo: "Biblia", dorso: "Historias, versículos y momentos de oración para conocer a Jesús de cerca." },
  { ico: "🎉", titulo: "Investiduras", dorso: "La gran fiesta en la que cada uno recibe su insignia al completar su clase." },
];

const CLASES_POR_EDAD = {
  6: ["aven", "Aventureros", "Abejitas laboriosas", AV_LOGO],
  7: ["aven", "Aventureros", "Rayitos de sol", AV_LOGO],
  8: ["aven", "Aventureros", "Constructores", AV_LOGO],
  9: ["aven", "Aventureros", "Manos ayudadoras", AV_LOGO],
  10: ["conq", "Conquistadores", "Amigo", CQ_LOGO],
  11: ["conq", "Conquistadores", "Compañero", CQ_LOGO],
  12: ["conq", "Conquistadores", "Explorador", CQ_LOGO],
  13: ["conq", "Conquistadores", "Pionero", CQ_LOGO],
  14: ["conq", "Conquistadores", "Excursionista", CQ_LOGO],
  15: ["conq", "Conquistadores", "Guía", CQ_LOGO],
};

const FB_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z"/></svg>`;
const IG_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 3c-2.4 0-2.7 0-3.7.1-3.4.2-5 1.8-5.2 5.2C3 9.3 3 9.6 3 12s0 2.7.1 3.7c.2 3.4 1.8 5 5.2 5.2 1 .1 1.3.1 3.7.1s2.7 0 3.7-.1c3.4-.2 5-1.8 5.2-5.2.1-1 .1-1.3.1-3.7s0-2.7-.1-3.7c-.2-3.4-1.8-5-5.2-5.2C14.7 3 14.4 3 12 3zm0 1.6c2.4 0 2.6 0 3.6.1 2.4.1 3.6 1.3 3.7 3.7.1 1 .1 1.2.1 3.6s0 2.6-.1 3.6c-.1 2.4-1.3 3.6-3.7 3.7-1 .1-1.2.1-3.6.1s-2.6 0-3.6-.1c-2.4-.1-3.6-1.3-3.7-3.7-.1-1-.1-1.2-.1-3.6s0-2.6.1-3.6c.1-2.4 1.3-3.6 3.7-3.7 1-.1 1.2-.1 3.6-.1z"/></svg>`;

const state = {
  ajustes: {
    horario: "Sábados de 16:00 a 18:00",
    whatsapp: "",
    mapa: "",
    facebook_aventureros: "",
    instagram_aventureros: "",
    facebook_conquistadores: "",
    instagram_conquistadores: "",
    aviso: "",
  },
  sesion: null,
  eventoSesion: null,
  panelTab: "albumes",
  albumEditandoId: null,
  galeriaFiltroClub: "",
  galeriaFiltroCategoria: "",
  galeriaBuscar: "",
  galeriaPagina: 0,
  galeriaAlbumes: [],
  galeriaHayMas: false,
  edadSeleccionada: 10,
  countdownTimer: null,
  lastCountdownStr: "",
  cleanupHomeEffects: null,
  revealObserver: null,
  lightbox: {
    medios: [],
    indice: 0,
    touchStartX: 0,
  },
};

const mainEl = document.getElementById("contenido");
const navToggle = document.getElementById("navToggle");
const navDrawer = document.getElementById("navDrawer");
const toastRegion = document.getElementById("toastRegion");

function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

function esc(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showToast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  toastRegion.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

function sanitizeUrl(url) {
  if (!url || typeof url !== "string") return "";
  const trimmed = url.trim();
  if (/^(https?:\/\/|\/|\.\/|\.\.\/)/i.test(trimmed)) return trimmed;
  return "";
}

function getClubLabel(clubId) {
  if (clubId === "ambos") return "Ambos clubes";
  const found = (api.CLUBES || []).find((c) => c.id === clubId);
  if (found) return found.nombre;
  if (clubId === "aventureros") return "Aventureros";
  if (clubId === "conquistadores") return "Conquistadores";
  return clubId || "";
}

function formatFecha(iso) {
  if (!iso) return "";
  const [y, m, d] = String(iso).split("-").map(Number);
  if (!y || !m || !d) return String(iso);
  const meses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return `${d} ${meses[m - 1]} ${y}`;
}

function getCategoriaLabel(catId) {
  if (!catId) return "";
  const found = (api.CATEGORIAS || []).find((c) => c.id === catId);
  return found ? found.nombre : catId;
}

function waveDividerHtml(fillColor = "#f9e4ea", flip = false) {
  return `
    <div class="wave-divider" aria-hidden="true">
      <svg viewBox="0 0 1200 36" preserveAspectRatio="none" ${flip ? 'style="transform:scaleY(-1)"' : ""}>
        <path d="M0,18 C200,36 400,0 600,18 C800,36 1000,0 1200,18 L1200,36 L0,36 Z" fill="${fillColor}" />
      </svg>
    </div>
  `;
}

function setupRevealObserver() {
  if (state.revealObserver) {
    state.revealObserver.disconnect();
    state.revealObserver = null;
  }
  const targets = mainEl.querySelectorAll(".revelar");
  if (!targets.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("visible"));
    return;
  }

  state.revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          state.revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => state.revealObserver.observe(el));
}

/* Respaldo de imágenes del club */
function installLogoFallbacks() {
  document.addEventListener(
    "error",
    (e) => {
      const t = e.target;
      if (t && t.tagName === "IMG") handleImgError(t);
    },
    true
  );
}

function handleImgError(img) {
  if (!img || img.dataset.respaldo) return;
  img.dataset.respaldo = "1";
  if (img.id === "logoClub" || img.closest(".brand-mark")) {
    const fallback = document.createElement("div");
    fallback.className = "sin";
    fallback.textContent = "🦅";
    img.replaceWith(fallback);
    return;
  }
  img.src = CLUB_LOGO;
  img.style.borderRadius = "50%";
}

/* Navegación móvil */
function setDrawerOpen(open) {
  navToggle.setAttribute("aria-expanded", String(open));
  navDrawer.hidden = !open;
}

document.querySelector(".skip-link")?.addEventListener("click", (e) => {
  e.preventDefault();
  mainEl.focus();
});

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  setDrawerOpen(!isOpen);
});

/* Cuenta regresiva (hora de Paraguay, UTC-3). Día, hora y pausa salen de los ajustes. */
const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

function aMinutos(texto, porDefecto) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(texto || "").trim());
  if (!m) return porDefecto;
  const v = Number(m[1]) * 60 + Number(m[2]);
  return v >= 0 && v < 24 * 60 ? v : porDefecto;
}

function reunionConfig() {
  const a = state.ajustes || {};
  const d = Number(a.reunion_dia);
  const dia = Number.isInteger(d) && d >= 0 && d <= 6 ? d : 6;
  const ini = aMinutos(a.reunion_inicio, 16 * 60);
  let fin = aMinutos(a.reunion_fin, 18 * 60);
  if (fin <= ini) fin = Math.min(ini + 120, 24 * 60 - 1);
  return { dia, ini, fin, pausado: String(a.reloj_pausado) === "true" };
}

function getHorario() {
  return (state.ajustes?.horario || "").trim() || "Sábados de 16:00 a 18:00";
}

function getCountdownStatus(nowMs = Date.now()) {
  const cfg = reunionConfig();
  if (cfg.pausado) return { pausado: true, days: 0, hours: 0, minutes: 0, seconds: 0 };

  const py = new Date(nowMs - 3 * 3600e3);
  const dia = py.getUTCDay();
  const min = py.getUTCHours() * 60 + py.getUTCMinutes();

  if (dia === cfg.dia && min >= cfg.ini && min < cfg.fin) {
    return { enReunion: true };
  }

  let faltan = (cfg.dia - dia + 7) % 7;
  if (faltan === 0 && min >= cfg.fin) faltan = 7;
  const obj = Date.UTC(py.getUTCFullYear(), py.getUTCMonth(), py.getUTCDate() + faltan, 0, 0, 0) + cfg.ini * 60000;

  const s = Math.max(0, Math.floor((obj - py.getTime()) / 1000));
  return {
    enReunion: false,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

function renderCountdownContent(container) {
  if (!container) return;
  const st = getCountdownStatus();
  const modo = st.enReunion ? "ahora" : st.pausado ? "pausa" : "cuenta";

  if (modo === "ahora") {
    if (container.dataset.modo !== "ahora") {
      container.dataset.modo = "ahora";
      container.className = "cuenta ahora";
      container.setAttribute("role", "status");
      container.innerHTML = `<span class="vivo"></span><b>¡Estamos reunidos ahora!</b> <span>Vení, todavía estás a tiempo.</span>`;
    }
    state.lastCountdownStr = "LIVE";
    return;
  }

  const pad = (n) => String(n).padStart(2, "0");
  const partes = [String(st.days), pad(st.hours), pad(st.minutes), pad(st.seconds)];

  if (container.dataset.modo !== modo) {
    container.dataset.modo = modo;
    container.className = modo === "pausa" ? "cuenta pausa" : "cuenta";
    container.removeAttribute("role");
    container.innerHTML = `
      <small>${modo === "pausa" ? "Reuniones en pausa" : "Próxima reunión en"}</small>
      <div class="num">
        <span><b id="cd-d">${partes[0]}</b><i id="cd-dl">${st.days === 1 ? "día" : "días"}</i></span>
        <span><b id="cd-h">${partes[1]}</b><i>horas</i></span>
        <span><b id="cd-m">${partes[2]}</b><i>min</i></span>
        <span><b id="cd-s">${partes[3]}</b><i>seg</i></span>
      </div>
    `;
    state.lastCountdownStr = partes.join(":");
    return;
  }

  if (modo === "pausa") return;

  ["cd-d", "cd-h", "cd-m", "cd-s"].forEach((id, i) => {
    const el = container.querySelector(`#${id}`);
    if (!el || el.textContent === partes[i]) return;
    el.textContent = partes[i];
    if (!prefersReducedMotion()) {
      el.classList.remove("cd-pop");
      void el.offsetWidth;
      el.classList.add("cd-pop");
    }
  });
  const dl = container.querySelector("#cd-dl");
  if (dl) dl.textContent = st.days === 1 ? "día" : "días";
  state.lastCountdownStr = partes.join(":");
}

function startCountdownLoop() {
  if (state.countdownTimer) {
    clearInterval(state.countdownTimer);
    state.countdownTimer = null;
  }
  const box = document.getElementById("cuenta");
  if (!box) return;
  state.lastCountdownStr = "";
  renderCountdownContent(box);
  state.countdownTimer = setInterval(() => {
    const target = document.getElementById("cuenta");
    if (!target) {
      clearInterval(state.countdownTimer);
      state.countdownTimer = null;
      return;
    }
    renderCountdownContent(target);
  }, 1000);
}

/* Chispas y humo + Dos halcones volando */
function startCampamentoEffects() {
  if (state.cleanupHomeEffects) {
    state.cleanupHomeEffects();
    state.cleanupHomeEffects = null;
  }
  if (prefersReducedMotion()) return;

  const cv = document.getElementById("chispas");
  const hd = document.getElementById("campBanner");
  let rafId = 0;
  let running = true;

  if (cv && hd) {
    const cx = cv.getContext("2d");
    let W = 0;
    let H = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let fx = 0;
    let fy = 0;
    let esc = 1;
    const ps = [];
    let ultimo = 0;
    const IW = 1344;
    const IH = 756;
    const FX = 0.688;
    const FY = 0.70;

    const medir = () => {
      W = hd.clientWidth;
      H = hd.clientHeight;
      cv.width = Math.max(1, Math.floor(W * dpr));
      cv.height = Math.max(1, Math.floor(H * dpr));
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      esc = Math.max(W / IW, H / IH);
      const iw = IW * esc;
      const ih = IH * esc;
      const px = W <= 820 ? 0.7 : 1;
      fx = (W - iw) * px + FX * iw;
      fy = (H - ih) / 2 + FY * ih;
    };

    const nueva = (humo) =>
      humo
        ? {
            x: fx + (Math.random() - 0.5) * 14 * esc,
            y: fy - 10 * esc,
            vx: (Math.random() - 0.3) * 0.25,
            vy: -(0.35 + Math.random() * 0.3),
            r: (8 + Math.random() * 10) * esc,
            v: 0,
            max: 260 + Math.random() * 120,
            humo: 1,
          }
        : {
            x: fx + (Math.random() - 0.5) * 60 * esc,
            y: fy,
            vx: (Math.random() - 0.5) * 0.7,
            vy: -(0.8 + Math.random() * 1.3),
            r: (0.7 + Math.random() * 1.3) * Math.max(esc, 0.7),
            v: 0,
            max: 60 + Math.random() * 110,
            humo: 0,
          };

    const cuadro = (t) => {
      if (!running) return;
      rafId = requestAnimationFrame(cuadro);
      if (document.hidden) return;
      if (t - ultimo < 16) return;
      ultimo = t;
      cx.clearRect(0, 0, W, H);
      if (W <= 820 || fx < 0 || fx > W) return;
      if (Math.random() < 0.55) ps.push(nueva(0));
      if (Math.random() < 0.18) ps.push(nueva(1));
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.v++;
        p.x += p.vx + Math.sin((p.v + i) * 0.08) * 0.35;
        p.y += p.vy;
        const vida = 1 - p.v / p.max;
        if (vida <= 0) {
          ps.splice(i, 1);
          continue;
        }
        if (p.humo) {
          cx.fillStyle = `rgba(210,210,215,${0.1 * vida})`;
          cx.beginPath();
          cx.arc(p.x, p.y, p.r * (1.6 - vida), 0, 7);
          cx.fill();
        } else {
          cx.fillStyle = `rgba(255,${140 + Math.floor(90 * vida)},70,${0.85 * vida})`;
          cx.beginPath();
          cx.arc(p.x, p.y, p.r, 0, 7);
          cx.fill();
        }
      }
      if (ps.length > 420) ps.splice(0, ps.length - 420);
    };

    medir();
    window.addEventListener("resize", medir);
    rafId = requestAnimationFrame(cuadro);

    const HV = document.getElementById("hVino");
    const HA = document.getElementById("hAmarillo");
    let timerId = 0;
    const activeAnims = [];

    if (HV && HA && hd && HV.animate) {
      const R = (a, b) => a + Math.random() * (b - a);
      const volar = (el, o) =>
        new Promise((fin) => {
          if (!running || !hd.isConnected) return fin();
          const Wc = hd.clientWidth;
          const Hc = hd.clientHeight;
          const ancho = 110 * o.s;
          el.classList.toggle("izq", o.dir < 0);
          el.classList.toggle("lejos", o.s < 0.75);
          const ave = el.querySelector(".ave");
          if (ave) ave.style.animationDuration = `${o.s < 0.75 ? 0.95 : 0.7}s, 2.4s`;
          const x0 = o.dir > 0 ? -ancho - 20 : Wc + 20;
          const x1 = o.dir > 0 ? Wc + 20 : -ancho - 20;
          const y0 = o.y * Hc;
          const y1 = o.y2 * Hc;
          const ym = Math.max(0, Math.min(Hc * 0.55, (y0 + y1) / 2 + o.arco * Hc));
          const k = [
            { transform: `translate(${x0}px,${y0}px) scale(${o.s})`, opacity: 1 },
            { transform: `translate(${(x0 + x1) / 2}px,${ym}px) scale(${o.s * 1.04})`, opacity: 1, offset: 0.5 },
            { transform: `translate(${x1}px,${y1}px) scale(${o.s})`, opacity: 1 },
          ];
          const an = el.animate(k, {
            duration: o.dur,
            delay: o.delay || 0,
            easing: "ease-in-out",
            fill: "both",
          });
          activeAnims.push(an);
          an.onfinish = () => {
            el.style.opacity = "0";
            an.cancel();
            fin();
          };
          an.oncancel = () => {
            el.style.opacity = "0";
            fin();
          };
        });

      const plan = () => {
        const m = Math.random();
        const dir = Math.random() < 0.5 ? 1 : -1;
        let pares;
        if (m < 0.4) {
          const y = R(0.02, 0.22);
          const s = R(0.7, 1.05);
          const d = R(9000, 13000);
          const a = R(-0.12, 0.08);
          pares = [
            [HV, { dir, y, y2: y + R(-0.08, 0.08), arco: a, s, dur: d }],
            [HA, { dir, y: y + R(0.04, 0.1), y2: y + R(0.0, 0.12), arco: a, s: s * R(0.85, 1), dur: d * R(0.95, 1.05), delay: R(350, 1100) }],
          ];
        } else if (m < 0.65) {
          pares = [
            [HV, { dir, y: R(0.02, 0.18), y2: R(0.05, 0.3), arco: R(-0.1, 0.1), s: R(0.55, 1.05), dur: R(8000, 14000) }],
            [HA, { dir: -dir, y: R(0.08, 0.3), y2: R(0.02, 0.2), arco: R(-0.1, 0.1), s: R(0.55, 1.05), dur: R(8000, 14000), delay: R(0, 2500) }],
          ];
        } else {
          const el = Math.random() < 0.5 ? HV : HA;
          pares = [[el, { dir, y: R(0.02, 0.3), y2: R(0.02, 0.3), arco: R(-0.14, 0.1), s: R(0.5, 1.1), dur: R(7000, 13000) }]];
        }
        return Promise.all(pares.map(([el, opts]) => volar(el, opts)));
      };

      const ciclo = () => {
        if (!running) return;
        timerId = window.setTimeout(() => {
          if (!running) return;
          plan().then(ciclo);
        }, R(1500, 6000));
      };
      ciclo();
    }

    state.cleanupHomeEffects = () => {
      running = false;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      window.removeEventListener("resize", medir);
      activeAnims.forEach((a) => a.cancel());
    };
  }
}

/* Botones de WhatsApp y Mapa */
function buildActionButtons({ incluirUnirteLink = false, incluirMasRecursos = false, enPortada = false } = {}) {
  const waUrl = api.enlaceWhatsApp(state.ajustes?.whatsapp);
  const mapUrl = sanitizeUrl(state.ajustes?.mapa);

  const waBtn = waUrl
    ? `<a class="btn btn-oro" href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer">Escribinos</a>`
    : "";

  const mapBtn = mapUrl
    ? `<a class="btn ${enPortada ? "btn-linea" : "btn-navy"}" href="${esc(mapUrl)}" target="_blank" rel="noopener noreferrer">Cómo llegar</a>`
    : "";

  const unirteBtn = incluirUnirteLink
    ? `<a class="btn btn-oro" href="#/sumate">Quiero unirme</a>`
    : "";

  const recursosBtn = incluirMasRecursos
    ? `<a class="btn btn-blanco" href="/">Ver más recursos</a>`
    : "";

  return `<div class="btns">${unirteBtn}${waBtn}${mapBtn}${recursosBtn}</div>`;
}

function buildSocialButtonsHtml(clubKey) {
  const fbKey = clubKey === "aventureros" ? "facebook_aventureros" : "facebook_conquistadores";
  const igKey = clubKey === "aventureros" ? "instagram_aventureros" : "instagram_conquistadores";
  const fbUrl = sanitizeUrl(state.ajustes?.[fbKey]);
  const igUrl = sanitizeUrl(state.ajustes?.[igKey]);

  const fbLink = fbUrl
    ? `<a class="red fb" href="${esc(fbUrl)}" target="_blank" rel="noopener noreferrer">${FB_SVG}<span>Facebook</span></a>`
    : "";
  const igLink = igUrl
    ? `<a class="red ig" href="${esc(igUrl)}" target="_blank" rel="noopener noreferrer">${IG_SVG}<span>Instagram</span></a>`
    : "";

  return `${fbLink}${igLink}`;
}

/* Router */
function parseRoute() {
  const raw = window.location.hash || "#/";
  const clean = raw.startsWith("#") ? raw.slice(1) : raw;
  const path = clean.startsWith("/") ? clean : `/${clean}`;
  const parts = path.split("/").filter(Boolean);

  if (parts.length === 0) return { name: "inicio", params: {} };
  if (parts[0] === "clubes") return { name: "clubes", params: { ancla: parts[1] || "" } };
  if (parts[0] === "galeria") return { name: "galeria", params: {} };
  if (parts[0] === "album" && parts[1]) return { name: "album", params: { id: decodeURIComponent(parts[1]) } };
  if (parts[0] === "sumate") return { name: "sumate", params: {} };
  if (parts[0] === "redes") return { name: "inicio", params: { ancla: "redes" } };
  if (parts[0] === "panel") return { name: "panel", params: {} };

  return { name: "inicio", params: {} };
}

function updateActiveNav(routeName) {
  const map = {
    inicio: "/",
    clubes: "/clubes",
    galeria: "/galeria",
    album: "/galeria",
    sumate: "/sumate",
    panel: "/panel",
  };
  const activePath = map[routeName] || "/";
  document.querySelectorAll("[data-route]").forEach((a) => {
    a.classList.toggle("is-active", a.getAttribute("data-route") === activePath);
  });
}

async function render() {
  setDrawerOpen(false);
  if (state.cleanupHomeEffects) {
    state.cleanupHomeEffects();
    state.cleanupHomeEffects = null;
  }

  const route = parseRoute();
  updateActiveNav(route.name);

  if (route.name === "inicio") {
    await renderInicio();
  } else if (route.name === "clubes") {
    renderClubes();
  } else if ((route.name === "galeria" || route.name === "album") && !getSecciones().galeria && !state.sesion) {
    mainEl.innerHTML = `<div class="container"><div class="page-head"><h1>Galería</h1></div><div class="notice notice-info">La galería no está disponible por ahora.</div></div>`;
  } else if (route.name === "galeria") {
    await renderGaleria();
  } else if (route.name === "album") {
    await renderAlbum(route.params.id);
  } else if (route.name === "sumate") {
    renderSumate();
  } else if (route.name === "redes" && !getSecciones().redes) {
    mainEl.innerHTML = `<div class="container"><div class="page-head"><h1>Redes</h1></div><div class="notice notice-info">Esta sección no está disponible por ahora.</div></div>`;
  } else if (route.name === "redes") {
    renderRedes();
  } else if (route.name === "panel") {
    await renderPanel();
  }

  const ancla = route.params?.ancla ? document.getElementById(route.params.ancla === "actividades" ? "que-hacemos" : route.params.ancla) : null;
  if (ancla) {
    const alto = document.getElementById("topbar")?.offsetHeight || 0;
    window.scrollTo({ top: ancla.getBoundingClientRect().top + window.scrollY - alto - 8, behavior: "instant" });
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

/* Renderizador de tarjetas de clubes (reusable en Inicio y en Los clubes) */
function renderClubCardsGrid() {
  const av = CLUB_DATA.aventureros;
  const cq = CLUB_DATA.conquistadores;
  return `
    <div class="grid-2 revelar">
      <article class="club-card aven">
        <div class="club-top">
          <img src="${esc(av.logo)}" alt="Logo del Club de Aventureros" />
          <div>
            <h3>${esc(av.nombre)}</h3>
            <span class="edad-pill">${esc(av.edades)}</span>
          </div>
        </div>
        <div class="club-body">
          <p>${esc(av.descripcion)}</p>
          <h4>Clases</h4>
          <div class="clases-list">
            ${av.clases.map((c) => `<span>${esc(c.nombre)} · ${c.edad} años</span>`).join("")}
          </div>
          <blockquote class="ideal-quote"><small>Voto</small>${esc(av.voto)}</blockquote>
          <blockquote class="ideal-quote"><small>Ley</small>${esc(av.ley)}</blockquote>
          <blockquote class="ideal-quote"><small>Voto de fidelidad a la Biblia</small>${esc(CLUB_DATA.votoBiblia)}</blockquote>
        </div>
      </article>

      <article class="club-card conq">
        <div class="club-top">
          <img src="${esc(cq.logo)}" alt="Logo del Club de Conquistadores" />
          <div>
            <h3>${esc(cq.nombre)}</h3>
            <span class="edad-pill">${esc(cq.edades)}</span>
          </div>
        </div>
        <div class="club-body">
          <p>${esc(cq.descripcion)}</p>
          <h4>Clases</h4>
          <div class="clases-list">
            ${cq.clases.map((c) => `<span>${esc(c.nombre)} · ${c.edad} años</span>`).join("")}
          </div>
          <blockquote class="ideal-quote"><small>Voto</small>${esc(cq.voto)}</blockquote>
          <blockquote class="ideal-quote"><small>Ley</small>${esc(cq.ley)}</blockquote>
          <blockquote class="ideal-quote"><small>Lema</small>${esc(cq.lema)}</blockquote>
          <blockquote class="ideal-quote"><small>Blanco</small>${esc(cq.blanco)}</blockquote>
          <blockquote class="ideal-quote"><small>Objetivo</small>${esc(cq.objetivo)}</blockquote>
          <blockquote class="ideal-quote"><small>Voto de fidelidad a la Biblia</small>${esc(CLUB_DATA.votoBiblia)}</blockquote>
        </div>
      </article>
    </div>
  `;
}

/* Renderizador de barra deslizante de edad (4 a 17 años) */
function renderAgeSliderSection() {
  return `
    <section class="section-block" id="edad" aria-label="Selector de edad">
      <div class="container">
        ${cabeceraSeccion("edad")}
        <div class="edadbox revelar">
          <div>
            <label for="edadIn">Tengo…</label>
            <div class="edadval"><span id="edadNum">${state.edadSeleccionada}</span> <small>años</small></div>
            <input type="range" id="edadIn" class="edad-slider" min="4" max="17" value="${state.edadSeleccionada}" aria-label="Edad" />
            <div class="marcas"><span>4</span><span>6</span><span>10</span><span>15</span><span>17</span></div>
          </div>
          <div class="resultado conq" id="resultado"></div>
        </div>
      </div>
    </section>
  `;
}

function triggerConfettiBurst(container) {
  if (prefersReducedMotion() || !container) return;
  const old = container.querySelector(".confetti-layer");
  if (old) old.remove();

  const layer = document.createElement("div");
  layer.className = "confetti-layer";
  layer.setAttribute("aria-hidden", "true");
  const colors = ["#f4d58d", "#ffffff", "#38bdf8", "#fb7185", "#34d399"];

  for (let i = 0; i < 16; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${8 + Math.random() * 84}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 140}ms`;
    piece.style.width = `${6 + Math.random() * 6}px`;
    piece.style.height = `${8 + Math.random() * 7}px`;
    layer.appendChild(piece);
  }

  container.appendChild(layer);
  setTimeout(() => layer.remove(), 1100);
}

function bindAgeSlider({ animateInitial = false } = {}) {
  const inp = document.getElementById("edadIn");
  const out = document.getElementById("resultado");
  const num = document.getElementById("edadNum");
  if (!inp || !out || !num) return;

  const mostrar = (withBurst = false) => {
    const e = Number(inp.value);
    state.edadSeleccionada = e;
    num.textContent = String(e);

    const c = CLASES_POR_EDAD[e];
    let cls;
    let html;

    if (c) {
      cls = c[0];
      const badgeText = "¡Tu clase!";
      html = `
        <img src="${esc(c[3])}" alt="${esc(c[1])}" />
        <div class="resultado-txt">
          <span class="resultado-insignia">${esc(badgeText)}</span>
          <div style="font-size:0.9rem;font-weight:600;opacity:0.9;margin-top:4px">${esc(c[1])}</div>
          <h3>Clase ${esc(c[2])}</h3>
          <p>¡Te esperamos! ${esc(getHorario())}</p>
        </div>
      `;
    } else if (e < 6) {
      cls = "otro";
      html = `
        <div class="emoji">🐣</div>
        <div class="resultado-txt">
          <span class="resultado-insignia">En familia</span>
          <div style="font-size:0.9rem;font-weight:600;opacity:0.9;margin-top:4px">Menores de 6 años</div>
          <h3>¡Vení en familia!</h3>
          <p>A los 6 ya podés entrar a Aventureros. Mientras tanto, vení a compartir en familia y conocernos.</p>
        </div>
      `;
    } else {
      cls = "otro";
      html = `
        <div class="emoji">🧭</div>
        <div class="resultado-txt">
          <span class="resultado-insignia">Liderazgo y Guías Mayores</span>
          <div style="font-size:0.9rem;font-weight:600;opacity:0.9;margin-top:4px">16 años o más</div>
          <h3>Líderes en formación y Guías Mayores</h3>
          <p>Sumate como líder en formación y acompañá a los más chicos. Preguntá por el programa de Guías Mayores.</p>
        </div>
      `;
    }

    out.className = `resultado ${cls}`;
    out.innerHTML = html;

    if (!prefersReducedMotion()) {
      out.classList.remove("pop");
      void out.offsetWidth;
      out.classList.add("pop");
      if (withBurst) triggerConfettiBurst(out);
    }
  };

  inp.addEventListener("input", () => mostrar(true));
  mostrar(animateInitial);
}

function bindFlipCards() {
  mainEl.querySelectorAll(".flip").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("on");
    });
  });
}

/* Contenido editable desde el panel (con los textos originales como respaldo) */
const ACTIVIDADES_BASE = ACTIVIDADES;
const PASOS_BASE = [
  { titulo: "Vení a conocernos", texto: "Vení un sábado de 16:00 a 18:00 a la iglesia y preguntá por la directiva del club." },
  { titulo: "Completá la inscripción", texto: "Con los datos del chico y la autorización de mamá, papá o encargado." },
  { titulo: "¡A la aventura!", texto: "Empezás a participar de las reuniones y actividades con tu unidad." },
];
const SECCIONES = [
  { id: "pilares", nombre: "¿Qué es el club? (los cuatro aspectos)" },
  { id: "clubes", nombre: "Dos clubes, según la edad" },
  { id: "edad", nombre: "¿Qué clase te toca? (barra de edad)" },
  { id: "actividades", nombre: "¿Qué hacemos? (tarjetas de actividades)" },
  { id: "unirte", nombre: "¿Cómo me uno?" },
  { id: "redes", nombre: "Seguinos en redes" },
  { id: "galeria", nombre: "Galería (página y menú)" },
];
const BIENVENIDA_BASE =
  "Aventureros y Conquistadores: un lugar para crecer, hacer amigos, aprender cosas nuevas al aire libre y conocer a Jesús de cerca.";

function getActividades() {
  const v = api.ajusteJSON(state.ajustes, "actividades", null);
  return Array.isArray(v) && v.length ? v.filter((a) => a && a.titulo) : ACTIVIDADES_BASE;
}

function getPasos() {
  const v = api.ajusteJSON(state.ajustes, "pasos", null);
  return Array.isArray(v) && v.length ? v.filter((p) => p && p.titulo) : PASOS_BASE;
}

function getSecciones() {
  const v = api.ajusteJSON(state.ajustes, "secciones", {});
  const r = {};
  SECCIONES.forEach((s) => { r[s.id] = !(v && v[s.id] === false); });
  return r;
}

/* Oculta del menú lo que el administrador apagó */
function aplicarSecciones() {
  const sec = getSecciones();
  document.querySelectorAll('[data-route="/galeria"], .footer-links a[href="#/galeria"]').forEach((a) => {
    a.style.display = sec.galeria ? "" : "none";
  });
  document.querySelectorAll('[data-route="/redes"], .footer-links a[href="#/redes"]').forEach((a) => {
    a.style.display = sec.redes ? "" : "none";
  });
}

function renderFlipsHtml() {
  return `
    <div class="flips revelar">
      ${getActividades().map((act) => `
        <button class="flip" type="button" aria-label="${esc(`${act.titulo}: ${act.dorso || ""}`)}">
          <div class="in">
            <div class="cara frente ${act.fondo_imagen ? "con-imagen" : ""}" style="${estiloTarjeta(act)}">
              ${iconoHtml(act, "flip-ico")}
              <b>${esc(act.titulo)}</b>
              <i>Tocá para ver</i>
            </div>
            <div class="cara dorso">${esc(act.dorso || "")}</div>
          </div>
        </button>
      `).join("")}
    </div>
  `;
}

function renderPasosHtml() {
  return `
    <div class="pasos revelar">
      ${getPasos().map((p) => `
        <div class="paso">
          <b>${esc(p.titulo)}</b>
          <p>${esc(p.texto || "")}</p>
        </div>
      `).join("")}
    </div>
  `;
}

/* ---------- Contenido editable: aspectos, textos de secciones, íconos y fondos ---------- */
const TEXTOS_SECCIONES_BASE = {
  pilares: { titulo: "¿Qué es el club?", texto: "Es un ministerio de la Iglesia Adventista para niños y adolescentes, abierto a chicos de la iglesia y de la comunidad, que trabaja el desarrollo completo de cada chico:" },
  clubes: { titulo: "Dos clubes, según la edad", texto: "Halcones del Rey reúne a los más chicos en Aventureros y a los más grandes en Conquistadores." },
  edad: { titulo: "¿Qué clase te toca?", texto: "Mové la barra con tu edad y descubrí tu club y tu clase." },
  actividades: { titulo: "¿Qué hacemos?", texto: "Algunas de las actividades del año. Tocá cada tarjeta para conocerla." },
  unirte: { titulo: "¿Cómo me uno?", texto: "No hace falta ser miembro de la iglesia: cualquier chico o chica de la edad puede sumarse." },
  redes: { titulo: "Seguinos en redes", texto: "Cada club tiene sus propias redes, con fotos, videos y novedades de sus actividades." },
};

function textoSeccion(id) {
  const v = api.ajusteJSON(state.ajustes, "textos_secciones", {});
  const base = TEXTOS_SECCIONES_BASE[id] || { titulo: "", texto: "" };
  const t = (v && v[id]) || {};
  return {
    titulo: (t.titulo || "").trim() || base.titulo,
    texto: typeof t.texto === "string" ? t.texto.trim() : base.texto,
  };
}

function cabeceraSeccion(id) {
  const t = textoSeccion(id);
  return `
    <h2 class="section-heading">${esc(t.titulo)}</h2>
    ${t.texto ? `<p class="lead">${esc(t.texto)}</p>` : ""}
  `;
}

function getPilares() {
  const v = api.ajusteJSON(state.ajustes, "pilares", null);
  return Array.isArray(v) && v.length ? v.filter((p) => p && p.titulo) : PILARES.map((p) => ({ ...p }));
}

const COLOR_OK = /^#[0-9a-f]{6}$/i;

/* Texto oscuro o claro según lo oscuro que sea el fondo */
function colorTextoPara(hex) {
  if (!COLOR_OK.test(hex || "")) return "";
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const x = c / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum < 0.36 ? "#ffffff" : "";
}

function estiloTarjeta(it) {
  const estilos = [];
  if (COLOR_OK.test(it.fondo || "")) {
    estilos.push(`background-color:${it.fondo}`);
    const t = colorTextoPara(it.fondo);
    if (t && !it.fondo_imagen) estilos.push(`--texto-tarjeta:${t}`);
  }
  const img = sanitizeUrl(it.fondo_imagen || "");
  if (img) estilos.push(`background-image:url('${img.replace(/'/g, "%27")}');background-size:cover;background-position:center`);
  return estilos.join(";");
}

function iconoHtml(it, clase) {
  const img = sanitizeUrl(it.imagen || "");
  if (img) return `<img class="${clase} ico-img" src="${esc(img)}" alt="" loading="lazy" />`;
  const ico = String(it.ico || "").trim();
  return ico ? `<span class="${clase}" aria-hidden="true">${esc(ico)}</span>` : "";
}

function renderPilaresHtml() {
  return `
    <div class="pilares revelar">
      ${getPilares().map((p) => `
        <div class="pilar ${p.fondo_imagen ? "con-imagen" : ""}" style="${estiloTarjeta(p)}">
          ${iconoHtml(p, "pilar-ico")}
          <div class="pilar-txt">
            <b>${esc(p.titulo)}</b>
            <p>${esc(p.texto || "")}</p>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

/* 1. INICIO */
async function renderInicio() {
  const aviso = (state.ajustes?.aviso || "").trim();
  const horario = getHorario();
  const titulo = (state.ajustes?.portada_titulo || "").trim() || "Club Halcones del Rey";
  const bienvenida = (state.ajustes?.portada_bienvenida || "").trim() || BIENVENIDA_BASE;
  const sec = getSecciones();
  const avRedes = buildSocialButtonsHtml("aventureros");
  const cqRedes = buildSocialButtonsHtml("conquistadores");
  const olas = ["#f9e4ea", "#fff1c2"];
  let nOla = 0;
  const ola = () => waveDividerHtml(olas[nOla % 2], nOla++ % 2 === 1);

  const bloques = [];

  if (sec.pilares) {
    bloques.push(`
      <section class="section-block" aria-label="¿Qué es el club?">
        <div class="container">
          ${cabeceraSeccion("pilares")}
          ${renderPilaresHtml()}
        </div>
      </section>
    `);
  }

  if (sec.clubes) {
    const av = CLUB_DATA.aventureros;
    const cq = CLUB_DATA.conquistadores;
    const tarjeta = (c, clase) => `
      <a class="club-resumen ${clase}" href="#/clubes">
        <img src="${esc(c.logo)}" alt="" />
        <div>
          <h3>${esc(c.nombre)}</h3>
          <span class="edad-pill">${esc(c.edades)}</span>
          <p>${esc(c.descripcion)}</p>
          <span class="ver-mas">Conocé ${esc(c.nombre)}</span>
        </div>
      </a>`;
    bloques.push(`
      <section class="section-block" id="clubes" aria-label="Los clubes">
        <div class="container">
          ${cabeceraSeccion("clubes")}
          <div class="grid-2 revelar">
            ${tarjeta(av, "aven")}
            ${tarjeta(cq, "conq")}
          </div>
          ${sec.edad ? `<div class="btns"><a class="btn btn-navy" href="#/clubes/edad">Descubrí qué clase te toca</a></div>` : ""}
        </div>
      </section>
    `);
  }

  if (sec.actividades) {
    const acts = getActividades();
    bloques.push(`
      <section class="section-block" aria-label="Actividades">
        <div class="container">
          ${cabeceraSeccion("actividades")}
          <div class="actividades-resumen revelar">
            ${acts.slice(0, 5).map((a) => `
              <a class="act-chip" href="#/clubes/actividades" style="${estiloTarjeta(a)}">
                ${iconoHtml(a, "act-chip-ico")}
                <span>${esc(a.titulo)}</span>
              </a>
            `).join("")}
          </div>
          <div class="btns"><a class="btn btn-ghost" href="#/clubes/actividades">Ver las ${acts.length} actividades</a></div>
        </div>
      </section>
    `);
  }

  if (sec.unirte) {
    const t = textoSeccion("unirte");
    const wa = api.enlaceWhatsApp(state.ajustes?.whatsapp);
    bloques.push(`
      <section class="section-block" aria-label="Sumate">
        <div class="container">
          <div class="cta-unirte revelar">
            <div>
              <h2 class="section-heading">${esc(t.titulo)}</h2>
              ${t.texto ? `<p class="lead">${esc(t.texto)}</p>` : ""}
              <p class="cta-horario">🕓 <b>${esc(horario)}</b></p>
            </div>
            <div class="btns">
              <a class="btn btn-oro" href="#/sumate">Ver cómo me uno</a>
              ${wa ? `<a class="btn btn-blanco" href="${esc(wa)}" target="_blank" rel="noopener noreferrer">Escribinos</a>` : ""}
            </div>
          </div>
        </div>
      </section>
    `);
  }

  if (sec.redes) {
    bloques.push(`
      <section class="section-block" id="redes" aria-label="Seguinos en redes">
        <div class="container">
          ${cabeceraSeccion("redes")}
          <div class="seguinos revelar">
            <div class="s">
              <img src="${esc(AV_LOGO)}" alt="Logo Aventureros" />
              <div>
                <b>Aventureros Halcones del Rey</b>
                <div class="redes">${avRedes || `<span style="color:var(--muted);font-size:0.9rem">Pronto disponible</span>`}</div>
              </div>
            </div>
            <div class="s">
              <img src="${esc(CQ_LOGO)}" alt="Logo Conquistadores" />
              <div>
                <b>Conquistadores Halcones del Rey</b>
                <div class="redes">${cqRedes || `<span style="color:var(--muted);font-size:0.9rem">Pronto disponible</span>`}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `);
  }

  mainEl.innerHTML = `
    <div class="camp-banner" id="campBanner">
      <canvas id="chispas" aria-hidden="true"></canvas>
      <div class="halcon vino" id="hVino" aria-hidden="true"><div class="giro"><div class="ave"></div></div></div>
      <div class="halcon amarillo" id="hAmarillo" aria-hidden="true"><div class="giro"><div class="ave"></div></div></div>

      <div class="container camp-content">
        <a class="volver-top" href="/">← Volver al inicio</a>

        <div class="hero-camp">
          <div class="sello" id="sello">
            <img id="logoClub" src="${esc(CLUB_LOGO)}" alt="Club Halcones del Rey" />
          </div>

          <div class="hero-txt">
            <div class="kicker">Iglesia Adventista de Lambaré</div>
            <h1>${esc(titulo)}</h1>
            <p class="bienvenida">${esc(bienvenida)}</p>
            <p class="reunion">🕓 Nos reunimos: <b>${esc(horario)}</b></p>

            <div class="cuenta" id="cuenta"></div>

            ${buildActionButtons({ incluirUnirteLink: sec.unirte, enPortada: true })}
          </div>
        </div>

        ${aviso ? `<div class="notice notice-aviso" style="margin-top:20px" role="status">${esc(aviso)}</div>` : ""}
      </div>
    </div>

    ${bloques.map((b, i) => (i === 0 ? b : ola() + b)).join("")}
  `;

  startCountdownLoop();
  startCampamentoEffects();
  setupRevealObserver();
}

/* 2. LOS CLUBES */
function renderClubes() {
  const sec = getSecciones();
  mainEl.innerHTML = `
    <div class="container">
      <div class="page-head">
        <a class="btn btn-ghost btn-sm" href="#/" style="margin-bottom:12px">← Volver al inicio del club</a>
        <h1>Los clubes</h1>
        <p>Aventureros y Conquistadores: conocé nuestras clases, ideales y cómo sumarte según tu edad.</p>
      </div>

      ${renderClubCardsGrid()}
    </div>

    ${sec.edad ? waveDividerHtml("#fff1c2", true) + renderAgeSliderSection() : ""}

    ${sec.actividades ? `${waveDividerHtml("#f9e4ea")}
    <section class="section-block" id="que-hacemos" aria-label="¿Qué hacemos?">
      <div class="container">
        ${cabeceraSeccion("actividades")}
        ${renderFlipsHtml()}
      </div>
    </section>` : ""}
  `;

  if (sec.edad) bindAgeSlider({ animateInitial: false });
  bindFlipCards();
  setupRevealObserver();
}

/* 3. GALERÍA */
async function cargarAlbumesGaleria({ reset = false } = {}) {
  if (reset) {
    state.galeriaPagina = 0;
    state.galeriaAlbumes = [];
  }

  const params = {
    limite: 24,
    pagina: state.galeriaPagina,
  };
  if (state.galeriaFiltroClub) params.club = state.galeriaFiltroClub;
  if (state.galeriaFiltroCategoria) params.categoria = state.galeriaFiltroCategoria;
  if (state.galeriaBuscar.trim()) params.buscar = state.galeriaBuscar.trim();

  const res = await api.listarAlbumes(params);
  const nuevos = Array.isArray(res?.albumes) ? res.albumes : [];
  state.galeriaAlbumes = reset ? nuevos : [...state.galeriaAlbumes, ...nuevos];
  state.galeriaHayMas = Boolean(res?.hayMas);
}

function renderAlbumCardsHtml(albumes, startIndex = 0) {
  if (!albumes.length) {
    return `<div class="notice notice-info">No encontramos álbumes con esos filtros.</div>`;
  }
  return `
    <div class="grid-3">
      ${albumes
        .map((a, i) => {
          const coverUrl = sanitizeUrl(a.portada);
          const clubCls =
            a.club === "aventureros" ? "badge-aven" : a.club === "conquistadores" ? "badge-conq" : "";
          const delay = Math.min((startIndex + i) * 65, 520);
          return `
            <a class="card album-card album-stagger" style="--stagger-delay:${delay}ms" href="#/album/${encodeURIComponent(a.id)}">
              <div class="album-cover">
                ${
                  coverUrl
                    ? `<img src="${esc(coverUrl)}" alt="${esc(a.titulo)}" loading="lazy" />`
                    : `<div class="album-cover-placeholder">${esc(a.titulo)}</div>`
                }
              </div>
              <div class="album-body">
                <div class="album-meta">
                  ${a.club ? `<span class="badge ${clubCls}">${esc(getClubLabel(a.club))}</span>` : ""}
                  ${a.categoria ? `<span class="badge">${esc(getCategoriaLabel(a.categoria))}</span>` : ""}
                  ${a.fecha ? `<span>${esc(formatFecha(a.fecha))}</span>` : ""}
                </div>
                <h2 style="margin:0;font-family:var(--font-display);font-size:1.2rem;color:var(--navy)">${esc(a.titulo)}</h2>
                ${a.descripcion ? `<p style="margin:0;color:var(--muted);font-size:0.92rem">${esc(a.descripcion)}</p>` : ""}
                <div class="album-meta" style="margin-top:auto;padding-top:6px">
                  <span>${Number(a.cantFotos || 0)} fotos</span>
                  <span>·</span>
                  <span>${Number(a.cantVideos || 0)} videos</span>
                </div>
              </div>
            </a>
          `;
        })
        .join("")}
    </div>
  `;
}

async function renderGaleria() {
  mainEl.innerHTML = `
    <div class="container">
      <div class="page-head">
        <h1>Galería</h1>
        <p>Momentos, campamentos, especialidades y recuerdos de nuestros clubes.</p>
      </div>

      <div class="filters-bar">
        <div class="filter-group" role="group" aria-label="Filtrar por club">
          <span class="filter-label">Club:</span>
          <button type="button" class="chip ${state.galeriaFiltroClub === "" ? "is-selected" : ""}" data-club="">Todos</button>
          ${(api.CLUBES || [])
            .filter((c) => c.id !== "ambos")
            .map(
              (c) =>
                `<button type="button" class="chip ${state.galeriaFiltroClub === c.id ? "is-selected" : ""}" data-club="${esc(c.id)}">${esc(c.nombre)}</button>`
            )
            .join("")}
        </div>

        <div class="filter-group" role="group" aria-label="Filtrar por categoría">
          <span class="filter-label">Categoría:</span>
          <button type="button" class="chip ${state.galeriaFiltroCategoria === "" ? "is-selected" : ""}" data-cat="">Todas</button>
          ${(api.CATEGORIAS || [])
            .map(
              (cat) =>
                `<button type="button" class="chip ${state.galeriaFiltroCategoria === cat.id ? "is-selected" : ""}" data-cat="${esc(cat.id)}">${esc(cat.nombre)}</button>`
            )
            .join("")}
        </div>
      </div>

      <div id="galeriaLista"><div class="notice notice-info">Cargando álbumes…</div></div>
      <div id="galeriaMasWrap" style="margin-top:20px;text-align:center"></div>
    </div>
  `;

  const listaEl = document.getElementById("galeriaLista");
  const masWrap = document.getElementById("galeriaMasWrap");

  const pintarLista = (startIdx = 0) => {
    listaEl.innerHTML = renderAlbumCardsHtml(state.galeriaAlbumes, startIdx);
    masWrap.innerHTML = state.galeriaHayMas
      ? `<button id="verMasBtn" type="button" class="btn btn-navy">Ver más</button>`
      : "";

    const verMasBtn = document.getElementById("verMasBtn");
    if (verMasBtn) {
      verMasBtn.addEventListener("click", async () => {
        const prevCount = state.galeriaAlbumes.length;
        verMasBtn.disabled = true;
        verMasBtn.textContent = "Cargando…";
        try {
          state.galeriaPagina += 1;
          await cargarAlbumesGaleria({ reset: false });
          pintarLista(prevCount);
        } catch (e) {
          showToast(e?.message || "No se pudieron cargar más álbumes.");
          verMasBtn.disabled = false;
          verMasBtn.textContent = "Ver más";
        }
      });
    }
  };

  try {
    await cargarAlbumesGaleria({ reset: true });
    pintarLista(0);
  } catch (e) {
    listaEl.innerHTML = `<div class="notice notice-error">${esc(e?.message || "Error al cargar la galería.")}</div>`;
  }

  document.querySelectorAll("[data-club]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      state.galeriaFiltroClub = btn.getAttribute("data-club") || "";
      document.querySelectorAll("[data-club]").forEach((b) => b.classList.toggle("is-selected", b === btn));
      listaEl.innerHTML = `<div class="notice notice-info">Cargando álbumes…</div>`;
      try {
        await cargarAlbumesGaleria({ reset: true });
        pintarLista(0);
      } catch (e) {
        listaEl.innerHTML = `<div class="notice notice-error">${esc(e?.message || "Error al filtrar.")}</div>`;
      }
    });
  });

  document.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      state.galeriaFiltroCategoria = btn.getAttribute("data-cat") || "";
      document.querySelectorAll("[data-cat]").forEach((b) => b.classList.toggle("is-selected", b === btn));
      listaEl.innerHTML = `<div class="notice notice-info">Cargando álbumes…</div>`;
      try {
        await cargarAlbumesGaleria({ reset: true });
        pintarLista(0);
      } catch (e) {
        listaEl.innerHTML = `<div class="notice notice-error">${esc(e?.message || "Error al filtrar.")}</div>`;
      }
    });
  });
}

/* 4. ÁLBUM + LIGHTBOX DESLIZABLE */
function getMedioFotoUrl(medio) {
  if (medio.miniatura) return sanitizeUrl(medio.miniatura);
  if (medio.src) {
    const direct = sanitizeUrl(medio.src);
    if (direct) return direct;
    try {
      return sanitizeUrl(api.urlFoto(medio.src));
    } catch {
      return "";
    }
  }
  return "";
}

function ensureLightboxDom() {
  if (document.getElementById("lightbox")) return;
  const lb = document.createElement("div");
  lb.id = "lightbox";
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Visor de fotos y videos");
  lb.hidden = true;
  lb.innerHTML = `
    <div class="lightbox-top">
      <span id="lbCounter" style="font-weight:700"></span>
      <button id="lbClose" type="button" class="btn btn-ghost btn-sm" style="color:#1b1f2a">Cerrar</button>
    </div>
    <div class="lightbox-stage" id="lbStage"></div>
    <div class="lightbox-bottom">
      <button id="lbPrev" type="button" class="btn btn-ghost btn-sm" style="color:#1b1f2a">Anterior</button>
      <p class="lightbox-caption" id="lbCaption"></p>
      <button id="lbNext" type="button" class="btn btn-ghost btn-sm" style="color:#1b1f2a">Siguiente</button>
    </div>
  `;
  document.body.appendChild(lb);

  const closeLb = () => {
    lb.hidden = true;
    document.getElementById("lbStage").innerHTML = "";
    document.body.style.overflow = "";
  };

  const stepLb = (delta) => {
    const total = state.lightbox.medios.length;
    if (!total) return;
    state.lightbox.indice = (state.lightbox.indice + delta + total) % total;
    renderLightboxSlide();
  };

  document.getElementById("lbClose").addEventListener("click", closeLb);
  document.getElementById("lbPrev").addEventListener("click", () => stepLb(-1));
  document.getElementById("lbNext").addEventListener("click", () => stepLb(1));

  lb.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) {
        state.lightbox.touchStartX = e.touches[0].clientX;
      }
    },
    { passive: true }
  );

  lb.addEventListener(
    "touchend",
    (e) => {
      const endX = e.changedTouches?.[0]?.clientX ?? state.lightbox.touchStartX;
      const dx = endX - state.lightbox.touchStartX;
      if (Math.abs(dx) > 48) {
        stepLb(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") stepLb(-1);
    if (e.key === "ArrowRight") stepLb(1);
  });
}

function renderLightboxSlide() {
  const stage = document.getElementById("lbStage");
  const counter = document.getElementById("lbCounter");
  const caption = document.getElementById("lbCaption");

  const { medios, indice } = state.lightbox;
  const medio = medios[indice];
  if (!medio) return;

  counter.textContent = `${indice + 1} / ${medios.length}`;
  caption.textContent = medio.descripcion || "";
  stage.innerHTML = "";

  if (medio.tipo === "foto") {
    const url = getMedioFotoUrl(medio);
    const img = document.createElement("img");
    img.src = url;
    img.alt = medio.descripcion || `Foto ${indice + 1}`;
    stage.appendChild(img);
  } else {
    const player = api.crearReproductor(medio);
    if (player) {
      if (medio.vertical) player.classList.add("is-vertical");
      stage.appendChild(player);
    } else if (medio.url) {
      const link = document.createElement("a");
      link.className = "btn btn-oro";
      link.href = sanitizeUrl(medio.url);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Ver video";
      stage.appendChild(link);
    }
  }
}

function openLightbox(medios, startIndex = 0) {
  ensureLightboxDom();
  state.lightbox.medios = medios;
  state.lightbox.indice = Math.max(0, Math.min(startIndex, medios.length - 1));
  const lb = document.getElementById("lightbox");
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  renderLightboxSlide();
}

async function renderAlbum(id) {
  ensureLightboxDom();
  mainEl.innerHTML = `
    <div class="container">
      <div style="padding-top:20px;margin-bottom:14px"><a class="btn btn-ghost btn-sm" href="#/galeria">← Volver a la galería</a></div>
      <div class="notice notice-info">Cargando álbum…</div>
    </div>
  `;

  try {
    const data = await api.obtenerAlbum(id);
    const album = data?.album;
    const medios = Array.isArray(data?.medios) ? data.medios : [];

    if (!album) {
      mainEl.innerHTML = `
        <div class="container">
          <div style="padding-top:20px;margin-bottom:14px"><a class="btn btn-ghost btn-sm" href="#/galeria">← Volver a la galería</a></div>
          <div class="notice notice-error">No encontramos este álbum.</div>
        </div>
      `;
      return;
    }

    mainEl.innerHTML = `
      <div class="container">
        <div style="padding-top:20px;margin-bottom:14px"><a class="btn btn-ghost btn-sm" href="#/galeria">← Volver a la galería</a></div>
        <div class="page-head" style="padding-top:4px">
          <div class="album-meta" style="margin-bottom:8px">
            ${album.club ? `<span class="badge">${esc(getClubLabel(album.club))}</span>` : ""}
            ${album.categoria ? `<span class="badge">${esc(getCategoriaLabel(album.categoria))}</span>` : ""}
            ${album.fecha ? `<span>${esc(formatFecha(album.fecha))}</span>` : ""}
          </div>
          <h1>${esc(album.titulo)}</h1>
          ${album.descripcion ? `<p>${esc(album.descripcion)}</p>` : ""}
        </div>

        ${
          medios.length
            ? `<div class="media-grid" id="albumMediaGrid">
                ${medios
                  .map((m, idx) => {
                    if (m.tipo === "foto") {
                      const thumb = getMedioFotoUrl(m);
                      return `
                        <button type="button" class="media-tile" data-idx="${idx}" aria-label="${esc(m.descripcion || `Ver foto ${idx + 1}`)}">
                          ${thumb ? `<img src="${esc(thumb)}" alt="${esc(m.descripcion || `Foto ${idx + 1}`)}" loading="lazy" />` : `<div class="album-cover-placeholder">Foto</div>`}
                        </button>
                      `;
                    }
                    const isFb = m.tipo === "facebook" || m.miniatura === null;
                    const thumb = !isFb ? sanitizeUrl(m.miniatura) : "";
                    return `
                      <button type="button" class="media-tile" data-idx="${idx}" aria-label="${esc(m.descripcion || `Ver video ${idx + 1}`)}">
                        ${
                          isFb || !thumb
                            ? `<div class="media-tile-fb">
                                <span class="play-circle" aria-hidden="true">▶</span>
                                <span>Video</span>
                              </div>`
                            : `<img src="${esc(thumb)}" alt="${esc(m.descripcion || `Video ${idx + 1}`)}" loading="lazy" />
                               <span class="play-badge" aria-hidden="true"><span class="play-circle">▶</span></span>`
                        }
                      </button>
                    `;
                  })
                  .join("")}
              </div>`
            : `<div class="notice notice-info">Este álbum todavía no tiene fotos ni videos.</div>`
        }
      </div>
    `;

    document.querySelectorAll("#albumMediaGrid .media-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        const idx = Number(tile.getAttribute("data-idx") || 0);
        openLightbox(medios, idx);
      });
    });
  } catch (e) {
    mainEl.innerHTML = `
      <div class="container">
        <div style="padding-top:20px;margin-bottom:14px"><a class="btn btn-ghost btn-sm" href="#/galeria">← Volver a la galería</a></div>
        <div class="notice notice-error">${esc(e?.message || "No se pudo cargar el álbum.")}</div>
      </div>
    `;
  }
}

/* 5. SUMATE */
function renderSumate() {
  const horario = getHorario();

  mainEl.innerHTML = `
    <div class="container">
      <div class="page-head">
        <h1>${esc(textoSeccion("unirte").titulo)}</h1>
        ${textoSeccion("unirte").texto ? `<p>${esc(textoSeccion("unirte").texto)}</p>` : ""}
      </div>

      ${renderPasosHtml()}

      <p class="lead" style="margin-bottom:10px">Reuniones del club:</p>
      <div class="horarios">
        <span>🕓 <b>${esc(horario)}</b></span>
      </div>

      ${buildActionButtons({ incluirMasRecursos: true })}

      <div class="grid-2 section-gap revelar">
        <div class="card">
          <h2 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.2rem;color:var(--navy)">Menores de 6 años</h2>
          <p style="margin:0;color:var(--muted)">Pueden venir en familia para conocer el club y acompañar.</p>
        </div>
        <div class="card">
          <h2 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.2rem;color:var(--navy)">16 años o más</h2>
          <p style="margin:0;color:var(--muted)">Líderes en formación y Guías Mayores.</p>
        </div>
      </div>
    </div>
  `;

  setupRevealObserver();
}

/* 6. REDES */
function renderRedes() {
  const avRedes = buildSocialButtonsHtml("aventureros");
  const cqRedes = buildSocialButtonsHtml("conquistadores");

  mainEl.innerHTML = `
    <div class="container">
      <div class="page-head">
        <h1>${esc(textoSeccion("redes").titulo)}</h1>
        ${textoSeccion("redes").texto ? `<p>${esc(textoSeccion("redes").texto)}</p>` : ""}
      </div>

      <div class="seguinos revelar">
        <div class="s">
          <img src="${esc(AV_LOGO)}" alt="Logo Aventureros" />
          <div>
            <b>Aventureros Halcones del Rey</b>
            <div class="redes">${avRedes || `<span style="color:var(--muted);font-size:0.9rem">Sin enlaces configurados todavía.</span>`}</div>
          </div>
        </div>
        <div class="s">
          <img src="${esc(CQ_LOGO)}" alt="Logo Conquistadores" />
          <div>
            <b>Conquistadores Halcones del Rey</b>
            <div class="redes">${cqRedes || `<span style="color:var(--muted);font-size:0.9rem">Sin enlaces configurados todavía.</span>`}</div>
          </div>
        </div>
      </div>
    </div>
  `;

  setupRevealObserver();
}

/* 7. PANEL (#/panel) */
function puede(permiso) {
  return Boolean(state.sesion && (state.sesion.esAdmin || state.sesion.permisos?.[permiso]));
}

function pestañasPanel() {
  const t = [];
  if (puede("galeria_crear") || puede("galeria_editar_todos")) t.push(["albumes", "Álbumes"]);
  if (puede("anuncio_reloj") || puede("textos")) t.push(["portada", "Portada y reloj"]);
  if (puede("textos")) t.push(["contenido", "Contenido"]);
  if (puede("redes_contacto")) t.push(["redes", "Redes y contacto"]);
  if (state.sesion?.esAdmin) {
    t.push(["secciones", "Secciones"]);
    t.push(["usuarios", "Usuarios y permisos"]);
  }
  return t;
}

async function renderPanel() {
  const needsPasswordSetup =
    state.eventoSesion === "INVITADO" || state.eventoSesion === "PASSWORD_RECOVERY";

  if (needsPasswordSetup) {
    renderPasswordSetupPanel();
    return;
  }

  if (!state.sesion) {
    renderLoginPanel();
    return;
  }

  // Releer el usuario por si el administrador le cambió los permisos
  try {
    const fresco = await api.usuarioActual();
    if (!fresco) {
      state.sesion = null;
      renderLoginPanel();
      return;
    }
    state.sesion = fresco;
  } catch { /* sin conexión: se usa lo que había */ }

  const user = state.sesion;
  const tabs = pestañasPanel();
  const ids = tabs.map(([id]) => id);
  if (state.panelTab === "editar" && !ids.includes("albumes")) state.panelTab = "";
  if (state.panelTab !== "editar" && !ids.includes(state.panelTab)) state.panelTab = ids[0] || "";

  mainEl.innerHTML = `
    <div class="container">
      <div class="page-head" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
        <div>
          <h1>Panel</h1>
          <p>Hola, <strong>${esc(user.nombre || user.correo)}</strong> (${user.esAdmin ? "administrador" : "editor"})</p>
        </div>
        <button id="logoutBtn" type="button" class="btn btn-ghost btn-sm">Cerrar sesión</button>
      </div>

      ${
        tabs.length
          ? `<div class="panel-tabs" role="tablist" aria-label="Secciones del panel">
              ${tabs.map(([id, nombre]) => `
                <button type="button" class="chip ${state.panelTab === id || (id === "albumes" && state.panelTab === "editar") ? "is-selected" : ""}" data-tab="${id}">${esc(nombre)}</button>
              `).join("")}
            </div>`
          : ""
      }

      <div id="panelContent"></div>
    </div>
  `;

  document.getElementById("logoutBtn").addEventListener("click", async () => {
    try {
      await api.cerrarSesion();
      state.sesion = null;
      state.panelTab = "albumes";
      state.albumEditandoId = null;
      showToast("Sesión cerrada.");
      await renderPanel();
    } catch (e) {
      showToast(e?.message || "No se pudo cerrar sesión.");
    }
  });

  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      state.panelTab = btn.getAttribute("data-tab");
      if (state.panelTab === "albumes") state.albumEditandoId = null;
      await renderPanel();
    });
  });

  const tab = state.panelTab;
  if (!tabs.length) {
    document.getElementById("panelContent").innerHTML =
      `<div class="notice notice-info">Todavía no tenés permisos asignados. Pedile al administrador del club que te los active.</div>`;
  } else if (tab === "editar" && state.albumEditandoId) {
    await renderEditarAlbum(state.albumEditandoId);
  } else if (tab === "portada") {
    renderPanelPortada();
  } else if (tab === "contenido") {
    renderPanelContenido();
  } else if (tab === "redes") {
    renderPanelRedes();
  } else if (tab === "secciones") {
    renderPanelSecciones();
  } else if (tab === "usuarios") {
    await renderPanelUsuarios();
  } else {
    state.panelTab = "albumes";
    await renderMisAlbumes();
  }
}

function renderLoginPanel() {
  mainEl.innerHTML = `
    <div class="container" style="max-width:460px">
      <div class="page-head">
        <h1>Entrar al panel</h1>
        <p>Ingresá con tu correo y contraseña.</p>
      </div>

      <form id="loginForm" class="card form-grid">
        <div class="field">
          <label for="loginCorreo">Correo</label>
          <input id="loginCorreo" type="email" required autocomplete="email" />
        </div>
        <div class="field">
          <label for="loginClave">Contraseña</label>
          <input id="loginClave" type="password" required autocomplete="current-password" />
        </div>
        <div id="loginMsg"></div>
        <button id="loginSubmit" type="submit" class="btn btn-navy">Entrar</button>
        <button id="forgotBtn" type="button" class="btn btn-ghost btn-sm">Olvidé mi contraseña</button>
      </form>
    </div>
  `;

  const form = document.getElementById("loginForm");
  const msg = document.getElementById("loginMsg");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.innerHTML = "";
    const correo = document.getElementById("loginCorreo").value.trim();
    const clave = document.getElementById("loginClave").value;
    try {
      const user = await api.iniciarSesion(correo, clave);
      state.sesion = user;
      state.eventoSesion = "SIGNED_IN";
      await renderPanel();
    } catch (err) {
      msg.innerHTML = `<div class="notice notice-error">${esc(err?.message || "No se pudo iniciar sesión.")}</div>`;
    }
  });

  document.getElementById("forgotBtn").addEventListener("click", async () => {
    const correo = document.getElementById("loginCorreo").value.trim();
    if (!correo) {
      msg.innerHTML = `<div class="notice notice-info">Escribí tu correo arriba y tocá «Olvidé mi contraseña».</div>`;
      return;
    }
    try {
      await api.pedirCambioClave(correo);
      msg.innerHTML = `<div class="notice notice-success">Te enviamos un enlace para cambiar tu contraseña.</div>`;
    } catch (err) {
      msg.innerHTML = `<div class="notice notice-error">${esc(err?.message || "No se pudo enviar el correo.")}</div>`;
    }
  });
}

function renderPasswordSetupPanel() {
  mainEl.innerHTML = `
    <div class="container" style="max-width:460px">
      <div class="page-head">
        <h1>Elegir contraseña</h1>
        <p>Ingresá tu nueva contraseña (mínimo 8 caracteres).</p>
      </div>

      <form id="passForm" class="card form-grid">
        <div class="field">
          <label for="newPass">Nueva contraseña</label>
          <input id="newPass" type="password" minlength="8" required autocomplete="new-password" />
        </div>
        <div class="field">
          <label for="newPass2">Repetir contraseña</label>
          <input id="newPass2" type="password" minlength="8" required autocomplete="new-password" />
        </div>
        <div id="passMsg"></div>
        <button type="submit" class="btn btn-navy">Guardar contraseña</button>
      </form>
    </div>
  `;

  document.getElementById("passForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("passMsg");
    const p1 = document.getElementById("newPass").value;
    const p2 = document.getElementById("newPass2").value;
    if (p1.length < 8) {
      msg.innerHTML = `<div class="notice notice-error">La contraseña debe tener al menos 8 caracteres.</div>`;
      return;
    }
    if (p1 !== p2) {
      msg.innerHTML = `<div class="notice notice-error">Las contraseñas no coinciden.</div>`;
      return;
    }
    try {
      await api.cambiarClave(p1);
      state.eventoSesion = null;
      state.sesion = await api.usuarioActual();
      showToast("Contraseña actualizada.");
      await renderPanel();
    } catch (err) {
      msg.innerHTML = `<div class="notice notice-error">${esc(err?.message || "No se pudo cambiar la contraseña.")}</div>`;
    }
  });
}

function puedeEditarAlbum(album) {
  const u = state.sesion;
  if (!u || !album) return false;
  if (u.esAdmin || puede("galeria_editar_todos")) return true;
  return puede("galeria_crear") && album.creadoPor === u.id;
}

async function renderMisAlbumes() {
  const container = document.getElementById("panelContent");
  container.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px">
      <h2 style="margin:0;font-family:var(--font-display);font-size:1.35rem;color:var(--navy)">Álbumes</h2>
      ${puede("galeria_crear") ? `<button id="nuevoAlbumBtn" type="button" class="btn btn-oro btn-sm">Nuevo álbum</button>` : ""}
    </div>
    <div id="nuevoAlbumBox" style="margin-bottom:18px"></div>
    <div id="misAlbumesLista"><div class="notice notice-info">Cargando álbumes…</div></div>
  `;

  const nuevoBox = document.getElementById("nuevoAlbumBox");
  document.getElementById("nuevoAlbumBtn")?.addEventListener("click", () => {
    if (nuevoBox.innerHTML.trim()) {
      nuevoBox.innerHTML = "";
      return;
    }
    nuevoBox.innerHTML = `
      <form id="createAlbumForm" class="card form-grid">
        <h3 style="margin:0;font-family:var(--font-display);font-size:1.15rem">Crear álbum</h3>
        <div class="field">
          <label for="albTitulo">Título</label>
          <input id="albTitulo" type="text" required />
        </div>
        <div class="field">
          <label for="albDesc">Descripción</label>
          <textarea id="albDesc"></textarea>
        </div>
        <div class="grid-2">
          <div class="field">
            <label for="albFecha">Fecha</label>
            <input id="albFecha" type="date" value="${new Date().toISOString().slice(0, 10)}" />
          </div>
          <div class="field">
            <label for="albClub">Club</label>
            <select id="albClub">
              ${(api.CLUBES || []).map((c) => `<option value="${esc(c.id)}">${esc(c.nombre)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="field">
          <label for="albCat">Categoría</label>
          <select id="albCat">
            ${(api.CATEGORIAS || []).map((cat) => `<option value="${esc(cat.id)}">${esc(cat.nombre)}</option>`).join("")}
          </select>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button type="submit" class="btn btn-navy btn-sm">Crear y editar</button>
          <button type="button" id="cancelCreateAlbum" class="btn btn-ghost btn-sm">Cancelar</button>
        </div>
      </form>
    `;

    document.getElementById("cancelCreateAlbum").addEventListener("click", () => {
      nuevoBox.innerHTML = "";
    });

    document.getElementById("createAlbumForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const created = await api.crearAlbum({
          titulo: document.getElementById("albTitulo").value.trim(),
          descripcion: document.getElementById("albDesc").value.trim(),
          fecha: document.getElementById("albFecha").value,
          club: document.getElementById("albClub").value,
          categoria: document.getElementById("albCat").value,
          publicado: false,
        });
        showToast("Álbum creado.");
        state.albumEditandoId = created.id;
        state.panelTab = "editar";
        await renderPanel();
      } catch (err) {
        showToast(err?.message || "No se pudo crear el álbum.");
      }
    });
  });

  const listaEl = document.getElementById("misAlbumesLista");
  try {
    const res = await api.listarAlbumes({ limite: 100, pagina: 0 });
    const todos = Array.isArray(res?.albumes) ? res.albumes : [];
    const visibles = state.sesion.esAdmin || puede("galeria_editar_todos")
      ? todos
      : todos.filter((a) => a.creadoPor === state.sesion.id);

    if (!visibles.length) {
      listaEl.innerHTML = `<div class="notice notice-info">Todavía no hay álbumes para mostrar.</div>`;
      return;
    }

    listaEl.innerHTML = `
      <div class="grid-3">
        ${visibles
          .map((a) => {
            const editable = puedeEditarAlbum(a);
            const cover = sanitizeUrl(a.portada);
            return `
              <article class="card album-card">
                <div class="album-cover">
                  ${
                    cover
                      ? `<img src="${esc(cover)}" alt="${esc(a.titulo)}" loading="lazy" />`
                      : `<div class="album-cover-placeholder">${esc(a.titulo)}</div>`
                  }
                </div>
                <div class="album-body">
                  <div class="album-meta">
                    <span class="badge ${a.publicado ? "badge-pub" : "badge-draft"}">${a.publicado ? "Publicado" : "Borrador"}</span>
                    ${a.club ? `<span class="badge">${esc(getClubLabel(a.club))}</span>` : ""}
                  </div>
                  <h3 style="margin:0;font-family:var(--font-display);font-size:1.15rem">${esc(a.titulo)}</h3>
                  <div class="album-meta">
                    <span>${Number(a.cantFotos || 0)} fotos</span>
                    <span>·</span>
                    <span>${Number(a.cantVideos || 0)} videos</span>
                  </div>
                  ${
                    editable
                      ? `<div style="margin-top:auto;padding-top:8px;display:flex;gap:8px;flex-wrap:wrap">
                          <button type="button" class="btn btn-navy btn-sm" data-edit-album="${esc(a.id)}">Editar</button>
                          <a class="btn btn-ghost btn-sm" href="#/album/${encodeURIComponent(a.id)}">Ver</a>
                        </div>`
                      : `<a class="btn btn-ghost btn-sm" style="margin-top:auto" href="#/album/${encodeURIComponent(a.id)}">Ver</a>`
                  }
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;

    listaEl.querySelectorAll("[data-edit-album]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        state.albumEditandoId = btn.getAttribute("data-edit-album");
        state.panelTab = "editar";
        await renderPanel();
      });
    });
  } catch (e) {
    listaEl.innerHTML = `<div class="notice notice-error">${esc(e?.message || "No se pudieron cargar los álbumes.")}</div>`;
  }
}

async function renderEditarAlbum(albumId) {
  const container = document.getElementById("panelContent");
  container.innerHTML = `<div class="notice notice-info">Cargando álbum…</div>`;

  try {
    const data = await api.obtenerAlbum(albumId);
    const album = data?.album;
    let medios = Array.isArray(data?.medios) ? [...data.medios] : [];

    if (!album || !puedeEditarAlbum(album)) {
      container.innerHTML = `<div class="notice notice-error">No tenés permiso para editar este álbum.</div>`;
      return;
    }

    container.innerHTML = `
      <div style="margin-bottom:14px">
        <button id="backToAlbumsBtn" type="button" class="btn btn-ghost btn-sm">← Volver a mis álbumes</button>
      </div>

      <form id="editAlbumForm" class="card form-grid" style="margin-bottom:20px">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">
          <h2 style="margin:0;font-family:var(--font-display);font-size:1.35rem">Editar álbum</h2>
          <span class="badge ${album.publicado ? "badge-pub" : "badge-draft"}" id="albumStatusBadge">${album.publicado ? "Publicado" : "Borrador"}</span>
        </div>

        <div class="field">
          <label for="edTitulo">Título</label>
          <input id="edTitulo" type="text" value="${esc(album.titulo)}" required />
        </div>

        <div class="field">
          <label for="edDesc">Descripción</label>
          <textarea id="edDesc">${esc(album.descripcion || "")}</textarea>
        </div>

        <div class="grid-2">
          <div class="field">
            <label for="edFecha">Fecha</label>
            <input id="edFecha" type="date" value="${esc(album.fecha || "")}" />
          </div>
          <div class="field">
            <label for="edClub">Club</label>
            <select id="edClub">
              ${(api.CLUBES || [])
                .map((c) => `<option value="${esc(c.id)}" ${album.club === c.id ? "selected" : ""}>${esc(c.nombre)}</option>`)
                .join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="edCat">Categoría</label>
          <select id="edCat">
            ${(api.CATEGORIAS || [])
              .map((cat) => `<option value="${esc(cat.id)}" ${album.categoria === cat.id ? "selected" : ""}>${esc(cat.nombre)}</option>`)
              .join("")}
          </select>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px">
          <button type="submit" class="btn btn-navy btn-sm">Guardar cambios</button>
          ${puede("galeria_publicar") ? `<button type="button" id="togglePublishBtn" class="btn btn-oro btn-sm">${album.publicado ? "Pasar a borrador" : "Publicar"}</button>` : `<span class="ayuda">Un administrador lo publica cuando esté listo.</span>`}
          <button type="button" id="deleteAlbumBtn" class="btn btn-danger btn-sm">Borrar álbum</button>
        </div>
      </form>

      <div class="card form-grid" style="margin-bottom:20px">
        <h3 style="margin:0;font-family:var(--font-display);font-size:1.2rem">Subir fotos</h3>
        <div class="field">
          <label for="photoInput">Elegir fotos (galería o cámara)</label>
          <input id="photoInput" type="file" accept="image/*" multiple />
        </div>
        <div id="uploadProgressBox" hidden>
          <div id="uploadProgressText" style="font-size:0.9rem;font-weight:600;margin-bottom:6px"></div>
          <div class="progress-track"><div class="progress-fill" id="uploadProgressFill"></div></div>
        </div>
        <div id="uploadErrorsBox"></div>
      </div>

      <div class="card form-grid" style="margin-bottom:20px">
        <h3 style="margin:0;font-family:var(--font-display);font-size:1.2rem">Agregar video</h3>
        <div class="field">
          <label for="videoUrlInput">Enlace de YouTube o Facebook</label>
          <input id="videoUrlInput" type="url" placeholder="https://..." />
        </div>
        <div id="videoPreviewBox"></div>
        <div class="field">
          <label for="videoDescInput">Descripción (opcional)</label>
          <input id="videoDescInput" type="text" />
        </div>
        <div>
          <button id="addVideoBtn" type="button" class="btn btn-navy btn-sm">Agregar video al álbum</button>
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.2rem">Fotos y videos del álbum</h3>
        <p style="margin:0 0 14px;color:var(--muted);font-size:0.9rem">Reordená con ◀ ▶ (o arrastrando en la compu), elegí la portada o borrá elementos.</p>
        <div class="media-edit-list" id="mediaEditList"></div>
      </div>
    `;

    document.getElementById("backToAlbumsBtn").addEventListener("click", async () => {
      state.albumEditandoId = null;
      state.panelTab = "albumes";
      await renderPanel();
    });

    document.getElementById("editAlbumForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        await api.editarAlbum(album.id, {
          titulo: document.getElementById("edTitulo").value.trim(),
          descripcion: document.getElementById("edDesc").value.trim(),
          fecha: document.getElementById("edFecha").value,
          club: document.getElementById("edClub").value,
          categoria: document.getElementById("edCat").value,
        });
        showToast("Álbum guardado.");
      } catch (err) {
        showToast(err?.message || "No se pudo guardar el álbum.");
      }
    });

    const pubBtn = document.getElementById("togglePublishBtn");
    const statusBadge = document.getElementById("albumStatusBadge");
    let currentPublished = Boolean(album.publicado);

    pubBtn?.addEventListener("click", async () => {
      try {
        const nextPub = !currentPublished;
        await api.publicarAlbum(album.id, nextPub);
        currentPublished = nextPub;
        pubBtn.textContent = currentPublished ? "Pasar a borrador" : "Publicar";
        statusBadge.textContent = currentPublished ? "Publicado" : "Borrador";
        statusBadge.className = `badge ${currentPublished ? "badge-pub" : "badge-draft"}`;
        showToast(currentPublished ? "Álbum publicado." : "Álbum pasado a borrador.");
      } catch (err) {
        showToast(err?.message || "No se pudo cambiar el estado.");
      }
    });

    document.getElementById("deleteAlbumBtn").addEventListener("click", async () => {
      const ok = window.confirm("¿Seguro que querés borrar este álbum y todo su contenido?");
      if (!ok) return;
      try {
        await api.borrarAlbum(album.id);
        showToast("Álbum borrado.");
        state.albumEditandoId = null;
        state.panelTab = "albumes";
        await renderPanel();
      } catch (err) {
        showToast(err?.message || "No se pudo borrar el álbum.");
      }
    });

    const photoInput = document.getElementById("photoInput");
    const progBox = document.getElementById("uploadProgressBox");
    const progText = document.getElementById("uploadProgressText");
    const progFill = document.getElementById("uploadProgressFill");
    const errBox = document.getElementById("uploadErrorsBox");

    photoInput.addEventListener("change", async () => {
      const files = Array.from(photoInput.files || []);
      if (!files.length) return;
      errBox.innerHTML = "";
      progBox.hidden = false;
      progFill.style.width = "0%";
      progText.textContent = `Subiendo 0 de ${files.length}…`;

      try {
        const res = await api.subirFotos(album.id, files, {
          alProgreso({ hechas, total, nombre }) {
            const pct = total ? Math.round((hechas / total) * 100) : 0;
            progFill.style.width = `${pct}%`;
            progText.textContent = `Subiendo ${hechas} de ${total}${nombre ? ` · ${nombre}` : ""}`;
          },
        });

        const subidas = Array.isArray(res?.subidas) ? res.subidas : [];
        const fallidas = Array.isArray(res?.fallidas) ? res.fallidas : [];
        medios = [...medios, ...subidas];
        paintMediosList();

        if (fallidas.length) {
          errBox.innerHTML = `<div class="notice notice-error">${fallidas.map((f) => `${esc(f.nombre)}: ${esc(f.error)}`).join("<br>")}</div>`;
        } else {
          showToast(`Se ${subidas.length === 1 ? "subió 1 foto" : `subieron ${subidas.length} fotos`}.`);
        }
      } catch (err) {
        errBox.innerHTML = `<div class="notice notice-error">${esc(err?.message || "Error al subir fotos.")}</div>`;
      } finally {
        photoInput.value = "";
      }
    });

    const videoUrlInput = document.getElementById("videoUrlInput");
    const videoPreviewBox = document.getElementById("videoPreviewBox");

    const updateVideoPreview = () => {
      const raw = videoUrlInput.value.trim();
      if (!raw) {
        videoPreviewBox.innerHTML = "";
        return;
      }
      const info = api.analizarVideo(raw);
      if (!info) {
        videoPreviewBox.innerHTML = `<div class="notice notice-error">Enlace de video no reconocido.</div>`;
        return;
      }
      if (info.miniatura) {
        videoPreviewBox.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px" class="notice notice-info">
            <img src="${esc(sanitizeUrl(info.miniatura))}" alt="Vista previa" style="width:110px;height:64px;object-fit:cover;border-radius:8px" />
            <span>Video detectado (${esc(info.tipo)}${info.vertical ? " · vertical" : ""}).</span>
          </div>
        `;
      } else {
        videoPreviewBox.innerHTML = `<div class="notice notice-info">Video de Facebook detectado (se mostrará con fondo y botón de play).</div>`;
      }
    };

    videoUrlInput.addEventListener("input", updateVideoPreview);

    document.getElementById("addVideoBtn").addEventListener("click", async () => {
      const enlace = videoUrlInput.value.trim();
      const desc = document.getElementById("videoDescInput").value.trim();
      if (!enlace) {
        showToast("Pegá un enlace de video.");
        return;
      }
      try {
        const added = await api.agregarVideo(album.id, enlace, desc);
        medios.push(added);
        videoUrlInput.value = "";
        document.getElementById("videoDescInput").value = "";
        videoPreviewBox.innerHTML = "";
        paintMediosList();
        showToast("Video agregado.");
      } catch (err) {
        showToast(err?.message || "No se pudo agregar el video.");
      }
    });

    const listEl = document.getElementById("mediaEditList");
    let draggedId = null;

    function paintMediosList() {
      if (!medios.length) {
        listEl.innerHTML = `<div class="notice notice-info" style="grid-column:1/-1">No hay medios en este álbum.</div>`;
        return;
      }
      listEl.innerHTML = medios
        .map((m) => {
          const isFoto = m.tipo === "foto";
          const thumb = isFoto ? getMedioFotoUrl(m) : sanitizeUrl(m.miniatura);
          const isPortada = album.portadaId && album.portadaId === m.id;
          return `
            <div class="media-edit-item" draggable="true" data-mid="${esc(m.id)}">
              <div class="media-edit-thumb">
                ${
                  thumb
                    ? `<img src="${esc(thumb)}" alt="${esc(m.descripcion || m.tipo)}" loading="lazy" />`
                    : `<span style="font-weight:700;font-size:0.85rem">${isFoto ? "Foto" : "Video"}</span>`
                }
              </div>
              <div style="font-size:0.82rem;font-weight:600;word-break:break-word">${esc(m.descripcion || m.tipo)}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto">
                ${
                  isFoto
                    ? `<button type="button" class="btn btn-ghost btn-sm" data-cover="${esc(m.id)}">${isPortada ? "Portada ✓" : "Portada"}</button>`
                    : ""
                }
                <button type="button" class="btn btn-ghost btn-sm" data-move="${esc(m.id)}" data-dir="-1" aria-label="Mover antes">◀</button>
                <button type="button" class="btn btn-ghost btn-sm" data-move="${esc(m.id)}" data-dir="1" aria-label="Mover después">▶</button>
                <button type="button" class="btn btn-danger btn-sm" data-del-medio="${esc(m.id)}">Borrar</button>
              </div>
            </div>
          `;
        })
        .join("");

      listEl.querySelectorAll(".media-edit-item").forEach((item) => {
        item.addEventListener("dragstart", () => {
          draggedId = item.getAttribute("data-mid");
          item.classList.add("is-dragging");
        });
        item.addEventListener("dragend", () => {
          item.classList.remove("is-dragging");
        });
        item.addEventListener("dragover", (e) => {
          e.preventDefault();
        });
        item.addEventListener("drop", async (e) => {
          e.preventDefault();
          const targetId = item.getAttribute("data-mid");
          if (!draggedId || !targetId || draggedId === targetId) return;
          const fromIdx = medios.findIndex((x) => x.id === draggedId);
          const toIdx = medios.findIndex((x) => x.id === targetId);
          if (fromIdx < 0 || toIdx < 0) return;
          const [moved] = medios.splice(fromIdx, 1);
          medios.splice(toIdx, 0, moved);
          paintMediosList();
          try {
            await api.reordenarMedios(medios.map((x) => x.id));
            showToast("Orden guardado.");
          } catch (err) {
            showToast(err?.message || "No se pudo reordenar.");
          }
        });
      });

      listEl.querySelectorAll("[data-move]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const idx = medios.findIndex((x) => x.id === btn.getAttribute("data-move"));
          const dest = idx + Number(btn.getAttribute("data-dir"));
          if (idx < 0 || dest < 0 || dest >= medios.length) return;
          [medios[idx], medios[dest]] = [medios[dest], medios[idx]];
          paintMediosList();
          try {
            await api.reordenarMedios(medios.map((x) => x.id));
          } catch (err) {
            showToast(err?.message || "No se pudo reordenar.");
          }
        });
      });

      listEl.querySelectorAll("[data-cover]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const mid = btn.getAttribute("data-cover");
          try {
            await api.elegirPortada(album.id, mid);
            album.portadaId = mid;
            paintMediosList();
            showToast("Portada actualizada.");
          } catch (err) {
            showToast(err?.message || "No se pudo elegir la portada.");
          }
        });
      });

      listEl.querySelectorAll("[data-del-medio]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const mid = btn.getAttribute("data-del-medio");
          const target = medios.find((x) => x.id === mid);
          if (!target) return;
          try {
            await api.borrarMedio(target);
            medios = medios.filter((x) => x.id !== mid);
            paintMediosList();
            showToast("Elemento borrado.");
          } catch (err) {
            showToast(err?.message || "No se pudo borrar el elemento.");
          }
        });
      });
    }

    paintMediosList();
  } catch (e) {
    container.innerHTML = `<div class="notice notice-error">${esc(e?.message || "No se pudo cargar el álbum.")}</div>`;
  }
}

/* Usuarios y permisos (solo administrador) */
async function renderPanelUsuarios() {
  const container = document.getElementById("panelContent");
  container.innerHTML = `
    <form id="inviteUserForm" class="card form-grid" style="margin-bottom:20px">
      <h2 class="panel-titulo">Invitar a alguien</h2>
      <p class="ayuda">Le llega un correo para elegir su contraseña. Los editores nuevos empiezan pudiendo crear y publicar álbumes; después le ajustás los permisos acá abajo.</p>
      <div class="grid-3">
        <div class="field">
          <label for="invCorreo">Correo</label>
          <input id="invCorreo" type="email" required />
        </div>
        <div class="field">
          <label for="invNombre">Nombre</label>
          <input id="invNombre" type="text" required />
        </div>
        <div class="field">
          <label for="invRol">Rol</label>
          <select id="invRol">
            <option value="editor">Editor</option>
            <option value="admin">Administrador</option>
          </select>
        </div>
      </div>
      <div><button type="submit" class="btn btn-navy btn-sm">Enviar invitación</button></div>
    </form>
    <div id="usuariosLista"><div class="notice notice-info">Cargando usuarios…</div></div>
  `;

  const listaEl = document.getElementById("usuariosLista");

  const cargar = async () => {
    try {
      const users = await api.listarUsuarios();
      listaEl.innerHTML = (users || [])
        .map((u) => {
          const esYo = u.id === state.sesion?.id;
          const permisos = u.permisos || {};
          return `
            <div class="user-card ${u.activo ? "" : "inactivo"}" data-uid="${esc(u.id)}">
              <div class="user-cabeza">
                <div>
                  <strong>${esc(u.nombre || u.correo)}${esYo ? " (vos)" : ""}</strong>
                  <div class="ayuda">${esc(u.correo || "")} · ${u.activo ? "activo" : "desactivado"}</div>
                </div>
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                  <select aria-label="Rol de ${esc(u.correo)}" data-rol-id="${esc(u.id)}" class="select-chico">
                    <option value="editor" ${u.rol === "editor" ? "selected" : ""}>Editor</option>
                    <option value="admin" ${u.rol === "admin" ? "selected" : ""}>Administrador</option>
                  </select>
                  <button type="button" class="btn btn-ghost btn-sm" data-toggle-active="${esc(u.id)}" data-next-active="${u.activo ? "false" : "true"}">
                    ${u.activo ? "Desactivar" : "Activar"}
                  </button>
                </div>
              </div>
              ${
                u.rol === "admin"
                  ? `<p class="ayuda" style="margin:10px 0 0">Los administradores pueden hacer todo.</p>`
                  : `<fieldset class="permisos">
                      <legend>Qué puede hacer</legend>
                      ${api.PERMISOS.map((p) => `
                        <label class="interruptor">
                          <input type="checkbox" data-perm="${p.id}" ${permisos[p.id] ? "checked" : ""} />
                          <span>${esc(p.nombre)}</span>
                        </label>
                      `).join("")}
                    </fieldset>`
              }
            </div>
          `;
        })
        .join("");

      listaEl.querySelectorAll("[data-rol-id]").forEach((sel) => {
        sel.addEventListener("change", async () => {
          try {
            await api.cambiarRol(sel.getAttribute("data-rol-id"), sel.value);
            showToast("Rol actualizado.");
            await cargar();
          } catch (err) {
            showToast(err?.message || "No se pudo cambiar el rol.");
            await cargar();
          }
        });
      });

      listaEl.querySelectorAll("[data-toggle-active]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.getAttribute("data-toggle-active");
          const nextAct = btn.getAttribute("data-next-active") === "true";
          try {
            await api.activarUsuario(id, nextAct);
            showToast(nextAct ? "Cuenta activada." : "Cuenta desactivada.");
            await cargar();
          } catch (err) {
            showToast(err?.message || "No se pudo actualizar la cuenta.");
          }
        });
      });

      listaEl.querySelectorAll(".user-card").forEach((card) => {
        card.querySelectorAll("[data-perm]").forEach((chk) => {
          chk.addEventListener("change", async () => {
            const permisos = {};
            card.querySelectorAll("[data-perm]").forEach((c) => { permisos[c.dataset.perm] = c.checked; });
            try {
              await api.cambiarPermisos(card.dataset.uid, permisos);
              showToast("Permisos guardados.");
            } catch (err) {
              chk.checked = !chk.checked;
              showToast(err?.message || "No se pudieron guardar los permisos.");
            }
          });
        });
      });
    } catch (e) {
      listaEl.innerHTML = `<div class="notice notice-error">${esc(e?.message || "No se pudieron cargar los usuarios.")}</div>`;
    }
  };

  document.getElementById("inviteUserForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const res = await api.invitarUsuario({
        correo: document.getElementById("invCorreo").value.trim(),
        nombre: document.getElementById("invNombre").value.trim(),
        rol: document.getElementById("invRol").value,
      });
      e.target.reset();
      showToast(res?.yaExistia ? "Esa persona ya tenía cuenta: se actualizó su rol." : "Invitación enviada.");
      await cargar();
    } catch (err) {
      showToast(err?.message || "No se pudo enviar la invitación.");
    }
  });

  await cargar();
}

/* Guardar ajustes y refrescar lo que se ve */
async function guardarYRefrescar(cambios, mensaje = "Cambios guardados.") {
  await api.guardarAjustes(cambios);
  Object.entries(cambios).forEach(([k, v]) => {
    state.ajustes[k] = typeof v === "string" ? v : JSON.stringify(v);
  });
  aplicarSecciones();
  showToast(mensaje);
}

/* Portada y reloj */
function renderPanelPortada() {
  const container = document.getElementById("panelContent");
  const s = state.ajustes || {};
  const cfg = reunionConfig();
  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

  const bloqueReloj = puede("anuncio_reloj")
    ? `
      <form id="relojForm" class="card form-grid" style="margin-bottom:20px">
        <h2 class="panel-titulo">Reloj de la próxima reunión</h2>
        <label class="interruptor">
          <input type="checkbox" id="rjPausado" ${cfg.pausado ? "checked" : ""} />
          <span>Pausar el reloj: en la portada se ve todo en cero</span>
        </label>
        <p class="ayuda">Usalo en épocas sin actividad (vacaciones, receso). Explicá el motivo en el anuncio de abajo.</p>
        <div class="grid-3">
          <div class="field">
            <label for="rjDia">Día de reunión</label>
            <select id="rjDia">
              ${DIAS.map((d, i) => `<option value="${i}" ${cfg.dia === i ? "selected" : ""}>${d}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="rjIni">Empieza</label>
            <input id="rjIni" type="time" value="${hhmm(cfg.ini)}" required />
          </div>
          <div class="field">
            <label for="rjFin">Termina</label>
            <input id="rjFin" type="time" value="${hhmm(cfg.fin)}" required />
          </div>
        </div>
        <div class="field">
          <label for="rjHorario">Horario como se lee en la página</label>
          <input id="rjHorario" type="text" value="${esc(s.horario || getHorario())}" placeholder="Sábados de 16:00 a 18:00" />
        </div>
        <div class="field">
          <label for="rjAviso">Anuncio de la portada (vacío = no se muestra)</label>
          <textarea id="rjAviso" placeholder="Ej.: Estamos de receso por las vacaciones de verano. Volvemos el sábado 7 de marzo.">${esc(s.aviso || "")}</textarea>
        </div>
        <div><button type="submit" class="btn btn-navy">Guardar reloj y anuncio</button></div>
      </form>`
    : "";

  const bloqueTextos = puede("textos")
    ? `
      <form id="portadaForm" class="card form-grid">
        <h2 class="panel-titulo">Textos de la portada</h2>
        <div class="field">
          <label for="ptTitulo">Título grande</label>
          <input id="ptTitulo" type="text" maxlength="60" value="${esc(s.portada_titulo || "Club Halcones del Rey")}" />
        </div>
        <div class="field">
          <label for="ptBienvenida">Texto de bienvenida</label>
          <textarea id="ptBienvenida" maxlength="300">${esc(s.portada_bienvenida || BIENVENIDA_BASE)}</textarea>
        </div>
        <div><button type="submit" class="btn btn-navy">Guardar textos</button></div>
      </form>`
    : "";

  container.innerHTML = bloqueReloj + bloqueTextos;

  // Al cambiar día u hora, se propone el texto del horario («Miércoles de 19:00 a 21:00»)
  const textoHorario = () => {
    const d = DIAS[Number(document.getElementById("rjDia").value)];
    const plural = d.endsWith("s") ? d : `${d}s`;
    return `${plural} de ${document.getElementById("rjIni").value} a ${document.getElementById("rjFin").value}`;
  };
  ["rjDia", "rjIni", "rjFin"].forEach((id) => {
    document.getElementById(id)?.addEventListener("change", () => {
      document.getElementById("rjHorario").value = textoHorario();
    });
  });

  document.getElementById("relojForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const ini = document.getElementById("rjIni").value;
    const fin = document.getElementById("rjFin").value;
    if (aMinutos(fin, 0) <= aMinutos(ini, 0)) {
      showToast("La hora de fin tiene que ser después de la de inicio.");
      return;
    }
    const pausado = document.getElementById("rjPausado").checked;
    const aviso = document.getElementById("rjAviso").value.trim();
    try {
      await guardarYRefrescar({
        reloj_pausado: pausado ? "true" : "false",
        reunion_dia: document.getElementById("rjDia").value,
        reunion_inicio: ini,
        reunion_fin: fin,
        horario: document.getElementById("rjHorario").value.trim(),
        aviso,
      }, pausado && !aviso ? "Guardado. Recordá explicar la pausa en el anuncio." : "Reloj y anuncio guardados.");
    } catch (err) {
      showToast(err?.message || "No se pudo guardar.");
    }
  });

  document.getElementById("portadaForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await guardarYRefrescar({
        portada_titulo: document.getElementById("ptTitulo").value.trim(),
        portada_bienvenida: document.getElementById("ptBienvenida").value.trim(),
      }, "Textos guardados.");
    } catch (err) {
      showToast(err?.message || "No se pudo guardar.");
    }
  });
}

/* Listas editables: textos, íconos (emoji o imagen) y fondos (color o imagen) */
const COLORES_FONDO = [
  ["#ffffff", "Blanco"], ["#fffaf0", "Crema"], ["#f9e4ea", "Rosa vino"], ["#fff1c2", "Amarillo suave"],
  ["#e3f1ea", "Verde suave"], ["#e3f0fb", "Celeste"], ["#efe7fb", "Lila"],
  ["#6e1a33", "Vino"], ["#f5be1e", "Amarillo"], ["#06402b", "Verde"],
];

function campoEditorHtml(c, it) {
  const v = (k) => esc(it[k] || "");
  if (c.tipo === "largo") {
    return `<label class="field ancho"><span>${esc(c.nombre)}</span><textarea data-k="${c.k}" maxlength="${c.max || 400}">${v(c.k)}</textarea></label>`;
  }
  if (c.tipo === "icono") {
    const img = sanitizeUrl(it[c.kImg] || "");
    return `
      <div class="field ancho campo-icono">
        <span>${esc(c.nombre)}</span>
        <div class="icono-fila">
          <div class="icono-vista ${!img && !it[c.k] ? "vacia" : ""}">${img ? `<img src="${esc(img)}" alt="" />` : it[c.k] ? `<span>${v(c.k)}</span>` : `<span>Sin ícono</span>`}</div>
          <input data-k="${c.k}" type="text" maxlength="8" value="${v(c.k)}" placeholder="Emoji" aria-label="Emoji" ${img ? "disabled" : ""} />
          <label class="btn btn-ghost btn-sm subir">
            ${img ? "Cambiar imagen" : "Subir imagen"}
            <input type="file" accept="image/*" data-subir="${c.kImg}" data-tipo="icono" hidden />
          </label>
          ${img ? `<button type="button" class="btn btn-ghost btn-sm" data-quitar="${c.kImg}">Usar emoji</button>` : ""}
          ${img || it[c.k] ? `<button type="button" class="btn btn-ghost btn-sm" data-sinicono="${c.k}|${c.kImg}">Sin ícono</button>` : ""}
        </div>
        <span class="ayuda">Emoji, imagen (${esc(api.MEDIDAS_IMAGEN.icono.texto)}, se recorta al centro; un PNG con fondo transparente queda mejor) o «Sin ícono» para dejar solo el texto con el fondo.</span>
      </div>`;
  }
  if (c.tipo === "fondo") {
    const color = COLOR_OK.test(it[c.k] || "") ? it[c.k] : "#ffffff";
    const img = sanitizeUrl(it[c.kImg] || "");
    return `
      <div class="field ancho campo-fondo">
        <span>${esc(c.nombre)}</span>
        <div class="muestras" role="group" aria-label="Color de fondo">
          ${COLORES_FONDO.map(([hex, nombre]) => `
            <button type="button" class="muestra ${color.toLowerCase() === hex ? "activa" : ""}" style="background:${hex}" data-color="${hex}" data-k="${c.k}" title="${nombre}" aria-label="${nombre}"></button>
          `).join("")}
          <label class="muestra-libre" title="Otro color">
            <input type="color" value="${color}" data-colorlibre="${c.k}" aria-label="Otro color" />
          </label>
        </div>
        <div class="icono-fila">
          ${img ? `<div class="fondo-vista" style="background-image:url('${esc(img)}')"></div>` : ""}
          <label class="btn btn-ghost btn-sm subir">
            ${img ? "Cambiar imagen de fondo" : "Poner imagen de fondo"}
            <input type="file" accept="image/*" data-subir="${c.kImg}" data-tipo="fondo" hidden />
          </label>
          ${img ? `<button type="button" class="btn btn-ghost btn-sm" data-quitar="${c.kImg}">Quitar imagen</button>` : ""}
        </div>
        <span class="ayuda">Imagen ${esc(api.MEDIDAS_IMAGEN.fondo.texto)}. Con imagen, el texto va sobre un recuadro negro semitransparente para que se lea.</span>
      </div>`;
  }
  return `<label class="field ${c.corto ? "corto" : "ancho"}"><span>${esc(c.nombre)}</span><input data-k="${c.k}" type="text" maxlength="${c.max || 80}" value="${v(c.k)}" /></label>`;
}

function editorLista({ titulo, ayuda, items, campos, nombreItem, alGuardar, conVista }) {
  const caja = document.createElement("div");
  caja.className = "card form-grid";
  caja.style.marginBottom = "20px";
  let lista = items.map((x) => ({ ...x }));
  let subiendo = false;

  const pintar = () => {
    caja.innerHTML = `
      <h2 class="panel-titulo">${esc(titulo)}</h2>
      <p class="ayuda">${esc(ayuda)}</p>
      <div class="lista-edit">
        ${lista.map((it, i) => `
          <div class="lista-item" data-i="${i}">
            ${conVista ? `<div class="lista-vista">${conVista(it)}</div>` : ""}
            <div class="lista-campos">
              ${campos.map((c) => campoEditorHtml(c, it)).join("")}
            </div>
            <div class="lista-acciones">
              <button type="button" class="btn btn-ghost btn-sm" data-acc="arriba" aria-label="Subir" ${i === 0 ? "disabled" : ""}>▲</button>
              <button type="button" class="btn btn-ghost btn-sm" data-acc="abajo" aria-label="Bajar" ${i === lista.length - 1 ? "disabled" : ""}>▼</button>
              <button type="button" class="btn btn-danger btn-sm" data-acc="quitar">Quitar</button>
            </div>
          </div>
        `).join("")}
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button type="button" class="btn btn-ghost btn-sm" data-acc="agregar">Agregar ${esc(nombreItem)}</button>
        <button type="button" class="btn btn-navy" data-acc="guardar">Guardar</button>
      </div>
    `;
  };

  const leer = () => {
    caja.querySelectorAll(".lista-item").forEach((fila) => {
      const i = Number(fila.dataset.i);
      fila.querySelectorAll("input[data-k]:not([type=color]), textarea[data-k]").forEach((inp) => {
        if (!inp.disabled) lista[i][inp.dataset.k] = inp.value.trim();
      });
    });
  };

  caja.addEventListener("click", async (e) => {
    const fila = e.target.closest(".lista-item");
    const i = fila ? Number(fila.dataset.i) : -1;

    const muestra = e.target.closest("[data-color]");
    if (muestra && fila) {
      leer();
      lista[i][muestra.dataset.k] = muestra.dataset.color;
      pintar();
      return;
    }
    const sinIcono = e.target.closest("[data-sinicono]");
    if (sinIcono && fila) {
      leer();
      sinIcono.dataset.sinicono.split("|").forEach((k) => { lista[i][k] = ""; });
      pintar();
      return;
    }
    const quitar = e.target.closest("[data-quitar]");
    if (quitar && fila) {
      leer();
      lista[i][quitar.dataset.quitar] = "";
      pintar();
      return;
    }

    const b = e.target.closest("[data-acc]");
    if (!b) return;
    leer();
    const acc = b.dataset.acc;
    if (acc === "arriba" && i > 0) [lista[i - 1], lista[i]] = [lista[i], lista[i - 1]];
    else if (acc === "abajo" && i < lista.length - 1) [lista[i + 1], lista[i]] = [lista[i], lista[i + 1]];
    else if (acc === "quitar") {
      if (!confirm(`¿Quitar «${lista[i].titulo || nombreItem}»?`)) return;
      lista.splice(i, 1);
    } else if (acc === "agregar") {
      lista.push(Object.fromEntries(campos.flatMap((c) => (c.kImg ? [[c.k, ""], [c.kImg, ""]] : [[c.k, ""]]))));
    } else if (acc === "guardar") {
      if (subiendo) {
        showToast("Esperá a que termine de subir la imagen.");
        return;
      }
      const limpia = lista.filter((x) => (x.titulo || "").trim());
      if (!limpia.length) {
        showToast(`Tiene que quedar al menos un ${nombreItem} con título.`);
        return;
      }
      try {
        await alGuardar(limpia);
        lista = limpia;
      } catch (err) {
        showToast(err?.message || "No se pudo guardar.");
      }
    }
    pintar();
  });

  caja.addEventListener("input", (e) => {
    const libre = e.target.closest("[data-colorlibre]");
    if (!libre) return;
    const fila = libre.closest(".lista-item");
    lista[Number(fila.dataset.i)][libre.dataset.colorlibre] = libre.value;
  });
  caja.addEventListener("change", async (e) => {
    const libre = e.target.closest("[data-colorlibre]");
    if (libre) {
      leer();
      pintar();
      return;
    }
    const inp = e.target.closest("[data-subir]");
    if (!inp || !inp.files?.[0]) return;
    const fila = inp.closest(".lista-item");
    const i = Number(fila.dataset.i);
    leer();
    subiendo = true;
    inp.closest("label").firstChild.textContent = "Subiendo…";
    try {
      lista[i][inp.dataset.subir] = await api.subirImagenSitio(inp.files[0], inp.dataset.tipo);
      showToast("Imagen lista. Acordate de apretar «Guardar».");
    } catch (err) {
      showToast(err?.message || "No se pudo subir la imagen.");
    } finally {
      subiendo = false;
      pintar();
    }
  });

  pintar();
  return caja;
}

function renderPanelContenido() {
  const container = document.getElementById("panelContent");
  container.innerHTML = "";

  // Títulos y textos de cada sección
  const form = document.createElement("form");
  form.className = "card form-grid";
  form.style.marginBottom = "20px";
  form.innerHTML = `
    <h2 class="panel-titulo">Títulos y textos de las secciones</h2>
    <p class="ayuda">Lo que se lee arriba de cada sección de la página de inicio. Si dejás el texto vacío, solo se muestra el título.</p>
    ${Object.keys(TEXTOS_SECCIONES_BASE).map((id) => {
      const t = textoSeccion(id);
      const nombre = (SECCIONES.find((s) => s.id === id) || {}).nombre || id;
      return `
        <fieldset class="grupo-seccion">
          <legend>${esc(nombre)}</legend>
          <label class="field"><span>Título</span><input data-ts="${id}" data-campo="titulo" type="text" maxlength="60" value="${esc(t.titulo)}" /></label>
          <label class="field"><span>Texto</span><textarea data-ts="${id}" data-campo="texto" maxlength="300">${esc(t.texto)}</textarea></label>
        </fieldset>`;
    }).join("")}
    <div><button type="submit" class="btn btn-navy">Guardar títulos y textos</button></div>
  `;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const v = {};
    form.querySelectorAll("[data-ts]").forEach((el) => {
      v[el.dataset.ts] = v[el.dataset.ts] || {};
      v[el.dataset.ts][el.dataset.campo] = el.value.trim();
    });
    try {
      await guardarYRefrescar({ textos_secciones: v }, "Títulos y textos guardados.");
    } catch (err) {
      showToast(err?.message || "No se pudo guardar.");
    }
  });
  container.appendChild(form);

  const vistaTarjeta = (it) => `
    <div class="mini-tarjeta ${it.fondo_imagen ? "con-imagen" : ""}" style="${estiloTarjeta(it)}">
      ${iconoHtml(it, "mini-ico")}
      <b>${esc(it.titulo || "Sin título")}</b>
    </div>`;

  container.appendChild(editorLista({
    titulo: "Aspectos del club («¿Qué es el club?»)",
    ayuda: "Las tarjetas de Espiritual, Mental, Físico y Social. Podés cambiar el ícono, el fondo y los textos, agregar o quitar.",
    items: getPilares(),
    nombreItem: "aspecto",
    conVista: vistaTarjeta,
    campos: [
      { k: "ico", kImg: "imagen", tipo: "icono", nombre: "Ícono" },
      { k: "titulo", nombre: "Título", max: 30 },
      { k: "texto", nombre: "Texto", tipo: "largo", max: 160 },
      { k: "fondo", kImg: "fondo_imagen", tipo: "fondo", nombre: "Fondo de la tarjeta" },
    ],
    alGuardar: (l) => guardarYRefrescar({ pilares: l }, "Aspectos guardados."),
  }));

  container.appendChild(editorLista({
    titulo: "Actividades («¿Qué hacemos?»)",
    ayuda: "Cada tarjeta muestra el ícono y el título, y al tocarla gira y muestra el texto.",
    items: getActividades(),
    nombreItem: "actividad",
    conVista: vistaTarjeta,
    campos: [
      { k: "ico", kImg: "imagen", tipo: "icono", nombre: "Ícono" },
      { k: "titulo", nombre: "Título", max: 40 },
      { k: "dorso", nombre: "Texto al girar", tipo: "largo", max: 160 },
      { k: "fondo", kImg: "fondo_imagen", tipo: "fondo", nombre: "Fondo del frente" },
    ],
    alGuardar: (l) => guardarYRefrescar({ actividades: l }, "Actividades guardadas."),
  }));

  container.appendChild(editorLista({
    titulo: "Pasos para unirse («¿Cómo me uno?»)",
    ayuda: "Se muestran numerados en el orden de esta lista.",
    items: getPasos(),
    nombreItem: "paso",
    campos: [
      { k: "titulo", nombre: "Título", max: 50 },
      { k: "texto", nombre: "Explicación", tipo: "largo", max: 240 },
    ],
    alGuardar: (l) => guardarYRefrescar({ pasos: l }, "Pasos guardados."),
  }));
}

/* Redes y contacto */
function renderPanelRedes() {
  const container = document.getElementById("panelContent");
  const s = state.ajustes || {};
  const campos = [
    ["whatsapp", "WhatsApp del club", "Con código de país, sin + ni espacios: 595981123456. Vacío = no aparece el botón «Escribinos»."],
    ["mapa", "Enlace de Google Maps", "El botón «Cómo llegar» abre este enlace."],
    ["facebook_aventureros", "Facebook de Aventureros", ""],
    ["instagram_aventureros", "Instagram de Aventureros", ""],
    ["facebook_conquistadores", "Facebook de Conquistadores", ""],
    ["instagram_conquistadores", "Instagram de Conquistadores", ""],
  ];
  container.innerHTML = `
    <form id="redesForm" class="card form-grid">
      <h2 class="panel-titulo">Redes y contacto</h2>
      ${campos.map(([k, nombre, ayuda]) => `
        <div class="field">
          <label for="rd_${k}">${esc(nombre)}</label>
          <input id="rd_${k}" type="${k === "whatsapp" ? "tel" : "url"}" value="${esc(s[k] || "")}" />
          ${ayuda ? `<span class="ayuda">${esc(ayuda)}</span>` : ""}
        </div>
      `).join("")}
      <div><button type="submit" class="btn btn-navy">Guardar</button></div>
    </form>
  `;
  document.getElementById("redesForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const cambios = {};
    for (const [k] of campos) {
      let v = document.getElementById(`rd_${k}`).value.trim();
      if (k === "whatsapp") v = v.replace(/\D/g, "");
      else if (v && !/^https?:\/\//i.test(v)) {
        showToast("Los enlaces tienen que empezar con https://");
        return;
      }
      cambios[k] = v;
    }
    try {
      await guardarYRefrescar(cambios, "Redes y contacto guardados.");
    } catch (err) {
      showToast(err?.message || "No se pudo guardar.");
    }
  });
}

/* Secciones visibles (solo administrador) */
function renderPanelSecciones() {
  const container = document.getElementById("panelContent");
  const sec = getSecciones();
  container.innerHTML = `
    <form id="seccionesForm" class="card form-grid">
      <h2 class="panel-titulo">Secciones visibles</h2>
      <p class="ayuda">Lo que apagues deja de verse en la página. Nada se borra: lo podés volver a encender cuando quieras.</p>
      ${SECCIONES.map((s) => `
        <label class="interruptor">
          <input type="checkbox" data-sec="${s.id}" ${sec[s.id] ? "checked" : ""} />
          <span>${esc(s.nombre)}</span>
        </label>
      `).join("")}
      <div><button type="submit" class="btn btn-navy">Guardar</button></div>
    </form>
  `;
  document.getElementById("seccionesForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const v = {};
    container.querySelectorAll("[data-sec]").forEach((c) => { v[c.dataset.sec] = c.checked; });
    try {
      await guardarYRefrescar({ secciones: v }, "Secciones guardadas.");
    } catch (err) {
      showToast(err?.message || "No se pudo guardar.");
    }
  });
}

/* Inicialización */
async function init() {
  installLogoFallbacks();

  try {
    const aj = await api.leerAjustes();
    if (aj && typeof aj === "object") {
      state.ajustes = { ...state.ajustes, ...aj };
    }
    aplicarSecciones();
  } catch {
    // Mantiene valores por defecto si aún no hay conexión
  }

  try {
    state.sesion = await api.usuarioActual();
  } catch {
    state.sesion = null;
  }

  if (typeof api.alCambiarSesion === "function") {
    api.alCambiarSesion((usuario, evento) => {
      const antes = state.sesion?.id || null;
      state.sesion = usuario || null;
      if (evento === "INVITADO" || evento === "PASSWORD_RECOVERY") {
        state.eventoSesion = evento;
        if (parseRoute().name === "panel") renderPanel();
        else window.location.hash = "#/panel";
        return;
      }
      const cambioUsuario = antes !== (state.sesion?.id || null);
      if (cambioUsuario && parseRoute().name === "panel") renderPanel();
    });
  }

  window.addEventListener("hashchange", render);
  await render();
}

init();