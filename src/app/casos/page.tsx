import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { Section, Btn, Blot, Label } from "@/components/brand/parts";
import SectionHeading from "@/components/SectionHeading";
import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { PORTAFOLIO } from "@/content/portafolio";
import CountUp from "@/components/CountUp";
import Grafico from "@/components/Grafico";
import { fotoPortafolio } from "@/content/portafolio-fotos";
import { getCaso, CASOS_DETALLE } from "@/content/casos";
import JsonLd from "@/components/JsonLd";
import { collectionPageSchema } from "@/lib/schema";

// El gráfico de las tres cifras sale del caso de septiembre: una sola fuente,
// para que /casos no se desalinee de la ficha del caso (auditoría CON-01).
const GRAFICO_SEP = getCaso("ceinys-septiembre-2026")?.secciones?.find((s) => s.grafico)?.grafico;

export const metadata: Metadata = buildMetadata({
  // Sin «en Ica»: esta página no depende del lugar ni aparece en Search
  // Console para búsquedas con «Ica» (1 sep–26 dic 2026). Regla del dueño del
  // 27-dic-2026: lo que no depende del lugar es nacional.
  title: "Casos de Éxito de Marketing en Perú | Suggestion",
  description:
    // Sin cifras de un caso suelto: en 155 caracteres no cabe la etiqueta ni la
    // fecha de corte de cada una (docs-fuente/21). Tampoco la de «S/350K en
    // ventas», que está pendiente de confirmación del dueño.
    "Lotes, autos, reservas y contratos: casos de marketing contados en ventas cerradas, no en clics, con lo que se midió en cada uno.",
  path: "/casos",
  ogImage: "/assets/og2/casos.png",
});

// Cada tarjeta lleva su período. Son campañas distintas, medidas con criterios
// distintos, y la fecha evita que dos casos del mismo cliente se lean como una
// progresión. Por eso tampoco van seguidos en la lista.
const CASOS: {
  tag: string;
  href: string;
  title: string;
  periodo?: string;
  metric: string;
  metricLocale?: string;
  note: string;
  quote: string;
  author: string;
  shape: number;
  /**
   * Foto del caso. Hoteles Señor de Luren no tiene una propia y se queda sin
   * ella a propósito: antes que un banco de imágenes, la mancha de marca.
   */
  img?: string;
  alt?: string;
  /** Medidas reales del archivo: next/image las necesita para servir tamaños adaptados. */
  w?: number;
  h?: number;
}[] = [
  {
    tag: "Inmobiliario",
    href: "/casos/ceinys-septiembre-2026",
    title: "Grupo Inmobiliario Ceinys",
    periodo: "Campaña de septiembre · del 26 de agosto al 29 de septiembre de 2026",
    metric: "18",
    note: "lotes cerrados por leads que entraron durante el período de pauta, con S/4,149.21 en Meta Ads: S/230.51 de publicidad por lote. Resultado medido al 29 de septiembre de 2026.",
    quote: "",
    author: "",
    shape: 1,
    img: "/assets/casos/ceinys-campana-1.webp",
    w: 1000,
    h: 1250,
    alt: "Creatividad de la campaña de lotes de Grupo Inmobiliario Ceinys en Meta Ads",
  },
  {
    tag: "Inmobiliario",
    href: "/casos/ceinys-agosto-2026",
    title: "Grupo Inmobiliario Ceinys",
    periodo: "Campa\u00f1a de agosto \u00b7 del 1 al 20 de agosto de 2026",
    metric: "14",
    // Agosto no se cuenta igual que septiembre: aquí la cifra son los lotes
    // atribuidos a campañas pagadas del período (14 de 17), como dice su página.
    note: "lotes cerrados por campañas pagadas del período, con S/3,152.43 en Meta Ads: S/225.17 de publicidad por lote. Resultado medido al 20 de agosto de 2026.",
    quote: "",
    author: "",
    shape: 3,
    // La pieza del per\u00edodo, no un render gen\u00e9rico. El brief es del 7 de agosto,
    // el spot del 12 y este est\u00e1tico del 20, la misma fecha de corte del
    // reporte. No lleva nombre de proyecto, ni precio, ni dato del reporte.
    img: "/assets/casos/ceinys-agosto-creatividad.webp",
    w: 1000,
    h: 1000,
    alt: "Pieza de la campa\u00f1a de agosto de 2026 de Grupo Inmobiliario Ceinys: lote propio con financiamiento directo, sin evaluaci\u00f3n crediticia y con t\u00edtulo de propiedad",
  },
  {
    tag: "Consumo",
    href: "/casos/granjas-bonanza",
    title: "Granjas Bonanza",
    metric: "15",
    note: "contratos cerrados con S/2,500 en campañas de demanda directa.",
    quote: "Suggestion convierte el presupuesto en clientes reales, no en promesas.",
    author: "Jorge Saykon, Gerente General",
    shape: 5,
    img: "/assets/casos/bonanza-granja.webp",
    w: 720,
    h: 450,
    alt: "Galpón de Granjas Bonanza en operación, en Ica",
  },
  {
    tag: "Turismo",
    href: "/casos/hoteles-senor-de-luren",
    title: "Hoteles Señor de Luren",
    metric: "75",
    note: "reservas generadas en una sola campaña, dentro y fuera de temporada.",
    quote: "En una sola campaña generamos 75 reservas. Los resultados hablan por sí solos.",
    author: "Roberto, Gerente General",
    shape: 6,
  },
  {
    tag: "Automotriz",
    href: "/casos/autoniza-eventos",
    title: "Autoniza",
    periodo: "Eventos del 22 de mayo y el 25 de junio de 2026",
    metric: "8",
    note: "autos vendidos en 2 eventos con convocatoria segmentada, activación y cierre en piso.",
    quote: "",
    author: "",
    shape: 2,
    // La foto anterior era de una activación en la Plaza de Armas, no de los
    // dos eventos que mide este caso. Esta sí: es del 22 de mayo.
    img: fotoPortafolio("relanzamiento-mitsubishi-autoniza", 15),
    w: 1173,
    h: 880,
    alt: "Cliente y asesores junto a una unidad Mitsubishi durante el evento de Autoniza en Ica",
  },
  {
    tag: "Inmobiliario",
    href: "/casos/inmobiliaria-ceinys",
    title: "Grupo Inmobiliario Ceinys",
    periodo: "Caso publicado en julio de 2026",
    // FALTA DATO DEL DUEÑO: confirmar la cifra de «S/350,000 en ventas» de este
    // caso. Mientras tanto la tarjeta del índice muestra lo que sí está contado
    // en la página del caso (8 lotes, 350 leads, 20 visitas, S/3,000).
    metric: "8",
    note: "lotes vendidos con S/3,000 en Meta Ads: 350 leads y 20 visitas a la sala de ventas.",
    quote: "Con S/3,000 en Meta Ads captamos 350 leads, concretamos 20 visitas y vendimos 8 lotes. La inversión se pagó sola.",
    author: "Rosario, Jefa de Ventas",
    shape: 1,
    // El render no enseña nada de la campaña; este caso va de captar leads por
    // WhatsApp y vender 8 lotes, y esta es la pieza que lo hizo.
    img: "/assets/casos/ceinys-campana-2.webp",
    w: 1000,
    h: 1332,
    alt: "Anuncio del bono por WhatsApp de Ceinys, la pieza que captaba los leads de la campaña",
  },
];

