// =====================================================================
//  halcones-api.js · Club Halcones del Rey
//  Todo lo que la página necesita del backend (Supabase), en funciones
//  simples. El diseño (HTML/CSS) solo llama a estas funciones.
//
//  Uso:  <script type="module">
//          import * as api from "./halcones-api.js";
//          const albumes = await api.listarAlbumes({ club: "conquistadores" });
//        </script>
//
//  Todas las funciones son async y, si algo falla, lanzan un Error con un
//  mensaje en español listo para mostrar (error.message).
// =====================================================================

import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_KEY, URL_SITIO } from "./halcones-config.js";
import { analizarVideo, crearReproductor } from "./halcones-videos.js";

export { analizarVideo, crearReproductor };

// Se lee antes de que Supabase limpie la dirección (enlace de invitación)
const VINO_DE_INVITACION = typeof location !== "undefined" && /type=invite/.test(location.hash);

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});

const BUCKET = "galeria";
const LADO_MAX = 1600;        // px del lado más largo al subir fotos
const CALIDAD = 0.82;

// ---------------------------------------------------------------------
//  Listas fijas (para filtros y formularios)
// ---------------------------------------------------------------------
export const CLUBES = [
  { id: "ambos",          nombre: "Todo el club" },
  { id: "aventureros",    nombre: "Aventureros" },
  { id: "conquistadores", nombre: "Conquistadores" },
];

export const CATEGORIAS = [
  { id: "campamentos",    nombre: "Campamentos" },
  { id: "actividades",    nombre: "Actividades" },
  { id: "servicio",       nombre: "Servicio" },
  { id: "investiduras",   nombre: "Investiduras" },
  { id: "especialidades", nombre: "Especialidades" },
  { id: "general",        nombre: "General" },
];

// Permisos que el administrador puede dar o quitar a cada editor
export const PERMISOS = [
  { id: "galeria_crear",        nombre: "Crear álbumes y subir fotos y videos" },
  { id: "galeria_publicar",     nombre: "Publicar álbumes o pasarlos a borrador" },
  { id: "galeria_editar_todos", nombre: "Editar y borrar álbumes de otros" },
  { id: "anuncio_reloj",        nombre: "Anuncio, horario y reloj de la portada" },
  { id: "textos",               nombre: "Textos de la portada, actividades y pasos" },
  { id: "redes_contacto",       nombre: "WhatsApp, mapa y redes" },
];

// Qué permiso hace falta para cambiar cada ajuste (null = solo administrador).
// Es la misma regla que aplica la base de datos.
export function permisoDeAjuste(clave) {
  if (["aviso", "horario", "reloj_pausado", "reunion_dia", "reunion_inicio", "reunion_fin"].includes(clave))
    return "anuncio_reloj";
  if (["portada_titulo", "portada_bienvenida", "actividades", "pasos", "pilares", "textos_secciones"].includes(clave)) return "textos";
  if (clave === "whatsapp" || clave === "mapa" || /^(facebook|instagram)_/.test(clave)) return "redes_contacto";
  return null;
}

// ---------------------------------------------------------------------
//  Errores en español
// ---------------------------------------------------------------------
function traducir(err) {
  const m = String(err?.message || err || "");
  if (/row-level security|permission denied|not authorized|403/i.test(m))
    return "No tenés permiso para hacer esto.";
  if (/Invalid login credentials/i.test(m)) return "Correo o contraseña incorrectos.";
  if (/Email not confirmed/i.test(m)) return "Todavía no confirmaste tu correo.";
  if (/Password should be|weak password/i.test(m))
    return "La contraseña es muy corta: usá al menos 8 caracteres.";
  if (/Failed to fetch|NetworkError|Load failed/i.test(m))
    return "No hay conexión. Revisá internet y probá de nuevo.";
  if (/rate limit|too many/i.test(m)) return "Demasiados intentos. Esperá un rato.";
  if (/payload too large|exceeded the maximum/i.test(m)) return "El archivo es demasiado grande.";
  if (/check constraint/i.test(m)) return "Algún dato no es válido.";
  if (/No tenés permiso|Solo un administrador|al menos un administrador/i.test(m)) return m.replace(/^.*?(No tenés|Solo un|Tiene que)/, "$1");
  return m || "Ocurrió un error inesperado.";
}

