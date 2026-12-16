// Reconoce enlaces de YouTube y Facebook y arma lo necesario para incrustarlos.
// No depende de nada: se puede usar solo o desde halcones-api.js.

const ID_YT = /^[A-Za-z0-9_-]{11}$/;

// "90", "90s", "1m30s", "1h2m3s" → segundos
function segundos(t) {
  if (!t) return 0;
  if (/^\d+s?$/.test(t)) return parseInt(t, 10);
  const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(t);
  return m ? (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0) : 0;
}

/**
 * analizarVideo("https://youtu.be/abc...") →
 * { tipo: "youtube"|"facebook", url, videoId, vertical, embed, miniatura }
 * o null si el enlace no es de YouTube ni de Facebook.
 */
export function analizarVideo(texto) {
  let u;
  try {
    let s = String(texto || "").trim();
    if (!s) return null;
    if (!/^https?:\/\//i.test(s)) s = "https://" + s;
    u = new URL(s);
  } catch {
    return null;
  }
  const host = u.hostname.toLowerCase().replace(/^(www|m|mobile|music|web)\./, "");
  const partes = u.pathname.split("/").filter(Boolean);

  // ---------- YouTube ----------
  if (host === "youtu.be" || host === "youtube.com" || host === "youtube-nocookie.com") {
    let id = null, vertical = false;
    if (host === "youtu.be") id = partes[0];
    else if (partes[0] === "watch") id = u.searchParams.get("v");
    else if (["shorts", "embed", "live", "v"].includes(partes[0])) {
      id = partes[1];
      vertical = partes[0] === "shorts";
    }
    if (!id || !ID_YT.test(id)) return null;
    const inicio = segundos(u.searchParams.get("t") || u.searchParams.get("start"));
    return {
      tipo: "youtube",
      url: (vertical ? "https://www.youtube.com/shorts/" : "https://www.youtube.com/watch?v=") + id,
      videoId: id,
      vertical,
      embed: `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1${inicio ? "&start=" + inicio : ""}`,
      miniatura: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    };
  }

  // ---------- Facebook ----------
  if (host === "facebook.com" || host === "fb.watch" || host === "fb.com") {
    const esVideo =
      host === "fb.watch" ||
      partes.includes("videos") ||
      partes[0] === "watch" ||
      partes[0] === "reel" ||
      (partes[0] === "share" && (partes[1] === "v" || partes[1] === "r"));
    if (!esVideo) return null;
    const vertical = partes[0] === "reel" || (partes[0] === "share" && partes[1] === "r");
    u.hash = "";
    // Se quita lo que agrega Facebook al compartir (mibextid, rdid, etc.), salvo ?v= de /watch
    const v = u.searchParams.get("v");
    u.search = v ? "?v=" + encodeURIComponent(v) : "";
    const limpia = u.toString();
    return {
      tipo: "facebook",
      url: limpia,
      videoId: null,
      vertical,
      embed:
        "https://www.facebook.com/plugins/video.php?show_text=false&t=0&href=" +
        encodeURIComponent(limpia),
      miniatura: null, // Facebook no da miniatura sin su API: mostrar un fondo propio
    };
  }
  return null;
}

/**
 * Crea el <iframe> listo para insertar. Va dentro de un <div class="video">
 * con la proporción correcta (16:9, o 9:16 si es Short o Reel).
 */
export function crearReproductor(medio, { titulo = "Video del club" } = {}) {
  const datos = medio.embed ? medio : analizarVideo(medio.url);
  const caja = document.createElement("div");
  caja.className = "video" + (datos?.vertical ? " video-vertical" : "");
  caja.style.position = "relative";
  caja.style.width = "100%";
  caja.style.aspectRatio = datos?.vertical ? "9 / 16" : "16 / 9";
  if (!datos) {
    caja.textContent = "No se pudo cargar el video.";
    return caja;
  }
  const f = document.createElement("iframe");
  f.src = datos.embed;
  f.title = titulo;
  f.loading = "lazy";
  f.allow = "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen";
  f.allowFullscreen = true;
  f.referrerPolicy = "strict-origin-when-cross-origin";
  Object.assign(f.style, { position: "absolute", inset: "0", width: "100%", height: "100%", border: "0" });
  caja.appendChild(f);
  return caja;
}
