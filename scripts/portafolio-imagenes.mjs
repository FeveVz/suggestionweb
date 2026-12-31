/**
 * Procesa TODAS las fotos del portafolio exportadas de Notion.
 *
 * Origen: la exportación de Notion vive fuera del repo (no se versiona: son
 * 165 JPG de cámara, ~400 MB). Este script descarta las inservibles, ordena
 * las demás y las optimiza.
 *
 * ── Por qué ya no se recorta ──────────────────────────────────────────────
 * La primera versión publicaba 3 fotos por evento recortadas a 16/10. Al medir
 * el archivo completo resultó que **47 de 160 fotos son verticales**: casi un
 * tercio. Recortarlas a apaisado les corta la cabeza o los pies justo a las que
 * enseñan a una persona trabajando, que son las que valen. Desde que la página
 * muestra las fotos en carrusel, el encuadre deja de ser necesario: cada foto
 * se sirve entera y es la altura la que se normaliza, no el recorte.
 *
 * Qué hace:
 *   1. Recorre cada carpeta de evento de la exportación (BTL y diseño).
 *   2. Descarta lo inservible (foto casi negra, quemada o de baja resolución).
 *   3. Ordena el resto: la portada manda, el resto por calidad técnica.
 *   4. Escribe WebP a dos ALTURAS fijas, respetando la proporción original.
 *   5. Genera src/content/portafolio-fotos.ts con las medidas reales, para
 *      que la página pueda reservar el espacio y elegir la variante.
 *
 * Uso: node scripts/portafolio-imagenes.mjs [slug ...]   (sin argumentos, todos)
 */
import sharp from "sharp";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const RAIZ =
  "C:/Users/Victus/Desktop/FEVE/SUGGESTION/PAGINA WEB/IMAGENES NOTION/Privado y compartido/Portafolio BTL Suggestion Estrategias que Conectan";
const CARPETAS = ["Eventos y Activaciones", "Diseño e impresión"];
const DESTINO = path.join(process.cwd(), "public", "assets", "portafolio");
const MANIFIESTO = path.join(process.cwd(), "src", "content", "portafolio-fotos.ts");

/**
 * Alturas de salida. El carrusel fija la altura del marco y deja que el ancho
 * sea el que le toque a cada foto, así que normalizar por altura es lo único
 * que hace que una vertical y una apaisada convivan sin recortar ninguna.
 *   880 → marco de 440 px (escritorio) a 2x
 *   440 → marco de 220-260 px (móvil)
 */
const ALTO_GRANDE = 880;
const ALTO_CHICO = 440;

/**
 * Placas de rodaje que se leen, por archivo original: [izq, arriba, ancho, alto]
 * en píxeles de la foto ya enderezada. Se difuminan antes de reducir, así que
 * no reaparecen al regenerar. El 30-dic-2026 se revisaron todas las fotos
 * publicadas; si se agrega una foto con vehículos, hay que mirar sus placas.
 */