function revisar({ data, error }) {
  if (error) throw new Error(traducir(error));
  return data;
}

// ---------------------------------------------------------------------
//  Sesión y usuario
// ---------------------------------------------------------------------

/** Inicia sesión con correo y contraseña. Devuelve el usuario (ver usuarioActual). */
export async function iniciarSesion(correo, clave) {
  revisar(await supabase.auth.signInWithPassword({ email: String(correo).trim(), password: clave }));
  const u = await usuarioActual();
  if (!u) {
    await supabase.auth.signOut();
    throw new Error("Tu cuenta no tiene acceso al panel. Hablá con un administrador.");
  }
  return u;
}

export async function cerrarSesion() {
  revisar(await supabase.auth.signOut());
}

/**
 * Usuario conectado o null.
 * { id, correo, nombre, rol: "admin"|"editor", esAdmin, esEditor, permisos, puede(permiso) }
 * Devuelve null si no hay sesión o si la cuenta está desactivada.
 */
export async function usuarioActual() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return null;
  const { data: p } = await supabase
    .from("perfiles").select("id, nombre, correo, rol, activo, permisos")
    .eq("id", session.user.id).maybeSingle();
  if (!p || !p.activo) return null;
  const esAdmin = p.rol === "admin";
  const permisos = esAdmin
    ? Object.fromEntries(PERMISOS.map((x) => [x.id, true]))
    : { ...(p.permisos || {}) };
  return {
    id: p.id, correo: p.correo || session.user.email, nombre: p.nombre, rol: p.rol,
    esAdmin, esEditor: true, permisos,
    /** usuario.puede("galeria_crear") → true/false */
    puede: (permiso) => esAdmin || !!permisos[permiso],
  };
}

/**
 * Avisa cuando alguien entra o sale. cb(usuario|null, evento).
 * evento === "PASSWORD_RECOVERY" o "INVITADO": hay que mostrar el formulario
 * para elegir contraseña y llamar a cambiarClave().
 */
let yaAvisado = false;
export function alCambiarSesion(cb) {
  const { data } = supabase.auth.onAuthStateChange((evento) => {
    // setTimeout: Supabase recomienda no esperar otras consultas dentro de este aviso
    setTimeout(async () => {
      const u = await usuarioActual();
      let ev = evento;
      if (VINO_DE_INVITACION && !yaAvisado && u && (evento === "SIGNED_IN" || evento === "INITIAL_SESSION")) {
        ev = "INVITADO"; yaAvisado = true;
      }
      cb(u, ev);
    }, 0);
  });
  return () => data.subscription.unsubscribe();
}

/** Envía un correo para elegir una contraseña nueva. */
export async function pedirCambioClave(correo) {
  revisar(await supabase.auth.resetPasswordForEmail(String(correo).trim(), { redirectTo: URL_SITIO }));
}

/** Guarda la contraseña nueva (después de una invitación o del correo de recuperación). */
export async function cambiarClave(nueva) {
  if (!nueva || nueva.length < 8) throw new Error("La contraseña tiene que tener al menos 8 caracteres.");
  revisar(await supabase.auth.updateUser({ password: nueva }));
}

/** El usuario conectado cambia su propio nombre. */
export async function cambiarMiNombre(nombre) {
  const u = await usuarioActual();
  if (!u) throw new Error("Tenés que iniciar sesión.");
  revisar(await supabase.from("perfiles").update({ nombre: String(nombre).trim().slice(0, 80) }).eq("id", u.id));
}

// ---------------------------------------------------------------------
//  Ajustes del sitio (horario, WhatsApp, mapa, redes, aviso)
// ---------------------------------------------------------------------

/** { horario, whatsapp, mapa, facebook_aventureros, ..., aviso } */
export async function leerAjustes() {
  const filas = revisar(await supabase.from("ajustes").select("clave, valor"));
  return Object.fromEntries(filas.map((f) => [f.clave, f.valor]));
}

/** Guarda un ajuste. Hace falta el permiso que indica permisoDeAjuste(clave). */
export async function guardarAjuste(clave, valor) {
  const v = typeof valor === "string" ? valor : JSON.stringify(valor ?? "");
  const filas = revisar(await supabase.from("ajustes").upsert({ clave, valor: v }).select("clave"));
  if (!filas?.length) throw new Error("No tenés permiso para cambiar esto.");
}

