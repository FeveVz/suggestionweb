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
};

const pedidas = process.argv.slice(2);
const lista = Object.entries(PIEZAS).filter(([slug]) => !pedidas.length || pedidas.includes(slug));
const tmp = mkdtempSync(path.join(tmpdir(), "hero-blog-"));
for (const [slug, cuerpo] of lista) {
  const html = path.join(tmp, `${slug}.html`);
  writeFileSync(html, `<!doctype html><meta charset="utf-8"><style>${CSS}</style><div class="topo"></div>${cuerpo}<img class="logo" src="${f("public/assets/logos/suggestion-logo-black-400.webp")}" alt="">`);
  const png = path.join(tmp, `${slug}.png`);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--disable-extensions", "--no-first-run", "--hide-scrollbars", "--allow-file-access-from-files", "--force-device-scale-factor=1", "--virtual-time-budget=4000", "--window-size=1200,750", `--user-data-dir=${path.join(tmp, "perfil")}`, `--screenshot=${png}`, pathToFileURL(html).href], { stdio: "ignore", timeout: 90000 });
  const salida = path.join(DESTINO, `hero-${slug}.webp`);
  const { size } = await sharp(png).webp({ quality: 84 }).toFile(salida);
  console.log(`ok hero-${slug}.webp ${Math.round(size / 1024)} KB`);
}
rmSync(tmp, { recursive: true, force: true });