const PLACAS = {
  // autoplan-portafolio-marcas
  "IMG_20250512_170334.jpg": [[1880, 2325, 270, 160]],
  "IMG_20250512_165256.jpg": [[1270, 2370, 250, 145]],
  "IMG_20250512_170407.jpg": [[1730, 2230, 275, 155]],
  // aniversario-paracas-gwm
  "IMG_20240303_123844.jpg": [[1281, 1550, 81, 82], [2702, 1369, 96, 53]],
  "IMG_20240303_123438.jpg": [[492, 1421, 91, 50], [2119, 1415, 75, 92]],
  "IMG_20240303_123835.jpg": [[347, 1401, 127, 65], [2154, 1334, 106, 85]],
  // enduro-yancay-subaru
  "IMG_20240831_091638.jpg": [[1575, 1910, 41, 34]],
  // gira-conduce-tu-rumbo
  "IMG_20250109_123602.jpg": [[1787, 2259, 158, 88]],
  "IMG_20250114_125749.jpg": [[789, 1578, 230, 165]], // un documento de identidad
  // grifo-repsol-jac
  "IMG_20250520_165212.jpg": [[159, 1757, 168, 86]],
  "IMG_20250520_165218.jpg": [[346, 1885, 78, 46]],
  // inauguracion-autoplan
  "IMG_20240920_214344.jpg": [[3185, 654, 260, 543]],
  // mercado-santo-domingo-dfsk
  "IMG_20250709_105221.jpg": [[2827, 2509, 81, 79]],
  "IMG_20250709_105238.jpg": [[2700, 2989, 78, 81]],
  // stand-up-derco
  "IMG_20240615_223956.jpg": [[0, 2917, 172, 211]],
  "IMG_20240615_203314.jpg": [[2644, 1720, 130, 74]],
  "IMG_20240615_223940.jpg": [[1489, 2667, 471, 182]],
  // subaru-plaza-barranca
  "IMG_20240921_202913.jpg": [[2390, 2195, 90, 75]],
  // test-drive-changan-ica
  "IMG_20240419_122239.jpg": [[3805, 2364, 275, 260]],
  "IMG_20240418_163135.jpg": [[2425, 1626, 147, 92]],
  "1000051610-01.jpeg": [[2231, 2448, 134, 143]],
  "IMG_20240419_122253.jpg": [[2148, 2073, 82, 104]],
  // xcmg-linea-amarilla-nazca
  "IMG_20250207_092804.jpg": [[3074, 1642, 61, 40], [2943, 1682, 55, 36]],
  "IMG_20250206_165021.jpg": [[763, 1699, 59, 33]],
};

/** Fotos que la cámara guardó de lado: grados que hay que girarlas hacia la derecha. */
const GIRAR = {
  // inauguracion-autoplan
  "IMG_20240920_214048.jpg": 90,
  "IMG_20240920_214344.jpg": 90,
};

/** La foto enderezada, con sus placas difuminadas si las tiene. */
async function sinPlacas(archivo) {
  const zonas = PLACAS[path.basename(archivo)] ?? [];
  const giro = GIRAR[path.basename(archivo)] ?? 0;
  if (!zonas.length && !giro) return archivo;
  const base = await sharp(archivo).rotate().toColourspace("srgb").png({ compressionLevel: 1 }).toBuffer();
  const parches = [];
  for (const [left, top, width, height] of zonas) {
    parches.push({ input: await sharp(base).extract({ left, top, width, height }).blur(Math.round(Math.min(width, height) / 3)).toBuffer(), left, top });
  }
  const tapada = await sharp(base).composite(parches).png({ compressionLevel: 1 }).toBuffer();
  // El giro va aparte y al final: las zonas de PLACAS están medidas sin girar.
  return giro ? sharp(tapada).rotate(giro).png({ compressionLevel: 1 }).toBuffer() : tapada;
}

/** carpeta de Notion -> slug del sitio */
const SLUGS = {
  "Activación Grifo Repsol": "grifo-repsol-jac",
  "Activación Subaru Plaza Barranca": "subaru-plaza-barranca",
  "Activación en Autoplan": "autoplan-portafolio-marcas",
  "Activación mercado Sto Domingo": "mercado-santo-domingo-dfsk",
  "Aniversario Amon Amen": "aniversario-amon-amen",
  "Aniversario de Paracas 2024": "aniversario-paracas-gwm",
  "Campaña Test Drive Ica": "test-drive-changan-ica",
  "Campeonato Internacional de Natación": "campeonato-natacion-pb",
  "Campeonato de Caballos de Paso 24": "caballos-de-paso-2024",
  "Campeonato de Caballos de Paso 25": "caballos-de-paso-2025",
  "Competencia Enduro Yancay": "enduro-yancay-subaru",
  "Día del maestro en hotel San Juan": "dia-del-maestro-derco",
  "Gala de Oficiales del Ejército": "gala-oficiales-la-reserva",
  "Gira y Conduce tu Rumbo": "gira-conduce-tu-rumbo",
  "Inauguración de Autoplan": "inauguracion-autoplan",
  "Inauguración de evento de cabalgantes": "cabalgantes-derco",
  "Lanzamiento de Linea amarilla (XCMG) en Ica": "xcmg-linea-amarilla-ica",
  "Lanzamiento de linea amarilla (XCMG) en Nazca": "xcmg-linea-amarilla-nazca",
  "Relanzamiento de tienda Mitsubishi": "relanzamiento-mitsubishi-autoniza",
  "Stand-Up Comedy Melcocha y Barraza": "stand-up-derco",
  "Campaña Ahorra o Nunca": "ahorra-o-nunca-despliegue",
  "Presentación Changan CS15": "changan-cs15-presentacion",
};

