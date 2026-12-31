import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { SERVICE_CATEGORIES, SECTORS } from "@/content/navegacion";
import { BLOG_CATEGORIAS, BLOG_POSTS } from "@/content/blog";
import { CASOS_DETALLE } from "@/content/casos";
import { PORTAFOLIO, fotosDe } from "@/content/portafolio";
import { EQUIPO } from "@/content/equipo";
import { allCiudadSlugs, ciudadHref } from "@/content/ciudades";
import { SERVICIOS_CIUDAD } from "@/content/servicios-ciudad";

/**
 * Sitemap dinámico: raíz + servicios (pilar/5 categorías y sus hijas) + sectores
 * (hub + los que haya en SECTORS) + blog (pilar/categorías/entradas). Las
 * categorías hub son indexables (copy único); si alguna se marca noindex,
 * excluirla aquí. /gracias queda fuera a propósito (noindex, post-conversión).
 *
 * Sobre `lastModified`: NUNCA la fecha de compilación. Antes se sellaban así
 * todas las páginas, de modo que cada despliegue le decía a Google que todas
 * habían cambiado —fuera cierto o no—, y una señal que miente se acaba
 * ignorando.
 *
 * `CAMBIO_GLOBAL` es otra cosa: la fecha de un cambio real que SÍ tocó todas
 * las páginas. El 2026-09-27 cambió el teléfono de la empresa, que sale en el pie
 * de todas. Por eso es legítimo —y útil— pedirle a Google que las revisite.
 *
 * ⚠️ Solo se toca esta constante cuando vuelva a haber un cambio que afecte
 * de verdad a TODO el sitio (el teléfono, la razón social, el dominio). Si el
 * cambio es de una página, su fecha va en ACTUALIZADA.
 */
// 2026-12-28: cambio que tocó todas las páginas (los menús de servicios y
// rubros pasan a estar en el HTML de cada página, cambia la descripción general
// del sitio y el pie enlaza la auditoría gratis) y el contenido de casi todas
// (prueba por rubro, planes, oferta de entrada).
const CAMBIO_GLOBAL = "2026-12-28";
const GLOBAL = new Date(`${CAMBIO_GLOBAL}T12:00:00Z`);

/**
 * Última vez que cambió el contenido principal de cada página, sacado del
 * historial de git (auditoría del 2026-11-01). Antes todas decían 27-sep, incluso
 * /consultoria-cero, que se creó el 15-oct. Cambiar un botón, un enlace o el pie
 * no cuenta: al cambiar el texto de una página, se anota aquí su fecha.
 */
