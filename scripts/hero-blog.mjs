/**
 * Ilustraciones del hero de los artículos del blog (1200×750, webp).
 *
 * Pedido del owner (10-dic-2026): «al menos una imagen en el hero de cada
 * página». Donde no hay foto propia ni mockup de un producto propio, la imagen
 * se dibuja aquí con la tipografía y los colores del sitio: un tablero de
 * pipeline, la cadencia de seguimiento, el embudo… Nunca banco de imágenes.
 *
 * Los nombres, teléfonos y productos que aparecen son de ejemplo, como en las
 * capturas de demo de CierraLead. No se imitan pantallas reales de terceros:
 * los formularios y bandejas son genéricos.
 *
 * Uso: node scripts/hero-blog.mjs [slug ...]   (sin argumentos, todas)
 * Salida: public/assets/blog/hero-<slug>.webp
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const raiz = process.cwd();
const DESTINO = path.join(raiz, "public", "assets", "blog");
const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].find(existsSync);
const f = (p) => pathToFileURL(path.join(raiz, p)).href;

const CSS = `
@font-face { font-family: G; src: url("${f("public/fonts/Geomanist-Bold-lat.woff2")}"); font-weight: 700; }
@font-face { font-family: G; src: url("${f("public/fonts/Geomanist-Medium-lat.woff2")}"); font-weight: 500; }
@font-face { font-family: G; src: url("${f("public/fonts/Geomanist-Regular-lat.woff2")}"); font-weight: 400; }
@font-face { font-family: S; src: url("${f("public/fonts/SpaceGrotesk-Regular-lat.woff2")}"); font-weight: 400; }
@font-face { font-family: S; src: url("${f("public/fonts/SpaceGrotesk-Medium-lat.woff2")}"); font-weight: 500; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { width: 1200px; height: 750px; background: #f2f4f6; color: #0b0b0b; font-family: S; position: relative; overflow: hidden; }
.topo { position: absolute; inset: 0; background: url("${f("public/assets/textures/topo.svg")}") center / cover; opacity: .08; }
.logo { position: absolute; left: 48px; bottom: 34px; height: 26px; opacity: .85; }
.abs { position: absolute; }
.card { background: #fff; border: 1px solid #e1e5ea; border-radius: 20px; box-shadow: 0 18px 44px rgba(15, 25, 35, .08); }
.k { font: 700 14px/1 G; letter-spacing: .1em; text-transform: uppercase; color: #6b7280; }
.t { font: 700 22px/1.2 G; }
.m { font: 400 16px/1.35 S; color: #6b7280; }
.pill { display: inline-flex; align-items: center; gap: 8px; border-radius: 999px; padding: 9px 15px; font: 700 15px/1 G; white-space: nowrap; }
.cyan { background: #dff5ff; color: #00739a; }
.orange { background: #fff0dd; color: #b25f00; }
.dark { background: #0b0b0b; color: #fff; }
.av { width: 44px; height: 44px; border-radius: 50%; background: #0b0b0b; color: #fff; display: grid; place-items: center; font: 700 15px G; flex: none; }
.av.s { width: 30px; height: 30px; font-size: 12px; }
.av.c { background: #00bfff; color: #04121a; }
.row { display: flex; align-items: center; gap: 14px; }
.campo { border: 1px solid #e1e5ea; border-radius: 12px; padding: 13px 16px; font: 500 19px/1.2 S; color: #0b0b0b; margin-top: 7px; }
.lbl { font: 500 15px/1 S; color: #6b7280; margin-top: 18px; }
.btn { margin-top: 22px; background: #00bfff; color: #04121a; border-radius: 14px; padding: 15px; text-align: center; font: 700 19px/1 G; }
`;

const ico = {
  bajar: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00739a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14"/></svg>`,
  reloj: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  campana: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15L6 16zM10 20a2 2 0 004 0"/></svg>`,
};
const flecha = (x, y, w) => `<svg class="abs" style="left:${x}px;top:${y}px" width="${w}" height="40" viewBox="0 0 ${w} 40"><path d="M4 20H${w - 14}" stroke="#00bfff" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round"/><path d="M${w - 22} 9l14 11-14 11" fill="none" stroke="#00bfff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const formulario = (x, y, w, campos, titulo = "Formulario de clientes potenciales") => `
<div class="card abs" style="left:${x}px;top:${y}px;width:${w}px;padding:30px 30px 32px">
  <div class="k">${titulo}</div>
  ${campos.map(([l, v]) => `<div class="lbl">${l}</div><div class="campo">${v}</div>`).join("")}
  <div class="btn">Enviar</div>
</div>`;

/** Mensajes de la cadencia de seguimiento: [índice del día, altura, texto]. Las líneas se dibujan antes que las burbujas para que ninguna cruce un mensaje. */
const BURBUJAS = [
  [0, 120, "Hola Rosa, te paso el plano del lote que preguntaste."],
  [2, 260, "¿Te reservo la visita del sábado a las 10?"],
  [3, 110, "Hay cuotas con financiamiento directo. ¿Te las envío?"],
  [4, 300, "¿Sigues buscando o te escribo en unos meses?"],
];

// ------------------------------------------------------------------ piezas del lote 2 (13-dic-2026)
ico.cruz = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
ico.lupa = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>`;
const pin = (c = "#0b0b0b", s = 34) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M12 1.5C7.6 1.5 4.5 4.7 4.5 9c0 5.6 7.5 13.5 7.5 13.5S19.5 14.6 19.5 9c0-4.3-3.1-7.5-7.5-7.5z" fill="${c}"/><circle cx="12" cy="9" r="2.8" fill="#fff"/></svg>`;

/** Espiga del logo de ejemplo «Trigal» (marca inventada para las ilustraciones). */
const espiga = (alto = 90, c = "#0b0b0b") => `<svg width="${(alto * 2) / 3}" height="${alto}" viewBox="0 0 60 90"><path d="M30 88V22" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/>${[0, 1, 2, 3, 4].map((k) => `<ellipse cx="22.5" cy="${64 - k * 11}" rx="5.6" ry="10.5" transform="rotate(-34 22.5 ${64 - k * 11})" fill="${c}"/><ellipse cx="37.5" cy="${64 - k * 11}" rx="5.6" ry="10.5" transform="rotate(34 37.5 ${64 - k * 11})" fill="${c}"/>`).join("")}<ellipse cx="30" cy="13" rx="5.2" ry="10.5" fill="${c}"/></svg>`;

/** Código QR de adorno: patrón fijo, no lleva a ningún sitio. */
const qr = (px) => {
  let s = 7;
  const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const n = 25, c = px / n;
  let m = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const ojo = (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
    if (!ojo && r() > 0.5) m += `<rect x="${x * c}" y="${y * c}" width="${c}" height="${c}"/>`;
  }
  const ojo = (x, y) => `<rect x="${x * c}" y="${y * c}" width="${7 * c}" height="${7 * c}"/><rect x="${(x + 1) * c}" y="${(y + 1) * c}" width="${5 * c}" height="${5 * c}" fill="#fff"/><rect x="${(x + 2) * c}" y="${(y + 2) * c}" width="${3 * c}" height="${3 * c}"/>`;
  return `<svg width="${px}" height="${px}" viewBox="0 0 ${px} ${px}" fill="#0b0b0b">${m}${ojo(0, 0)}${ojo(n - 7, 0)}${ojo(0, n - 7)}</svg>`;
};

/** Niveles de precio en tarjetas (como el de Kommo). planes: [nombre, cifra, debajo, items]. */
const niveles = (k, planes, pie) => {
  const n = planes.length, gap = 22, x0 = 60, ancho = (1200 - 2 * x0 - gap * (n - 1)) / n;
  return `<div class="k abs" style="left:${x0}px;top:62px">${k}</div>` + planes.map(([nombre, cifra, debajo, items = []], i) => `
<div class="card abs" style="left:${x0 + i * (ancho + gap)}px;top:104px;width:${ancho}px;padding:28px 24px">
  <div class="t" style="font-size:${n > 3 ? 20 : 22}px;min-height:${n > 3 ? 50 : 54}px">${nombre}</div>
  <div style="margin-top:14px;font:700 ${n > 3 ? 44 : 54}px/1 G;letter-spacing:-.02em">${cifra}</div>
  <div style="margin-top:8px;font:500 ${n > 3 ? 19 : 21}px/1.2 S;color:#4b5563">${debajo}</div>
  ${items.length ? `<div style="height:1px;background:#e1e5ea;margin:20px 0 4px"></div>` + items.map((t) => `<div class="row" style="gap:10px;margin-top:12px;font:500 17px/1.3 S;align-items:flex-start"><span style="color:#00739a;margin-top:2px">${ico.check}</span>${t}</div>`).join("") : ""}
</div>`).join("") + (pie ? `<div class="m abs" style="left:${x0}px;top:630px;font-size:15px">${pie}</div>` : "");
};

/** Lista de precios con la cifra a la derecha. filas: [concepto, cifra, destacada]. */
const filasPrecio = (x, y, w, titulo, filas, pie) => `
<div class="card abs" style="left:${x}px;top:${y}px;width:${w}px;padding:28px 30px 22px">
  <div class="k" style="margin-bottom:12px">${titulo}</div>
  ${filas.map(([l, v, on]) => `<div class="row" style="justify-content:space-between;gap:24px;border-top:1px solid #edf0f3;padding:15px 0"><span style="font:500 18px/1.3 S">${l}</span><span style="font:700 ${on ? 26 : 22}px/1 G;white-space:nowrap;${on ? "color:#00739a" : ""}">${v}</span></div>`).join("")}
  ${pie ? `<div class="m" style="font-size:14px;margin-top:8px">${pie}</div>` : ""}
</div>`;

/** Lista con check (bien) o aspa (mal). */
const lista = (x, y, w, titulo, items, bien = true) => `
<div class="card abs" style="left:${x}px;top:${y}px;width:${w}px;padding:28px 28px 30px">
  <div class="k">${titulo}</div>
  ${items.map((t) => `<div class="row" style="gap:14px;margin-top:18px;align-items:flex-start"><span style="flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;${bien ? "background:#dff5ff;color:#00739a" : "background:#f1f3f5;color:#8a939c"}">${bien ? ico.check : ico.cruz}</span><span style="font:500 19px/1.35 S;padding-top:2px;${bien ? "" : "color:#4b5563"}">${t}</span></div>`).join("")}
</div>`;

/** Conversación genérica de mensajería. msgs: ["in"|"out"|"sys", texto, etiqueta]. */
const chat = (x, y, w, h, [ini, nombre, sub], msgs) => `
<div class="card abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;padding:22px 24px;overflow:hidden">
  <div class="row" style="border-bottom:1px solid #edf0f3;padding-bottom:16px"><div class="av">${ini}</div><div style="flex:1"><div class="t" style="font-size:19px">${nombre}</div><div class="m" style="font-size:14px;margin-top:3px">${sub}</div></div></div>
  ${msgs.map(([d, t, etq]) => d === "sys"
    ? `<div style="text-align:center;margin-top:16px"><span class="pill ${etq || "cyan"}" style="font-size:14px">${t}</span></div>`
    : `<div style="display:flex;flex-direction:column;align-items:${d === "in" ? "flex-start" : "flex-end"};margin-top:14px"><div style="max-width:${Math.round(w * 0.8)}px;padding:12px 15px;font:500 17px/1.35 S;border-radius:${d === "in" ? "18px 18px 18px 6px" : "18px 18px 6px 18px"};background:${d === "in" ? "#f1f3f5" : "#dff5ff"}">${t}</div>${etq ? `<div class="m" style="font-size:12px;margin-top:5px">${etq}</div>` : ""}</div>`).join("")}
</div>`;

/** Ventana de navegador genérica. */
const navegador = (x, y, w, h, url, cuerpo) => `
<div class="card abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden">
  <div class="row" style="gap:8px;padding:14px 18px;border-bottom:1px solid #edf0f3;background:#f7f9fa">${["#ff5f57", "#febc2e", "#28c840"].map((c) => `<span style="width:12px;height:12px;border-radius:50%;background:${c}"></span>`).join("")}<span style="margin-left:14px;flex:1;background:#fff;border:1px solid #e1e5ea;border-radius:8px;padding:6px 12px;font:500 14px S;color:#6b7280">${url}</span></div>
  ${cuerpo}
