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

function waveDividerHtml(fillColor = "#f1ece0", flip = false) {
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

/* Cuenta regresiva Paraguay (UTC-3) al sábado 16:00 */
function getCountdownStatus(nowMs = Date.now()) {
  const py = new Date(nowMs - 3 * 3600e3);
  const dia = py.getUTCDay();
  const min = py.getUTCHours() * 60 + py.getUTCMinutes();

  if (dia === 6 && min >= 16 * 60 && min < 18 * 60) {
    return { enReunion: true };
  }

  const obj = new Date(Date.UTC(py.getUTCFullYear(), py.getUTCMonth(), py.getUTCDate(), 16, 0, 0));
  let faltan = (6 - dia + 7) % 7;
  if (faltan === 0 && min >= 18 * 60) faltan = 7;
  obj.setUTCDate(obj.getUTCDate() + faltan);

  const s = Math.max(0, Math.floor((obj - py) / 1000));
  const days = Math.floor(s / 86400);
  const hours = Math.floor((s % 86400) / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const seconds = s % 60;

  return { enReunion: false, days, hours, minutes, seconds };
}

function renderCountdownContent(container) {
  if (!container) return;
  const st = getCountdownStatus();

  if (st.enReunion) {
    container.className = "cuenta ahora";
    container.setAttribute("role", "status");
    container.innerHTML = `<span class="vivo"></span><b>¡Estamos reunidos ahora!</b> <span>Vení, todavía estás a tiempo.</span>`;
    state.lastCountdownStr = "LIVE";
    return;
  }

  const pad = (n) => String(n).padStart(2, "0");
  const nextHtml = `
    <small>Próxima reunión en</small>
    <div class="num">
      <span><b id="cd-d">${st.days}</b><i id="cd-dl">${st.days === 1 ? "día" : "días"}</i></span>
      <span><b id="cd-h">${pad(st.hours)}</b><i>horas</i></span>
      <span><b id="cd-m">${pad(st.minutes)}</b><i>min</i></span>
      <span><b id="cd-s">${pad(st.seconds)}</b><i>seg</i></span>
    </div>
  `;

  if (container.classList.contains("ahora") || !container.querySelector("#cd-s")) {
    container.className = "cuenta";
    container.removeAttribute("role");
    container.innerHTML = nextHtml;
  } else {
    const prevParts = state.lastCountdownStr.split(":");
    const nextParts = [String(st.days), pad(st.hours), pad(st.minutes), pad(st.seconds)];
    const ids = ["cd-d", "cd-h", "cd-m", "cd-s"];

    ids.forEach((id, i) => {
      const el = container.querySelector(`#${id}`);
      if (!el) return;
      if (el.textContent !== nextParts[i]) {
        el.textContent = nextParts[i];
        if (!prefersReducedMotion() && prevParts.length === 4) {
          el.classList.remove("cd-pop");
          void el.offsetWidth;
          el.classList.add("cd-pop");
        }
      }
    });

    const dl = container.querySelector("#cd-dl");
    if (dl) dl.textContent = st.days === 1 ? "día" : "días";
  }

  state.lastCountdownStr = `${st.days}:${pad(st.hours)}:${pad(st.minutes)}:${pad(st.seconds)}`;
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
    ? `<a class="btn btn-oro" href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer">Escribinos →</a>`
    : "";

  const mapBtn = mapUrl
    ? `<a class="btn ${enPortada ? "btn-linea" : "btn-navy"}" href="${esc(mapUrl)}" target="_blank" rel="noopener noreferrer">Cómo llegar →</a>`
    : "";

  const unirteBtn = incluirUnirteLink
    ? `<a class="btn btn-oro" href="#/sumate">Quiero unirme →</a>`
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
  if (parts[0] === "clubes") return { name: "clubes", params: {} };
  if (parts[0] === "galeria") return { name: "galeria", params: {} };
  if (parts[0] === "album" && parts[1]) return { name: "album", params: { id: decodeURIComponent(parts[1]) } };
  if (parts[0] === "sumate") return { name: "sumate", params: {} };
  if (parts[0] === "redes") return { name: "redes", params: {} };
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
    redes: "/redes",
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
  } else if (route.name === "galeria") {
    await renderGaleria();
  } else if (route.name === "album") {
    await renderAlbum(route.params.id);
  } else if (route.name === "sumate") {
    renderSumate();
  } else if (route.name === "redes") {
    renderRedes();
  } else if (route.name === "panel") {
    await renderPanel();
  }

  window.scrollTo({ top: 0, behavior: "instant" });
}

/* Renderizador de tarjetas de clubes (reusable en Inicio y en Los clubes) */
function renderClubCardsGrid() {
  const av = CLUB_DATA.aventureros;
  const cq = CLUB_DATA.conquistadores;
  const avRedes = buildSocialButtonsHtml("aventureros");
  const cqRedes = buildSocialButtonsHtml("conquistadores");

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
          ${
            avRedes
              ? `<h4>Seguí a los Aventureros</h4><div class="club-redes">${avRedes}</div>`
              : ""
          }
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
          ${
            cqRedes
              ? `<h4>Seguí a los Conquistadores</h4><div class="club-redes">${cqRedes}</div>`
              : ""
          }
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
        <h2 class="section-heading">¿Qué clase te toca?</h2>
        <p class="lead">Mové la barra con tu edad y descubrí tu club y tu clase.</p>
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
          <div style="font-size:0.78rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;opacity:0.88;margin-top:4px">${esc(c[1])}</div>
          <h3>Clase ${esc(c[2])}</h3>
          <p>¡Te esperamos los sábados de 16:00 a 18:00!</p>
        </div>
      `;
    } else if (e < 6) {
      cls = "otro";
      html = `
        <div class="emoji">🐣</div>
        <div class="resultado-txt">
          <span class="resultado-insignia">En familia</span>
          <div style="font-size:0.78rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;opacity:0.88;margin-top:4px">Menores de 6 años</div>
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
          <div style="font-size:0.78rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;opacity:0.88;margin-top:4px">16 años o más</div>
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

/* 1. INICIO */
async function renderInicio() {
  const aviso = (state.ajustes?.aviso || "").trim();
  const horario = (state.ajustes?.horario || "").trim() || "Sábados de 16:00 a 18:00";
  const avRedes = buildSocialButtonsHtml("aventureros");
  const cqRedes = buildSocialButtonsHtml("conquistadores");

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
            <h1>Club Halcones del Rey</h1>
            <p class="bienvenida">Aventureros y Conquistadores: un lugar para crecer, hacer amigos, aprender cosas nuevas al aire libre y conocer a Jesús de cerca.</p>
            <p class="reunion">🕓 Nos reunimos: <b>${esc(horario)}</b></p>

            <div class="cuenta" id="cuenta"></div>

            ${buildActionButtons({ incluirUnirteLink: true, enPortada: true })}
          </div>
        </div>

        ${aviso ? `<div class="notice notice-aviso" style="margin-top:20px" role="status">${esc(aviso)}</div>` : ""}
      </div>
    </div>

    <section class="section-block" aria-label="¿Qué es el club?">
      <div class="container">
        <h2 class="section-heading">¿Qué es el club?</h2>
        <p class="lead">Es un ministerio de la Iglesia Adventista para niños y adolescentes, abierto a chicos de la iglesia y de la comunidad. Se reúne todos los sábados de 16:00 a 18:00 y trabaja el desarrollo completo de cada chico:</p>
        <div class="pilares revelar">
          ${PILARES.map(
            (p) => `
              <div class="pilar">
                <span class="pilar-ico" aria-hidden="true">${p.ico}</span>
                <b>${esc(p.titulo)}</b>
                <p>${esc(p.texto)}</p>
              </div>
            `
          ).join("")}
        </div>
      </div>
    </section>

    ${waveDividerHtml("#f1ece0")}

    <section class="section-block" id="clubes" aria-label="Dos clubes, según la edad">
      <div class="container">
        <h2 class="section-heading">Dos clubes, según la edad</h2>
        <p class="lead">Halcones del Rey reúne a los más chicos en Aventureros y a los más grandes en Conquistadores.</p>
        ${renderClubCardsGrid()}
      </div>
    </section>

    ${waveDividerHtml("#e8eff7", true)}

    ${renderAgeSliderSection()}

    ${waveDividerHtml("#f1ece0")}

    <section class="section-block" id="que-hacemos" aria-label="¿Qué hacemos?">
      <div class="container">
        <h2 class="section-heading">¿Qué hacemos?</h2>
        <p class="lead">Algunas de las actividades del año. Tocá cada tarjeta para conocerla.</p>
        <div class="flips revelar">
          ${ACTIVIDADES.map(
            (act) => `
              <button class="flip" type="button" aria-label="${esc(`${act.titulo}: ${act.dorso}`)}">
                <div class="in">
                  <div class="cara frente">
                    <span aria-hidden="true">${act.ico}</span>
                    <b>${esc(act.titulo)}</b>
                    <i>Tocá para ver</i>
                  </div>
                  <div class="cara dorso">${esc(act.dorso)}</div>
                </div>
              </button>
            `
          ).join("")}
        </div>
      </div>
    </section>

    ${waveDividerHtml("#e8eff7", true)}

    <section class="section-block" id="unirte" aria-label="¿Cómo me uno?">
      <div class="container">
        <h2 class="section-heading">¿Cómo me uno?</h2>
        <p class="lead">No hace falta ser miembro de la iglesia: cualquier chico o chica de la edad puede sumarse.</p>
        <div class="pasos revelar">
          <div class="paso">
            <b>Vení a conocernos</b>
            <p>Vení un sábado de 16:00 a 18:00 a la iglesia y preguntá por la directiva del club.</p>
          </div>
          <div class="paso">
            <b>Completá la inscripción</b>
            <p>Con los datos del chico y la autorización de mamá, papá o encargado.</p>
          </div>
          <div class="paso">
            <b>¡A la aventura!</b>
            <p>Empezás a participar de las reuniones y actividades con tu unidad.</p>
          </div>
        </div>
        <p class="lead" style="margin-bottom:10px">Reuniones del club:</p>
        <div class="horarios">
          <span>🕓 <b>${esc(horario)}</b></span>
        </div>
        ${buildActionButtons({ incluirMasRecursos: true })}
      </div>
    </section>

    ${waveDividerHtml("#f1ece0")}

    <section class="section-block" id="redes" aria-label="Seguinos en redes">
      <div class="container">
        <h2 class="section-heading">Seguinos en redes</h2>
        <p class="lead">Cada club tiene sus propias redes, con fotos, videos y novedades de sus actividades.</p>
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
  `;

  startCountdownLoop();
  startCampamentoEffects();
  bindAgeSlider({ animateInitial: false });
  bindFlipCards();
  setupRevealObserver();
}

/* 2. LOS CLUBES */
function renderClubes() {
  mainEl.innerHTML = `
    <div class="container">
      <div class="page-head">
        <a class="btn btn-ghost btn-sm" href="#/" style="margin-bottom:12px">← Volver al inicio del club</a>
        <h1>Los clubes</h1>
        <p>Aventureros y Conquistadores: conocé nuestras clases, ideales y cómo sumarte según tu edad.</p>
      </div>

      ${renderClubCardsGrid()}
    </div>

    ${waveDividerHtml("#e8eff7", true)}

    ${renderAgeSliderSection()}

    ${waveDividerHtml("#f1ece0")}

    <section class="section-block" aria-label="¿Qué hacemos?">
      <div class="container">
        <h2 class="section-heading">¿Qué hacemos?</h2>
        <p class="lead">Algunas de las actividades del año. Tocá cada tarjeta para conocerla.</p>
        <div class="flips revelar">
          ${ACTIVIDADES.map(
            (act) => `
              <button class="flip" type="button" aria-label="${esc(`${act.titulo}: ${act.dorso}`)}">
                <div class="in">
                  <div class="cara frente">
                    <span aria-hidden="true">${act.ico}</span>
                    <b>${esc(act.titulo)}</b>
                    <i>Tocá para ver</i>
                  </div>
                  <div class="cara dorso">${esc(act.dorso)}</div>
                </div>
              </button>
            `
          ).join("")}
        </div>
      </div>
    </section>
  `;

  bindAgeSlider({ animateInitial: false });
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
  const horario = (state.ajustes?.horario || "").trim() || "Sábados de 16:00 a 18:00";

  mainEl.innerHTML = `
    <div class="container">
      <div class="page-head">
        <h1>¿Cómo me uno?</h1>
        <p>No hace falta ser miembro de la iglesia: cualquier chico o chica de la edad puede sumarse.</p>
      </div>

      <div class="pasos revelar">
        <div class="paso">
          <b>Vení a conocernos</b>
          <p>Vení un sábado de 16:00 a 18:00 a la iglesia y preguntá por la directiva del club.</p>
        </div>
        <div class="paso">
          <b>Completá la inscripción</b>
          <p>Con los datos del chico y la autorización de mamá, papá o encargado.</p>
        </div>
        <div class="paso">
          <b>¡A la aventura!</b>
          <p>Empezás a participar de las reuniones y actividades con tu unidad.</p>
        </div>
      </div>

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
        <h1>Seguinos en redes</h1>
        <p>Cada club tiene sus propias redes, con fotos, videos y novedades de sus actividades.</p>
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

  const user = state.sesion;
  if (!user.esAdmin && (state.panelTab === "usuarios" || state.panelTab === "ajustes")) {
    state.panelTab = "albumes";
  }

  mainEl.innerHTML = `
    <div class="container">
      <div class="page-head" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
        <div>
          <h1>Panel</h1>
          <p>Hola, <strong>${esc(user.nombre || user.correo)}</strong> (${user.esAdmin ? "Administrador" : "Editor"})</p>
        </div>
        <button id="logoutBtn" type="button" class="btn btn-ghost btn-sm">Cerrar sesión</button>
      </div>

      <div class="panel-tabs" role="tablist" aria-label="Secciones del panel">
        <button type="button" class="chip ${state.panelTab === "albumes" || state.panelTab === "editar" ? "is-selected" : ""}" data-tab="albumes">Mis álbumes</button>
        ${user.esAdmin ? `<button type="button" class="chip ${state.panelTab === "usuarios" ? "is-selected" : ""}" data-tab="usuarios">Usuarios</button>` : ""}
        ${user.esAdmin ? `<button type="button" class="chip ${state.panelTab === "ajustes" ? "is-selected" : ""}" data-tab="ajustes">Ajustes</button>` : ""}
      </div>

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

  if (state.panelTab === "editar" && state.albumEditandoId) {
    await renderEditarAlbum(state.albumEditandoId);
  } else if (state.panelTab === "usuarios" && user.esAdmin) {
    await renderPanelUsuarios();
  } else if (state.panelTab === "ajustes" && user.esAdmin) {
    renderPanelAjustes();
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
  if (u.esAdmin) return true;
  return album.creadoPor === u.id;
}

async function renderMisAlbumes() {
  const container = document.getElementById("panelContent");
  container.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px">
      <h2 style="margin:0;font-family:var(--font-display);font-size:1.35rem;color:var(--navy)">Álbumes</h2>
      <button id="nuevoAlbumBtn" type="button" class="btn btn-oro btn-sm">Nuevo álbum</button>
    </div>
    <div id="nuevoAlbumBox" style="margin-bottom:18px"></div>
    <div id="misAlbumesLista"><div class="notice notice-info">Cargando álbumes…</div></div>
  `;

  const nuevoBox = document.getElementById("nuevoAlbumBox");
  document.getElementById("nuevoAlbumBtn").addEventListener("click", () => {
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
    const visibles = state.sesion.esAdmin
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
          <button type="button" id="togglePublishBtn" class="btn btn-oro btn-sm">${album.publicado ? "Pasar a borrador" : "Publicar"}</button>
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

    pubBtn.addEventListener("click", async () => {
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

/* Usuarios (solo admin) */
async function renderPanelUsuarios() {
  const container = document.getElementById("panelContent");
  container.innerHTML = `
    <form id="inviteUserForm" class="card form-grid" style="margin-bottom:20px">
      <h2 style="margin:0;font-family:var(--font-display);font-size:1.25rem">Invitar usuario</h2>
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
            <option value="editor">editor</option>
            <option value="admin">admin</option>
          </select>
        </div>
      </div>
      <div><button type="submit" class="btn btn-navy btn-sm">Invitar</button></div>
    </form>
    <div id="usuariosLista"><div class="notice notice-info">Cargando usuarios…</div></div>
  `;

  const listaEl = document.getElementById("usuariosLista");

  const cargar = async () => {
    try {
      const users = await api.listarUsuarios();
      listaEl.innerHTML = (users || [])
        .map(
          (u) => `
            <div class="user-row" style="margin-bottom:10px">
              <div>
                <strong>${esc(u.nombre || u.correo)}</strong>
                <div style="font-size:0.86rem;color:var(--muted)">${esc(u.correo)} · ${u.activo ? "Activo" : "Inactivo"}</div>
              </div>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                <select aria-label="Rol de ${esc(u.correo)}" data-rol-id="${esc(u.id)}" style="min-height:36px;border-radius:8px;border:1px solid var(--border);padding:0 8px">
                  <option value="editor" ${u.rol === "editor" ? "selected" : ""}>editor</option>
                  <option value="admin" ${u.rol === "admin" ? "selected" : ""}>admin</option>
                </select>
                <button type="button" class="btn btn-ghost btn-sm" data-toggle-active="${esc(u.id)}" data-next-active="${u.activo ? "false" : "true"}">
                  ${u.activo ? "Desactivar" : "Activar"}
                </button>
              </div>
            </div>
          `
        )
        .join("");

      listaEl.querySelectorAll("[data-rol-id]").forEach((sel) => {
        sel.addEventListener("change", async () => {
          try {
            await api.cambiarRol(sel.getAttribute("data-rol-id"), sel.value);
            showToast("Rol actualizado.");
          } catch (err) {
            showToast(err?.message || "No se pudo cambiar el rol.");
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
      showToast(res?.yaExistia ? "El usuario ya existía; se actualizó." : "Invitación enviada.");
      await cargar();
    } catch (err) {
      showToast(err?.message || "No se pudo invitar.");
    }
  });

  await cargar();
}

/* Ajustes (solo admin) */
function renderPanelAjustes() {
  const container = document.getElementById("panelContent");
  const s = state.ajustes || {};

  const fields = [
    ["horario", "Horario"],
    ["whatsapp", "WhatsApp (con código de país, sin + ni espacios: 595981123456)"],
    ["mapa", "Mapa (enlace)"],
    ["facebook_aventureros", "Facebook Aventureros"],
    ["instagram_aventureros", "Instagram Aventureros"],
    ["facebook_conquistadores", "Facebook Conquistadores"],
    ["instagram_conquistadores", "Instagram Conquistadores"],
    ["aviso", "Aviso"],
  ];

  container.innerHTML = `
    <form id="ajustesForm" class="card form-grid">
      <h2 style="margin:0;font-family:var(--font-display);font-size:1.25rem">Ajustes del club</h2>
      ${fields
        .map(([key, label]) =>
          key === "aviso"
            ? `<div class="field"><label for="aj_${key}">${esc(label)}</label><textarea id="aj_${key}" name="${key}">${esc(s[key] || "")}</textarea></div>`
            : `<div class="field"><label for="aj_${key}">${esc(label)}</label><input id="aj_${key}" name="${key}" type="text" value="${esc(s[key] || "")}" /></div>`
        )
        .join("")}
      <div><button type="submit" class="btn btn-navy">Guardar ajustes</button></div>
    </form>
  `;

  document.getElementById("ajustesForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      for (const [key] of fields) {
        const val = document.getElementById(`aj_${key}`).value.trim();
        await api.guardarAjuste(key, val);
        state.ajustes[key] = val;
      }
      showToast("Ajustes guardados.");
    } catch (err) {
      showToast(err?.message || "No se pudieron guardar los ajustes.");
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