/** Guarda varios ajustes juntos: guardarAjustes({ aviso: "…", reloj_pausado: true }) */
export async function guardarAjustes(cambios) {
  const filas = Object.entries(cambios).map(([clave, valor]) => ({
    clave, valor: typeof valor === "string" ? valor : JSON.stringify(valor ?? ""),
  }));
  if (!filas.length) return;
  const res = revisar(await supabase.from("ajustes").upsert(filas).select("clave"));
  if ((res?.length || 0) < filas.length) throw new Error("No tenés permiso para cambiar alguno de estos datos.");
}

/** Lee un ajuste guardado como JSON (actividades, pasos, secciones), con valor por defecto. */
export function ajusteJSON(ajustes, clave, porDefecto) {
  try {
    const v = JSON.parse(ajustes?.[clave] ?? "");
    return v ?? porDefecto;
  } catch {
    return porDefecto;
  }
}

/** Enlace de WhatsApp con mensaje armado. numero: 595981123456 */
export function enlaceWhatsApp(numero, mensaje = "¡Hola! Quiero saber más sobre el Club Halcones del Rey.") {
  const n = String(numero || "").replace(/\D/g, "");
  if (!n) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(mensaje)}`;
}

// ---------------------------------------------------------------------
//  Galería: lectura (pública)
// ---------------------------------------------------------------------

/** URL pública de una foto guardada. */
export function urlFoto(ruta) {
  if (!ruta) return null;
  return supabase.storage.from(BUCKET).getPublicUrl(ruta).data.publicUrl;
}

function prepararAlbum(a) {
  return {
    id: a.id, titulo: a.titulo, descripcion: a.descripcion, fecha: a.fecha,
    club: a.club, categoria: a.categoria, publicado: a.publicado,
    creadoPor: a.creado_por, creado: a.creado, actualizado: a.actualizado,
    portadaId: a.portada_id,
    cantFotos: Number(a.cant_fotos ?? 0), cantVideos: Number(a.cant_videos ?? 0),
    portada: a.portada_ruta ? urlFoto(a.portada_ruta)
           : a.portada_youtube ? `https://i.ytimg.com/vi/${a.portada_youtube}/hqdefault.jpg`
           : null,
  };
}

function prepararMedio(m) {
  const base = {
    id: m.id, albumId: m.album_id, tipo: m.tipo, descripcion: m.descripcion,
    orden: m.orden, ancho: m.ancho, alto: m.alto, vertical: m.vertical,
    creadoPor: m.creado_por, creado: m.creado,
  };
  if (m.tipo === "foto") return { ...base, ruta: m.ruta, src: urlFoto(m.ruta), miniatura: urlFoto(m.ruta) };
  const v = analizarVideo(m.url) || {};
  return { ...base, url: m.url, videoId: m.video_id, embed: v.embed, miniatura: v.miniatura || null,
           vertical: m.vertical ?? v.vertical };
}

/**
 * Lista de álbumes, del más nuevo al más viejo.
 * filtros: { club, categoria, buscar, limite = 24, pagina = 0 }
 *  - club "aventureros" o "conquistadores" incluye también los de "ambos".
 * Visitantes ven solo publicados; el equipo ve también borradores.
 * Devuelve { albumes: [...], hayMas: boolean }
 */
export async function listarAlbumes({ club, categoria, buscar, limite = 24, pagina = 0 } = {}) {
  let q = supabase.from("albumes_resumen").select("*")
    .order("fecha", { ascending: false }).order("creado", { ascending: false })
    .range(pagina * limite, pagina * limite + limite);   // uno de más para saber si hay más
  if (club && club !== "ambos") q = q.in("club", [club, "ambos"]);
  if (categoria) q = q.eq("categoria", categoria);
  if (buscar) q = q.ilike("titulo", `%${String(buscar).replace(/[%_]/g, "")}%`);
  const filas = revisar(await q);
  return { albumes: filas.slice(0, limite).map(prepararAlbum), hayMas: filas.length > limite };
}

