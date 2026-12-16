import * as api from "./halcones-api.js";

const CLUB_DATA = {
  aventureros: {
    id: "aventureros",
    nombre: "Aventureros",
    edades: "6 a 9 años",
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
  panelTab: "albumes", // "albumes" | "editar" | "usuarios" | "ajustes"
  albumEditandoId: null,
  galeriaFiltroClub: "",
  galeriaFiltroCategoria: "",
  galeriaBuscar: "",
  galeriaPagina: 0,
  galeriaAlbumes: [],
  galeriaHayMas: false,
  countdownTimer: null,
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
function getParaguayParts(nowDate = new Date()) {
  // Paraguay es UTC-3 (America/Asuncion)
  const pyMs = nowDate.getTime() - 3 * 60 * 60 * 1000;
  const d = new Date(pyMs);
  return {
    day: d.getUTCDay(), // 0 dom .. 6 sáb
    hour: d.getUTCHours(),
    minute: d.getUTCMinutes(),
    second: d.getUTCSeconds(),
    pyMs,
  };
}

function getCountdownStatus(nowDate = new Date()) {
  const { day, hour, minute, second, pyMs } = getParaguayParts(nowDate);
  const secondsOfWeek = ((day * 24 + hour) * 60 + minute) * 60 + second;

  // Sábado = día 6. 16:00 = 16h, 18:00 = 18h
  const sat16 = ((6 * 24 + 16) * 60) * 60;
  const sat18 = ((6 * 24 + 18) * 60) * 60;

  if (secondsOfWeek >= sat16 && secondsOfWeek < sat18) {
    return { enReunion: true, restantesSec: 0 };
  }

  let diffSec;
  if (secondsOfWeek < sat16) {
    diffSec = sat16 - secondsOfWeek;
  } else {
    const weekSec = 7 * 24 * 3600;
    diffSec = weekSec - secondsOfWeek + sat16;
  }

  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const minutes = Math.floor((diffSec % 3600) / 60);
  const seconds = diffSec % 60;

  return { enReunion: false, days, hours, minutes, seconds };
}

function renderCountdownContent(container) {
  if (!container) return;
  const st = getCountdownStatus();
  if (st.enReunion) {
    container.innerHTML = `
      <div class="countdown-label">Sábados en Lambaré · Hora de Paraguay (UTC−3)</div>
      <div class="countdown-live">¡Estamos reunidos ahora!</div>
    `;
    return;
  }
  const pad = (n) => String(n).padStart(2, "0");
  container.innerHTML = `
    <div class="countdown-label">Próxima reunión · Sábado 16:00 (Paraguay, UTC−3)</div>
    <div class="countdown-grid">
      <div class="cd-cell"><strong>${st.days}</strong><span>${st.days === 1 ? "día" : "días"}</span></div>
      <div class="cd-cell"><strong>${pad(st.hours)}</strong><span>horas</span></div>
      <div class="cd-cell"><strong>${pad(st.minutes)}</strong><span>min</span></div>
      <div class="cd-cell"><strong>${pad(st.seconds)}</strong><span>seg</span></div>
    </div>
  `;
}

function startCountdownLoop() {
  if (state.countdownTimer) {
    clearInterval(state.countdownTimer);
    state.countdownTimer = null;
  }
  const box = document.getElementById("countdownBox");
  if (!box) return;
  renderCountdownContent(box);
  state.countdownTimer = setInterval(() => {
    const target = document.getElementById("countdownBox");
    if (!target) {
      clearInterval(state.countdownTimer);
      state.countdownTimer = null;
      return;
    }
    renderCountdownContent(target);
  }, 1000);
}

/* Botones de WhatsApp y Mapa */
function buildActionButtons({ incluirSumateLink = false } = {}) {
  const waUrl = api.enlaceWhatsApp(state.ajustes?.whatsapp);
  const mapUrl = sanitizeUrl(state.ajustes?.mapa);

  const waBtn = waUrl
    ? `<a class="btn btn-primary" href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer">Escribinos</a>`
    : "";

  const mapBtn = mapUrl
    ? `<a class="btn btn-ghost" href="${esc(mapUrl)}" target="_blank" rel="noopener noreferrer">Cómo llegar</a>`
    : "";

  const sumateBtn = incluirSumateLink
    ? `<a class="btn btn-teal" href="#/sumate">Sumate</a>`
    : "";

  return `<div class="hero-actions">${sumateBtn}${waBtn}${mapBtn}</div>`;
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

/* 1. INICIO */
async function renderInicio() {
  const aviso = (state.ajustes?.aviso || "").trim();
  const horario = (state.ajustes?.horario || "").trim() || "Sábados de 16:00 a 18:00";

  mainEl.innerHTML = `
    <div class="container">
      ${aviso ? `<div class="notice notice-aviso" style="margin-bottom:18px" role="status">${esc(aviso)}</div>` : ""}

      <section class="hero" aria-label="Bienvenida">
        <div class="hero-badge">IASD Lambaré · Paraguay</div>
        <h1>¡Vení a volar con Halcones del Rey!</h1>
        <p>Un espacio de amistad, aventura, fe y servicio para chicos y chicas de 6 a 15 años, con la confianza de las familias. Reuniones: <strong>${esc(horario)}</strong>.</p>
        ${buildActionButtons({ incluirSumateLink: true })}
        <div class="countdown-box" id="countdownBox"></div>
      </section>

      <section class="section-gap grid-2" aria-label="Nuestros clubes">
        <article class="card club-card club-card-av">
          <span class="ages-tag ages-tag-av">6 a 9 años</span>
          <h2>Club de Aventureros</h2>
          <p>Descubrí, jugá y aprendé junto a Jesús en un club pensado para los más chicos.</p>
          <a class="btn btn-ghost btn-sm" href="#/clubes">Conocé Aventureros</a>
        </article>
        <article class="card club-card club-card-cq">
          <span class="ages-tag ages-tag-cq">10 a 15 años</span>
          <h2>Club de Conquistadores</h2>
          <p>Viví desafíos al aire libre, amistad verdadera y servicio en tu generación.</p>
          <a class="btn btn-ghost btn-sm" href="#/clubes">Conocé Conquistadores</a>
        </article>
      </section>
    </div>
  `;

  startCountdownLoop();
}

/* 2. LOS CLUBES */
function renderClubes() {
  const av = CLUB_DATA.aventureros;
  const cq = CLUB_DATA.conquistadores;

  mainEl.innerHTML = `
    <div class="container">
      <div class="page-head">
        <h1>Los clubes</h1>
        <p>Conocé nuestras clases progresivas, ideales y cómo participamos según cada edad.</p>
      </div>

      <section class="card" style="margin-bottom:20px" aria-label="Buscador de clase por edad">
        <h2 style="margin:0 0 8px;font-family:var(--font-display);font-size:1.25rem">¿Qué clase te toca?</h2>
        <div class="finder-bar">
          <label for="edadInput" style="font-weight:700">Tu edad:</label>
          <input id="edadInput" type="number" min="0" max="99" placeholder="Ej. 11" />
          <button id="buscarEdadBtn" type="button" class="btn btn-teal btn-sm">Buscar</button>
          <div id="edadResultado" class="notice notice-info" style="margin:0;flex:1;min-width:220px">
            Escribí una edad para ver la clase o cómo sumarte.
          </div>
        </div>
      </section>

      <div class="grid-2">
        <article class="card club-card club-card-av">
          <span class="ages-tag ages-tag-av">${esc(av.edades)}</span>
          <h2>${esc(av.nombre)}</h2>
          <div class="class-pills">
            ${av.clases.map((c) => `<span class="class-pill">${c.edad} años · ${esc(c.nombre)}</span>`).join("")}
          </div>
          <div class="ideal-block">
            <h3>Voto</h3>
            <p>${esc(av.voto)}</p>
          </div>
          <div class="ideal-block">
            <h3>Ley</h3>
            <p>${esc(av.ley)}</p>
          </div>
        </article>

        <article class="card club-card club-card-cq">
          <span class="ages-tag ages-tag-cq">${esc(cq.edades)}</span>
          <h2>${esc(cq.nombre)}</h2>
          <div class="class-pills">
            ${cq.clases.map((c) => `<span class="class-pill">${c.edad} años · ${esc(c.nombre)}</span>`).join("")}
          </div>
          <div class="ideal-block">
            <h3>Voto</h3>
            <p>${esc(cq.voto)}</p>
          </div>
          <div class="ideal-block">
            <h3>Ley</h3>
            <p>${esc(cq.ley)}</p>
          </div>
          <div class="ideal-block">
            <h3>Lema</h3>
            <p>${esc(cq.lema)}</p>
          </div>
          <div class="ideal-block">
            <h3>Blanco</h3>
            <p>${esc(cq.blanco)}</p>
          </div>
          <div class="ideal-block">
            <h3>Objetivo</h3>
            <p>${esc(cq.objetivo)}</p>
          </div>
        </article>
      </div>

      <section class="card section-gap" aria-label="Voto a la Biblia y otras edades">
        <h2 style="margin:0 0 8px;font-family:var(--font-display);font-size:1.3rem">Voto de fidelidad a la Biblia (Aventureros y Conquistadores)</h2>
        <p style="margin:0 0 14px;font-weight:600">«${esc(CLUB_DATA.votoBiblia)}»</p>
        <div class="grid-2">
          <div class="ideal-block">
            <h3>Menores de 6 años</h3>
            <p>Pueden venir en familia.</p>
          </div>
          <div class="ideal-block">
            <h3>16 años o más</h3>
            <p>Líderes en formación y Guías Mayores.</p>
          </div>
        </div>
      </section>
    </div>
  `;

  const edadInput = document.getElementById("edadInput");
  const edadResultado = document.getElementById("edadResultado");

  const resolverEdad = () => {
    const val = edadInput.value.trim();
    if (val === "") {
      edadResultado.className = "notice notice-info";
      edadResultado.textContent = "Escribí una edad para ver la clase o cómo sumarte.";
      return;
    }
    const edad = Number(val);
    if (!Number.isFinite(edad) || edad < 0) {
      edadResultado.className = "notice notice-error";
      edadResultado.textContent = "Ingresá una edad válida.";
      return;
    }
    if (edad < 6) {
      edadResultado.className = "notice notice-info";
      edadResultado.textContent = "Menores de 6 años: pueden venir en familia.";
      return;
    }
    const avMatch = av.clases.find((c) => c.edad === edad);
    if (avMatch) {
      edadResultado.className = "notice notice-aviso";
      edadResultado.textContent = `Aventureros · Clase "${avMatch.nombre}" (${edad} años).`;
      return;
    }
    const cqMatch = cq.clases.find((c) => c.edad === edad);
    if (cqMatch) {
      edadResultado.className = "notice notice-info";
      edadResultado.textContent = `Conquistadores · Clase "${cqMatch.nombre}" (${edad} años).`;
      return;
    }
    edadResultado.className = "notice notice-success";
    edadResultado.textContent = "16 años o más: líderes en formación y Guías Mayores.";
  };

  document.getElementById("buscarEdadBtn").addEventListener("click", resolverEdad);
  edadInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") resolverEdad();
  });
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

function renderAlbumCardsHtml(albumes) {
  if (!albumes.length) {
    return `<div class="notice notice-info">No encontramos álbumes con esos filtros.</div>`;
  }
  return `
    <div class="grid-3">
      ${albumes
        .map((a) => {
          const coverUrl = sanitizeUrl(a.portada);
          return `
            <a class="card album-card" href="#/album/${encodeURIComponent(a.id)}">
              <div class="album-cover">
                ${
                  coverUrl
                    ? `<img src="${esc(coverUrl)}" alt="${esc(a.titulo)}" loading="lazy" />`
                    : `<div class="album-cover-placeholder">${esc(a.titulo)}</div>`
                }
              </div>
              <div class="album-body">
                <div class="album-meta">
                  ${a.club ? `<span class="badge">${esc(getClubLabel(a.club))}</span>` : ""}
                  ${a.categoria ? `<span class="badge">${esc(getCategoriaLabel(a.categoria))}</span>` : ""}
                  ${a.fecha ? `<span>${esc(formatFecha(a.fecha))}</span>` : ""}
                </div>
                <h2 style="margin:0;font-family:var(--font-display);font-size:1.2rem">${esc(a.titulo)}</h2>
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
        <p>Momentos, actividades y recuerdos de nuestros clubes.</p>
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

  const pintarLista = () => {
    listaEl.innerHTML = renderAlbumCardsHtml(state.galeriaAlbumes);
    masWrap.innerHTML = state.galeriaHayMas
      ? `<button id="verMasBtn" type="button" class="btn btn-teal">Ver más</button>`
      : "";

    const verMasBtn = document.getElementById("verMasBtn");
    if (verMasBtn) {
      verMasBtn.addEventListener("click", async () => {
        verMasBtn.disabled = true;
        verMasBtn.textContent = "Cargando…";
        try {
          state.galeriaPagina += 1;
          await cargarAlbumesGaleria({ reset: false });
          pintarLista();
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
    pintarLista();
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
        pintarLista();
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
        pintarLista();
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
      <button id="lbClose" type="button" class="btn btn-ghost btn-sm" style="color:#13222b">Cerrar</button>
    </div>
    <div class="lightbox-stage" id="lbStage"></div>
    <div class="lightbox-bottom">
      <button id="lbPrev" type="button" class="btn btn-ghost btn-sm" style="color:#13222b">Anterior</button>
      <p class="lightbox-caption" id="lbCaption"></p>
      <button id="lbNext" type="button" class="btn btn-ghost btn-sm" style="color:#13222b">Siguiente</button>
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

  lb.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      state.lightbox.touchStartX = e.touches[0].clientX;
    }
  }, { passive: true });

  lb.addEventListener("touchend", (e) => {
    const endX = e.changedTouches?.[0]?.clientX ?? state.lightbox.touchStartX;
    const dx = endX - state.lightbox.touchStartX;
    if (Math.abs(dx) > 48) {
      stepLb(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") stepLb(-1);
    if (e.key === "ArrowRight") stepLb(1);
  });
}

function renderLightboxSlide() {
  const lb = document.getElementById("lightbox");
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
      link.className = "btn btn-primary";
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
      <div style="margin-bottom:14px"><a class="btn btn-ghost btn-sm" href="#/galeria">← Volver a la galería</a></div>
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
          <div style="margin-bottom:14px"><a class="btn btn-ghost btn-sm" href="#/galeria">← Volver a la galería</a></div>
          <div class="notice notice-error">No encontramos este álbum.</div>
        </div>
      `;
      return;
    }

    mainEl.innerHTML = `
      <div class="container">
        <div style="margin-bottom:14px"><a class="btn btn-ghost btn-sm" href="#/galeria">← Volver a la galería</a></div>
        <div class="page-head">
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
                    // Video (youtube o facebook)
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
        <div style="margin-bottom:14px"><a class="btn btn-ghost btn-sm" href="#/galeria">← Volver a la galería</a></div>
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
        <h1>Sumate</h1>
        <p>¡Vení a conocer el club! Así podés empezar a participar en Lambaré.</p>
      </div>

      <div class="grid-3">
        <article class="card">
          <span class="ages-tag ages-tag-av">Paso 1</span>
          <h2 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.25rem">Escribinos o acercate</h2>
          <p style="margin:0;color:var(--muted)">Consultá por WhatsApp o vení directamente el sábado en el horario del club: <strong>${esc(horario)}</strong>.</p>
        </article>
        <article class="card">
          <span class="ages-tag ages-tag-cq">Paso 2</span>
          <h2 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.25rem">Conversá con la familia</h2>
          <p style="margin:0;color:var(--muted)">Los chicos de 6 a 15 años se suman con el acompañamiento de su familia. Los menores de 6 años pueden venir en familia, y desde los 16 años pueden participar como líderes en formación y Guías Mayores.</p>
        </article>
        <article class="card">
          <span class="ages-tag ages-tag-av">Paso 3</span>
          <h2 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.25rem">Empezá tu clase</h2>
          <p style="margin:0;color:var(--muted)">Vas a compartir actividades, juegos, aprendizajes y amistad en tu clase según tu edad.</p>
        </article>
      </div>

      <div class="card section-gap">
        <h2 style="margin:0 0 12px;font-family:var(--font-display);font-size:1.25rem">Contacto y ubicación</h2>
        ${buildActionButtons()}
      </div>
    </div>
  `;
}

/* 6. REDES */
function renderRedes() {
  const items = [
    { label: "Facebook · Aventureros", url: sanitizeUrl(state.ajustes?.facebook_aventureros) },
    { label: "Instagram · Aventureros", url: sanitizeUrl(state.ajustes?.instagram_aventureros) },
    { label: "Facebook · Conquistadores", url: sanitizeUrl(state.ajustes?.facebook_conquistadores) },
    { label: "Instagram · Conquistadores", url: sanitizeUrl(state.ajustes?.instagram_conquistadores) },
  ].filter((x) => x.url);

  mainEl.innerHTML = `
    <div class="container">
      <div class="page-head">
        <h1>Redes</h1>
        <p>Seguí las novedades y publicaciones de nuestros clubes.</p>
      </div>

      ${
        items.length
          ? `<div class="social-grid">
              ${items
                .map(
                  (it) => `
                    <a class="card" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:space-between;gap:12px">
                      <strong style="font-family:var(--font-display);font-size:1.15rem">${esc(it.label)}</strong>
                      <span class="btn btn-teal btn-sm">Abrir</span>
                    </a>
                  `
                )
                .join("")}
            </div>`
          : `<div class="notice notice-info">Todavía no hay redes configuradas.</div>`
      }
    </div>
  `;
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
        <button id="loginSubmit" type="submit" class="btn btn-teal">Entrar</button>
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
        <button type="submit" class="btn btn-teal">Guardar contraseña</button>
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
      <h2 style="margin:0;font-family:var(--font-display);font-size:1.35rem">Álbumes</h2>
      <button id="nuevoAlbumBtn" type="button" class="btn btn-primary btn-sm">Nuevo álbum</button>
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
          <button type="submit" class="btn btn-teal btn-sm">Crear y editar</button>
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
                          <button type="button" class="btn btn-teal btn-sm" data-edit-album="${esc(a.id)}">Editar</button>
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
          <button type="submit" class="btn btn-teal btn-sm">Guardar cambios</button>
          <button type="button" id="togglePublishBtn" class="btn btn-primary btn-sm">${album.publicado ? "Pasar a borrador" : "Publicar"}</button>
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
          <button id="addVideoBtn" type="button" class="btn btn-teal btn-sm">Agregar video al álbum</button>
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

    // Subir fotos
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

    // Agregar video con vista previa analizarVideo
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

    // Lista de medios: reordenar arrastrando, portada, borrar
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
      <div><button type="submit" class="btn btn-teal btn-sm">Invitar</button></div>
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
      <div><button type="submit" class="btn btn-teal">Guardar ajustes</button></div>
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
        // Viene del enlace del correo: llevarlo a elegir contraseña
        state.eventoSesion = evento;
        if (parseRoute().name === "panel") renderPanel();
        else window.location.hash = "#/panel";
        return;
      }
      // Renovaciones de sesión (TOKEN_REFRESHED, etc.) no deben borrar lo que se está editando
      const cambioUsuario = antes !== (state.sesion?.id || null);
      if (cambioUsuario && parseRoute().name === "panel") renderPanel();
    });
  }

  window.addEventListener("hashchange", render);
  await render();
}

init();