const ACTUALIZADA: Record<string, string> = {
  "/agencia-de-marketing-en-ica": "2026-12-28",
  "/": "2026-12-30",
  "/nosotros": "2026-12-28",
  "/metodo": "2026-11-23",
  "/casos": "2026-12-28",
  "/portafolio": "2026-11-23",
  "/consultoria-cero": "2026-12-30",
  "/contacto": "2026-12-28",
  "/auditoria-gratis": "2026-12-28",
  // 2026-11-14: títulos, H1 o secciones nuevas tras el keyword research.
  "/servicios/publicidad-digital": "2026-12-30",
  "/servicios/seo": "2026-12-30",
  "/servicios/marketing-digital": "2026-12-30",
  "/servicios/redes-sociales": "2026-12-30",
  "/servicios/investigacion-de-mercado": "2026-12-30",
  "/servicios/consultoria": "2026-12-30",
  "/servicios/desarrollo-web": "2026-12-30",
  "/servicios/crm-automatizacion": "2026-12-30",
  "/servicios/produccion-audiovisual": "2026-12-30",
  "/servicios/btl": "2026-12-30",
  "/agencia-de-marketing-en-nazca": "2026-11-23",
  "/agencia-de-marketing-en-pisco": "2026-11-23",
  "/agencia-de-marketing-en-ayacucho": "2026-11-23",
  "/agencia-de-marketing-en-huaraz": "2026-11-23",
  "/servicios/publicidad-movil": "2026-12-30",
  "/servicios/estructuras-publicitarias": "2026-12-30",
  "/servicios/material-pop": "2026-12-30",
  "/servicios/imprenta": "2026-11-23",
  "/servicios/branding": "2026-12-30",
  "/marketing-inmobiliario": "2026-12-30",
  "/marketing-automotriz": "2026-12-30",
  "/marketing-turismo": "2026-12-30",
  "/marketing-marcas-consumo": "2026-12-30",
  "/marketing-salud": "2026-12-30",
  "/marketing-agroexportacion": "2026-12-30",
  "/marketing-pisco-vino": "2026-12-30",
  "/casos/ceinys-septiembre-2026": "2026-11-20",
  "/casos/ceinys-agosto-2026": "2026-11-20",
  "/casos/inmobiliaria-ceinys": "2026-11-23",
  "/casos/autoniza-eventos": "2026-11-20",
  "/equipo/carolina": "2026-10-13",
  "/servicios/merchandising": "2026-12-30",
  // Keyword research del 2026-11-14: títulos nuevos y 6 páginas nuevas.
  "/servicios/meta-ads": "2026-12-30",
  "/servicios/tienda-virtual": "2026-12-30",
  "/servicios/chatbot-whatsapp": "2026-12-28",
  "/servicios/eventos-corporativos": "2026-12-30",
  "/servicios/gigantografias": "2026-11-23",
  "/servicios/letreros-luminosos": "2026-11-20",
  // 2026-11-20: correcciones de la auditoría suprema (tareas 1.04, 1.06, 1.16 y 2.12).
  // Las páginas de arriba que también cambiaron ese día ya llevan esa fecha.
  "/equipo/abraham": "2026-12-28",
  "/agencia-de-marketing-en-chincha": "2026-11-23",
  "/agencia-de-marketing-en-tacna": "2026-11-23",
  "/agencia-de-marketing-en-palpa": "2026-11-23",
  "/libro-de-reclamaciones": "2026-11-20",
  "/privacidad": "2026-11-24",
  "/terminos": "2026-11-21",
  "/agencia-de-marketing-en-arequipa": "2026-11-23",
  // 2026-11-23: textos sin relleno y datos estructurados conectados.
  "/servicios/marketing-digital-publicidad": "2026-12-30",
  "/servicios/web-seo": "2026-12-30",
  "/servicios/marca-contenido": "2026-12-30",
  "/servicios/btl-medios": "2026-12-30",
  "/casos/granjas-bonanza": "2026-11-23",
  "/casos/hoteles-senor-de-luren": "2026-11-23",
  // 2026-12-28: cambios de la auditoría de la web en la copia de prueba.
  // Las páginas de arriba que cambiaron ese día (portada, nosotros, casos,
  // contacto, las dos ofertas gratuitas, y los servicios y rubros a los que se
  // les reescribió el párrafo de cobertura) ya llevan esa fecha. Estas dos no
  // tenían fecha propia y salían con el 27-sep, antes de existir.
  "/servicios/crm-para-inmobiliarias": "2026-12-28",
  "/servicios/crm-para-concesionarios": "2026-12-28",
  // 2026-12-30: entrada y cierre reescritos (docs-fuente/24); no tenían fecha propia.
  "/servicios/estrategia": "2026-12-30",
};
const dia = (iso: string) => new Date(`${iso}T12:00:00Z`);
const masReciente = (...ds: Date[]) => new Date(Math.max(...ds.map((d) => d.getTime())));
// La más reciente entre la fecha propia de la página y el último cambio global.
const fecha = (path: string) => (ACTUALIZADA[path] ? masReciente(dia(ACTUALIZADA[path]), GLOBAL) : GLOBAL);

/**
 * Artículos: la fecha de su última revisión real (`actualizado`, sacado del
 * historial de git) o, si nunca se tocó, la de publicación. Es la misma que
 * se ve en el artículo y la que va en su dateModified (auditoría CON-09).
 */
const fechaPost = (p: { date: string; actualizado?: string }) => dia(p.actualizado ?? p.date);

/**
 * Páginas índice (/servicios, /sectores, /blog y sus categorías): cambian
 * cuando cambia lo que listan, así que llevan la fecha más reciente de sus
 * hijas. Antes las 17 decían 27-sep aunque ya listaban páginas nuevas
 * (auditoría TEC-04).
 */