/** Un álbum con todas sus fotos y videos en orden: { album, medios } */
export async function obtenerAlbum(id) {
  const a = revisar(await supabase.from("albumes_resumen").select("*").eq("id", id).maybeSingle());
  if (!a) throw new Error("Ese álbum no existe o todavía no está publicado.");
  const medios = revisar(await supabase.from("medios").select("*")
    .eq("album_id", id).order("orden").order("creado"));
  return { album: prepararAlbum(a), medios: medios.map(prepararMedio) };
}

// ---------------------------------------------------------------------
//  Galería: edición (administradores y editores)
// ---------------------------------------------------------------------

function limpiarAlbum(d) {
  const r = {};
  if ("titulo" in d) {
    r.titulo = String(d.titulo || "").trim();
    if (!r.titulo) throw new Error("El álbum necesita un título.");
    if (r.titulo.length > 120) throw new Error("El título es muy largo (máximo 120 letras).");
  }
  if ("descripcion" in d) r.descripcion = String(d.descripcion || "").trim().slice(0, 2000);
  if ("fecha" in d && d.fecha) r.fecha = d.fecha;                 // "2026-12-20"
  if ("club" in d) {
    if (!CLUBES.some((c) => c.id === d.club)) throw new Error("Club no válido.");
    r.club = d.club;
  }
  if ("categoria" in d) {
    if (!CATEGORIAS.some((c) => c.id === d.categoria)) throw new Error("Categoría no válida.");
    r.categoria = d.categoria;
  }
  if ("publicado" in d) r.publicado = !!d.publicado;
  return r;
}

/**
 * Crea un álbum (queda como borrador salvo que pases publicado: true).
 * datos: { titulo, descripcion, fecha, club, categoria, publicado }
 */
export async function crearAlbum(datos) {
  const u = await usuarioActual();
  if (!u) throw new Error("Tenés que iniciar sesión.");
  const fila = revisar(await supabase.from("albumes")
    .insert({ ...limpiarAlbum({ titulo: "", ...datos }), creado_por: u.id })
    .select().single());
  return prepararAlbum(fila);
}

/** Cambia datos de un álbum. cambios: cualquiera de los campos de crearAlbum. */
export async function editarAlbum(id, cambios) {
  const fila = revisar(await supabase.from("albumes").update(limpiarAlbum(cambios))
    .eq("id", id).select().maybeSingle());
  if (!fila) throw new Error("No tenés permiso para editar este álbum.");
  return prepararAlbum(fila);
}

export const publicarAlbum = (id, si = true) => editarAlbum(id, { publicado: si });

/** Elige qué foto es la portada del álbum. */
export async function elegirPortada(albumId, medioId) {
  const fila = revisar(await supabase.from("albumes").update({ portada_id: medioId })
    .eq("id", albumId).select("id").maybeSingle());
  if (!fila) throw new Error("No tenés permiso para editar este álbum.");
}

/** Borra el álbum con todas sus fotos y videos. */
export async function borrarAlbum(id) {
  const archivos = revisar(await supabase.storage.from(BUCKET).list(id, { limit: 1000 }));
  if (archivos?.length) {
    revisar(await supabase.storage.from(BUCKET).remove(archivos.map((f) => `${id}/${f.name}`)));
  }
  const borrado = revisar(await supabase.from("albumes").delete().eq("id", id).select("id"));
  if (!borrado.length) throw new Error("No tenés permiso para borrar este álbum.");
}

async function siguienteOrden(albumId) {
  const filas = revisar(await supabase.from("medios").select("orden")
    .eq("album_id", albumId).order("orden", { ascending: false }).limit(1));
  return filas.length ? filas[0].orden + 1 : 0;
}

// Achica la foto y la pasa a WebP (o JPEG si el navegador no sabe hacer WebP).
async function comprimir(archivo) {
  let img;
  try {
    img = await createImageBitmap(archivo, { imageOrientation: "from-image" });
  } catch {
    throw new Error(`"${archivo.name}" no es una imagen que se pueda leer.`);
  }
  const k = Math.min(1, LADO_MAX / Math.max(img.width, img.height));
  const w = Math.round(img.width * k), h = Math.round(img.height * k);
  const lienzo = document.createElement("canvas");
  lienzo.width = w; lienzo.height = h;
  lienzo.getContext("2d").drawImage(img, 0, 0, w, h);
  img.close?.();
  const aBlob = (tipo) => new Promise((ok) => lienzo.toBlob(ok, tipo, CALIDAD));
  let blob = await aBlob("image/webp");
  if (!blob || blob.type !== "image/webp") blob = await aBlob("image/jpeg");
  return { blob, ancho: w, alto: h, ext: blob.type === "image/webp" ? "webp" : "jpg" };
}