</div>`;

/** Número dentro de un círculo, para pasos verticales. */
const paso = (n, t, s, on) => `<div class="row" style="gap:16px;margin-top:18px;align-items:flex-start"><div style="flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font:700 17px G;${on ? "background:#00bfff;color:#04121a" : "background:#0b0b0b;color:#fff"}">${n}</div><div><div class="t" style="font-size:19px">${t}</div>${s ? `<div class="m" style="margin-top:3px;font-size:15px">${s}</div>` : ""}</div></div>`;

const PIEZAS = {
  // ------------------------------------------------------------------ descargar leads
  "como-descargar-clientes-potenciales-de-facebook": `
${formulario(64, 96, 430, [["Nombre completo", "Carla Mendoza"], ["Teléfono", "+51 9•• ••• 214"], ["¿Qué te interesa?", "Lote de 120 m²"]])}
${flecha(512, 330, 120)}
<div class="abs" style="left:650px;top:96px;width:490px">
  <div class="k" style="margin-bottom:18px">Dónde se descargan</div>
  ${[["Administrador de anuncios", "Varias campañas a la vez"], ["Formularios instantáneos", "Un formulario o solo los nuevos"], ["Centro de clientes potenciales", "Con etapa y responsable"]]
    .map(([t, s]) => `<div class="card row" style="padding:20px 22px;margin-bottom:16px"><div style="width:52px;height:52px;border-radius:14px;background:#dff5ff;display:grid;place-items:center;flex:none">${ico.bajar}</div><div><div class="t" style="font-size:21px">${t}</div><div class="m" style="margin-top:4px">${s} · CSV o XLS</div></div></div>`).join("")}
  <div class="pill orange" style="margin-top:8px;font-size:17px;padding:11px 18px">${ico.reloj} Meta los guarda 90 días</div>
</div>`,

  // ------------------------------------------------------------------ gestión de leads
  "gestion-de-leads": `
<div class="card abs row" style="left:300px;top:70px;width:600px;padding:20px 24px">
  <div style="width:52px;height:52px;border-radius:14px;background:#0b0b0b;display:grid;place-items:center;flex:none">${ico.campana}</div>
  <div style="flex:1"><div class="t" style="font-size:20px">Lead nuevo · Formulario de Meta</div><div class="m" style="margin-top:4px">Carla M. · Lote de 120 m² · hace 1 min</div></div>
  <div class="pill cyan">Asignado a Luis</div>
</div>
<div class="abs" style="left:150px;top:358px;width:900px;height:4px;background:#d4dbe2;border-radius:2px"></div>
${[
  ["1", "Captura", `<div class="m">Meta · TikTok · web</div>`],
  ["2", "Asignación", `<div class="m">Un responsable</div>`],
  ["3", "Primer contacto", `<div class="pill orange">${ico.reloj} menos de 15 min</div>`, true],
  ["4", "Calificación", `<div class="row" style="justify-content:center;gap:8px"><span class="pill dark">A</span><span class="pill cyan">B</span><span class="pill" style="background:#e9edf1;color:#4b5563">C</span></div>`],
  ["5", "Seguimiento", `<div class="m">Próxima acción con fecha</div>`],
].map(([n, t, extra, on], i) => `
<div class="abs" style="left:${70 + i * 225}px;top:312px;width:160px;text-align:center">
  <div style="width:92px;height:92px;margin:0 auto;border-radius:50%;display:grid;place-items:center;font:700 34px G;${on ? "background:#00bfff;color:#04121a;box-shadow:0 0 0 10px rgba(0,191,255,.18)" : "background:#fff;border:3px solid #cfd6dd;color:#0b0b0b"}">${n}</div>
  <div class="t" style="margin-top:22px;font-size:21px">${t}</div>
  <div style="margin-top:12px">${extra}</div>
</div>`).join("")}`,

  // ------------------------------------------------------------------ seguimiento de clientes
  "seguimiento-de-clientes": `
<div class="k abs" style="left:64px;top:58px">Cadencia de seguimiento</div>
<div class="abs" style="left:96px;top:566px;width:1010px;height:4px;background:#d4dbe2;border-radius:2px"></div>
${["Día 0", "Día 1", "Día 3", "Día 7", "Día 14", "Cada mes"].map((d, i) => `
<div class="abs" style="left:${80 + i * 202}px;top:550px;width:36px;height:36px;border-radius:50%;${i === 0 ? "background:#00bfff" : "background:#fff;border:4px solid #00bfff"}"></div>
<div class="abs t" style="left:${48 + i * 202}px;top:604px;width:100px;text-align:center;font-size:20px">${d}</div>`).join("")}
${BURBUJAS.map(([i, top]) => `
<div class="abs" style="left:${97 + i * 202}px;top:${top + 110}px;width:2px;height:${546 - top - 110}px;border-left:2px dashed #b9c3cc"></div>`).join("")}
${BURBUJAS.map(([i, top, txt]) => `
<div class="card abs" style="left:${Math.min(40 + i * 202, 880)}px;top:${top}px;width:280px;padding:16px 18px;background:#e9f8ff;border-color:#c9ecfb;border-radius:18px 18px 18px 6px">
  <div style="font:500 18px/1.35 S;color:#0b0b0b">${txt}</div>
  <div class="m" style="margin-top:8px;font-size:13px;text-align:right">Enviado · WhatsApp</div>
</div>`).join("")}`,

  // ------------------------------------------------------------------ pipeline de ventas
  "pipeline-de-ventas": `
${[
  ["Nuevo", [["Carla M.", "Lote 120 m²", "Meta", "LR"], ["Jorge P.", "Depa 2 dorm.", "TikTok", "AN"], ["Lucía R.", "Lote 200 m²", "Meta", "LR"]]],
  ["Contactado", [["Miguel A.", "Casa 3 dorm.", "Web", "AN"], ["Rosa T.", "Lote 120 m²", "Meta", "CR"]]],
  ["Visita", [["Diana C.", "Lote 160 m²", "TikTok", "LR"], ["Pedro S.", "Depa 3 dorm.", "Meta", "AN"]]],
  ["Propuesta", [["Elena V.", "Lote 200 m²", "Meta", "CR"]]],
  ["Ganado", [["Raúl G.", "Lote 120 m²", "Meta", "LR", true]]],
].map(([col, cards], i) => `
<div class="abs" style="left:${48 + i * 224}px;top:64px;width:208px;height:600px;background:#e7ebef;border-radius:18px;padding:14px">
  <div class="row" style="justify-content:space-between;margin:4px 4px 14px"><div class="t" style="font-size:19px">${col}</div><span class="pill ${i === 4 ? "cyan" : "dark"}" style="padding:6px 11px;font-size:13px">${cards.length}</span></div>
  ${cards.map(([n, p, o, a, ok]) => `
  <div class="card" style="padding:14px;margin-bottom:12px;border-radius:14px;box-shadow:0 6px 16px rgba(15,25,35,.06)">
    <div class="row" style="justify-content:space-between"><div class="t" style="font-size:18px">${n}</div>${ok ? `<span style="color:#00739a">${ico.check}</span>` : ""}</div>
    <div class="m" style="margin-top:4px;font-size:15px">${p}</div>
    <div class="row" style="justify-content:space-between;margin-top:12px"><span class="pill cyan" style="padding:5px 10px;font-size:12px">${o}</span><div class="av s">${a}</div></div>
  </div>`).join("")}
</div>`).join("")}`,

  // ------------------------------------------------------------------ kommo precios
  "kommo-crm-precios": `
<div class="k abs" style="left:76px;top:70px">Kommo CRM · precios para Latinoamérica</div>
${[
  ["Básico", "20", ["1 número de WhatsApp", "Varios embudos"]],
  ["Avanzado", "30", ["3 números de WhatsApp", "Bots sin código"]],
  ["Pro", "45", ["Canales ilimitados", "Citas y reservas"]],
].map(([plan, precio, items], i) => `
<div class="card abs" style="left:${76 + i * 358}px;top:122px;width:330px;padding:32px 30px">
  <div class="t" style="font-size:26px">${plan}</div>
  <div style="margin-top:18px;font:700 74px/1 G;letter-spacing:-.02em">US$${precio}</div>
  <div class="m" style="margin-top:8px;font-size:17px">por usuario al mes</div>
  <div style="height:1px;background:#e1e5ea;margin:24px 0 18px"></div>
  ${items.map((t) => `<div class="row" style="gap:10px;margin-top:12px;font:500 18px/1.3 S"><span style="color:#00739a">${ico.check}</span>${t}</div>`).join("")}
</div>`).join("")}
<div class="pill orange abs" style="left:76px;top:500px;font-size:17px;padding:11px 18px">Pago mínimo de 6 meses</div>
<div class="m abs" style="left:76px;top:558px;font-size:15px">Fuente: kommo.com, página de planes en español, diciembre de 2026.</div>`,

  // ------------------------------------------------------------------ qué es un CRM
  "que-es-un-crm": `
<div class="card abs" style="left:64px;top:64px;width:600px;height:622px;padding:32px">
  <div class="row"><div class="av" style="width:58px;height:58px;font-size:19px">CM</div><div><div class="t" style="font-size:26px">Carla Mendoza</div><div class="m" style="margin-top:4px">+51 9•• ••• 214</div></div></div>
  ${[["Origen", `<span style="font:500 18px S">Anuncio de Meta · formulario</span>`], ["Responsable", `<span style="font:500 18px S">Luis R.</span>`], ["Etapa", `<span class="pill cyan">Visita agendada</span>`], ["Próxima acción", `<span style="font:500 18px S">Confirmar visita · sáb 10:00</span>`]]
    .map(([l, v]) => `<div class="row" style="justify-content:space-between;border-top:1px solid #edf0f3;padding:16px 0;margin-top:${l === "Origen" ? 24 : 0}px"><span class="m" style="font-size:16px">${l}</span>${v}</div>`).join("")}
  <div class="k" style="margin-top:22px">Historial</div>
  ${[["10:02", "Entró el lead"], ["10:05", "Llamada · 3 min"], ["10:07", "WhatsApp con el plano"]].map(([h, t]) => `<div class="row" style="margin-top:14px;gap:16px"><span style="font:700 16px G;color:#00739a;width:52px">${h}</span><span style="font:500 17px S">${t}</span></div>`).join("")}
</div>
<div class="abs" style="left:720px;top:96px;width:420px">
  <div class="k" style="margin-bottom:20px">Etapas</div>
  ${["Nuevo", "Contactado", "Interesado", "Visita agendada", "Visita realizada", "Venta"].map((e, i) => `
  <div class="row" style="margin-bottom:16px">
    <div style="width:38px;height:38px;border-radius:50%;display:grid;place-items:center;${i < 3 ? "background:#0b0b0b;color:#fff" : i === 3 ? "background:#00bfff;color:#04121a;box-shadow:0 0 0 7px rgba(0,191,255,.18)" : "background:#fff;border:3px solid #cfd6dd"}">${i < 3 ? ico.check : ""}</div>
    <div class="t" style="font-size:21px;${i > 3 ? "color:#9aa3ad" : ""}">${e}</div>
  </div>`).join("")}
</div>`,

  // ------------------------------------------------------------------ CRM para WhatsApp
  "crm-para-whatsapp": `
<div class="card abs" style="left:56px;top:64px;width:500px;height:622px;padding:26px 0">
  <div class="k" style="padding:0 26px 16px">Bandeja compartida</div>
  ${[["RT", "Rosa T.", "¿Se puede visitar el sábado?", "AN", "Cotizado", true], ["JP", "Jorge P.", "Gracias, lo reviso con mi esposa", "LR", "Interesado"], ["DC", "Diana C.", "¿Tienen financiamiento?", "AN", "Nuevo"], ["MA", "Miguel A.", "Envíenme la ubicación", "CR", "Contactado"], ["LR", "Lucía R.", "Perfecto, nos vemos el lunes", "LR", "Visita"]]
    .map(([ini, n, txt, as, et, on]) => `
  <div class="row" style="padding:16px 26px;border-top:1px solid #edf0f3;${on ? "background:#eef9fe" : ""}">
    <div class="av">${ini}</div>
    <div style="flex:1;min-width:0"><div class="t" style="font-size:18px">${n}</div><div class="m" style="margin-top:3px;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${txt}</div></div>
    <div style="text-align:right"><div class="av s c" style="margin-left:auto">${as}</div><div class="m" style="font-size:12px;margin-top:6px">${et}</div></div>
  </div>`).join("")}
</div>
<div class="card abs" style="left:584px;top:64px;width:560px;height:622px;padding:26px">
  <div class="row" style="border-bottom:1px solid #edf0f3;padding-bottom:18px"><div class="av">RT</div><div style="flex:1"><div class="t" style="font-size:20px">Rosa T.</div><div class="m" style="font-size:15px;margin-top:3px">Asignada a Ana · Cotizado</div></div><span class="pill cyan" style="font-size:13px">Origen: anuncio de Meta</span></div>
  ${[["in", "Hola, ¿cuánto cuesta el lote de 120 m²?"], ["out", "Hola Rosa, te comparto el precio y el plano."], ["in", "¿Se puede visitar el sábado?"], ["out", "Sí, te reservo a las 10. ¿Te parece?"]]
    .map(([d, t]) => `<div style="display:flex;justify-content:${d === "in" ? "flex-start" : "flex-end"};margin-top:20px"><div style="max-width:360px;padding:14px 16px;font:500 18px/1.35 S;border-radius:${d === "in" ? "18px 18px 18px 6px" : "18px 18px 6px 18px"};background:${d === "in" ? "#f1f3f5" : "#dff5ff"}">${t}</div></div>`).join("")}
</div>`,

  // ------------------------------------------------------------------ qué es un lead
  "que-es-un-lead": `
${formulario(80, 140, 400, [["Nombre", "Jorge Paredes"], ["Teléfono", "+51 9•• ••• 587"]], "Formulario")}
${flecha(500, 330, 110)}
<div class="card abs" style="left:640px;top:100px;width:500px;padding:32px">
  <div class="row" style="justify-content:space-between"><div class="k">Lead</div><span class="pill cyan">${ico.reloj} hace 2 min</span></div>
  <div class="row" style="margin-top:20px"><div class="av" style="width:56px;height:56px;font-size:18px">JP</div><div class="t" style="font-size:26px">Jorge Paredes</div></div>
  ${[["Origen", "Anuncio de TikTok"], ["Interés", "Casa de 3 dormitorios"], ["Plazo", "Este trimestre"], ["Responsable", "Ana N."]]
    .map(([l, v]) => `<div class="row" style="justify-content:space-between;border-top:1px solid #edf0f3;padding:15px 0;margin-top:${l === "Origen" ? 22 : 0}px"><span class="m">${l}</span><span style="font:500 18px S">${v}</span></div>`).join("")}
  <div class="row" style="margin-top:14px;gap:10px"><span class="pill dark">Calificación A</span><span class="pill orange">Llamar ahora</span></div>
</div>`,

  // ------------------------------------------------------------------ embudo de ventas
  "que-es-un-embudo-de-ventas": `
${[["Leads", 840], ["Contactados", 680], ["Interesados", 520], ["Cita o visita", 380], ["Venta", 240]].map(([t, w], i) => `
<div class="abs" style="left:${560 - w / 2}px;top:${70 + i * 118}px;width:${w}px;height:100px;display:grid;place-items:center;font:700 26px G;color:${i < 2 ? "#04121a" : "#fff"};background:${["#c6efff", "#8fdfff", "#3cc9ff", "#00a6de", "#0b0b0b"][i]};clip-path:polygon(0 0,100% 0,calc(100% - 34px) 100%,34px 100%);border-radius:6px">${t}</div>`).join("")}
<div class="abs" style="left:990px;top:168px;width:170px">
  <div class="pill orange" style="white-space:normal;line-height:1.25;padding:12px 14px;font-size:15px">La fuga más común: el lead que nadie llamó a tiempo</div>
</div>`,
  // ================================================================== lote 2 (13-dic-2026)
  // ------------------------------------------------------------------ crear logo con IA
  "crear-logo-con-ia": `
<div class="card abs" style="left:56px;top:84px;width:470px;padding:28px">
  <div class="k">Prompt</div>
  <div style="margin-top:16px;font:500 21px/1.45 S">Logo minimalista para una panadería artesanal llamada «Trigal»: un ícono plano de una espiga de trigo, en negro sobre fondo blanco, sin degradados ni sombras.</div>
  <div class="row" style="margin-top:22px;gap:10px"><span class="pill cyan">Blanco y negro</span><span class="pill cyan">Estilo plano</span></div>
</div>
${flecha(540, 300, 100)}
<div class="abs" style="left:660px;top:64px;width:484px;display:grid;grid-template-columns:1fr 1fr;gap:18px">
  <div class="card" style="height:210px;display:grid;place-items:center;text-align:center"><div>${espiga(86)}<div style="font:700 28px/1 G;margin-top:8px">Trigal</div></div></div>
  <div class="card" style="height:210px;display:grid;place-items:center;border:3px solid #00bfff"><div style="width:150px;height:150px;border-radius:50%;background:#0b0b0b;display:grid;place-items:center">${espiga(92, "#fff")}</div></div>
  <div class="card row" style="height:210px;justify-content:center;gap:10px">${espiga(70)}<div style="font:700 34px/1 G">Trigal</div></div>
  <div class="card" style="height:210px;display:grid;place-items:center"><div style="font:400 44px/1 S;letter-spacing:.06em">TRIGAL</div></div>
</div>
<div class="row abs" style="left:660px;top:540px;gap:12px"><span class="pill dark">PNG de la IA</span><span style="font:700 22px G;color:#00bfff">→</span><span class="pill orange">Vector para imprimir</span></div>`,

  // ------------------------------------------------------------------ mejores IA para logos
  "mejores-ia-para-crear-logos": `
<div class="card abs" style="left:56px;top:50px;width:1088px;padding:10px 30px">
  ${[
    ["ChatGPT", "Explorar ideas conversando", "PNG"],
    ["Gemini", "Explorar y editar con instrucciones", "PNG"],
    ["Ideogram", "Escribir bien el nombre dentro del logo", "PNG · SVG de pago"],
    ["Recraft", "Generar vectores de verdad", "SVG y PNG", true],
    ["Illustrator", "De una descripción a un vector editable", "Vector editable", true],
    ["Canva", "Partir de plantillas", "PNG y PDF · SVG en Pro"],
    ["Looka", "Logo y kit de marca en minutos", "PNG · vector premium"],
  ].map(([ia, hace, da, vec], i) => `<div class="row" style="gap:24px;padding:17px 0;${i ? "border-top:1px solid #edf0f3" : ""}"><div class="t" style="width:190px;font-size:22px">${ia}</div><div style="flex:1;font:500 19px/1.3 S;color:#4b5563">${hace}</div><span class="pill ${vec ? "cyan" : ""}" style="${vec ? "" : "background:#eef1f4;color:#4b5563"}">${da}</span></div>`).join("")}
</div>`,

  // ------------------------------------------------------------------ rebranding
  "que-es-rebranding": `
${[
  ["Refresh", `<div style="font:400 30px/1 S;letter-spacing:.04em">Panadería Trigal</div>`, `<div class="row" style="gap:8px">${espiga(44)}<div style="font:700 32px/1 G">Trigal</div></div>`, [["Qué cambia", "Colores, tipografía, aplicaciones"], ["Qué conserva", "El reconocimiento acumulado"]]],
  ["Rebranding total", `<div style="font:400 30px/1 S;letter-spacing:.04em">Panadería Trigal</div>`, `<div style="font:700 32px/1 G;color:#00739a">Molino Sur</div>`, [["Qué cambia", "Nombre, posicionamiento e identidad"], ["Qué conserva", "Poco o nada"]]],
].map(([t, antes, despues, filas], i) => `
<div class="card abs" style="left:${56 + i * 556}px;top:64px;width:532px;padding:30px">
  <div class="pill ${i ? "orange" : "cyan"}" style="font-size:17px">${t}</div>
  <div class="row" style="margin-top:26px;gap:14px">
    <div style="flex:1;height:120px;border-radius:14px;background:#f1f3f5;display:grid;place-items:center;color:#6b7280">${antes}</div>
    <span style="font:700 26px G;color:#00bfff">→</span>
    <div style="flex:1;height:120px;border-radius:14px;border:2px solid #e1e5ea;display:grid;place-items:center">${despues}</div>
  </div>
  ${filas.map(([l, v]) => `<div style="border-top:1px solid #edf0f3;margin-top:22px;padding-top:16px"><div class="m" style="font-size:15px">${l}</div><div style="font:500 21px/1.3 S;margin-top:6px">${v}</div></div>`).join("")}
</div>`).join("")}
<div class="m abs" style="left:56px;top:560px;font-size:15px">Marca de ejemplo.</div>`,

  // ------------------------------------------------------------------ cuánto cuesta un logo
  "cuanto-cuesta-un-logotipo-en-peru": niveles("Cuánto cuesta un logo en Perú", [
    ["Freelance o estudio pequeño", "S/800", "a S/2,500", ["Una o dos rondas de cambios", "Archivos editables"]],
    ["Estudio o agencia pequeña", "S/3,500", "a S/9,000", ["Investigación inicial", "Tres rondas de ajuste", "Manual básico"]],
    ["Agencia con equipo estratégico", "S/10,000", "a S/25,000", ["Diagnóstico de marca", "Varias rutas conceptuales", "Manual completo"]],
  ], "Rangos de mercado en Perú, octubre de 2026."),

  // ------------------------------------------------------------------ registrar marca en Indecopi
  "cuanto-cuesta-registrar-una-marca-en-indecopi": `
${filasPrecio(56, 70, 660, "Tasas de Indecopi · registro de marca", [
  ["Solicitud, primera clase", "S/534.90", true],
  ["Cada clase adicional", "S/533.30"],
  ["MYPE que califican", "S/401.20"],
  ["Búsqueda fonética previa, por clase", "S/30.66"],
  ["Búsqueda figurativa previa, por clase", "S/38.46"],
], "Tasas publicadas, consultadas en octubre de 2026.")}
<div class="abs" style="left:770px;top:90px;width:376px;text-align:center">
  <div style="width:210px;height:210px;margin:0 auto;border-radius:50%;background:#0b0b0b;display:grid;place-items:center"><div style="width:146px;height:146px;border-radius:50%;border:9px solid #fff;display:grid;place-items:center;font:700 92px/1 G;color:#fff">R</div></div>
  <div class="pill cyan" style="margin-top:34px;font-size:18px;padding:12px 18px">Se paga por clase</div><br>
  <div class="pill orange" style="margin-top:14px;font-size:16px;padding:12px 16px;white-space:normal;line-height:1.3">Si la deniegan, la tasa no se devuelve</div>
</div>`,

  // ------------------------------------------------------------------ qué es el marketing digital
  "que-es-el-marketing-digital": `
${[
  ["1", "Atraer", "Que la persona correcta te encuentre", ["Buscador", "Redes", "Anuncios"]],
  ["2", "Convertir", "Que te deje un dato o te escriba", ["Web", "WhatsApp", "Formulario"]],
  ["3", "Fidelizar", "Que vuelva a comprar", ["Correo", "WhatsApp", "Recompra"]],
].map(([n, t, s, canales], i) => `
<div class="card abs" style="left:${60 + i * 372}px;top:76px;width:330px;height:380px;padding:30px">
  <div style="width:58px;height:58px;border-radius:50%;display:grid;place-items:center;font:700 24px G;${i === 1 ? "background:#00bfff;color:#04121a" : "background:#0b0b0b;color:#fff"}">${n}</div>
  <div class="t" style="margin-top:22px;font-size:34px">${t}</div>
  <div class="m" style="margin-top:10px;font-size:18px">${s}</div>
  <div style="margin-top:26px;display:flex;flex-wrap:wrap;gap:10px">${canales.map((c) => `<span class="pill cyan">${c}</span>`).join("")}</div>
</div>${i < 2 ? `<div class="abs" style="left:${392 + i * 372}px;top:248px;font:700 34px G;color:#00bfff">→</div>` : ""}`).join("")}
<div class="card abs row" style="left:60px;top:494px;width:1074px;padding:22px 28px;gap:14px">
  <div class="k" style="margin-right:10px">Se mide en</div>
  ${["Leads", "Citas", "Cierres", "Costo por lead"].map((m) => `<span class="pill dark">${m}</span>`).join("")}
</div>`,

  // ------------------------------------------------------------------ cuánto invertir en ads
  "cuanto-invertir-en-ads-peru": `
<div class="k abs" style="left:60px;top:62px">El presupuesto se calcula al revés, desde la meta</div>
${[
  ["10", "ventas que quieres al mes"],
  ["÷"],
  ["20 %", "de los leads compra: 1 de cada 5"],
  ["="],
  ["50", "leads que necesitas"],
].map(([a, b], i) => b
  ? `<div class="card abs" style="left:${60 + (i / 2) * 372}px;top:110px;width:316px;padding:26px 26px 28px"><div style="font:700 62px/1 G;letter-spacing:-.02em">${a}</div><div class="m" style="margin-top:10px;font-size:18px">${b}</div></div>`
  : `<div class="abs" style="left:${386 + ((i - 1) / 2) * 372}px;top:150px;font:700 40px G;color:#00bfff">${a}</div>`).join("")}
<div class="card abs" style="left:60px;top:318px;width:316px;padding:26px 26px 28px"><div style="font:700 62px/1 G">50</div><div class="m" style="margin-top:10px;font-size:18px">leads</div></div>
<div class="abs" style="left:386px;top:358px;font:700 40px G;color:#00bfff">×</div>
<div class="card abs" style="left:432px;top:318px;width:316px;padding:26px 26px 28px"><div style="font:700 62px/1 G">S/15</div><div class="m" style="margin-top:10px;font-size:18px">por lead</div></div>
<div class="abs" style="left:758px;top:358px;font:700 40px G;color:#00bfff">=</div>
<div class="card abs" style="left:804px;top:318px;width:340px;padding:26px 26px 28px;background:#0b0b0b;border-color:#0b0b0b;color:#fff"><div style="font:700 62px/1 G;color:#00bfff">S/750</div><div style="margin-top:10px;font:400 18px/1.35 S;color:#cfd6dd">al mes de pauta base</div></div>
<div class="pill orange abs" style="left:60px;top:540px;font-size:17px;padding:12px 18px">Costo por lead en Perú: de S/3 a S/40 según el rubro (octubre de 2026)</div>`,

  // ------------------------------------------------------------------ CPL vs ROAS
  "cpl-vs-roas": `
${[
  ["CPL", "costo por lead", "S/1,000 ÷ 50 leads", "S/20", "por cada contacto interesado", "Cuando el cierre ocurre después: servicios, inmobiliario, salud"],
  ["ROAS", "retorno sobre la inversión en anuncios", "S/5,000 en ventas ÷ S/1,000", "5", "soles vendidos por cada sol", "Cuando la venta es directa: tienda virtual"],
].map(([t, s, cuenta, cifra, unidad, cuando], i) => `
<div class="card abs" style="left:${56 + i * 556}px;top:64px;width:532px;height:500px;padding:32px">
  <div class="row" style="gap:14px"><div style="font:700 44px/1 G">${t}</div><div class="m" style="font-size:17px">${s}</div></div>
  <div style="margin-top:28px;font:500 22px/1.3 S;color:#4b5563">${cuenta}</div>
  <div style="margin-top:14px;font:700 110px/1 G;letter-spacing:-.03em;color:${i ? "#0b0b0b" : "#00739a"}">${cifra}</div>
  <div class="m" style="margin-top:8px;font-size:18px">${unidad}</div>
  <div style="height:1px;background:#e1e5ea;margin:26px 0 18px"></div>
  <div style="font:500 19px/1.35 S">${cuando}</div>
</div>`).join("")}
<div class="pill orange abs" style="left:56px;top:596px;font-size:17px;padding:12px 18px">Con 50 % de margen, por debajo de un ROAS de 2 pierdes dinero</div>`,

  // ------------------------------------------------------------------ cuánto cobra una agencia
  "cuanto-cobra-una-agencia-de-marketing-digital-en-peru": `
${filasPrecio(56, 56, 720, "Lo que se cobra al mes en Perú", [
  ["Community manager junior, una red", "S/1,500 – 2,500"],
  ["Community manager sénior", "S/2,500 – 4,500"],
  ["Community manager líder con equipo", "S/4,500 – 8,000"],
  ["Agencia, retainer mínimo", "S/8,000 – 15,000"],
  ["Agencia, servicio estándar", "S/15,000 – 25,000"],
  ["Agencia, servicio amplio", "S/25,000 – 60,000"],
], "Rangos de mercado formal, octubre de 2026, antes de IGV.")}
<div class="abs" style="left:812px;top:56px;width:334px">
  <div class="card" style="padding:28px"><div class="k">Si cobra por pauta</div><div style="margin-top:14px;font:700 54px/1 G">12–18 %</div><div class="m" style="margin-top:8px;font-size:17px">de la inversión en anuncios</div></div>
  <div class="card" style="padding:24px 28px;margin-top:20px"><div class="k">Pide por separado</div><div class="row" style="margin-top:16px;gap:10px"><span class="pill dark">Fee</span><span class="pill cyan">Pauta</span></div><div class="m" style="margin-top:14px;font-size:16px">y el alcance mensual por escrito</div></div>
</div>`,

  // ------------------------------------------------------------------ cuánto cuesta un plan de marketing
  "cuanto-cuesta-un-plan-de-marketing-en-peru": niveles("Qué estás comprando cuando pides un plan de marketing", [
    ["Sesión estratégica", "S/300", "desde, unas dos horas", ["Conclusiones para una duda concreta"]],
    ["Diagnóstico", "S/2,500", "hasta, con entregables", ["Qué está fallando y por qué"]],
    ["Plan estratégico", "S/5,000", "a S/15,000", ["Objetivos, público, canales, presupuesto y calendario"]],
    ["Acompañamiento", "S/1,200", "a S/4,000 al mes", ["Alguien que dirige y corrige"]],
  ], "Rangos de mercado en Perú, octubre de 2026."),

  // ------------------------------------------------------------------ cómo elegir agencia
  "como-elegir-una-agencia-de-marketing-digital": `
${lista(56, 60, 620, "Pide antes de firmar", ["Un caso con inversión, período y resultado comercial", "Una campaña que salió mal y qué hicieron", "Hablar con un cliente actual", "Cuentas, píxel, analítica y dominio a tu nombre", "Qué se entrega cada mes, con cantidades"])}
${lista(710, 60, 436, "Desconfía si", ["Garantiza posiciones o ventas", "La cuenta publicitaria no queda a tu nombre", "Solo trae una presentación"], false)}`,

  // ------------------------------------------------------------------ remarketing
  "que-es-el-remarketing": `
<div class="k abs" style="left:60px;top:54px">Remarketing: un mensaje según lo que hizo cada persona</div>
${[
  ["Visitó la web", "Recordar quién eres y qué resuelves"],
  ["Vio un producto", "Hablar de ese producto, no del catálogo"],
  ["Dejó un formulario a medias", "Resolver la duda que lo frenó"],
  ["Vio buena parte de un video", "Dar el siguiente paso"],
  ["Ya es cliente", "Recompra o venta cruzada"],
].map(([hizo, msj], i) => `
<div class="abs row" style="left:60px;top:${100 + i * 110}px;gap:0">
  <div class="card row" style="width:390px;height:88px;padding:0 24px;gap:14px"><div class="av s" style="background:${i === 2 ? "#00bfff" : "#0b0b0b"};color:${i === 2 ? "#04121a" : "#fff"}">${i + 1}</div><div class="t" style="font-size:21px">${hizo}</div></div>
  <svg width="130" height="40" viewBox="0 0 130 40"><path d="M8 20H110" stroke="#00bfff" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round"/><path d="M104 9l14 11-14 11" fill="none" stroke="#00bfff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div class="card row" style="width:540px;height:88px;padding:0 24px;gap:14px;background:#e9f8ff;border-color:#c9ecfb"><span class="pill" style="background:#fff;color:#00739a;font-size:12px">Anuncio</span><div style="font:500 20px/1.3 S">${msj}</div></div>
</div>`).join("")}`,

  // ------------------------------------------------------------------ cómo crear una página web
  "como-crear-una-pagina-web": `
${navegador(56, 60, 660, 560, "trigal.pe", `
  <div style="padding:34px 36px">
    <div class="row" style="justify-content:space-between"><div class="row" style="gap:8px">${espiga(34)}<span style="font:700 22px G">Trigal</span></div><div class="row" style="gap:18px;font:500 15px S;color:#6b7280"><span>Productos</span><span>Local</span><span>Contacto</span></div></div>
    <div style="margin-top:46px;font:700 44px/1.08 G;max-width:470px">Pan de masa madre, horneado cada mañana en Ica</div>
    <div class="m" style="margin-top:16px;font-size:18px;max-width:440px">Pedidos para el día siguiente hasta las 6 p. m.</div>
    <div class="row" style="margin-top:28px;gap:14px"><span class="btn" style="margin:0;padding:15px 26px">Hacer un pedido</span><span class="pill cyan">Una sola acción principal</span></div>
    <div style="margin-top:36px;height:120px;border-radius:14px;background:repeating-linear-gradient(135deg,#eef1f4 0 14px,#f6f8f9 14px 28px)"></div>
  </div>`)}
<div class="card abs" style="left:750px;top:60px;width:396px;padding:28px">
  <div class="k">Core Web Vitals</div>
  ${[["LCP", "menos de 2,5 s", "Carga"], ["INP", "menos de 200 ms", "Respuesta"], ["CLS", "menos de 0,1", "Estabilidad"]].map(([m, u, s]) => `<div class="row" style="gap:16px;border-top:1px solid #edf0f3;margin-top:18px;padding-top:18px"><span style="flex:none;width:34px;height:34px;border-radius:50%;background:#dff5ff;color:#00739a;display:grid;place-items:center">${ico.check}</span><div style="flex:1"><div class="t" style="font-size:22px">${m}</div><div class="m" style="font-size:15px">${s}</div></div><div style="font:700 19px G">${u}</div></div>`).join("")}
</div>
<div class="pill orange abs" style="left:750px;top:430px;font-size:17px;padding:12px 18px">Dominio registrado a tu nombre</div>
<div class="m abs" style="left:750px;top:486px;font-size:15px">Web y marca de ejemplo.</div>`,

  // ------------------------------------------------------------------ aparecer en Google
  "posicionamiento-web-como-aparecer-en-google": `
<div class="k abs" style="left:60px;top:54px">Una página por cada intención de búsqueda</div>
${[
  ["qué es un embudo de ventas", "Artículo del blog", "Quiere entender"],
  ["cómo hacer un logo paso a paso", "Guía", "Quiere resolverlo solo"],
  ["agencia de marketing precio", "Página de servicio", "Quiere contratar"],
  ["imprenta en ica", "Ficha de empresa y página local", "Quiere contratar cerca, hoy"],
].map(([q, pag, quiere], i) => `
<div class="abs row" style="left:60px;top:${100 + i * 134}px;gap:0">
  <div class="card row" style="width:470px;height:72px;padding:0 22px;gap:14px;border-radius:999px">${ico.lupa}<span style="font:500 21px S">${q}</span></div>
  <svg width="110" height="40" viewBox="0 0 110 40"><path d="M8 20H90" stroke="#00bfff" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round"/><path d="M84 9l14 11-14 11" fill="none" stroke="#00bfff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div class="card" style="width:500px;padding:16px 24px"><div class="t" style="font-size:22px">${pag}</div><div class="m" style="margin-top:4px">${quiere}</div></div>
</div>`).join("")}`,

  // ------------------------------------------------------------------ Wix vs profesional
  "crear-pagina-web-wix-vs-profesional": `
<div class="card abs" style="left:56px;top:56px;width:1088px;padding:12px 32px 18px">
  <div class="row" style="padding:18px 0"><div style="width:250px"></div><div style="flex:1"><span class="pill" style="background:#eef1f4;color:#4b5563;font-size:17px">Constructor (Wix y similares)</span></div><div style="flex:1"><span class="pill cyan" style="font-size:17px">Desarrollo profesional</span></div></div>
  ${[
    ["Puesta en marcha", "Horas o días", "Semanas"],
    ["Costo", "Suscripción mensual, para siempre", "Inversión inicial mayor"],
    ["Velocidad", "Limitada por la plataforma", "Se optimiza lo que haga falta"],
    ["SEO técnico", "Lo básico resuelto", "Sin techo"],
    ["Diseño", "Plantilla que usan miles", "A medida de tu marca"],
  ].map(([l, a, b]) => `<div class="row" style="border-top:1px solid #edf0f3;padding:20px 0"><div class="m" style="width:250px;font-size:18px">${l}</div><div style="flex:1;font:500 21px/1.3 S;color:#4b5563;padding-right:20px">${a}</div><div style="flex:1;font:500 21px/1.3 S">${b}</div></div>`).join("")}
</div>
<div class="pill orange abs" style="left:56px;top:602px;font-size:17px;padding:12px 18px">Dejar un constructor después es rehacer la web</div>`,

  // ------------------------------------------------------------------ cuánto cuesta una web
  "cuanto-cuesta-una-pagina-web-en-peru": niveles("Cuánto cuesta una página web en Perú", [
    ["Landing de una página", "S/300", "a S/1,500", ["Una campaña, un objetivo"]],
    ["Web informativa", "S/800", "a S/5,000", ["De 5 a 10 páginas"]],
    ["Web corporativa", "S/2,000", "a S/10,000", ["Medición y formularios que funcionan"]],
    ["Tienda virtual", "S/2,500", "a S/15,000", ["Pagos, stock y envíos"]],
  ], "Rangos de mercado, octubre de 2026. Dominio y hosting se pagan aparte, cada año."),

  // ------------------------------------------------------------------ Google Maps
  "como-aparecer-primero-en-google-maps": `
<div class="card abs" style="left:56px;top:56px;width:620px;height:570px;overflow:hidden;background:#e9edf1">
  <svg class="abs" style="left:0;top:0" width="620" height="610" viewBox="0 0 620 610">
    <rect x="360" y="70" width="170" height="130" rx="10" fill="#d5ecd9"/><rect x="60" y="400" width="150" height="120" rx="10" fill="#d5ecd9"/>
    ${[[0, 150, 620, 150, 26], [0, 330, 620, 360, 30], [0, 520, 620, 500, 22], [140, 0, 170, 610, 26], [300, 0, 290, 610, 18], [470, 0, 500, 610, 28], [0, 40, 620, 250, 16]].map(([a, b, c, d, w]) => `<path d="M${a} ${b}L${c} ${d}" stroke="#fff" stroke-width="${w}" stroke-linecap="round"/>`).join("")}
  </svg>
  <div class="abs" style="left:228px;top:200px">${pin("#00bfff", 60)}</div>
  <div class="abs" style="left:420px;top:390px">${pin("#0b0b0b", 40)}</div>
  <div class="abs" style="left:90px;top:250px">${pin("#0b0b0b", 40)}</div>
  <div class="abs" style="left:520px;top:250px">${pin("#0b0b0b", 40)}</div>
  <div class="card abs" style="left:250px;top:110px;padding:12px 16px;border-radius:14px"><div class="t" style="font-size:17px">Imprenta del ejemplo</div><div style="font:500 15px S;color:#b25f00;margin-top:4px">★★★★★ <span style="color:#6b7280">4.8 · 126 reseñas</span></div></div>
</div>
<div class="abs" style="left:712px;top:56px;width:432px">
  <div class="k" style="margin-bottom:6px">Cómo ordena Google el mapa</div>
  ${[["Relevancia", "Qué tanto coincide tu perfil con lo que se buscó", "Lo controlas", "cyan"], ["Distancia", "Qué tan cerca estás de quien busca", "No se mueve", ""], ["Prominencia", "Reseñas recientes, menciones y enlaces", "Se construye", "cyan"]].map(([t, s, p, c]) => `<div class="card" style="padding:22px 24px;margin-top:16px"><div class="row" style="justify-content:space-between"><div class="t" style="font-size:23px">${t}</div><span class="pill ${c}" style="${c ? "" : "background:#eef1f4;color:#4b5563"}">${p}</span></div><div class="m" style="margin-top:8px">${s}</div></div>`).join("")}
</div>`,

  // ------------------------------------------------------------------ ficha de empresa
  "ficha-de-empresa-en-google-crear-y-verificar": `
<div class="card abs" style="left:56px;top:70px;width:470px;padding:30px">
  <div style="height:150px;border-radius:14px;background:repeating-linear-gradient(135deg,#eef1f4 0 14px,#f6f8f9 14px 28px)"></div>
  <div class="row" style="margin-top:22px;justify-content:space-between"><div class="t" style="font-size:26px">Taller del ejemplo</div><span class="pill cyan">${ico.check} Verificada</span></div>
  <div style="font:500 16px S;color:#b25f00;margin-top:8px">★★★★★ <span style="color:#6b7280">4.7 · 58 reseñas</span></div>
  ${[["Categoría principal", "Taller mecánico"], ["Dirección", "Av. del ejemplo 123"], ["Teléfono", "9•• ••• 410"], ["Horario", "Lun a sáb, 8 a. m. a 6 p. m."]].map(([l, v]) => `<div class="row" style="justify-content:space-between;border-top:1px solid #edf0f3;margin-top:14px;padding-top:14px"><span class="m">${l}</span><span style="font:500 17px S">${v}</span></div>`).join("")}
</div>
<div class="card abs" style="left:560px;top:70px;width:586px;padding:28px 30px">
  <div class="k" style="margin-bottom:6px">Cómo se verifica</div>
  ${[["Teléfono o SMS", "Minutos"], ["Correo electrónico", "Minutos"], ["Grabación de video", "Hasta 5 días hábiles"], ["Videollamada", "En tu horario comercial"], ["Correo postal", "Hasta 14 días"]].map(([m, t]) => `<div class="row" style="justify-content:space-between;border-top:1px solid #edf0f3;margin-top:14px;padding-top:16px"><span style="font:500 20px S">${m}</span><span class="pill" style="background:#eef1f4;color:#4b5563">${t}</span></div>`).join("")}
  <div class="m" style="margin-top:18px;font-size:15px">Google decide qué métodos te ofrece.</div>
</div>`,

  // ------------------------------------------------------------------ automatizar WhatsApp
  "como-automatizar-whatsapp": `
${chat(56, 50, 520, 600, ["DC", "Diana C.", "WhatsApp Business · cliente nuevo"], [
  ["in", "Hola, ¿hacen envíos a Pisco?"],
  ["out", "¡Hola Diana! Sí, enviamos a Pisco de lunes a sábado. ¿Qué producto te interesa?", "Respuesta automática"],
  ["in", "Quiero cotizar 50 polos bordados para mi empresa"],
  ["sys", "Lead caliente · pasa a Ana", "orange"],
  ["out", "Hola Diana, soy Ana. ¿Para qué fecha los necesitas?", "Ana · asesora"],
])}
<div class="card abs" style="left:610px;top:50px;width:536px;padding:28px 30px 32px">
  <div class="k">Qué se automatiza, en orden</div>
  ${paso(1, "Las 10 preguntas que más te hacen", "Respuesta al instante")}
  ${paso(2, "Qué es un lead caliente para ti", "La señal para avisar a una persona")}
  ${paso(3, "El punto de traspaso a una persona", "Reclamos y precios, siempre humanos", true)}
  ${paso(4, "La conversación en el CRM", "Con su origen y su etapa")}
  ${paso(5, "Medir y recortar", "Lo que no se usa, se quita")}
</div>`,

  // ------------------------------------------------------------------ IA en el marketing
  "ia-en-el-marketing": `
${lista(56, 70, 560, "La IA sí ayuda a", ["Primeros borradores y variantes", "Responder preguntas frecuentes", "Resumir y ordenar información", "Traducir y adaptar textos, con revisión", "Analizar datos y optimizar campañas"])}
${lista(650, 70, 496, "Sin una persona, no", ["Decidir la estrategia", "Dar cifras sin verificar", "Publicar contenido sin editar"], false)}
<div class="pill orange abs" style="left:56px;top:470px;font-size:17px;padding:12px 18px">Empieza por una sola tarea repetitiva y medible</div>`,

  // ------------------------------------------------------------------ vender por WhatsApp
  "como-vender-por-whatsapp-paso-a-paso": `
<div class="card abs" style="left:56px;top:60px;width:430px;padding:28px">
  <div class="k">Etiquetas como embudo</div>
  <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px">${[["Nuevo", "dark"], ["Cotizado", "cyan"], ["Pagado", "cyan"], ["Entregado", ""]].map(([t, c]) => `<span class="pill ${c}" style="${c ? "" : "background:#eef1f4;color:#4b5563"}">${t}</span>`).join("")}</div>
  <div class="k" style="margin-top:34px">Respuestas rápidas</div>
  ${[["/precios", "Lista de precios y qué incluye"], ["/envios", "Zonas, días y costo de envío"], ["/pago", "Yape, Plin y transferencia"]].map(([a, b]) => `<div class="row" style="gap:14px;margin-top:16px"><span style="font:700 17px G;color:#00739a;width:90px">${a}</span><span class="m" style="font-size:16px">${b}</span></div>`).join("")}
</div>
${chat(520, 60, 626, 600, ["RT", "Rosa T.", "Etiqueta: Cotizado"], [
  ["in", "Hola, ¿cuánto cuesta la torta de chocolate?"],
  ["out", "Hola Rosa: cuesta S/85, es para 12 personas e incluye dedicatoria y caja. ¿Para qué fecha la necesitas?", "La cifra, qué incluye y una pregunta de vuelta"],
  ["in", "Para el sábado en la tarde"],
  ["out", "Perfecto, te la reservo para el sábado a las 4 p. m. Te paso los datos para el pago."],
])}
<div class="m abs" style="left:56px;top:470px;font-size:15px">Negocio y precios de ejemplo.</div>`,

  // ------------------------------------------------------------------ neuromarketing
  "que-es-neuromarketing": `
<div class="card abs" style="left:56px;top:56px;width:560px;height:610px;padding:30px;overflow:hidden">
  <div style="height:270px;border-radius:16px;background:linear-gradient(160deg,#e9edf1,#d8dee4);display:grid;place-items:center"><svg width="150" height="170" viewBox="0 0 150 170"><rect x="20" y="30" width="110" height="130" rx="22" fill="#0b0b0b"/><path d="M50 30c0-26 50-26 50 0" fill="none" stroke="#0b0b0b" stroke-width="10"/><rect x="42" y="78" width="66" height="44" rx="10" fill="#00bfff"/></svg></div>
  <div class="t" style="margin-top:22px;font-size:28px">Mochila urbana</div>
  <div style="font:500 16px S;color:#b25f00;margin-top:8px">★★★★★ <span style="color:#6b7280">4.8 · 230 reseñas</span></div>
  <div class="row" style="margin-top:18px;gap:14px;align-items:baseline"><span style="font:500 24px S;color:#9aa3ad;text-decoration:line-through">S/149</span><span style="font:700 50px/1 G">S/99</span></div>
  <div class="btn" style="margin-top:20px">Comprar</div>
  <div class="abs" style="left:140px;top:250px;width:300px;height:220px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,80,0,.55),rgba(255,170,0,.35) 55%,rgba(255,220,0,0));mix-blend-mode:multiply"></div>
  <div class="abs" style="left:150px;top:420px;width:260px;height:170px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,60,0,.6),rgba(255,170,0,.3) 60%,rgba(255,220,0,0));mix-blend-mode:multiply"></div>
</div>
<div class="abs" style="left:656px;top:72px;width:490px">
  ${[["Mapa de calor", "Dónde se detiene la mirada: el nombre, el precio y el botón"], ["Ancla de precio", "El precio tachado hace que el actual se perciba menor"], ["Prueba social", "Las reseñas reducen el riesgo de decidir"]].map(([t, s], i) => `<div class="card" style="padding:24px 26px;margin-bottom:18px"><div class="row" style="gap:12px"><span class="pill ${i ? "cyan" : "orange"}">${t}</span></div><div style="margin-top:12px;font:500 19px/1.35 S">${s}</div></div>`).join("")}
  <div class="m" style="font-size:15px">Producto y cifras de ejemplo.</div>
</div>`,

  // ------------------------------------------------------------------ restaurantes
  "marketing-para-restaurantes": `
<div class="card abs" style="left:56px;top:60px;width:430px;padding:32px;text-align:center">
  <div class="k">En la mesa o en la cuenta</div>
  <div style="margin-top:18px;font:700 30px/1.15 G">¿Cómo estuvo todo?</div>
  <div class="m" style="margin-top:8px;font-size:18px">Déjanos tu reseña en un minuto</div>
  <div style="margin:24px auto 0;width:220px;height:220px;padding:14px;border:2px solid #e1e5ea;border-radius:16px">${qr(188)}</div>
  <div style="margin-top:18px;font:500 26px S;color:#ff8c00;letter-spacing:4px">★★★★★</div>
</div>
<div class="card abs" style="left:520px;top:60px;width:626px;padding:28px 30px">
  <div class="k">Mueve el día, no el precio</div>
  <div class="row" style="margin-top:20px;gap:10px">${["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d, i) => `<div style="flex:1;height:96px;border-radius:14px;display:grid;place-items:center;font:700 19px G;${i >= 1 && i <= 3 ? "background:#00bfff;color:#04121a" : "background:#f1f3f5;color:#6b7280"}">${d}</div>`).join("")}</div>
  <div style="margin-top:18px;font:500 19px/1.35 S">Una propuesta que solo existe de martes a jueves</div>
</div>
<div class="card abs" style="left:520px;top:350px;width:626px;padding:26px 30px">
  <div class="k">Lo que se mide</div>
  <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px">${["Reservas y pedidos por día", "Ticket promedio", "Reseñas nuevas", "Clientes que vuelven"].map((m) => `<span class="pill dark">${m}</span>`).join("")}</div>
</div>`,

  // ------------------------------------------------------------------ más pacientes
  "como-conseguir-mas-pacientes": `
${chat(56, 60, 560, 520, ["CS", "Consultorio del ejemplo", "Recordatorio automático · víspera de la cita"], [
  ["out", "Hola Rosa, te recordamos tu cita de mañana jueves a las 10:00 a. m. ¿Nos confirmas tu asistencia?"],
  ["in", "Sí, confirmo. Gracias"],
  ["sys", "Cita confirmada", "cyan"],
  ["out", "¡Gracias! Te esperamos. Si necesitas cambiar la hora, respóndenos aquí."],
])}
<div class="card abs" style="left:650px;top:60px;width:496px;padding:28px 30px">
  <div class="k">Agenda de mañana</div>
  ${[["9:00", "Jorge P.", "Confirmada", "cyan"], ["10:00", "Rosa T.", "Confirmada", "cyan"], ["11:00", "Miguel A.", "Sin confirmar", "orange"], ["12:00", "Lucía R.", "Confirmada", "cyan"], ["16:00", "Diana C.", "Confirmada", "cyan"]].map(([h, n, e, c]) => `<div class="row" style="gap:16px;border-top:1px solid #edf0f3;margin-top:14px;padding-top:14px"><span style="font:700 18px G;width:64px">${h}</span><span style="flex:1;font:500 19px S">${n}</span><span class="pill ${c}">${e}</span></div>`).join("")}
</div>
<div class="m abs" style="left:650px;top:500px;font-size:15px">Nombres de ejemplo.</div>`,

  // ------------------------------------------------------------------ clínicas dentales
  "marketing-para-clinicas-dentales": `
<div class="k abs" style="left:60px;top:58px">Dónde se vacía la silla, y cómo se tapa</div>
<div class="abs" style="left:96px;top:236px;width:1010px;height:4px;background:#d4dbe2;border-radius:2px"></div>
${[
  ["Víspera", "Recordatorio de la cita", true],
  ["Mismo día", "Segundo recordatorio", true],
  ["Día 3", "Seguimiento del presupuesto"],
  ["Día 10", "Segundo seguimiento"],
  ["Día 30", "Último seguimiento"],
  ["6 meses", "Aviso de control"],
].map(([d, t, on], i) => `
<div class="abs" style="left:${80 + i * 202}px;top:220px;width:36px;height:36px;border-radius:50%;${on ? "background:#00bfff" : "background:#fff;border:4px solid #00bfff"}"></div>
<div class="abs" style="left:${28 + i * 202}px;top:120px;width:140px;text-align:center"><div class="t" style="font-size:22px">${d}</div></div>
<div class="abs" style="left:${18 + i * 202}px;top:276px;width:160px;text-align:center;font:500 17px/1.3 S">${t}</div>`).join("")}
${[
  ["La cita que no se cumple", "Se agendó hace dos semanas y nadie confirmó"],
  ["El presupuesto que no vuelve", "Se entregó y quedó esperando que el paciente llame"],
  ["El paciente que no regresa", "Nadie le avisó que tocaba control"],
].map(([t, s], i) => `<div class="card abs" style="left:${60 + i * 365}px;top:390px;width:342px;padding:24px 26px"><span class="pill orange">Fuga ${i + 1}</span><div class="t" style="margin-top:14px;font-size:21px">${t}</div><div class="m" style="margin-top:8px">${s}</div></div>`).join("")}`,

  // ------------------------------------------------------------------ pisco y vino
  "como-vender-pisco-y-vino-por-internet": `
<div class="abs" style="left:70px;top:70px"><svg width="200" height="560" viewBox="0 0 200 560"><rect x="78" y="10" width="44" height="40" rx="6" fill="#0b0b0b"/><path d="M82 50h36v70c0 24 52 42 52 96v300c0 18-12 30-30 30H60c-18 0-30-12-30-30V216c0-54 52-72 52-96z" fill="#e9f8ff" stroke="#0b0b0b" stroke-width="6"/><rect x="44" y="290" width="112" height="150" rx="10" fill="#fff" stroke="#0b0b0b" stroke-width="4"/><text x="100" y="352" text-anchor="middle" font-family="G" font-weight="700" font-size="26" fill="#0b0b0b">PISCO</text><text x="100" y="384" text-anchor="middle" font-family="S" font-size="15" fill="#00739a">Quebranta</text></svg></div>
<div class="abs" style="left:320px;top:58px;width:826px">
  <div class="k" style="margin-bottom:16px">Las fechas que concentran la venta</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px">
    ${[["Febrero", "Día del Pisco Sour", "Primer sábado del mes"], ["Marzo", "Vendimia", "Temporada de visitas a la bodega"], ["Julio", "Fiestas Patrias", "La campaña más fuerte del año"], ["Diciembre", "Regalo corporativo", "Se prepara semanas antes"]].map(([m, t, s], i) => `<div class="card" style="padding:24px 26px"><span class="pill ${i === 2 ? "cyan" : "dark"}">${m}</span><div class="t" style="margin-top:14px;font-size:24px">${t}</div><div class="m" style="margin-top:6px">${s}</div></div>`).join("")}
  </div>
  <div class="card row" style="margin-top:18px;padding:22px 26px;gap:22px"><div style="font:700 54px/1 G;color:#00739a">235</div><div style="font:500 18px/1.35 S">productores autorizados en Ica, de 533 en todo el país<div class="m" style="font-size:14px;margin-top:4px">Registro de la DO Pisco, julio de 2025</div></div></div>
</div>`,

  // ------------------------------------------------------------------ agroexportadoras
  "marketing-para-agroexportadoras": `
<div class="card abs" style="left:56px;top:56px;width:600px;padding:30px 32px">
  <div class="k">Peso en el valor agroexportado de Ica</div>
  ${[["Uva", 32.8], ["Palta", 12.5], ["Arándano", 10.2], ["Espárrago", 5.9]].map(([p, v], i) => `<div style="margin-top:26px"><div class="row" style="justify-content:space-between"><span class="t" style="font-size:22px">${p}</span><span style="font:700 24px G">${String(v).replace(".", ",")} %</span></div><div style="margin-top:10px;height:26px;border-radius:8px;background:#eef1f4"><div style="height:100%;width:${(v / 32.8) * 100}%;border-radius:8px;background:${i ? "#8fdfff" : "#00bfff"}"></div></div></div>`).join("")}
  <div class="m" style="margin-top:24px;font-size:14px">Referencia de 2024.</div>
</div>
${lista(690, 56, 456, "Lo que revisa el importador en tu web", ["Inglés y español", "Certificaciones vigentes", "Capacidad real y campaña", "Trazabilidad y proceso", "Con quién has trabajado"])}`,

  // ------------------------------------------------------------------ marketing inmobiliario, ejemplos
  "marketing-inmobiliario-ejemplos": `
<div class="abs" style="left:70px;top:44px;width:310px;height:612px;border-radius:44px;background:#0b0b0b;padding:14px">
  <div style="position:relative;width:100%;height:100%;border-radius:32px;overflow:hidden;background:linear-gradient(180deg,#bfe9fb 0 34%,#ecd9b4 34% 100%)">
    <svg class="abs" style="left:0;top:210px" width="302" height="300" viewBox="0 0 302 300">${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M${-40 + k * 70} 300L${110 + k * 18} 0" stroke="#d1b98d" stroke-width="3"/>`).join("")}${[0, 1, 2, 3, 4].map((k) => `<path d="M0 ${40 + k * 55}H302" stroke="#d1b98d" stroke-width="3"/>`).join("")}</svg>
    <div class="abs" style="left:0;right:0;bottom:0;height:170px;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.6))"></div>
    <div class="abs" style="left:20px;bottom:30px;right:20px;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.45)"><div style="font:700 24px/1.15 G">Recorrido por el terreno real</div><div style="font:500 15px/1.3 S;margin-top:6px">Video vertical</div></div>
  </div>
</div>
<div class="abs" style="left:450px;top:56px;width:696px">
  <div class="k" style="margin-bottom:14px">Lo que vende un lote</div>
  ${[["Valorización", "Cuánto subió la zona y por qué va a seguir subiendo"], ["Oportunidad con fecha", "Precio de preventa hasta un día concreto"], ["Proyección de vida", "Cómo se vive ahí dentro de cinco años"]].map(([t, s], i) => `<div class="card row" style="padding:20px 24px;margin-bottom:14px;gap:18px"><div class="av ${i === 1 ? "c" : ""}">${i + 1}</div><div><div class="t" style="font-size:22px">${t}</div><div class="m" style="margin-top:4px">${s}</div></div></div>`).join("")}
  <div class="card" style="padding:22px 24px;margin-top:6px;background:#e9f8ff;border-color:#c9ecfb">
    <div class="k">La visita, cerrada</div>
    <div class="row" style="margin-top:14px;gap:10px;flex-wrap:wrap"><span class="pill dark">Sábado 10:00</span><span class="pill cyan">Ubicación exacta enviada</span><span class="pill cyan">Movilidad resuelta</span></div>
  </div>
</div>`,

  // ------------------------------------------------------------------ clientes para terrenos
  "como-conseguir-clientes-para-vender-terrenos": `
<div class="k abs" style="left:60px;top:58px">Antes de anunciar: a qué comprador le hablas</div>
${[
  ["Va a construir su casa", "Ubicación, servicios y vecindario", "Que la zona no se desarrolle"],
  ["Invierte para revender", "Plusvalía y precio por metro", "Que el terreno no suba"],
  ["Compra para su familia", "Seguridad jurídica y facilidades de pago", "Perder el dinero en un papel mal hecho"],
].map(([t, busca, miedo], i) => `
<div class="card abs" style="left:${60 + i * 366}px;top:104px;width:342px;height:450px;padding:30px">
  <div style="width:64px;height:64px;border-radius:18px;display:grid;place-items:center;${i === 1 ? "background:#00bfff" : "background:#0b0b0b"}">${pin(i === 1 ? "#04121a" : "#fff", 34)}</div>
  <div class="t" style="margin-top:22px;font-size:26px">${t}</div>
  <div class="k" style="margin-top:28px;font-size:13px">Qué busca</div>
  <div style="margin-top:8px;font:500 20px/1.35 S">${busca}</div>
  <div class="k" style="margin-top:24px;font-size:13px;color:#b25f00">Qué le da miedo</div>
  <div style="margin-top:8px;font:500 20px/1.35 S">${miedo}</div>
</div>`).join("")}`,

  // ------------------------------------------------------------------ chatbot inmobiliaria
  "chatbot-whatsapp-inmobiliaria": `
${chat(56, 40, 590, 620, ["IA", "Agente del proyecto", "Responde al instante, a cualquier hora"], [
  ["out", "¡Hola! ¿Buscas lote para vivir o para invertir?", "Agente de IA"],
  ["in", "Para vivir, de unos 120 m²"],
  ["out", "¿Para cuándo lo estás pensando y cómo piensas pagar?"],
  ["in", "Este año, en cuotas"],
  ["out", "Tengo visitas el sábado a las 10 y a las 12. ¿Te reservo una?"],
  ["in", "A las 10"],
])}
<div class="card abs" style="left:680px;top:40px;width:466px;padding:28px 30px">
  <div class="row" style="justify-content:space-between"><div class="k">Lead calificado</div><span class="pill orange">Pasa al asesor</span></div>
  ${[["Busca", "Lote para vivir"], ["Tamaño", "120 m²"], ["Para cuándo", "Este año"], ["Pago", "En cuotas"], ["Visita", "Sábado 10:00"], ["Origen", "Anuncio de Meta"]].map(([l, v]) => `<div class="row" style="justify-content:space-between;border-top:1px solid #edf0f3;margin-top:14px;padding-top:14px"><span class="m">${l}</span><span style="font:500 19px S">${v}</span></div>`).join("")}
</div>
<div class="card abs" style="left:680px;top:520px;width:466px;padding:20px 26px"><div class="row" style="gap:12px"><span style="color:#8a939c">${ico.cruz}</span><span style="font:500 17px/1.35 S">Nunca da descuentos ni separa una unidad</span></div></div>`,

  // ------------------------------------------------------------------ tarjetas de presentación
  "tarjetas-de-presentacion-medidas-y-errores": `
${[
  ["Estándar peruano", "9 × 5 cm", 450, 250, 70, 150],
  ["Estándar internacional", "8.5 × 5.5 cm", 425, 275, 640, 138],
].map(([t, m, w, h, x, y]) => `
<div class="abs" style="left:${x}px;top:${y - 64}px"><span class="pill ${w === 450 ? "cyan" : "dark"}" style="font-size:16px">${t}</span></div>
<div class="card abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:10px;padding:28px 30px">
  <div class="row" style="gap:10px">${espiga(40)}<span style="font:700 22px G">Trigal</span></div>
  <div class="abs" style="left:30px;bottom:26px"><div style="font:700 21px G">Rosa Torres</div><div class="m" style="font-size:14px;margin-top:3px">Gerente comercial</div><div class="m" style="font-size:14px;margin-top:8px">9•• ••• 214 · rosa@trigal.pe</div></div>
</div>
<div class="abs" style="left:${x}px;top:${y + h + 18}px;width:${w}px;border-top:2px solid #9aa3ad;text-align:center"><span style="display:inline-block;margin-top:8px;font:700 18px G;color:#4b5563">${m.split(" × ")[0]} cm</span></div>
<div class="abs" style="left:${x + w + 16}px;top:${y}px;height:${h}px;border-left:2px solid #9aa3ad;display:flex;align-items:center"><span style="margin-left:8px;font:700 18px G;color:#4b5563">${m.split(" × ")[1]}</span></div>`).join("")}
<div class="row abs" style="left:70px;top:540px;gap:12px"><span class="pill dark">Couché 350 g</span><span class="pill dark">Plastificado mate</span><span class="pill orange">Millar desde S/60</span></div>
<div class="m abs" style="left:70px;top:596px;font-size:15px">Full color por ambas caras · rango de mercado, octubre de 2026 · datos de ejemplo.</div>`,

  // ------------------------------------------------------------------ letreros
  "letreros-para-negocio-cual-elegir": `
<div class="abs" style="left:56px;top:56px;width:640px;height:590px;border-radius:20px;overflow:hidden;background:linear-gradient(180deg,#1b2633,#0e151d)">
  <div class="abs" style="left:60px;top:150px;width:520px;height:460px;background:#e9e2d6"></div>
  <div class="abs" style="left:90px;top:186px;width:460px;height:96px;background:#22303d;border-radius:6px;display:grid;place-items:center"><span style="font:700 62px/1 G;letter-spacing:.08em;color:#fff;text-shadow:0 0 14px #00bfff,0 0 32px rgba(0,191,255,.7)">TRIGAL</span></div>
  <div class="abs" style="left:110px;top:330px;width:200px;height:280px;background:#c9d8e3;border:8px solid #5b4a3a"></div>
  <div class="abs" style="left:350px;top:330px;width:190px;height:170px;background:#c9d8e3;border:8px solid #5b4a3a"></div>
  <div class="abs" style="left:578px;top:300px;width:8px;height:40px;background:#5b4a3a"></div>
  <div class="abs" style="left:586px;top:290px;width:46px;height:120px;background:#00bfff;border-radius:6px;display:grid;place-items:center"><span style="writing-mode:vertical-rl;font:700 18px G;color:#04121a">PAN</span></div>
  <div class="abs" style="left:24px;top:24px"><span class="pill" style="background:rgba(255,255,255,.12);color:#fff">Letras corpóreas con LED + bandera</span></div>
</div>
<div class="card abs" style="left:730px;top:56px;width:416px;padding:26px 28px">
  <div class="k" style="margin-bottom:4px">Según tu local</div>
  ${[["Panel o aviso impreso", "Poco frente, lo más económico"], ["Letras corpóreas sin luz", "Fachadas con buena luz"], ["Letras corpóreas con LED", "Avenidas y horario nocturno", true], ["Caja luminosa", "Galerías y pasillos"], ["Bandera", "Calles y veredas angostas"]].map(([t, s, on]) => `<div style="border-top:1px solid #edf0f3;margin-top:14px;padding-top:14px"><div class="t" style="font-size:19px;${on ? "color:#00739a" : ""}">${t}</div><div class="m" style="font-size:15px;margin-top:3px">${s}</div></div>`).join("")}
</div>
<div class="pill orange abs" style="left:730px;top:600px;font-size:15px;padding:11px 16px;white-space:normal;width:416px;line-height:1.3">Corpóreas iluminadas: S/1,200 a S/5,000 en formato pequeño o mediano (oct. 2026)</div>`,

  // ------------------------------------------------------------------ polos
  "polos-personalizados-para-empresa": `
<div class="abs" style="left:90px;top:120px"><svg width="430" height="430" viewBox="0 0 300 300"><path d="M100 28L62 44 12 96l34 40 30-24v170h148V112l30 24 34-40-50-52-38-16c-6 18-22 30-50 30s-44-12-50-30z" fill="#fff" stroke="#0b0b0b" stroke-width="3.4" stroke-linejoin="round"/><path d="M100 28c6 18 22 30 50 30s44-12 50-30" fill="none" stroke="#0b0b0b" stroke-width="3.4"/><path d="M150 58v34" stroke="#0b0b0b" stroke-width="2.4"/><circle cx="150" cy="72" r="2.4" fill="#0b0b0b"/><circle cx="150" cy="84" r="2.4" fill="#0b0b0b"/></svg></div>
<div class="abs" style="left:327px;top:236px;width:70px;text-align:center">${espiga(46, "#00739a")}<div style="font:700 13px G;color:#00739a">Trigal</div></div>
<div class="abs" style="left:312px;top:224px;width:100px;height:100px;border:2px dashed #00bfff;border-radius:12px"></div>
<div class="pill cyan abs" style="left:288px;top:338px">Logo en el pecho</div>
<div class="abs" style="left:600px;top:62px;width:546px">
  ${[["Bordado", "desde 12 unidades", "Desde S/8 por prenda", "El acabado más serio y duradero"], ["DTF o vinil textil", "desde 1 unidad", "S/25 una sola · S/12 en 50", "Full color sin costo de arranque"], ["Serigrafía", "desde 50 unidades", "El más barato en volumen", "Pocos colores planos"]].map(([t, desde, precio, s], i) => `<div class="card" style="padding:22px 26px;margin-bottom:16px"><div class="row" style="justify-content:space-between"><div class="t" style="font-size:23px">${t}</div><span class="pill ${i ? "dark" : "cyan"}">${desde}</span></div><div style="margin-top:10px;font:700 20px G">${precio}</div><div class="m" style="margin-top:4px">${s}</div></div>`).join("")}
  <div class="m" style="font-size:15px">Rangos de mercado en Perú, octubre de 2026.</div>
</div>`,

  // ------------------------------------------------------------------ millar de volantes
  "cuanto-cuesta-un-millar-de-volantes-en-peru": `
${[2, 1, 0].map((k) => `<div class="card abs" style="left:${92 + k * 14}px;top:${84 - k * 12}px;width:340px;height:482px;border-radius:8px;${k ? "background:#f7f9fa" : "padding:30px"}">${k ? "" : `
  <div class="row" style="gap:10px">${espiga(40)}<span style="font:700 24px G">Trigal</span></div>
  <div style="margin-top:46px;font:700 60px/1 G">2 × 1</div>
  <div style="margin-top:10px;font:700 26px/1.15 G">en pan de masa madre, todos los martes</div>
  <div class="m" style="margin-top:16px;font-size:16px">Presenta este volante en caja.</div>
  <div class="abs" style="left:30px;right:30px;bottom:28px;height:90px;border-radius:12px;background:repeating-linear-gradient(135deg,#eef1f4 0 12px,#f6f8f9 12px 24px)"></div>`}</div>`).join("")}
<div class="abs" style="left:92px;top:590px;width:340px;border-top:2px solid #9aa3ad;text-align:center"><span style="display:inline-block;margin-top:8px;font:700 18px G;color:#4b5563">A5 · 14.8 × 21 cm</span></div>
${filasPrecio(500, 72, 646, "Precio por millar, full color por ambas caras", [
  ["A5, couché 115 g", "desde S/100", true],
  ["A5, couché 150 g", "desde S/140"],
  ["A5 o medio oficio, según acabado", "S/145 – 260"],
], "Rangos de mercado en Perú, octubre de 2026.")}
<div class="pill orange abs" style="left:500px;top:440px;font-size:17px;padding:12px 18px">Pregunta si incluye IGV: la diferencia es de 18 %</div>
<div class="m abs" style="left:500px;top:500px;font-size:15px">Volante de ejemplo.</div>`,
  // ------------------------------------------------------------------ tienda virtual
  "cuanto-cuesta-una-tienda-virtual-en-peru": `
${navegador(56, 56, 620, 600, "tienda.trigal.pe", `
  <div style="padding:26px 28px">
    <div class="row" style="justify-content:space-between"><div class="row" style="gap:8px">${espiga(30)}<span style="font:700 20px G">Trigal</span></div><span class="pill dark" style="font-size:13px">Carrito · 2</span></div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-top:24px">
      ${[["Pan de masa madre", "S/12"], ["Panetón artesanal", "S/45"], ["Caja de alfajores", "S/28"], ["Pan integral", "S/10"], ["Galletas de avena", "S/15"], ["Torta de chocolate", "S/85"]].map(([n, pr]) => `<div><div style="height:118px;border-radius:12px;background:repeating-linear-gradient(135deg,#eef1f4 0 12px,#f6f8f9 12px 24px)"></div><div style="font:500 15px/1.3 S;margin-top:8px">${n}</div><div style="font:700 17px G;margin-top:2px">${pr}</div></div>`).join("")}
    </div>
  </div>`)}
${filasPrecio(710, 56, 436, "Lo que cuesta", [
  ["Construirla", "S/2,500 – 15,000", true],
  ["Pasarela, por venta", "2.99 – 5.50 %"],
  ["Shopify Basic, al mes", "US$39"],
  ["Shopify con pasarela externa", "+2 %"],
], "Pasarela más IGV. Shopify: US$29 con pago anual. Referencias de 2026; tienda de ejemplo.")}`,

  // ------------------------------------------------------------------ publicidad en Facebook e Instagram
  "cuanto-cuesta-publicidad-en-facebook-e-instagram-en-peru": `
${filasPrecio(56, 60, 560, "Costo de referencia en Perú, octubre de 2026", [
  ["Mil impresiones (CPM)", "S/8 – 25"],
  ["Clic en campañas de tráfico", "S/0.20 – 0.70"],
  ["Lead registrado", "S/3 – 40", true],
], "Cada anuncio entra en una subasta: no hay tarifa fija.")}
<div class="card abs" style="left:650px;top:60px;width:496px;padding:30px">
  <div class="k">Presupuesto mínimo útil</div>
  <div class="row" style="margin-top:22px;gap:14px;align-items:flex-end"><div><div style="font:700 50px/1 G">S/10</div><div class="m" style="margin-top:6px">por lead</div></div><div style="font:700 34px G;color:#00bfff;padding-bottom:22px">×</div><div><div style="font:700 50px/1 G">50</div><div class="m" style="margin-top:6px">leads por semana</div></div></div>
  <div style="height:1px;background:#e1e5ea;margin:24px 0 18px"></div>
  <div style="font:700 60px/1 G;color:#00739a">S/500</div>
  <div class="m" style="margin-top:8px;font-size:17px">por semana, unos S/71 al día</div>
</div>
<div class="pill orange abs" style="left:56px;top:430px;font-size:17px;padding:12px 18px">Aparte: la gestión, la producción de las piezas y el IGV</div>`,

  // ------------------------------------------------------------------ community manager
  "cuanto-cobra-un-community-manager-en-peru": `
${filasPrecio(56, 60, 600, "Freelance o agencia, al mes", [
  ["Junior, una red", "S/1,500 – 2,500"],
  ["Sénior, varias redes y pauta básica", "S/2,500 – 4,500"],
  ["Líder con equipo", "S/4,500 – 8,000"],
], "Mercado formal en Perú, octubre de 2026, antes de IGV. La pauta va aparte.")}
<div class="card abs" style="left:690px;top:60px;width:456px;padding:30px">
  <div class="k">En planilla, régimen general</div>
  <div class="row" style="margin-top:22px;justify-content:space-between"><span class="m" style="font-size:17px">Sueldo</span><span style="font:700 30px G">S/2,000</span></div>
  <div class="row" style="margin-top:16px;justify-content:space-between"><span class="m" style="font-size:17px">Costo para la empresa</span><span style="font:700 40px G;color:#00739a">S/2,738</span></div>
  <div style="height:1px;background:#e1e5ea;margin:22px 0 16px"></div>
  <div style="display:flex;flex-wrap:wrap;gap:8px">${["Gratificaciones", "CTS", "EsSalud"].map((t) => `<span class="pill cyan">${t}</span>`).join("")}</div>
  <div class="pill orange" style="margin-top:16px">Casi 37 % más que el sueldo</div>
</div>`,

  // ------------------------------------------------------------------ clientes para exportar
  "como-conseguir-clientes-para-exportar": `
<div class="k abs" style="left:60px;top:58px">Las tres vías que funcionan desde Perú</div>
${[
  ["Ferias internacionales", "Contacto directo con compradores reales, en pocos días"],
  ["Promperú y la Ruta Exportadora", "Asesoría, estudios de mercado y ruedas de negocio"],
  ["Prospección directa", "Control total sobre a quién le hablas"],
].map(([t, s], i) => `<div class="card abs" style="left:${60 + i * 366}px;top:100px;width:342px;padding:26px"><div class="av ${i === 0 ? "c" : ""}">${i + 1}</div><div class="t" style="margin-top:18px;font-size:23px">${t}</div><div class="m" style="margin-top:8px">${s}</div></div>`).join("")}
<div class="card abs" style="left:60px;top:330px;width:1074px;padding:26px 30px">
  <div class="k">Lo que pide el importador antes de la primera orden</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 40px;margin-top:8px">${["Ficha técnica en inglés", "Certificaciones vigentes", "Volúmenes y ventanas de campaña", "Capacidad de planta con fotos reales"].map((t) => `<div class="row" style="gap:12px;margin-top:14px"><span style="flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#dff5ff;color:#00739a">${ico.check}</span><span style="font:500 19px S">${t}</span></div>`).join("")}</div>
</div>
<div class="pill orange abs" style="left:60px;top:560px;font-size:17px;padding:12px 18px">Escribe a cada contacto de la feria en 48 horas, con algo concreto</div>`,

  // ================================================================== CRM fase 3 (30-dic-2026)
  // Precios: páginas oficiales, 30-dic-2026; S/3.50 por dólar (ver blog-crm.ts).
  "cuanto-cuesta-un-crm-en-peru": `
<div class="k abs" style="left:60px;top:58px;font-size:20px">Cinco vendedores, plan de entrada, al mes</div>
${[["Freshsales", 158], ["Bitrix24", 172], ["Zoho CRM", 210], ["Pipedrive", 245], ["HubSpot", 350], ["Kommo", 350], ["Salesforce", 438]].map(([t, v], i) => `
<div class="abs" style="left:60px;top:${112 + i * 72}px;width:180px;height:54px;display:flex;align-items:center;font:700 25px G">${t}</div>
<div class="abs" style="left:250px;top:${112 + i * 72}px;width:${Math.round(v * 1.62)}px;height:54px;border-radius:12px;background:${i === 0 ? "#00bfff" : "#0b0b0b"}"></div>
<div class="abs" style="left:${250 + Math.round(v * 1.62) + 18}px;top:${112 + i * 72}px;height:54px;display:flex;align-items:center;font:700 30px G">S/${v}</div>`).join("")}
<div class="m abs" style="left:60px;top:630px;font-size:16px">Precios oficiales al 30-dic-2026, sin impuestos. S/3.50 por dólar.</div>`,

  "crm-gratis": `
<div class="k abs" style="left:60px;top:62px;font-size:20px">CRM con plan gratis permanente</div>
${[
  ["HubSpot", "2", "usuarios", ["Hasta 1,000 contactos", "Formularios y chat"]],
  ["Zoho CRM", "3", "usuarios", ["Tareas y llamadas", "App para el celular"]],
  ["Bitrix24", "1–2", "usuarios", ["CRM, tareas y chat", "Un embudo de ventas"]],
].map(([n, c, u, items], i) => `
<div class="card abs" style="left:${60 + i * 364}px;top:112px;width:336px;padding:30px 30px 34px${i === 1 ? ";border:3px solid #00bfff" : ""}">
  <div class="t" style="font-size:30px">${n}</div>
  <div style="margin-top:20px;font:700 112px/1 G;letter-spacing:-.03em">${c}</div>
  <div class="m" style="margin-top:4px;font-size:22px">${u}</div>
  <div style="height:1px;background:#e1e5ea;margin:22px 0 14px"></div>
  ${items.map((t) => `<div class="row" style="gap:10px;margin-top:12px;font:500 21px/1.3 S"><span style="color:#00739a">${ico.check}</span>${t}</div>`).join("")}
</div>`).join("")}
<div class="pill orange abs" style="left:60px;top:578px;font-size:20px;padding:12px 20px">Kommo, Pipedrive y Freshsales: solo 14 días de prueba</div>`,

  "mejores-crm-para-pequenas-empresas-peru": `
<div class="k abs" style="left:60px;top:62px;font-size:20px">¿Cómo te llegan los clientes?</div>
${[
  ["Por chat", "Kommo"],
  ["Empiezo sin presupuesto", "HubSpot o Zoho CRM"],
  ["Por propuestas y reuniones", "Pipedrive o Bitrix24"],
  ["Por formularios de anuncios", "CierraLead"],
].map(([a, b], i) => `
<div class="card abs" style="left:60px;top:${112 + i * 124}px;width:500px;height:98px;padding:0 28px;display:flex;align-items:center;font:700 28px/1.2 G">${a}</div>
${flecha(580, 136 + i * 124, 70)}
<div class="abs" style="left:672px;top:${112 + i * 124}px;width:468px;height:98px;padding:0 28px;border-radius:20px;display:flex;align-items:center;font:700 30px/1.2 G;${i === 3 ? "background:#00bfff;color:#04121a" : "background:#0b0b0b;color:#fff"}">${b}</div>`).join("")}
<div class="m abs" style="left:60px;top:626px;font-size:17px">CierraLead es el CRM de Suggestion.</div>`,

  "control-de-vendedores": `
<div class="card abs" style="left:60px;top:70px;width:1080px;padding:32px 36px 26px">
  <div class="k" style="font-size:20px">Tablero del mes · ejemplo</div>
  <div style="display:grid;grid-template-columns:200px repeat(4,1fr);margin-top:20px;font:500 21px S;color:#4b5563">${["Vendedor", "1.ª respuesta", "Citas", "Ventas", "Vencidas"].map((t, i) => `<div style="padding:0 0 14px;${i ? "text-align:center" : ""}">${t}</div>`).join("")}</div>
  ${[["Ana", "8 min", "18", "6", "3", ""], ["Luis", "95 min", "14", "5", "31", "l"], ["Marta", "12 min", "20", "2", "4", "m"]].map(([n, r, c, v, p, q]) => `
  <div style="display:grid;grid-template-columns:200px repeat(4,1fr);align-items:center;border-top:1px solid #e1e5ea;height:104px;font:700 34px G">
    <div class="row" style="gap:14px"><span class="av">${n[0]}</span><span style="font-size:28px">${n}</span></div>
    ${[[r, q === "l"], [c, false], [v, q === "m"], [p, q === "l"]].map(([t, mal]) => `<div style="text-align:center"><span style="${mal ? "background:#ffe4d3;color:#8a3a00;padding:8px 18px;border-radius:14px" : ""}">${t}</span></div>`).join("")}
  </div>`).join("")}
</div>
<div class="pill orange abs" style="left:60px;top:560px;font-size:21px;padding:13px 20px">Luis recibe más leads de los que atiende</div>
<div class="pill cyan abs" style="left:556px;top:560px;font-size:21px;padding:13px 20px">Marta necesita apoyo en el cierre</div>`,

  "embudo-de-conversion": `
<div class="k abs" style="left:60px;top:52px;font-size:20px">Embudo de una tienda virtual · ejemplo</div>
${[["Visitas", "10,000", 720], ["Vio un producto", "4,200", 610], ["Agregó al carrito", "420", 500], ["Inició el pago", "210", 400], ["Compró", "126", 310]].map(([t, v, w], i) => `
<div class="abs" style="left:${420 - w / 2}px;top:${100 + i * 104}px;width:${w}px;height:88px;border-radius:16px;display:flex;align-items:center;justify-content:space-between;padding:0 28px;font:700 ${i > 2 ? 23 : 26}px G;color:${i < 3 ? "#04121a" : "#fff"};background:${["#c6efff", "#8fdfff", "#3cc9ff", "#00739a", "#0b0b0b"][i]}"><span>${t}</span><span style="font-size:32px">${v}</span></div>`).join("")}
${["42 %", "10 %", "50 %", "60 %"].map((t, i) => `<div class="abs" style="left:812px;top:${168 + i * 104}px;height:56px;display:flex;align-items:center;gap:12px;font:700 28px G;${i === 1 ? "color:#c2410c" : ""}"><span style="font:500 20px S;color:#6b7280">avanza</span>${t}</div>`).join("")}
<div class="card abs" style="left:996px;top:222px;width:160px;padding:24px 20px;text-align:center"><div class="m" style="font-size:19px">Conversión</div><div style="margin-top:10px;font:700 40px/1 G">1.26 %</div></div>`,
};

const pedidas = process.argv.slice(2);
const elegidas = Object.entries(PIEZAS).filter(([slug]) => !pedidas.length || pedidas.includes(slug));
const tmp = mkdtempSync(path.join(tmpdir(), "hero-blog-"));
for (const [slug, cuerpo] of elegidas) {
  const html = path.join(tmp, `${slug}.html`);
  writeFileSync(html, `<!doctype html><meta charset="utf-8"><style>${CSS}</style><div class="topo"></div>${cuerpo}<img class="logo" src="${f("public/assets/logos/suggestion-logo-black-400.webp")}" alt="">`);
  const png = path.join(tmp, `${slug}.png`);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--disable-extensions", "--no-first-run", "--hide-scrollbars", "--allow-file-access-from-files", "--force-device-scale-factor=1", "--virtual-time-budget=4000", "--window-size=1200,750", `--user-data-dir=${path.join(tmp, "perfil")}`, `--screenshot=${png}`, pathToFileURL(html).href], { stdio: "ignore", timeout: 90000 });
  const salida = path.join(DESTINO, `hero-${slug}.webp`);
  const { size } = await sharp(png).webp({ quality: 84 }).toFile(salida);
  console.log(`ok hero-${slug}.webp ${Math.round(size / 1024)} KB`);
}
rmSync(tmp, { recursive: true, force: true });
