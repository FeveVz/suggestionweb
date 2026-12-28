import type { Metadata } from "next";
import { ArrowRight, Phone } from "lucide-react";
import { Section, Btn, Label } from "@/components/brand/parts";
import SectionHeading from "@/components/SectionHeading";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { site, whatsappLink, absoluteUrl, ORG_ID, aniosActivos } from "@/lib/site";
import { CTA_HABLAR, MSG_HABLAR } from "@/lib/cta";
import Secciones from "@/components/Secciones";
import Faq from "@/components/Faq";
import type { Seccion, Faq as FaqItem } from "@/content/types";
import { EQUIPO } from "@/content/equipo";
import { SECTORS } from "@/content/navegacion";

export const metadata: Metadata = buildMetadata({
  // Nacional (28-dic-2026): la página que dice quiénes somos no define a la
  // agencia por la ciudad. No aparece en Search Console para búsquedas con
  // «Ica» (1 sep–26 dic), así que no se pierde posición. Que el equipo está en
  // Ica se sigue diciendo, como hecho.
  title: "Nosotros | Agencia de Marketing en Perú | Suggestion",
  description:
    "Somos Suggestion, agencia de marketing del Perú con equipo en Ica. Medimos el trabajo en ventas, con una estrategia propia por sector. Conoce cómo trabajamos.",
  path: "/nosotros",
  ogImage: "/assets/og2/nosotros.png",
});

/**
 * Cuerpo editorial de /nosotros. La pagina tenia 428 palabras: metodo, valores
 * y equipo, todo correcto pero sin responder lo que alguien se pregunta antes
 * de contratar. Esto lo responde.
 */
const SECCIONES: Seccion[] = [
  {
    h2: "Qué somos, en datos",
    parrafo:
      `Somos una agencia de marketing de performance con base en Ica y clientes en todo el Perú. Medimos el trabajo en leads, citas y cierres, y el reporte del mes trae esos números aunque no favorezcan. Abrimos en ${site.fundacion} y llevamos ${aniosActivos()} años haciéndolo; en ese tiempo han pasado por aquí más de cincuenta marcas de sectores muy distintos.`,
    tabla: {
      cabeceras: ["", ""],
      filas: [
        ["Dónde estamos", "Ica, Perú · operamos en todo el país"],
        ["Desde cuándo", `${site.fundacion} · ${aniosActivos()} años trabajando marcas de Ica y del Perú`],
        ["Marcas atendidas", "Más de 50"],
        ["Sectores con estrategia propia", `${SECTORS.length}, cada uno con su método`],
        ["Inmobiliario", "24 marcas inmobiliarias para las que hemos trabajado"],
        ["Automotriz", "19 marcas de vehículos atendidas, de livianos a línea amarilla"],
        ["Equipo", `${EQUIPO.length} personas, cada una con nombre, rol y página propia en esta web`],
      ],
      nota: "Somos Agencia de Marketing Suggestion S.A.C. Los datos formales están en el pie de página.",
    },
  },
  {
    h2: "Digital y calle, bajo un mismo techo",
    parrafo:
      "En buena parte del Perú, y en Ica lo vemos a diario, la compra rara vez ocurre entera en la pantalla: alguien ve un anuncio, pregunta por WhatsApp, pasa por el local y decide delante del producto. Cuando la campaña la lleva una empresa y el material del punto de venta otra, el cliente nota la costura, y esa incoherencia se paga en ventas. Aquí las dos capas salen del mismo equipo.",
  },
  {
    h2: "Cómo empezamos con un cliente nuevo",
    pasos: [
      { titulo: "Miramos tu proceso comercial, no solo tu marketing", texto: "de dónde llegan hoy tus clientes, cuánto te cuestan y dónde se pierden. Casi siempre hay más ventas escondidas en las fugas que en un canal nuevo." },
      { titulo: "Montamos la medición antes que la campaña", texto: "si no está claro qué cuenta como lead y cómo se registra, cualquier resultado posterior es una opinión." },
      { titulo: "Arrancamos con presupuesto de aprendizaje", texto: "no con el total. Las plataformas necesitan volumen para optimizar, y cambiar todo cada dos días reinicia ese aprendizaje y encarece el resultado." },
      { titulo: "Decidimos con datos", texto: "se queda el mensaje que trae contactos que cierran, aunque no sea el que más nos gusta." },
      { titulo: "Reportamos con los números como son", texto: "costo por lead, por cita y por venta. También los meses en que no salen." },
    ],
  },
  {
    h2: "Lo que no vamos a hacer",
    bullets: [
      { titulo: "No prometemos el puesto número uno", texto: "nadie controla a la competencia ni el algoritmo. Prometemos medir y decirte dónde estás." },
      { titulo: "No compramos seguidores ni reseñas", texto: "las plataformas lo detectan, y el daño a una ficha dura mucho más que el beneficio." },
      { titulo: "No reportamos alcance como si fuera venta", texto: "lo que cuenta son las citas y los cierres." },
      { titulo: "No vendemos una campaña cuando el problema es otro", texto: "si al revisar tu caso vemos que la causa es el precio, el producto o la capacidad de atención, lo decimos." },
    ],
    nota: {
      titulo: "Qué necesitamos de tu lado",
      texto: "Alguien que responda los mensajes el mismo día, claridad en precios y condiciones para que quien atiende no tenga que consultar cada duda, y acceso a tus números reales de venta. Sin eso, buena parte de la inversión se pierde.",
    },
  },
];

