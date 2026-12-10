/**
 * Fotos del portafolio que NO vienen de la exportación de Notion: trabajos
 * nuevos cuyas fotos manda el equipo (por WhatsApp, normalmente).
 *
 * Las procesa scripts/portafolio-extra.mjs con el mismo criterio que el resto
 * (880 y 440 px de alto, EXIF solo de autoría, hash en el nombre) e imprime la
 * línea que va aquí. portafolio-fotos.ts —que es generado— suma este objeto al
 * suyo, así que volver a correr portafolio-imagenes.mjs no las borra.
 *
 * Mismo formato: [ancho, alto, hash] de la variante grande, en orden de publicación.
 */
export const FOTOS_EXTRA: Record<string, [number, number, string][]> = {
  // Cortatráfico para la tienda Entel de Nazca, 12-18 nov 2026 (fotos del equipo de Nazca).
  "cortatrafico-entel-nazca": [[1564,880,"2485503b"], [1173,880,"4d8595e9"], [1564,880,"073128d1"], [1564,880,"50180ff5"], [1173,880,"3436a15b"], [1564,880,"1dfedca5"], [660,880,"d48aaa20"]],
  // Bicivalla de Little Caesars, octubre de 2026. Fuente: el registro fotográfico
  // entregado al cliente (LITTLE CAESAR PIZZA/…REGISTRO FOTOGRAFICO.pdf). Fuera
  // las fotos frente a pizzerías y locales de comida de la competencia y los
  // autorretratos; la 3 es la de /servicios/publicidad-movil, que ya traía la
  // placa difuminada, y la 11 lleva la placa difuminada aquí.
  "bicivalla-little-caesars": [[798,880,"291a438f"], [660,880,"fdd3018b"], [1177,880,"98b2b0da"], [651,880,"5a9963cf"], [1564,880,"cccfb1bb"], [660,880,"ba167bf9"], [723,880,"9e2f2094"], [1173,880,"1e2d012f"], [661,880,"8ca0dadd"], [662,880,"441aa55d"], [1044,769,"53586f37"]],
  // Centro de Idiomas Continental, 27-29 nov 2026. Fuente: las fotos del informe
  // de campaña (CLIENTES/CONTINENTAL). Fuera la del volanteo con casi solo
  // sombras y la del recorrido frente a «Residencial Jardín» (dirección del
  // owner). La 7 lleva difuminada la placa de un mototaxi.
  "centro-idiomas-continental": [[1100,619,"6fc7295d"], [1100,824,"439cbe85"], [1100,824,"9e6461da"], [659,880,"e57b8412"], [659,880,"ce6826e0"], [659,880,"fc958da0"], [659,880,"50ab90d4"], [659,880,"9a7e6056"], [659,880,"ce47a368"], [659,880,"c0901d76"], [659,880,"52d35721"]],
};
