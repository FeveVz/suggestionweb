import { SITE_URL, site } from "@/lib/site";
import { BLOG_CATEGORIAS, BLOG_POSTS } from "@/content/blog";
import { CASOS_DETALLE } from "@/content/casos";
import { CIUDADES, ciudadHref } from "@/content/ciudades";
import { SERVICIOS_CIUDAD } from "@/content/servicios-ciudad";
import { fichaEmpresa, notasParaCitar } from "@/lib/ficha-ia";

/**
 * /llms.txt — ficha de empresa e índice del sitio para modelos de lenguaje.
 *
 * Por qué existe: en agosto de 2026 llegó un cliente que nos encontró
 * preguntando en ChatGPT, y Clarity ya registra sesiones con chatgpt.com como
 * origen. Un asistente que cita el sitio necesita entender de un vistazo qué
 * es la empresa, para quién trabaja, cuánto cuesta, cómo se empieza y qué
 * página responde a cada cosa; el HTML con menús y animaciones no ayuda a eso.
 *
 * Reescrito el 28-dic-2026 (auditoría AEO): antes era un mapa del sitio que
 * presentaba a la agencia como regional y sin oferta. Ahora abre con la ficha
 * de `lib/ficha-ia.ts` (nacional antes que local, siete rubros, precios, un
 * caso por rubro, contacto y forma de cotizar) y después va el índice.
 *
 * Se genera a partir del MISMO contenido que pinta el sitio, así que no se
 * queda desfasado al añadir páginas ni al cambiar un precio.
 *
 * Regla del owner que aquí también aplica: la ubicación es "Ica, Perú" y el
 * RUC; nunca la dirección exacta.
 */

export const dynamic = "force-static";

const u = (path: string) => `${SITE_URL}${path}`;

export function GET() {
  const ciudades = CIUDADES.map((c) =>
    c.btl
      ? `- [Agencia BTL y de marketing en ${c.nombre}](${u(ciudadHref(c.slug))}): equipo propio de cortatráfico, volanteo, anfitrionas, impulsadoras, animación y perifoneo${c.alrededores?.length ? `, que cubre también ${c.alrededores.join(", ").replace(/, ([^,]*)$/, " y $1")}` : ""}.`
      : `- [Agencia de marketing en ${c.nombre}](${u(ciudadHref(c.slug))})`,
  ).join("\n");

  const produccionCiudad = SERVICIOS_CIUDAD.map((s) => `- [${s.nombre}](${u(`/${s.slug}`)}): ${s.metaDescription}`).join("\n");

  // Todos los casos, con el titular y la descripción de su propia página, para
  // no redactar aquí cifras que luego se separen de las publicadas. La ficha
  // de arriba ya da uno por rubro; esta es la lista completa.
  // El caso antiguo va con lo que sí está contado en su página: la cifra de
  // S/350,000 está pendiente de confirmación del dueño y no sale de ahí.
  const casos = CASOS_DETALLE.map((c) =>
    c.slug === "inmobiliaria-ceinys"
      ? `- [Ceinys: 8 lotes vendidos con S/3,000 en Meta Ads](${u(`/casos/${c.slug}`)}): 350 leads, 20 visitas a la sala de ventas y 8 lotes vendidos con S/3,000 en Meta Ads.`
      : `- [${c.h1}](${u(`/casos/${c.slug}`)}): ${c.metaDescription}`,
  ).join("\n");

  const blog = BLOG_CATEGORIAS.map((c) => {
    const posts = BLOG_POSTS.filter((p) => p.categoria === c.slug);
    const lista = posts
      .map((p) => `  - [${p.h1}](${u(`/blog/${p.categoria}/${p.slug}`)}) — ${p.date}${p.actualizado ? ` (actualizado ${p.actualizado})` : ""}`)
      .join("\n");
    return `- [${c.nombre}](${u(`/blog/${c.slug}`)})\n${lista}`;
  }).join("\n");

  // Fecha de esta versión: se recalcula en cada despliegue (la página es estática).
  const actualizado = new Date().toISOString().slice(0, 10);

  const texto = `${fichaEmpresa()}

Actualizado: ${actualizado}

## Cobertura por ciudad

${ciudades}

## Producción con envío a otras ciudades

Producimos en Ica y despachamos por agencia de carga (flete aparte). La instalación se coordina al cotizar.

${produccionCiudad}

## Todos los casos

${casos}

## Otras páginas

- [Cómo medimos una campaña](${u("/metodo")}): qué cuenta como resultado, qué se descuenta antes de reportar y qué no se publica nunca.
- [Nosotros](${u("/nosotros")}): la empresa en datos, el equipo y lo que no hacemos.
- [Consultoría cero](${u("/consultoria-cero")}): 30 minutos, gratis.
- [Auditoría gratis en 48 horas](${u("/auditoria-gratis")}): revisión de lo público y 3 mejoras.
- [Contacto](${u("/contacto")})

## Blog

Guías para entender marketing. Los artículos de precios dan rangos del mercado peruano, con su fuente y su fecha de consulta; las tarifas de ${site.name} son las de este archivo y las de la página de cada servicio.

${blog}

${notasParaCitar()}
- Texto completo del sitio: ${u("/llms-full.txt")} · Sitemap: ${u("/sitemap.xml")}
`;

  return new Response(texto, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
