import { SITE_URL, site } from "@/lib/site";
import type { Faq, Seccion } from "@/content/types";
import { soloServicios } from "@/content/servicios";
import { SECTORES } from "@/content/sectores";
import { CIUDADES, ciudadHref } from "@/content/ciudades";
import { SERVICIOS_CIUDAD } from "@/content/servicios-ciudad";
import { CASOS_DETALLE } from "@/content/casos";
import { BLOG_POSTS } from "@/content/blog";
import { getPrecios } from "@/content/precios";
import { fichaEmpresa, notasParaCitar, periodoTexto } from "@/lib/ficha-ia";

/**
 * /llms-full.txt — el texto del sitio para modelos de lenguaje (auditoría
 * AEO-13), complemento de /llms.txt, que es la ficha y el índice.
 *
 * Rehecho el 28-dic-2026 (auditoría AEO):
 * - Abre con la misma ficha de empresa que /llms.txt (contacto, precios, cómo
 *   se empieza). Antes no traía ni un correo ni un enlace a WhatsApp.
 * - Casos antes que servicios: es lo que conviene que una máquina cite con su
 *   cifra y su fecha, y estaba en la línea 3,245.
 * - Con los planes y precios de cada servicio. Antes se quitaba todo texto con
 *   un importe y quedaban frases rotas («Los planes son la gestión» sin planes).
 *   Publicar los precios aquí quedó preparado en la copia de prueba; lo
 *   confirma el dueño al verlo.
 * - Con el «En corto» de cada página, justo bajo su título.
 * - Tablas en Markdown válido (sin línea en blanco entre filas).
 * - El blog va resumido: título, fecha, entradilla, «En corto» y preguntas.
 *   Entero ocupaba el 65 % de un archivo de 700 KB que ningún lector procesa
 *   completo; el artículo completo está en su URL.
 *
 * Sale del MISMO contenido que pinta el sitio, así que hereda sus
 * salvaguardas (casos con sus fórmulas y fechas de corte; ubicación solo
 * «Ica, Perú» y el RUC).
 */
export const dynamic = "force-static";

const u = (path: string) => `${SITE_URL}${path}`;

function tabla(t: NonNullable<Seccion["tabla"]>): string {
  const filas = [
    `| ${t.cabeceras.join(" | ")} |`,
    `| ${t.cabeceras.map(() => "---").join(" | ")} |`,
    ...t.filas.map((f) => `| ${f.join(" | ")} |`),
  ].join("\n");
  return t.nota ? `${filas}\n\n${t.nota}` : filas;
}

function secciones(lista: Seccion[] | undefined): string {
  if (!lista?.length) return "";
  return lista
    .map((s) => {
      const partes = [`### ${s.h2}`];
      if (s.parrafo) partes.push(s.parrafo);
      for (const sub of s.sub ?? []) partes.push(`**${sub.h3}.** ${sub.texto}`);
      const lista2 = [
        ...(s.bullets ?? []).map((b) => `- ${b.titulo ? `**${b.titulo}.** ` : ""}${b.texto}`),
        ...(s.pasos ?? []).map((p) => `- **${p.titulo}.** ${p.texto}`),
      ];
      if (lista2.length) partes.push(lista2.join("\n"));
      if (s.tabla) partes.push(tabla(s.tabla));
      if (s.grafico) {
        partes.push(
          [
            ...(s.grafico.titulo ? [`${s.grafico.titulo}:`] : []),
            ...s.grafico.barras.map((b) => `- ${b.etiqueta}: ${b.texto}${b.nota ? ` (${b.nota})` : ""}`),
            ...(s.grafico.pie ? [s.grafico.pie] : []),
          ].join("\n"),
        );
      }
      if (s.dato) partes.push(`${s.dato.cifra} ${s.dato.texto}${s.dato.fuente ? ` (Fuente: ${s.dato.fuente})` : ""}`);
      if (s.nota) partes.push(`${s.nota.titulo ? `${s.nota.titulo}: ` : ""}${s.nota.texto}`);
      return partes.join("\n\n");
    })
    .join("\n\n");
}

function preguntas(faq: Faq[] | undefined): string {
  if (!faq?.length) return "";
  return "### Preguntas frecuentes\n\n" + faq.map((f) => `**${f.q}**\n${f.a}`).join("\n\n");
}

const enCorto = (lineas: string[] | undefined) =>
  lineas?.length ? "En corto:\n" + lineas.map((x) => `- ${x}`).join("\n") : "";

function planes(slug: string): string {
  const lista = getPrecios(slug);
  if (!lista?.length) return "";
  return (
    "### Planes y precios (más IGV)\n\n" +
    lista.map((p) => `- **${p.nombre}: ${p.precio} ${periodoTexto(p.periodo)}.** ${p.incluye.join("; ")}.`).join("\n")
  );
}

const bloque = (titulo: string, url: string, ...partes: string[]) =>
  [`## ${titulo}`, `URL: ${url}`, ...partes.filter(Boolean)].join("\n\n");

export function GET() {
  const casos = CASOS_DETALLE.map((c) =>
    bloque(
      c.h1,
      u(`/casos/${c.slug}`),
      c.resumen,
      c.stats.map((x) => `- ${x.valor}: ${x.label}`).join("\n"),
      `### El reto\n\n${c.reto}`,
      "### Qué hicimos\n\n" + c.solucion.map((x) => `- **${x.titulo}.** ${x.texto}`).join("\n"),
      secciones(c.secciones),
      preguntas(c.faq),
    ),
  );
  const servicios = soloServicios()
    .filter((s) => !s.noindex)
    .map((s) =>
      bloque(s.nombre, u(`/servicios/${s.slug}`), s.hero, enCorto(s.enCorto), secciones(s.secciones), planes(s.slug), preguntas(s.faq)),
    );
  const sectores = SECTORES.map((s) => bloque(s.nombre, u(`/${s.slug}`), s.hero, enCorto(s.enCorto), secciones(s.secciones), preguntas(s.faq)));
  const ciudades = CIUDADES.map((c) =>
    bloque(c.h1, u(ciudadHref(c.slug)), c.hero, enCorto(c.enCorto), c.cobertura, secciones(c.secciones), preguntas(c.faq)),
  );
  const produccionCiudad = SERVICIOS_CIUDAD.map((p) =>
    bloque(p.h1, u(`/${p.slug}`), p.hero, enCorto(p.enCorto), secciones(p.secciones), preguntas(p.faq)),
  );
  const blog = BLOG_POSTS.map((p) =>
    bloque(p.h1, u(`/blog/${p.categoria}/${p.slug}`), `Actualizado: ${p.actualizado ?? p.date}`, p.excerpt, enCorto(p.enCorto), preguntas(p.faq)),
  );

  const contacto = `Contacto: WhatsApp ${site.phoneDisplay} (https://wa.me/${site.whatsappNumber}) · ${site.email} · Consultoría cero, 30 minutos gratis: ${u("/consultoria-cero")}`;

  const texto = `${fichaEmpresa()}

Este archivo trae el texto de las páginas del sitio. El índice está en ${u("/llms.txt")}.

${notasParaCitar()}

# Casos

${casos.join("\n\n")}

${contacto}

# Servicios

${servicios.join("\n\n")}

${contacto}

# Sectores

${sectores.join("\n\n")}

# Ciudades

${ciudades.join("\n\n")}

# Producción con envío a otras ciudades

${produccionCiudad.join("\n\n")}

${contacto}

# Blog (resumen de cada artículo; el texto completo está en su URL)

${blog.join("\n\n")}

${contacto}
`;
  return new Response(texto, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
