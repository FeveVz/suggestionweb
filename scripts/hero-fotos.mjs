/**
 * Hero de los artículos que tienen foto propia (pedido del owner, 10-dic-2026:
 * «al menos una imagen en el hero de cada página»; foto propia antes que
 * ilustración). Recorta la foto a 16:10, como las ilustraciones de
 * hero-blog.mjs, para que el hero no ocupe más de una pantalla en el celular.
 *
 * Nunca se usa la misma foto que el artículo ya muestra en una sección.
 * Las fotos de origen ya están publicadas (placas difuminadas, sin EXIF);
 * sharp no copia los metadatos al recortar.
 *
 * Uso: node scripts/hero-fotos.mjs [slug ...]   (sin argumentos, todas)
 * Salida: public/assets/blog/hero-<slug>.webp (ancho máximo 1200 px)
 */
import path from "node:path";
import sharp from "sharp";

const raiz = process.cwd();
const A = (p) => path.join(raiz, "public", "assets", p);

/** [slug del artículo, foto de origen, posición del recorte, sufijo si la foto cambió y necesita otra URL] */
const FOTOS = [
  ["como-crear-un-logo", "servicios/branding-empaque-aura-andina.webp", "centre"],
  ["publicidad-inmobiliaria-en-redes", "sectores/inmobiliario-paso-alto-dron.webp", "centre"],
  ["posicionamiento-de-marca", "sectores/marcas-el-charcutero-gorra-pack.webp", "centre"],
  ["vender-proyecto-en-preventa", "blog/lotizacion-desierto-dron.webp", "centre"],
  ["marketing-automotriz-ejemplos", "servicios/btl-activacion-autoplan.webp", "centre", "-2"],
  ["publicidad-para-venta-de-autos", "portafolio/test-drive-changan-ica-1.bedc40f0.webp", "centre", "-2"],
  ["gigantografias-medidas-materiales-precios", "portafolio/cortatrafico-entel-nazca-1.2485503b.webp", "centre"],
  ["merchandising-corporativo-que-regalar", "servicios/merchandising-gorra-bordada.webp", "centre"],
  ["material-pop-punto-de-venta", "portafolio/gira-conduce-tu-rumbo-2.5202df9d.webp", "centre"],
  ["panel-valla-bicivalla-o-vehiculo-rotulado", "servicios/bicivalla-little-caesars-en-ruta.webp", "centre"],
  ["como-vender-un-terreno-rapido-en-peru", "blog/avance-de-obra-la-reserva-dron.webp", "centre"],
  ["como-promocionar-un-hotel", "sectores/turismo-beach-club-atardecer.webp", "centre"],
  ["psicologia-de-ventas", "sectores/automotriz-exhibicion-plaza-de-armas-ica.webp", "centre"],
  ["comportamiento-del-consumidor-peruano", "blog/registro-de-datos-en-exhibicion.webp", "centre"],
  ["como-vender-maquinaria-pesada", "portafolio/xcmg-linea-amarilla-ica-15.26ee025c.webp", "centre"],
  ["regalos-corporativos-de-navidad", "portafolio/xcmg-linea-amarilla-ica-14.8c8b31bf.webp", "centre"],
];

const pedidas = process.argv.slice(2);
for (const [slug, origen, posicion, sufijo = ""] of FOTOS.filter(([s]) => !pedidas.length || pedidas.includes(s))) {
  const img = sharp(A(origen));
  const { width, height } = await img.metadata();
  // 16:10 dentro de la foto, sin pasar de 1200 de ancho ni agrandarla.
  const w = Math.min(1200, width, Math.floor((height * 16) / 10));
  const h = Math.round((w * 10) / 16);
  const salida = A(`blog/hero-${slug}${sufijo}.webp`);
  const { size } = await img.resize(w, h, { fit: "cover", position: posicion }).webp({ quality: 82 }).toFile(salida);
  console.log(`ok hero-${slug}.webp ${w}x${h} ${Math.round(size / 1024)} KB`);
}