const EXT = /\.(jpe?g|png)$/i;

/**
 * Fuera del carrusel. No es una foto del evento sino el arte de la invitación
 * digital: en una tira de fotografía se lee como relleno y además es la única
 * pieza vertical estrecha del lote, que rompe el ritmo del marco.
 */
const EXCLUIR = new Set(["INVITACIN_XCMG_reducida.png"]);

/**
 * Portadas elegidas a mano. Estas fotos van primero, en este orden; el resto
 * del evento las sigue ordenado por calidad técnica.
 *
 * Existe porque la puntuación automática premia la foto apaisada, nítida y
 * bien expuesta pero no sabe si la imagen ENSEÑA EL TRABAJO: en el
 * relanzamiento de Mitsubishi eligió una sala vacía y bien iluminada,
 * técnicamente la mejor foto del lote y la peor portada posible. En el mercado
 * de Santo Domingo eligió una que es cielo en sus tres cuartas partes.
 *
 * No se intente automatizar esto. Se midieron dos heurísticas sobre las 164
 * fotos y ninguna separa una cosa de la otra:
 *   - "tercio superior plano y claro" (cielo): 0 de 164 fotos lo activan, por
 *     poco que un poste o un cable crucen el encuadre.
 *   - densidad de detalle (bordes Laplacianos sobre la imagen entera): las
 *     malas caen entre 70,9 % y 78,8 % de superficie plana y las buenas entre
 *     65,1 % y 72,2 %. Se solapan: la sala vacía del stand-up puntuaba MEJOR
 *     que dos portadas buenas.
 * Lo que distingue una portada no es cuánto detalle tiene, es si lo que se ve
 * es el trabajo. Eso hoy lo decide un ojo, y queda escrito aquí.
 *
 * Las tres primeras de Mitsubishi y la primera de la inauguración de Autoplan
 * están además enlazadas desde el caso de Autoniza (src/content/casos.ts) por
 * su nombre de archivo: cambiar este orden rompe esa galería.
 */
const PORTADAS = {
  "Relanzamiento de tienda Mitsubishi": ["IMG_0231.jpg", "IMG_1106.jpg", "Fuso_4.JPG.jpg"],
  // Abre la toma abierta: es la única donde se ven los puestos y la calle del
  // mercado, que es de lo que habla la pieza. La 105238 es cielo en tres
  // cuartas partes y pasa al final.
  "Activación mercado Sto Domingo": ["IMG_20250709_105221.jpg", "IMG_20250709_105204.jpg"],
  "Activación Grifo Repsol": ["IMG_20250526_164224.jpg", "IMG_20250526_164313.jpg", "IMG_20250520_165212.jpg"],
  "Inauguración de evento de cabalgantes": ["IMG_20240607_201335.jpg", "IMG_20240607_230939.jpg", "IMG_20240607_231144.jpg"],
  "Aniversario Amon Amen": ["IMG_20240816_232323.jpg", "IMG_20240816_232344.jpg"],
  "Presentación Changan CS15": ["IMG_20250526_210414.jpg", "IMG_20250609_185155.jpg"],
  // Abre la unidad bajo el toldo, no la sala del local antes de que llegue nadie.
  "Stand-Up Comedy Melcocha y Barraza": ["IMG_20240615_223956.jpg", "IMG_20240615_205430.jpg"],
  // Abre el rótulo del local con las unidades y el equipo, no la pared naranja.
  "Activación en Autoplan": ["IMG_20250512_170334.jpg"],
  // Protege el orden: esta foto la enlaza el caso de Autoniza por su nombre.
  "Inauguración de Autoplan": ["IMG_20240920_214032.jpg"],
  // La gigantografía de fachada abre mejor que el interior: se lee de un vistazo.
  "Campaña Ahorra o Nunca": ["IMG_20250620_091416.jpg"],
};