const FAQ_NOSOTROS: FaqItem[] = [
  {
    q: "¿Importa que el equipo esté en Ica y no en Lima?",
    a: "Para la parte digital la ubicación da igual: trabajamos con marcas de todo el país. Para lo físico sí importa. Producimos en la región, así que una gigantografía o una activación en Ica no dependen de coordinar a distancia, y conocemos este mercado de cerca: cómo se mueve la temporada, qué sectores mandan y cómo compra la gente aquí.",
  },
  {
    q: "¿Con qué tamaño de empresa trabajan?",
    a: "Desde un consultorio o una bodega familiar hasta concesionarios y agroexportadoras. Lo que importa es que haya alguien que atienda lo que la campaña genere: un negocio pequeño con respuesta rápida rinde más que uno grande donde los mensajes esperan tres días.",
  },
  {
    q: "¿Cuánto tardan en verse resultados?",
    a: "Depende de lo que vendas. En servicios de decisión rápida, los primeros contactos llegan en días. En inmobiliario, automotriz o agroexportación el ciclo se mide en semanas o campañas, y juzgar por las ventas de la primera quincena lleva a apagar algo que estaba funcionando. Lo que sí se puede leer pronto es el costo por lead y qué porcentaje avanza de etapa.",
  },
  {
    q: "¿Quién lleva mi cuenta?",
    a: "Un equipo pequeño y con nombre: las siete personas que trabajamos aquí están en esta misma página, con su rol y su especialidad. No hay una capa de gestores entre tú y quien hace el trabajo.",
  },
  {
    q: "¿Qué pasa si quiero dejarlo?",
    a: "Lo que hemos construido es tuyo: dominio, web, accesos, cuentas publicitarias y base de datos. Pídelo a cualquier proveedor antes de firmar.",
  },
  {
    q: "¿Trabajan con competidores directos?",
    a: "No en la misma categoría y la misma zona: la estrategia de uno se construye mirando lo que hace el otro.",
  },
];

const METODO = [
  ["Leemos", "Revisamos tu mercado y tu proceso de venta para ver dónde se pierden clientes."],
  ["Moldeamos", "Diseñamos la oferta, el mensaje y el embudo."],
  ["Convertimos", "Activamos campañas y agendamos citas, hasta el cierre."],
  ["Medimos", "Reportamos CPL, ROAS y cierres con transparencia. Iteramos sobre lo que mueve la venta."],
];

const POR_QUE = [
  ["Medimos ventas", "Leads, citas y cierres, mes a mes."],
  ["Estrategia por sector", "Una inmobiliaria no se vende como un restaurante."],
  ["Alcance nacional, equipo en Ica", "Llevamos campañas para empresas de todo el Perú. El equipo trabaja desde Ica."],
  ["Números a la vista", "Ves cada etapa, del anuncio a la venta."],
];

const VALORES = [
  ["Humanidad", "Detrás de cada negocio hay personas, y así las tratamos."],
  ["Transparencia", "Propuestas y reportes claros, sin letra pequeña."],
  ["Autenticidad", "Mostramos cada marca como es, con contenido real."],
  ["Empatía", "Entendemos tu negocio antes de proponer."],
  ["Adaptabilidad", "Nos ajustamos a los tiempos de tu mercado."],
];

