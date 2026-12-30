/**
 * Constantes centrales de Suggestion (NAP, marca, contacto, redes).
 * Única fuente de verdad para datos de contacto que se repiten en
 * layout, footer, CTAs y JSON-LD. Mantener NAP consistente (doc 12 §3.5).
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://suggestion.pe"
).replace(/\/$/, "");

export const site = {
  name: "Suggestion",
  legalName: "Agencia de Marketing Suggestion S.A.C.",
  ruc: "20615266753",
  domain: "suggestion.pe",
  url: SITE_URL,
  slogan: "Convertimos atención en ventas",
  tagline: "No es lo que ves.",
  // Frase de identidad (28-dic-2026). Antes: «Agencia de marketing de
  // performance en Ica, Perú…». Esta línea va a la descripción por defecto, al
  // dato de organización que lee Google en todas las páginas y al archivo para
  // asistentes de IA, así que definía a la agencia por la ciudad en todo el
  // sitio. Regla del dueño (27-dic): lo digital es nacional; Ica, para lo que
  // depende del lugar. La portada tiene su propio título y descripción, que no
  // cambian.
  description:
    "Agencia de marketing del Perú que mide hasta la venta: estrategia, publicidad digital, web y CRM para empresas de todo el país, y producción y BTL desde Ica.",
  locale: "es_PE",
  lang: "es-PE",
  hreflang: "es-PE",

  // NAP — idéntico en web, GBP y directorios
  phoneDisplay: "+51 920 010 308",
  phoneE164: "+51920010308",
  whatsappNumber: "51920010308",
  email: "hola@suggestion.pe",
  /**
   * Horario de atención de personas (decisión 6 del owner, 20-nov-2026). El
   * agente de IA de WhatsApp responde a toda hora; una persona confirma en este
   * horario. Es la única promesa de respuesta de la web (auditoría CRO-09).
   */
  horario: "lunes a sábado, de 8:30 a 18:30",
  city: "Ica",
  region: "Ica",
  country: "PE",

  /** Año de fundación. Lo usa `aniosActivos()` y el `foundingDate` del JSON-LD. */
  fundacion: 2019,

  // Imágenes de marca.
  // logo/logoWhite (PNG 7118px) son SOLO para JSON-LD y metadatos: los leen los
  // rastreadores, no viajan al navegador. Lo que se pinta en pantalla usa las
  // versiones WebP de 800px — el PNG pesaba 236 KB y estaba en las 92 páginas.
  logo: "/assets/logos/suggestion-logo-black.png",
  logoWhite: "/assets/logos/suggestion-logo-white.png",
  logoImg: "/assets/logos/suggestion-logo-black.webp",
  logoWhiteImg: "/assets/logos/suggestion-logo-white.webp",
  ogImage: "/assets/og2/inicio.png",

  social: {
    instagram: "https://www.instagram.com/suggestion.mkt/",
    facebook: "https://www.facebook.com/Suggestion.mk",
    linkedin: "https://www.linkedin.com/company/agencia-suggestion/",
  },
} as const;

export const ORG_ID = `${SITE_URL}/#org`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Construye un enlace wa.me con mensaje opcional pre-rellenado. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** URL absoluta a partir de una ruta relativa. */
export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Años de actividad, contados desde la fundación.
 *
 * El "7 años" estaba escrito a mano en nueve sitios. Escrito así, el 1 de
 * enero del año que viene el sitio entero miente a la vez y nadie se entera:
 * es el tipo de dato que envejece en silencio. Calculado, se corrige solo.
 *
 * Se recalcula en cada compilación, no en el navegador, porque las 92 páginas
 * son estáticas; cada despliegue lo deja al día.
 */
export function aniosActivos(): number {
  return new Date().getFullYear() - site.fundacion;
}