/**
 * Puntúa una foto. Decide el ORDEN, ya no la selección: ahora se publica todo
 * lo que sea mirable, y lo mejor va delante.
 *
 *  - Apaisada: abre mejor un carrusel, porque llena el marco.
 *  - Resolución: descarta capturas y reenvíos de WhatsApp.
 *  - Contraste: proxy barato de "no está quemada ni es una mancha oscura".
 */
async function analizar(file, elegidaAMano) {
  const img = sharp(file).rotate();
  const meta = await img.metadata();
  const w = meta.width || 0;
  const h = meta.height || 0;
  if (!w || !h) return null;

  const { mean, stdev } = (await img.clone().greyscale().stats()).channels[0];

  // Inservibles: no es cuestión de orden, es que no se ven. Una portada
  // elegida a mano no pasa por aquí: la foto nocturna de la fachada de
  // Mitsubishi tiene la media de brillo de una imagen negra y es la mejor
  // del lote. El ojo ya decidió; el umbral no la vuelve a juzgar.
  if (!elegidaAMano && (mean < 30 || mean > 230 || w * h < 300000)) {
    return { descartada: true, motivo: mean < 30 ? "casi negra" : mean > 230 ? "quemada" : "baja resolución" };
  }

  let score = 0;
  score += w >= h ? 40 : 0;
  score += Math.min(25, (w * h) / 400000);
  score += Math.min(25, stdev / 2.6);
  return { descartada: false, score, w, h };
}

/**
 * Antes de borrar nada se comprueba que el origen existe y trae fotos.
 *
 * Este script reescribe la carpeta pública del portafolio. Si la exportación
 * de Notion no está en este equipo (otra computadora, la ruta cambió, el disco
 * no está conectado), la versión anterior borraba las ~380 fotos publicadas y
 * dejaba el portafolio vacío. Ahora, sin origen, no toca nada y sale con error.
 */
const esFoto = (f) => EXT.test(f) && !EXCLUIR.has(f);
let fotosDeOrigen = 0;
for (const contenedor of CARPETAS) {
  const base = path.join(RAIZ, contenedor);
  if (!fs.existsSync(base)) continue;
  for (const carpeta of fs.readdirSync(base, { withFileTypes: true })) {
    if (!carpeta.isDirectory() || !SLUGS[carpeta.name]) continue;
    fotosDeOrigen += fs.readdirSync(path.join(base, carpeta.name)).filter(esFoto).length;
  }
}
if (fotosDeOrigen === 0) {
  console.error(
    "No se encontraron fotos de origen en:\n  " +
      RAIZ +
      "\nNo se borró ni se cambió nada. Revisa la ruta RAIZ (la exportación de Notion vive fuera del repo)."
  );
  process.exit(1);
}

/**
 * Solo se borran las fotos de los trabajos que este script va a regenerar.
 *
 * En la misma carpeta viven las fotos de los trabajos que no están en Notion
 * (ver src/content/portafolio-fotos-extra.ts). Borrar la carpeta entera se las
 * llevaba, y este script no sabe volver a crearlas.
 */
fs.mkdirSync(DESTINO, { recursive: true });
const slugsDeNotion = new Set(Object.values(SLUGS));