const GALERIA = [
  { src: "/assets/casos/ceinys-campana-1.webp", alt: "Campaña de lotes de Grupo Inmobiliario Ceinys en Meta Ads", cap: "Ceinys — campaña de lotes (Meta Ads)" },
  { src: "/assets/casos/ceinys-campana-2.webp", alt: "Campaña de bono por WhatsApp de Ceinys", cap: "Ceinys — bono de cierre por WhatsApp" },
  { src: "/assets/casos/ceinys-render.webp", alt: "Render del proyecto inmobiliario de Ceinys", cap: "Ceinys — render del proyecto" },
  // El dueño pidió el 28-dic-2026 no quitar material de clientes de la web:
  // esta pieza se queda. FALTA DATO DEL DUEÑO: lleva el logo y el nombre de un
  // proyecto del cliente y las reglas del caso (docs-fuente/21) dicen que los
  // nombres de proyecto no se publican; decidir si se queda o se cambia.
  { src: "/assets/casos/ceinys-campana-3.webp", alt: "Pieza de campaña de lotes de Grupo Inmobiliario Ceinys", cap: "Ceinys — campaña de lotes" },
  // Aquí estaba una creatividad de Pacífico Motors, que no corresponde a
  // ninguno de los casos de esta página. La sección dice “las piezas que
  // hicieron el resultado”, así que solo entran piezas de esos resultados.
  { src: fotoPortafolio("relanzamiento-mitsubishi-autoniza", 4), alt: "Fachada de la tienda Mitsubishi FUSO de Autoniza iluminada durante el relanzamiento", cap: "Autoniza — el relanzamiento de tienda del 22 de mayo" },
];