/**
 * Sube fotos al álbum (achicándolas antes, ideal para datos móviles).
 * archivos: FileList o Array de File (por ejemplo de <input type="file" multiple accept="image/*">)
 * alProgreso({ hechas, total, nombre }) se llama después de cada foto.
 * Devuelve { subidas: [medios], fallidas: [{ nombre, error }] }
 */
export async function subirFotos(albumId, archivos, { alProgreso } = {}) {
  const u = await usuarioActual();
  if (!u) throw new Error("Tenés que iniciar sesión.");
  const lista = Array.from(archivos || []).filter((f) => f.type.startsWith("image/") || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name));
  let orden = await siguienteOrden(albumId);
  const subidas = [], fallidas = [];
  for (let i = 0; i < lista.length; i++) {
    const f = lista[i];
    try {
      const { blob, ancho, alto, ext } = await comprimir(f);
      const ruta = `${albumId}/${crypto.randomUUID()}.${ext}`;
      revisar(await supabase.storage.from(BUCKET).upload(ruta, blob, {
        contentType: blob.type, cacheControl: "31536000", upsert: false,
      }));
      const fila = revisar(await supabase.from("medios").insert({
        album_id: albumId, tipo: "foto", ruta, ancho, alto, orden: orden++, creado_por: u.id,
      }).select().single());
      subidas.push(prepararMedio(fila));
    } catch (e) {
      fallidas.push({ nombre: f.name, error: e.message });
    }
    alProgreso?.({ hechas: i + 1, total: lista.length, nombre: f.name });
  }
  return { subidas, fallidas };
}

// Recorta la imagen al tamaño exacto (centrada, como "cover") y la pasa a WebP.
async function recortar(archivo, ancho, alto) {
  let img;
  try {
    img = await createImageBitmap(archivo, { imageOrientation: "from-image" });
  } catch {
    throw new Error(`"${archivo.name}" no es una imagen que se pueda leer.`);
  }
  const escala = Math.max(ancho / img.width, alto / img.height);
  const w = ancho / escala, h = alto / escala;
  const lienzo = document.createElement("canvas");
  lienzo.width = ancho; lienzo.height = alto;
  const cx = lienzo.getContext("2d");
  cx.imageSmoothingQuality = "high";
  cx.drawImage(img, (img.width - w) / 2, (img.height - h) / 2, w, h, 0, 0, ancho, alto);
  img.close?.();
  const aBlob = (tipo) => new Promise((ok) => lienzo.toBlob(ok, tipo, 0.88));
  let blob = await aBlob("image/webp");
  let ext = "webp";
  if (!blob || blob.type !== "image/webp") { blob = await aBlob("image/png"); ext = "png"; }
  return { blob, ext };
}

/** Medidas en las que se guardan las imágenes del sitio */
export const MEDIDAS_IMAGEN = {
  icono: { ancho: 256, alto: 256, texto: "cuadrada; se guarda en 256 × 256 px" },
  fondo: { ancho: 800, alto: 600, texto: "horizontal 4:3; se guarda en 800 × 600 px" },
};

/**
 * Sube un ícono o un fondo de tarjeta (permiso "textos").
 * tipo: "icono" | "fondo". Devuelve la URL pública.
 */
export async function subirImagenSitio(archivo, tipo = "icono") {
  const m = MEDIDAS_IMAGEN[tipo] || MEDIDAS_IMAGEN.icono;
  const { blob, ext } = await recortar(archivo, m.ancho, m.alto);
  const ruta = `${tipo}/${crypto.randomUUID()}.${ext}`;
  revisar(await supabase.storage.from("sitio").upload(ruta, blob, {
    contentType: blob.type, cacheControl: "31536000", upsert: false,
  }));
  return supabase.storage.from("sitio").getPublicUrl(ruta).data.publicUrl;
}