/** Con slugs como argumento solo se regeneran esos trabajos; el resto conserva sus fotos. */
const SOLO = process.argv.slice(2);
const desconocidos = SOLO.filter((s) => !slugsDeNotion.has(s));
if (desconocidos.length) {
  console.error("Slug desconocido: " + desconocidos.join(", ") + ". No se cambió nada.");
  process.exit(1);
}
const seOmite = (slug) => SOLO.length > 0 && !SOLO.includes(slug);
const anteriores = {};
if (SOLO.length) {
  for (const [, slug, fotos] of fs.readFileSync(MANIFIESTO, "utf8").matchAll(/^  "([^"]+)": (\[.*\]),\r?$/gm)) {
    anteriores[slug] = JSON.parse(fotos).map(([w, h, hash]) => ({ w, h, hash }));
  }
}

for (const f of fs.readdirSync(DESTINO)) {
  const m = /^(.+)-\d+(?:-s)?\.[0-9a-f]+\.webp$/i.exec(f);
  if (m && slugsDeNotion.has(m[1]) && !seOmite(m[1])) fs.rmSync(path.join(DESTINO, f), { force: true });
}

const manifiesto = {};
let descartadas = 0;

for (const contenedor of CARPETAS) {
  const base = path.join(RAIZ, contenedor);
  if (!fs.existsSync(base)) {
    console.log("  ! falta la carpeta:", contenedor);
    continue;
  }
  for (const carpeta of fs.readdirSync(base, { withFileTypes: true })) {
    if (!carpeta.isDirectory()) continue;
    const slug = SLUGS[carpeta.name];
    if (!slug) {
      console.log("  ! carpeta sin slug, se omite:", carpeta.name);
      continue;
    }
    if (seOmite(slug) && anteriores[slug]) {
      manifiesto[slug] = anteriores[slug];
      continue;
    }

    const dir = path.join(base, carpeta.name);
    const analizadas = [];
    for (const nombre of fs.readdirSync(dir).filter((f) => EXT.test(f) && !EXCLUIR.has(f))) {
      const file = path.join(dir, nombre);
      try {
        const info = await analizar(file, (PORTADAS[carpeta.name] || []).includes(nombre));
        if (!info) continue;
        if (info.descartada) {
          console.log(`      descartada (${info.motivo}): ${carpeta.name}/${nombre}`);
          descartadas++;
          continue;
        }
        analizadas.push({ file, nombre, ...info });
      } catch {
        /* archivo ilegible: se ignora */
      }
    }
    analizadas.sort((a, b) => b.score - a.score);

    // Las portadas elegidas a mano van delante, en su orden.
    const pin = PORTADAS[carpeta.name] || [];
    const ordenadas = [
      ...pin.map((n) => analizadas.find((x) => x.nombre === n)).filter(Boolean),
      ...analizadas.filter((x) => !pin.includes(x.nombre)),
    ];

    const fotos = [];
    for (let i = 0; i < ordenadas.length; i++) {
      const src = await sinPlacas(ordenadas[i].file);
      const n = i + 1;

      // Metadatos dentro del propio archivo. No los lee Google —para eso
      // están el alt y los datos estructurados— pero viajan con la imagen:
      // si alguien la descarga o la reutiliza, la autoría va dentro.
      const exif = {
        IFD0: {
          ImageDescription: `${carpeta.name} · Producción de Suggestion`,
          Artist: "Suggestion",
          Copyright: "© Agencia de Marketing Suggestion S.A.C.",
        },
      };

      // Se pasa por píxeles crudos a propósito. `withExif` activa la
      // conservación de metadatos, y entonces sharp arrastra también los del
      // original: la miniatura que incrusta la cámara pesaba hasta 29 KB en
      // archivos de 25 KB, 3,93 MB en total. Reconstruir desde crudo deja el
      // EXIF en las tres líneas de autoría y nada más. De paso quita el GPS
      // que traen 22 de las 160 fotos de origen.
      const encodar = async (alto, calidad) => {
        const { data, info } = await sharp(src).rotate()
          .resize({ height: alto, withoutEnlargement: true })
          .toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
        return sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } })
          .withExif(exif).webp({ quality: calidad }).toBuffer({ resolveWithObject: true });
      };
      const grande = await encodar(ALTO_GRANDE, 78);
      const chica = (await encodar(ALTO_CHICO, 74)).data;

      // El nombre lleva el hash del contenido. Vercel sirve /public con
      // cache-control de 30 dias, asi que reordenar las fotos cambiaba la
      // imagen pero no su URL: el navegador de quien ya hubiera entrado
      // seguia mostrando la vieja durante un mes. Con el hash en el nombre,
      // cambiar la foto cambia la URL y el navegador no tiene nada que
      // reutilizar. Las dos variantes comparten el hash de la grande: salen
      // del mismo original y cambian juntas.
      const hash = crypto.createHash("sha256").update(grande.data).digest("hex").slice(0, 8);
      fs.writeFileSync(path.join(DESTINO, `${slug}-${n}.${hash}.webp`), grande.data);
      fs.writeFileSync(path.join(DESTINO, `${slug}-${n}-s.${hash}.webp`), chica);

      fotos.push({ w: grande.info.width, h: grande.info.height, hash });
    }
    manifiesto[slug] = fotos;
    console.log(`  ${slug.padEnd(36)} ${String(fotos.length).padStart(2)} fotos`);
  }
}