// Única fuente de verdad del equipo (fotos incluidas): content/equipo.ts

export default function Nosotros() {
  const aboutSchema = webPageSchema({
    tipo: "AboutPage",
    url: "/nosotros",
    name: "Nosotros | Suggestion",
    about: ORG_ID,
    mainEntity: ORG_ID,
  });
  return (
    <>
      <JsonLd data={aboutSchema} />

      {/* HERO */}
      <section style={{ background: "var(--white)" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "clamp(1.25rem,3vw,2rem) var(--gutter) clamp(2.5rem,5vw,4rem)" }}>
          <Breadcrumbs items={[{ name: "Inicio", href: "/" }, { name: "Nosotros", href: "/nosotros" }]} />
          <div style={{ marginTop: "clamp(1.5rem,3vw,2.5rem)", maxWidth: 760 }}>
            <Label dot>Nosotros</Label>
            <h1 className="hk-enter-2" style={{ font: "var(--fw-bold) var(--fs-4xl)/1.04 var(--font-display)", letterSpacing: "var(--tracking-tight)", color: "var(--text-strong)", margin: "16px 0 0", maxWidth: "16ch" }}>
              Agencia de marketing que mide hasta la venta
            </h1>
            <p className="hk-enter-3" style={{ font: "var(--fw-light) var(--fs-md)/1.62 var(--font-body)", color: "var(--text-body)", margin: "22px 0 0", maxWidth: "54ch" }}>
              Convertimos la atención de tu mercado en ventas, de la estrategia al cierre, y te mostramos los números.
            </p>
            <div className="hk-enter-4" style={{ display: "flex", gap: 14, marginTop: 30, flexWrap: "wrap" }}>
              <Btn as="a" href={whatsappLink(MSG_HABLAR)} target="_blank" rel="noopener noreferrer" size="lg">{CTA_HABLAR} <ArrowRight size={18} /></Btn>
              <Btn as="a" href="/casos" variant="secondary" size="lg">Ver casos</Btn>
              <Btn as="a" href="/portafolio" variant="secondary" size="lg">Ver el portafolio</Btn>
            </div>
          </div>
        </div>
      </section>

      {/* MÉTODO */}
      <Section tone="dark">
        <SectionHeading level={2} kicker="Nuestro método" tone="dark" maxWidth="20ch" style={{ marginBottom: 40 }}>
          Un método claro, del primer clic al cierre.
        </SectionHeading>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--space-4)" }}>
          {METODO.map(([t, d], i) => (
            <div key={t} style={{ padding: "var(--space-6)", border: "1px solid var(--border-on-inverse)", borderRadius: "var(--radius-md)" }}>
              <span style={{ font: "var(--fw-bold) var(--fs-lg)/1 var(--font-accent)", color: "var(--cyan-text)" }}>0{i + 1}</span>
              <h3 style={{ font: "var(--fw-medium) var(--fs-lg)/1.2 var(--font-display)", color: "var(--white)", marginTop: 14 }}>{t}</h3>
              <p style={{ font: "var(--fw-light) var(--fs-sm)/1.55 var(--font-body)", color: "var(--text-on-inverse-mut)", marginTop: 8 }}>{d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* POR QUÉ */}
      <Section tone="light">
        <SectionHeading level={2} kicker="Por qué Suggestion" maxWidth="22ch" style={{ marginBottom: 40 }}>
          Lo que nos hace distintos.
        </SectionHeading>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--space-4)" }}>
          {POR_QUE.map(([t, d], i) => (
            <div key={t} className="hk-lift" style={{ display: "flex", gap: 18, padding: "var(--space-6)", background: "var(--white)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)" }}>
              <span style={{ font: "var(--fw-bold) var(--fs-lg)/1 var(--font-accent)", color: "var(--cyan-text)" }}>0{i + 1}</span>
              <div>
                <h3 style={{ font: "var(--fw-medium) var(--fs-lg)/1.2 var(--font-display)", color: "var(--text-strong)" }}>{t}</h3>
                <p style={{ font: "var(--fw-light) var(--fs-sm)/1.55 var(--font-body)", color: "var(--text-muted)", marginTop: 6 }}>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CUERPO EDITORIAL: qué somos, cómo trabajamos y qué no hacemos */}
      <Section tone="light">
        <div style={{ maxWidth: 880 }}>
          <Secciones secciones={SECCIONES} />
        </div>
      </Section>

      {/* PREGUNTAS */}
      <Section tone="light" style={{ background: "var(--surface-raised)" }}>
        <div style={{ maxWidth: 880 }}>
          <SectionHeading level={2} kicker="Preguntas" maxWidth="24ch" style={{ marginBottom: 28 }}>
            Lo que suelen preguntarnos antes de empezar.
          </SectionHeading>
          <Faq items={FAQ_NOSOTROS} />
        </div>
      </Section>

      {/* VALORES */}
      <Section tone="light" style={{ background: "var(--surface-raised)" }}>
        <SectionHeading level={2} kicker="Nuestros valores" maxWidth="24ch" style={{ marginBottom: 40 }}>
          Cinco principios que no negociamos.
        </SectionHeading>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "var(--space-4)" }}>
          {VALORES.map(([t, d], i) => (
            <div key={t} style={{ padding: "var(--space-6)", background: "var(--white)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)" }}>
              <span style={{ font: "var(--fw-bold) var(--fs-micro)/1 var(--font-accent)", letterSpacing: "var(--tracking-label)", color: "var(--cyan-text-sm)" }}>0{i + 1}</span>
              <h3 style={{ font: "var(--fw-medium) var(--fs-lg)/1.2 var(--font-display)", color: "var(--text-strong)", margin: "12px 0 8px" }}>{t}</h3>
              <p style={{ font: "var(--fw-light) var(--fs-sm)/1.55 var(--font-body)", color: "var(--text-muted)" }}>{d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* EQUIPO */}
      <Section tone="light">
        <div style={{ maxWidth: 760, marginBottom: 40 }}>
          <SectionHeading level={2} kicker="Nuestro equipo" maxWidth="20ch" style={{ marginBottom: 18 }}>
            Las personas detrás de Suggestion.
          </SectionHeading>
          <p style={{ font: "var(--fw-light) var(--fs-md)/1.62 var(--font-body)", color: "var(--text-body)" }}>
            Estrategia, performance, creatividad y producción en un mismo equipo, sin pasarle el trabajo a terceros.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "var(--space-4)" }}>
          {EQUIPO.map((m) => (
            <a key={m.slug} href={`/equipo/${m.slug}`} className="hk-lift" data-tono="claro" style={{ display: "flex", gap: 18, alignItems: "center", padding: "var(--space-6)", background: "var(--white)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", textDecoration: "none" }}>
              <span aria-hidden style={{ width: 60, height: 60, flexShrink: 0, borderRadius: "50%", padding: 2.5, background: "linear-gradient(135deg, var(--orange), var(--cyan))", display: "grid" }}>
                {m.foto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.foto} alt="" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                ) : (
                  <span style={{ width: "100%", height: "100%", borderRadius: "50%", background: "var(--black)", color: "var(--white)", display: "grid", placeItems: "center", font: "var(--fw-bold) var(--fs-md)/1 var(--font-display)", letterSpacing: "0.03em" }}>{m.iniciales}</span>
                )}
              </span>
              <div>
                <h3 style={{ font: "var(--fw-medium) var(--fs-lg)/1.2 var(--font-display)", color: "var(--text-strong)" }}>{m.nombre}</h3>
                <span style={{ display: "block", font: "var(--fw-bold) var(--fs-micro)/1.2 var(--font-accent)", textTransform: "uppercase", letterSpacing: "var(--tracking-label)", color: "var(--cyan-text-sm)", marginTop: 6 }}>{m.rol}</span>
                <p style={{ font: "var(--fw-light) var(--fs-sm)/1.5 var(--font-body)", color: "var(--text-muted)", marginTop: 8 }}>{m.bio}</p>
              </div>
            </a>
          ))}
        </div>
      </Section>

      {/* CIERRE */}
      <section style={{ background: "var(--black)", color: "var(--white)", borderTop: "1px solid var(--hairline-inverse)" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--section-y) var(--gutter)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24 }}>
          <SectionHeading level={2} tone="dark" maxWidth="16ch">Trabajemos juntos.</SectionHeading>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <Btn as="a" href={whatsappLink(MSG_HABLAR)} target="_blank" rel="noopener noreferrer" variant="onDark" size="lg">{CTA_HABLAR} <ArrowRight size={18} /></Btn>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 10, font: "var(--fw-light) var(--fs-sm) var(--font-body)", color: "var(--white)" }}>
              <Phone size={16} style={{ color: "var(--cyan)" }} /> {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