/** Borra una imagen del sitio que ya no se usa (si falla, no pasa nada). */
export async function borrarImagenSitio(url) {
  const marca = "/storage/v1/object/public/sitio/";
  const i = String(url || "").indexOf(marca);
  if (i < 0) return;
  try { await supabase.storage.from("sitio").remove([decodeURIComponent(url.slice(i + marca.length))]); } catch { /* nada */ }
}

/** Agrega un video de YouTube o Facebook pegando su enlace. */
export async function agregarVideo(albumId, enlace, descripcion = "") {
  const v = analizarVideo(enlace);
  if (!v) throw new Error("Ese enlace no es un video de YouTube ni de Facebook.");
  const u = await usuarioActual();
  if (!u) throw new Error("Tenés que iniciar sesión.");
  const fila = revisar(await supabase.from("medios").insert({
    album_id: albumId, tipo: v.tipo, url: v.url, video_id: v.videoId, vertical: v.vertical,
    descripcion: String(descripcion).slice(0, 500), orden: await siguienteOrden(albumId), creado_por: u.id,
  }).select().single());
  return prepararMedio(fila);
}

/** Cambia la descripción de una foto o video. */
export async function editarMedio(id, { descripcion }) {
  const fila = revisar(await supabase.from("medios")
    .update({ descripcion: String(descripcion || "").slice(0, 500) })
    .eq("id", id).select().maybeSingle());
  if (!fila) throw new Error("No tenés permiso para editar esto.");
  return prepararMedio(fila);
}

/** Borra una foto o video (recibe el objeto medio o su id). */
export async function borrarMedio(medio) {
  const id = typeof medio === "string" ? medio : medio.id;
  const borrado = revisar(await supabase.from("medios").delete().eq("id", id).select("tipo, ruta"));
  if (!borrado.length) throw new Error("No tenés permiso para borrar esto.");
  if (borrado[0].tipo === "foto" && borrado[0].ruta) {
    await supabase.storage.from(BUCKET).remove([borrado[0].ruta]);
  }
}

/** Guarda el orden nuevo. idsEnOrden: array con los id de los medios. */
export async function reordenarMedios(idsEnOrden) {
  const res = await Promise.all(idsEnOrden.map((id, i) =>
    supabase.from("medios").update({ orden: i }).eq("id", id)));
  res.forEach(revisar);
}

// ---------------------------------------------------------------------
//  Usuarios (solo administrador)
// ---------------------------------------------------------------------

/** [{ id, nombre, correo, rol, activo, permisos, creado }] */
export async function listarUsuarios() {
  return revisar(await supabase.from("perfiles")
    .select("id, nombre, correo, rol, activo, permisos, creado").order("nombre"));
}

/**
 * Invita a alguien por correo. Le llega un enlace para elegir su contraseña.
 * datos: { correo, nombre, rol: "editor" | "admin" }
 */
export async function invitarUsuario({ correo, nombre = "", rol = "editor" }) {
  const { data, error } = await supabase.functions.invoke("invitar", {
    body: { correo, nombre, rol, volverA: URL_SITIO },
  });
  if (error) {
    let msg = error.message;
    try { msg = (await error.context.json()).error || msg; } catch { /* nada */ }
    throw new Error(traducir(msg));
  }
  if (data?.error) throw new Error(data.error);
  return data;   // { ok, id, yaExistia }
}

export async function cambiarRol(id, rol) {
  if (rol !== "admin" && rol !== "editor") throw new Error("Rol no válido.");
  const f = revisar(await supabase.from("perfiles").update({ rol }).eq("id", id).select("id"));
  if (!f.length) throw new Error("No tenés permiso para cambiar roles.");
}

/** Cambia los permisos de un editor. permisos: { galeria_crear: true, textos: false, … } */
export async function cambiarPermisos(id, permisos) {
  const limpio = Object.fromEntries(PERMISOS.map((p) => [p.id, !!permisos?.[p.id]]));
  const f = revisar(await supabase.from("perfiles").update({ permisos: limpio }).eq("id", id).select("id"));
  if (!f.length) throw new Error("No tenés permiso para cambiar permisos.");
}

/** Activa o desactiva una cuenta (desactivada = no puede entrar al panel). */
export async function activarUsuario(id, activo = true) {
  const f = revisar(await supabase.from("perfiles").update({ activo: !!activo }).eq("id", id).select("id"));
  if (!f.length) throw new Error("No tenés permiso para cambiar cuentas.");
}