// ── manifiesto ────────────────────────────────────────────────────────────
const lineas = Object.entries(manifiesto)
  .map(([slug, fotos]) => `  "${slug}": [${fotos.map((f) => `[${f.w},${f.h},"${f.hash}"]`).join(", ")}],`)
  .join("\n");

fs.writeFileSync(
  MANIFIESTO,
  `/**
 * GENERADO por scripts/portafolio-imagenes.mjs — no editar a mano.
 *
 * Medidas y hash de cada foto publicada. La página lo usa para tres cosas:
 * reservar el espacio antes de que cargue la imagen (sin esto el carrusel
 * salta), elegir la variante —con proporción libre el ancho renderizado
 * depende de cada foto— y construir la URL.
 *
 * Archivos por foto: \`{slug}-{n}.{hash}.webp\` (alto ${ALTO_GRANDE}) y
 * \`{slug}-{n}-s.{hash}.webp\` (alto ${ALTO_CHICO}).
 */

import { FOTOS_EXTRA } from "./portafolio-fotos-extra";

/** [ancho, alto, hash] de la variante grande, en orden de publicación. */
export const FOTOS_PORTAFOLIO: Record<string, [number, number, string][]> = {
  // Trabajos que no están en Notion: ver portafolio-fotos-extra.ts.
  ...FOTOS_EXTRA,
${lineas}
};

/**
 * URL de una foto del portafolio.
 *
 * Siempre a través de aquí, nunca escribiendo la ruta a mano: el hash del
 * nombre cambia cada vez que cambia la imagen, y una ruta escrita a mano se
 * queda apuntando a un archivo que ya no existe.
 */
export function fotoPortafolio(slug: string, n: number, chica = false): string {
  const f = FOTOS_PORTAFOLIO[slug]?.[n - 1];
  if (!f) return "";
  return \`/assets/portafolio/\${slug}-\${n}\${chica ? "-s" : ""}.\${f[2]}.webp\`;
}
`,
  "utf8"
);

const archivos = fs.readdirSync(DESTINO);
const peso = archivos.reduce((a, f) => a + fs.statSync(path.join(DESTINO, f)).size, 0);
const total = Object.values(manifiesto).reduce((a, f) => a + f.length, 0);
console.log(`\neventos: ${Object.keys(manifiesto).length}`);
console.log(`fotos publicadas: ${total}  (descartadas: ${descartadas})`);
console.log(`archivos: ${archivos.length}`);
console.log(`peso total: ${(peso / 1024 / 1024).toFixed(2)} MB`);
console.log(`manifiesto: ${path.relative(process.cwd(), MANIFIESTO)}`);