export default function Casos() {
  return (
    <>
      <JsonLd
        data={collectionPageSchema({
          name: "Casos de éxito de marketing en Perú",
          description: "Resultados de campañas de Suggestion para empresas del Perú, contados en ventas cerradas.",
          url: "/casos",
          // El caso antiguo va con lo que sí está contado en su página (8 lotes con
          // S/3,000): la cifra de S/350,000 está pendiente de confirmación del
          // dueño y no sale fuera de la página del propio caso.
          items: CASOS_DETALLE.map((c) => ({
            name: c.slug === "inmobiliaria-ceinys" ? "Ceinys: 8 lotes vendidos con S/3,000 en Meta Ads" : c.h1,
            url: `/casos/${c.slug}`,
          })),
        })}
      />

      {/* HERO */}
      <section style={{ background: "var(--white)" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "clamp(1.25rem,3vw,2rem) var(--gutter) clamp(2.5rem,5vw,3.5rem)" }}>
          <Breadcrumbs items={[{ name: "Inicio", href: "/" }, { name: "Casos", href: "/casos" }]} />
          <div style={{ marginTop: "clamp(1.5rem,3vw,2.5rem)", maxWidth: 760 }}>
            <Label dot>Casos de éxito</Label>
            <h1 className="hk-enter-2" style={{ font: "var(--fw-bold) var(--fs-4xl)/1.04 var(--font-display)", letterSpacing: "var(--tracking-tight)", color: "var(--text-strong)", margin: "16px 0 0", maxWidth: "16ch" }}>
              Resultados medidos en ventas
            </h1>
            <p className="hk-enter-3" style={{ font: "var(--fw-light) var(--fs-md)/1.62 var(--font-body)", color: "var(--text-body)", margin: "22px 0 0", maxWidth: "48ch" }}>
              Lotes, reservas, contratos y autos vendidos. Contamos ventas cerradas, no clics.
            </p>
          </div>
        </div>
      </section>

      {/* CASOS */}
      <Section tone="light" style={{ background: "var(--surface-raised)" }}>
        <div style={{ display: "grid", gap: "var(--space-6)" }}>
          {CASOS.map((c, i) => (
            <article key={c.href} className={`hk-lift hk-caso${c.img ? " hk-caso-foto" : ""}`}>
              {c.img && c.w && c.h && (
                <div className="hk-caso-img">
                  {/*
                    La primera foto es el LCP de la página en móvil: iba diferida
                    y a tamaño completo (1.000 px para una tarjeta de ~360), y
                    Lighthouse midió un LCP de 5,5 s el 16-nov-2026. Ahora la
                    primera se precarga y todas llegan en el tamaño de la pantalla.
                  */}
                  <Image src={c.img} alt={c.alt ?? ""} width={c.w} height={c.h} sizes="(min-width: 860px) 38vw, 100vw" preload={i === 0} />
                </div>
              )}
              <div className="hk-caso-txt">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                  <span style={{ font: "var(--fw-bold) var(--fs-micro)/1 var(--font-accent)", textTransform: "uppercase", letterSpacing: "var(--tracking-label)", color: "var(--text-muted)" }}>{c.tag}</span>
                  <Blot shape={c.shape} tint="orange" size={44} />
                </div>
                {/* El cliente va arriba y la frase debajo de la cifra, que la
                    continúa («18 lotes cerrados…»). Antes era «Ceinys. lotes
                    cerrados…», con minúscula después del punto. */}
                <p style={{ font: "var(--fw-bold) var(--fs-sm)/1.35 var(--font-body)", color: "var(--text-strong)", marginTop: 12 }}>{c.title}</p>
                {c.periodo && (
                  <p style={{ font: "var(--fw-light) var(--fs-xs)/1.4 var(--font-body)", color: "var(--text-muted)", marginTop: 4 }}>{c.periodo}</p>
                )}
                <div style={{ font: "var(--fw-bold) var(--fs-5xl)/0.9 var(--font-display)", letterSpacing: "var(--tracking-tight)", color: "var(--text-strong)", marginTop: 14 }}>
                  <CountUp to={c.metric} locale={c.metricLocale ?? (c.metric.includes(".") ? "es-ES" : undefined)} />
                </div>
                <p style={{ font: "var(--fw-light) var(--fs-sm)/1.5 var(--font-body)", color: "var(--text-body)", marginTop: 10, maxWidth: "58ch" }}>
                  {c.note}
                </p>
                {c.quote && (
                  <blockquote style={{ margin: "22px 0 0", borderLeft: "2px solid var(--cyan)", paddingLeft: 20 }}>
                    <p style={{ font: "var(--fw-light) var(--fs-md)/1.5 var(--font-display)", letterSpacing: "var(--tracking-snug)", color: "var(--text-strong)" }}>“{c.quote}”</p>
                    <footer style={{ font: "var(--fw-light) var(--fs-xs)/1 var(--font-body)", color: "var(--text-muted)", marginTop: 12 }}>— {c.author}</footer>
                  </blockquote>
                )}
                <a href={c.href} className="hk-ulink" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 20, font: "var(--fw-bold) var(--fs-sm)/1 var(--font-accent)", color: "var(--text-strong)" }}>
                  Ver el caso completo <ArrowRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <style>{`
          .hk-caso {
            background: var(--white); border: 1px solid var(--border-subtle);
            border-radius: var(--radius-md); overflow: hidden;
            display: grid; grid-template-columns: minmax(0, 1fr);
          }
          .hk-caso-img { background: var(--surface-raised); }
          .hk-caso-img img {
            width: 100%; height: 100%; min-height: 200px; max-height: 320px;
            object-fit: cover; display: block;
          }
          .hk-caso-txt { padding: clamp(1.5rem, 3vw, 2.5rem); }

          @media (min-width: 860px) {
            /* La foto ocupa su columna entera y el texto respira al lado. */
            .hk-caso-foto { grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr); }
            .hk-caso-img img { max-height: none; }
          }
        `}</style>
      </Section>

      {/* CÓMO CONTAMOS — el gráfico que hace el argumento */}
      <Section tone="light">
        <div style={{ maxWidth: 760, marginBottom: 8 }}>
          <SectionHeading level={2} kicker="Cómo contamos" maxWidth="24ch" style={{ marginBottom: 16 }}>
            La cifra que publicamos no es la más alta que podríamos publicar.
          </SectionHeading>
          <p style={{ font: "var(--fw-light) var(--fs-md)/1.65 var(--font-body)", color: "var(--text-body)", maxWidth: "62ch" }}>
            Con los mismos datos de una campaña se pueden titular tres cifras distintas, y las tres son ciertas. Esto es lo que pasó con Ceinys del 26 de agosto al 29 de septiembre de 2026.
          </p>
        </div>
        {GRAFICO_SEP && (
          <Grafico
            titulo={GRAFICO_SEP.titulo}
            unidad={GRAFICO_SEP.unidad}
            datos={GRAFICO_SEP.barras}
            pie={`${GRAFICO_SEP.pie} Período: del 26 de agosto al 29 de septiembre de 2026. Resultado medido al 29 de septiembre de 2026.`}
          />
        )}
        <Link href="/casos/ceinys-septiembre-2026" className="hk-ulink" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 26, font: "var(--fw-bold) var(--fs-sm)/1 var(--font-accent)", color: "var(--text-strong)" }}>
          La resta completa, en el caso de Ceinys <ArrowRight size={15} />
        </Link>
      </Section>

      {/* TRABAJO REAL — galería de piezas de campaña */}
      <Section tone="light">
        <SectionHeading level={2} kicker="El trabajo detrás de los números" maxWidth="22ch" style={{ marginBottom: 16 }}>
          Las piezas que hicieron el resultado.
        </SectionHeading>
        <p style={{ font: "var(--fw-light) var(--fs-sm)/1.6 var(--font-body)", color: "var(--text-body)", maxWidth: "60ch", marginBottom: 28 }}>
          Producir el evento y vender con él son dos trabajos distintos. Las activaciones, lanzamientos y auspicios que montamos están en el{" "}
          <Link href="/portafolio" className="hk-ulink" style={{ color: "var(--text-strong)", fontWeight: 500 }}>portafolio de activaciones</Link>: {PORTAFOLIO.length} piezas con lo que resolvía cada una y cómo se montó.
        </p>
        <div className="hk-casos-gal">
          {GALERIA.map((g) => (
            <figure key={g.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src} alt={g.alt} loading="lazy" style={{ width: "100%", height: "auto", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)", display: "block" }} />
              <figcaption style={{ font: "var(--fw-light) var(--fs-xs)/1.4 var(--font-body)", color: "var(--text-muted)", marginTop: 8 }}>{g.cap}</figcaption>
            </figure>
          ))}
        </div>
        <style>{`
          .hk-casos-gal { columns: 1; column-gap: var(--space-4); }
          @media (min-width: 600px) { .hk-casos-gal { columns: 2; } }
          @media (min-width: 980px) { .hk-casos-gal { columns: 3; } }
          .hk-casos-gal figure { break-inside: avoid; margin: 0 0 var(--space-4); }
        `}</style>
      </Section>

      {/* CIERRE */}
      <section style={{ background: "var(--black)", color: "var(--white)", borderTop: "1px solid var(--hairline-inverse)" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--section-y) var(--gutter)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24 }}>
          <SectionHeading level={2} tone="dark" maxWidth="16ch">Hablemos de tu caso.</SectionHeading>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <Btn as="a" href={whatsappLink("Hola Suggestion, vi sus casos y quiero un resultado así. Les cuento de mi negocio.")} target="_blank" rel="noopener noreferrer" variant="onDark" size="lg">Quiero un resultado así <ArrowRight size={18} /></Btn>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 10, font: "var(--fw-light) var(--fs-sm) var(--font-body)", color: "var(--white)" }}>
              <Phone size={16} style={{ color: "var(--cyan)" }} /> {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