const indiceDe = (hijas: Date[]) => masReciente(GLOBAL, ...hijas);
const SERVICIOS_HIJOS = SERVICE_CATEGORIES.flatMap((c) => c.children.map((s) => fecha(s.href)));

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${SITE_URL}${path}`;

  const root: MetadataRoute.Sitemap = [
    { url: u("/"), lastModified: fecha("/"), changeFrequency: "weekly", priority: 1 },
    { url: u("/nosotros"), lastModified: fecha("/nosotros"), changeFrequency: "monthly", priority: 0.7 },
    { url: u("/metodo"), lastModified: fecha("/metodo"), changeFrequency: "monthly", priority: 0.8 },
    { url: u("/casos"), lastModified: fecha("/casos"), changeFrequency: "monthly", priority: 0.7 },
    {
      url: u("/portafolio"),
      lastModified: fecha("/portafolio"),
      changeFrequency: "monthly",
      priority: 0.7,
      // Las fotos del portafolio, declaradas aquí. Es el mecanismo estándar para que
      // Google Imágenes las descubra: en la página viven dentro de un
      // carrusel con carga diferida, así que un rastreador que no ejecute
      // JavaScript solo ve las primeras.
      images: PORTAFOLIO.flatMap((p) => fotosDe(p).map((f) => u(f.src))),
    },
    { url: u("/consultoria-cero"), lastModified: fecha("/consultoria-cero"), changeFrequency: "monthly", priority: 0.9 },
    { url: u("/auditoria-gratis"), lastModified: fecha("/auditoria-gratis"), changeFrequency: "monthly", priority: 0.7 },
    { url: u("/privacidad"), lastModified: fecha("/privacidad"), changeFrequency: "yearly", priority: 0.2 },
    { url: u("/terminos"), lastModified: fecha("/terminos"), changeFrequency: "yearly", priority: 0.2 },
    { url: u("/libro-de-reclamaciones"), lastModified: fecha("/libro-de-reclamaciones"), changeFrequency: "yearly", priority: 0.2 },
    { url: u("/contacto"), lastModified: fecha("/contacto"), changeFrequency: "yearly", priority: 0.6 },
    { url: u("/servicios"), lastModified: indiceDe(SERVICIOS_HIJOS), changeFrequency: "monthly", priority: 0.9 },
    { url: u("/sectores"), lastModified: indiceDe(SECTORS.map((s) => fecha(s.href))), changeFrequency: "monthly", priority: 0.8 },
    { url: u("/blog"), lastModified: indiceDe(BLOG_POSTS.map(fechaPost)), changeFrequency: "weekly", priority: 0.8 },
  ];

  // Las 5 categorías hub son indexables (copy y title propios): se incluyen con
  // prioridad intermedia — por debajo del pilar /servicios y por encima de nada,
  // ya que la canónica de cada keyword específica sigue siendo el servicio hijo.
  const servicios: MetadataRoute.Sitemap = SERVICE_CATEGORIES.flatMap((c) => [
    {
      url: u(`/servicios/${c.slug}`),
      lastModified: indiceDe(c.children.map((s) => fecha(s.href))),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...c.children.map((s) => ({
      url: u(s.href),
      lastModified: fecha(s.href),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]);

  // Páginas de cobertura por ciudad: copy propio por ciudad, indexables.
  const ciudades: MetadataRoute.Sitemap = allCiudadSlugs().map((slug) => ({
    url: u(ciudadHref(slug)),
    lastModified: fecha(ciudadHref(slug)),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Producción con envío a otra ciudad (/imprenta-en-ayacucho…): su fecha va en el propio contenido.
  const serviciosCiudad: MetadataRoute.Sitemap = SERVICIOS_CIUDAD.map((s) => ({
    url: u(`/${s.slug}`),
    lastModified: dia(s.actualizado),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const sectores: MetadataRoute.Sitemap = SECTORS.map((s) => ({
    url: u(s.href),
    lastModified: fecha(s.href),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogCategorias: MetadataRoute.Sitemap = BLOG_CATEGORIAS.map((c) => ({
    url: u(`/blog/${c.slug}`),
    lastModified: indiceDe(BLOG_POSTS.filter((p) => p.categoria === c.slug).map(fechaPost)),
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  const blogPosts: MetadataRoute.Sitemap = BLOG_POSTS.map((p) => {
    // La imagen del hero y las fotos propias que ilustran el artículo, para
    // que Google las indexe asociadas a él y no solo sueltas en /portafolio.
    const fotos = [...(p.imagen ? [u(p.imagen.src)] : []), ...p.secciones.flatMap((s) => (s.foto ? [u(s.foto.src)] : []))];
    return {
      url: u(`/blog/${p.categoria}/${p.slug}`),
      lastModified: fechaPost(p),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      ...(fotos.length ? { images: fotos } : {}),
    };
  });

  const casos: MetadataRoute.Sitemap = CASOS_DETALLE.map((c) => ({
    url: u(`/casos/${c.slug}`),
    lastModified: fecha(`/casos/${c.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    ...(c.imagenes?.length ? { images: c.imagenes.map((i) => u(i.src)) } : {}),
  }));

  // Solo la ficha del autor: las otras 6 llevan noindex (decisión 11 de la auditoría).
  const equipo: MetadataRoute.Sitemap = EQUIPO.filter((t) => t.slug === "abraham").map((t) => ({
    url: u(`/equipo/${t.slug}`),
    lastModified: fecha(`/equipo/${t.slug}`),
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));

  return [...root, ...servicios, ...sectores, ...ciudades, ...serviciosCiudad, ...casos, ...blogCategorias, ...blogPosts, ...equipo];
}
