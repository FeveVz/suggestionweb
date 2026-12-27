/**
 * La oferta principal del sitio: la consultoría cero. Antes competían cuatro
 * promesas (consultoría, "Agenda una llamada", auditoría en 48 h y propuesta) y
 * cada página mandaba a un sitio distinto (auditoría SEO/CRO del 2026-11-01).
 *
 * La excepción son las páginas de producto a cotizar (imprenta, merchandising,
 * material POP...): quien busca el precio de mil volantes no quiere una reunión
 * de 30 minutos, quiere el precio. Esas conservan "Cotiza" y van a WhatsApp con
 * el servicio ya escrito.
 *
 * ⚠️ Ningún botón debe volver a llamarse "Enviar por WhatsApp" ni "Agenda una
 * llamada": Meta tenía reglas sobre esos textos que contaban Compras y Leads
 * falsos (Event Setup Tool; hay que retirarlas allí).
 */
export const CTA_CONSULTORIA = "Agenda tu consultoría cero";

/**
 * PRUEBA (27-dic-2026, rama prueba/portada-y-whatsapp). En cuatro meses el
 * botón «Cotiza», que abre WhatsApp con el pedido escrito, sacó 35 de los 76
 * clics de contacto; el de la consultoría, que lleva a otra página con
 * formulario, casi ninguno (12 personas llegaron a /consultoria-cero). Aquí
 * todo botón de la consultoría pasa a abrir WhatsApp con el tema de la página
 * ya escrito. /consultoria-cero sigue existiendo como explicación.
 *
 * Los textos evitan «Enviar por WhatsApp» y «Agenda una llamada» (ver abajo).
 */
export const CTA_WHATSAPP = "Pide tu precio por WhatsApp";
export const CTA_HABLAR = "Hablar por WhatsApp";
export const MSG_HABLAR = "Hola Suggestion, quiero hablar de mi negocio. Les cuento qué vendo.";

/** ¿El texto del botón es el de la consultoría cero? */
export const esConsultoria = (label: string) => /consultor[ií]a cero/i.test(label);

/** El texto que se muestra: el de la consultoría pasa a ser el de WhatsApp. */
export const etiquetaCta = (label: string) => (esConsultoria(label) ? CTA_WHATSAPP : label);

/** Mensaje de WhatsApp para quien evalúa un servicio, con el tema de la página. */
export function mensajePrecio(tema?: string): string {
  return tema
    ? `Hola Suggestion, me interesa ${tema} y quiero saber el precio para mi caso. Les cuento de mi negocio.`
    : "Hola Suggestion, quiero saber el precio para mi caso. Les cuento de mi negocio.";
}

/**
 * Los formularios de consultoría y auditoría se guardan en el servidor antes
 * de contar el Lead (tarea 2.01, decisión 5 del dueño, 20-nov-2026): una Hoja
 * de Google vía /api/lead. Si el servidor aún no tiene dónde guardar (503
 * «sin-almacen»), el formulario sigue como antes: WhatsApp y Lead contado
 * desde el navegador.
 */
export const GUARDAR_EN_BASE = true;

/**
 * Libro de Reclamaciones con número correlativo y constancia por correo
 * (tarea 2.08): /api/reclamo → Apps Script → pestaña «Reclamaciones». Ya está
 * programado, pero APAGADO: se enciende con NEXT_PUBLIC_RECLAMOS_ACTIVO=1 en
 * Vercel (y un redeploy) solo después de que un abogado valide la constancia
 * (decisión 10) y de pegar la versión nueva del Apps Script. Mientras tanto la
 * hoja sale por correo a hola@ (tarea 2.07).
 */
export const RECLAMOS_EN_BASE = process.env.NEXT_PUBLIC_RECLAMOS_ACTIVO === "1";

export const esCotizacion = (label: string) => /cotiz/i.test(label);

/**
 * CierraLead, el CRM de Suggestion, vive en su propio dominio (proyecto
 * cierralead-web en Vercel). Decisión del owner (10-dic-2026): las páginas de
 * suggestion.pe que se posicionan en búsquedas de CRM mandan a los usuarios
 * allí. El parámetro utm dice desde qué página llegó cada visita; el clic se
 * cuenta además en GA4 como `clic_cierralead` (ver Analytics.tsx).
 *
 * El botón no se llama «Agenda una llamada» ni «Enviar por WhatsApp» (ver arriba).
 */
export const CTA_CIERRALEAD = "Pide una demo de CierraLead";

export function cierraleadHref(pagina: string): string {
  const q = new URLSearchParams({ utm_source: "suggestion.pe", utm_medium: "referral", utm_campaign: "crm", utm_content: pagina });
  return `https://cierralead.pe/?${q.toString()}`;
}

/**
 * Enlace a la consultoría que recuerda de qué se venía hablando. Va en el
 * fragmento, no en un parámetro: así todos los enlaces suman a una sola URL y
 * no aparecen decenas de /consultoria-cero?... para que Google las rastree.
 */
export function consultoriaHref(tema?: string): string {
  return tema ? `/consultoria-cero#tema=${encodeURIComponent(tema)}` : "/consultoria-cero";
}

/** Lee el tema del fragmento de la URL. Solo en el navegador. */
export function temaDeUrl(): string {
  try {
    const m = window.location.hash.match(/tema=([^&]+)/);
    return m ? decodeURIComponent(m[1]).slice(0, 80) : "";
  } catch {
    return "";
  }
}
