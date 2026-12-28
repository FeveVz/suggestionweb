import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, Check } from "lucide-react";
import { Section, Btn, Label } from "@/components/brand/parts";
import SectionHeading from "@/components/SectionHeading";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import Secciones from "@/components/Secciones";
import RelatedLinks, { type RelatedLink } from "@/components/RelatedLinks";
import MetodoSection from "@/components/MetodoSection";
import PorQueSection from "@/components/PorQueSection";
import TransactionalSections from "@/components/TransactionalSections";
import PricingSection from "@/components/PricingSection";
import JsonLd from "@/components/JsonLd";
import EnCorto from "@/components/EnCorto";
import { site, whatsappLink } from "@/lib/site";
import { CTA_WHATSAPP, consultoriaHref, esCotizacion, etiquetaCta, mensajePrecio } from "@/lib/cta";
import { PORTAFOLIO } from "@/content/portafolio";
import type { Seccion, Faq as FaqType, Cierre, ItemTT, Paso, PlanPrecio } from "@/content/types";

/**
 * Plantilla común de páginas de servicio y sector (hero → prueba → secciones →
 * enlazado interno → FAQ → cierre). Server Component, SEO-safe. El schema de
 * Breadcrumb lo emite <Breadcrumbs> y el de FAQ <Faq>; el caller pasa el resto
 * (Service / CollectionPage) en `extraSchema`.
 */

/** Cobertura de una página de producción sin párrafo propio (imprenta, gigantografías…). */
const COBERTURA_PRODUCCION =
  "Producimos en Ica y entregamos en la ciudad y sus distritos (Parcona, Subtanjalla, La Tinguiña, Los Aquijes y Salas Guadalupe). A Chincha, Pisco, Nazca y Palpa enviamos con fecha acordada, y fuera de la región coordinamos el envío. Todo con factura.";

/** Última línea del «En corto» en producción: lo que pregunta quien compra para su empresa. */
const EN_CORTO_FACTURA = "Todo con factura: somos una empresa formal con RUC 20615266753.";

export type RelatedBlock = { title: string; links: RelatedLink[]; columns?: number };

/**
 * Párrafo de cobertura ÚNICO por página; clave = ruta.
 *
 * Reescrito el 28-dic-2026 con la regla del dueño (27-dic): «en Ica» es para
 * lo que depende del lugar (imprenta, letreros, estructuras, POP,
 * merchandising, publicidad móvil, BTL, eventos, audiovisual); todo lo demás
 * es nacional. En servicios digitales y rubros el párrafo abre por el alcance
 * nacional y dice después, como hecho, que el equipo está en Ica: el resto del
 * Perú deja de ser «también». Las menciones a Ica y sus distritos se quedan en
 * el cuerpo porque varias de estas páginas aparecen en Google para búsquedas
 * con «Ica» y el dueño pidió no quitar lo posicionado.
 *
 * De paso salen dos afirmaciones sin prueba publicada: «Llenamos agendas de
 * clínicas» (salud) y «trabajamos con empresas del sector» (agroexportación).
 */
const COBERTURA: Record<string, string> = {
  "/servicios/consultoria": "Ordenamos la estrategia de empresas de todo el Perú antes de que inviertan un sol en anuncios: las reuniones son por videollamada. Si buscas consultoría de marketing en Ica, el equipo está aquí y también nos reunimos en persona con negocios de Ica, Parcona y Chincha.",
  "/servicios/marketing-digital": "Llevamos el marketing digital de empresas de todo el Perú, con reporte de leads, citas y cierres. El equipo está en Ica, y a los negocios de Ica y sus distritos —Parcona, Subtanjalla, La Tinguiña— les sumamos el material de calle con el mismo equipo.",
  "/servicios/publicidad-digital": "Gestionamos Google Ads para empresas de todo el Perú, con campañas segmentadas por la ciudad o región donde vendes: de Lima, Arequipa o Trujillo a Ica y Chincha. El equipo trabaja desde Ica.",
  "/servicios/investigacion-de-mercado": "Hacemos estudios de mercado para empresas de todo el Perú, para que decidas con datos y no con intuición. En Ica, donde está el equipo, el trabajo de campo es propio, de Parcona a Ocucaje.",
  "/servicios/seo": "Atendemos proyectos SEO de todo el Perú, y sabemos de lo que hablamos: así como llegaste tú a esta página, tus clientes también buscan. Para negocios de Ica, Subtanjalla y Chincha trabajamos además la búsqueda local.",
  "/servicios/redes-sociales": "Gestionamos las redes de marcas de todo el Perú: contenido, comunidad y anuncios con objetivos de venta. El equipo está en Ica, así que a las marcas de Ica, La Tinguiña y Los Aquijes también les grabamos en su local.",
  "/servicios/desarrollo-web": "Desarrollamos páginas web para empresas de todo el Perú, siempre orientadas a convertir: el trabajo se hace a distancia y se entrega funcionando. El equipo está en Ica y diseña también para negocios de Ica, Chincha, Pisco, Nazca y Palpa.",
  "/servicios/crm-automatizacion": "Implementamos CRM y automatización para equipos de venta de todo el Perú: cada lead con su seguimiento, sin importar si el asesor está en Lima o en Subtanjalla. La puesta en marcha y la capacitación se hacen a distancia; el equipo está en Ica.",
  "/servicios/branding": "Construimos marcas para empresas de todo el Perú: identidad, voz y sistema visual que funcionan igual en un corporativo de Lima que en una bodega de Ocucaje. El equipo trabaja desde Ica.",
  "/servicios/produccion-audiovisual": "Producimos video y foto en Ica y sus provincias —de las dunas de Ocucaje a los geoglifos de Palpa y las líneas de Nazca— con spots, drone y contenido para redes, y viajamos a donde tu marca lo necesite.",
  // Producción (auditoría CON-12 y LOC-16, tarea 2.04): Ica y sus distritos, sin «Lima incluida».
  "/servicios/letreros-luminosos": "Fabricamos e instalamos letreros luminosos en Ica y sus distritos —Parcona, Subtanjalla, La Tinguiña y Los Aquijes—. Si tu local está en otra provincia de la región, lo vemos al cotizar. Todo con factura.",
  "/servicios/estructuras-publicitarias": "Fabricamos e instalamos paneles y estructuras en Ica y sus distritos —Parcona, Subtanjalla, La Tinguiña y Los Aquijes—. Para otras provincias de la región, la ubicación, el permiso y el traslado se ven al cotizar. Todo con factura.",
  "/servicios/publicidad-movil": "Nuestras bicivallas y biciplumas recorren Ica con la ruta pensada para tu público: por dónde pasa y a qué hora. Todo con factura.",
  "/servicios/btl": "Activamos marcas en Ica y sus distritos, tenemos equipo propio de BTL en Nazca —que cubre también Marcona, Palpa y Puquio— y hacemos activaciones y roadshows en Lima y otras regiones: la logística y los plazos de montaje van en la propuesta. Todo con factura.",
  "/servicios/eventos-corporativos": "Organizamos eventos corporativos en Ica y sus distritos —Parcona, Subtanjalla, La Tinguiña y Los Aquijes—; si es en otra ciudad, la logística y los plazos van en la propuesta. Todo con factura.",
  "/servicios/material-pop": "Producimos material POP para puntos de venta de Ica, Parcona y La Tinguiña, y despachamos a tiendas y campañas de todo el Perú.",
  "/servicios/merchandising": "Merchandising publicitario para empresas de Ica con entrega en toda la región —Subtanjalla, Parcona, Chincha, Pisco y Nazca— y envíos corporativos a nivel nacional.",
  "/marketing-inmobiliario": "Hemos trabajado para 24 marcas inmobiliarias. Llevamos campañas de lotes y proyectos para desarrolladoras de todo el Perú. En Ica, donde está el equipo, el crecimiento inmobiliario se está dando sobre todo en Subtanjalla, La Tinguiña, Parcona y Los Aquijes.",
  "/marketing-automotriz": "Llevamos el mismo método a pisos de venta de cualquier ciudad del país. La experiencia viene de concesionarios de Ica: 19 marcas de vehículos atendidas, de livianos a línea amarilla para faenas de Marcona.",
  "/marketing-turismo": "Trabajamos campañas de reserva directa para hoteles y operadores de cualquier destino del Perú. El equipo está en Ica, que vive del turismo: la Huacachina, las bodegas de Ocucaje, Paracas a un paso, y más al sur los geoglifos de Palpa y las líneas de Nazca.",
  "/marketing-marcas-consumo": "Trabajamos la demanda de marcas de consumo de todo el Perú. En Ica y sus provincias —del comercio de Parcona a las bodegas de Chincha— sumamos el material de punto de venta y las activaciones con el mismo equipo.",
  // FALTA DATO DEL DUEÑO: un trabajo publicable de salud. Hasta entonces la
  // página no afirma experiencia en clínicas; dice qué se hace y cómo se mide.
  "/marketing-salud": "Trabajamos el marketing de clínicas y consultorios de cualquier ciudad del Perú cuidando el costo por paciente. El equipo está en Ica y atiende también a centros de salud de Ica, Parcona y Subtanjalla.",
  // FALTA DATO DEL DUEÑO: un trabajo publicable de agroexportación.
  "/marketing-agroexportacion": "Trabajamos la presencia comercial de agroexportadoras de todo el corredor costero del Perú. El equipo está en Ica, tierra agroexportadora: cerca del corredor de Villacurí y Salas Guadalupe, con salida por el puerto de Pisco y San Juan de Marcona.",
  // FALTA DATO DEL DUEÑO: un trabajo publicable de pisco y vino.
  "/marketing-pisco-vino": "Estamos en la tierra del pisco: el equipo trabaja en Ica, a minutos de las bodegas de Subtanjalla y Ocucaje. Trabajamos la marca y la venta directa de bodegas y viñas de todo el Perú.",
};

/** Cobertura por defecto de lo que no depende del lugar (digital, estrategia, rubros). */
const COBERTURA_NACIONAL =
  "Trabajamos con empresas de todo el Perú: las campañas, la web y el seguimiento de cada contacto se llevan igual desde cualquier ciudad. El equipo está en Ica, donde además producimos y hacemos el trabajo de calle.";

type Json = Record<string, unknown>;

/** Salida a mitad de página: una frase y un botón, sin alargar más de lo necesario. */
function CtaBanda({ texto, label, destino }: { texto: string; label: string; destino: { href: string; target?: string; rel?: string } }) {
  return (
    <aside style={{ background: "var(--surface-raised)", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "clamp(1.5rem,3vw,2rem) var(--gutter)", display: "flex", gap: "16px 32px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
        <p style={{ font: "var(--fw-medium) var(--fs-base)/1.45 var(--font-body)", color: "var(--text-strong)", margin: 0, maxWidth: "56ch" }}>{texto}</p>
        <Btn as="a" {...destino} data-cta="banda" size="md">
          {label} <ArrowRight size={16} />
        </Btn>
      </div>
    </aside>
  );
}

export default function LandingArticle({
  breadcrumbs,
  kicker,
  h1,
  hero,
  enCorto,
  heroImage,
  galeria,
  ctaLabel,
  proof,
  secciones,
  incluye,
  beneficios,
  proceso,
  tema,
  especificaciones,
  precios,
  notaPrecios,
  related = [],
  faq,
  cierre,
  cobertura,
  coberturaTitulo,
  porQue,
  extraSchema,
  cotizador,
  destinoExterno,
}: {
  breadcrumbs: Crumb[];
  kicker: string;
  h1: string;
  hero: string;
  /** Respuesta corta, primera cosa tras el hero y su barra de prueba. */
  enCorto?: string[];
  heroImage?: { src: string; alt: string; w?: number; h?: number };
  /** Fotos del trabajo real, con su pie. Van tras las secciones. */
  galeria?: { src: string; alt: string; cap: string }[];
  ctaLabel: string;
  proof?: string;
  secciones: Seccion[];
  incluye?: ItemTT[];
  beneficios?: ItemTT[];
  proceso?: Paso[];
  tema?: string;
  /** Datos a rellenar en el mensaje de cotización. */
  especificaciones?: string[];
  precios?: PlanPrecio[];
  /** Aclaración junto a los planes (servicios de pauta: la inversión va aparte). */
  notaPrecios?: string;
  related?: RelatedBlock[];
  faq: FaqType[];
  cierre: Cierre;
  /** Párrafo de cobertura propio (páginas de ciudad); si no, se usa COBERTURA por ruta. */
  cobertura?: string;
  /** Título de la sección de cobertura; si no, sale de si es producción o no. */
  coberturaTitulo?: string;
  /** Juego de razones del «Por qué Suggestion»; si no, sale del CTA. */
  porQue?: "digital" | "produccion" | "btl" | "envio";
  shape?: number;
  extraSchema?: Json | Json[];
  /** Herramienta para armar el pedido (p. ej. CotizadorGigantografia), tras el «En corto». */
  cotizador?: ReactNode;
  /** Página que manda a otro sitio (ver Servicio.destinoExterno): todos los botones van ahí. */
  destinoExterno?: { href: string; banda: string };
}) {
  // Producto a cotizar → WhatsApp con el servicio escrito. Todo lo demás → la
  // consultoría, recordando de qué página viene (ver lib/cta.ts). Las páginas
  // con destino externo (CRM → cierralead.pe) no pasan por ninguno de los dos.
  const cotiza = !destinoExterno && esCotizacion(ctaLabel);
  const plantilla = especificaciones?.length ? `\n\n${especificaciones.map((d) => `${d}: `).join("\n")}` : "";
  const waMsg = cotiza
    ? `Hola Suggestion, quiero cotizar ${tema ?? h1}.${plantilla}`
    : mensajePrecio(tema);
  const wa = whatsappLink(waMsg);
  const consultoria = consultoriaHref(tema);
  // Sin «noreferrer» hacia el sitio propio: así cierralead.pe ve que la
  // visita viene de suggestion.pe aunque se pierda el parámetro utm.
  const destino = destinoExterno
    ? { href: destinoExterno.href, target: "_blank", rel: "noopener" }
    : cotiza
      ? { href: wa, target: "_blank", rel: "noopener noreferrer" }
      : { href: wa, target: "_blank", rel: "noopener noreferrer" };
  const etiqueta = etiquetaCta(ctaLabel);
  const banda = (pregunta: string) => (
    <CtaBanda
      texto={
        destinoExterno
          ? `${pregunta} ${destinoExterno.banda}`
          : cotiza
            ? `${pregunta} Pásanos las especificaciones y te cotizamos por WhatsApp.`
            : `${pregunta} Escríbenos qué vendes y te decimos por WhatsApp el camino y el precio.`
      }
      label={etiqueta}
      destino={destino}
    />
  );
  // Prueba por defecto (28-dic-2026): la línea general, no la de un rubro.
  // Antes era el caso inmobiliario con la cifra de S/350K, y salía en
  // servicios sin relación (SEO, branding, redes). Cada servicio o rubro con
  // prueba propia la trae en su campo `proof`.
  const proofText =
    proof ??
    "Medimos en ventas cerradas, no en clics: lotes, autos, reservas y contratos, cada caso con su período. Siete personas, desde 2019.";
  const heroItems = (incluye?.length ? incluye : beneficios ?? []).slice(0, 5).map((x) => x.titulo);
  const heroLabel = incluye?.length ? "Qué incluye" : "Lo que logras";
  return (
    <>
      {extraSchema && <JsonLd data={extraSchema} />}

      {/* HERO */}
      <section style={{ background: "var(--white)", position: "relative", overflow: "hidden" }}>
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "clamp(1.25rem,3vw,2rem) var(--gutter) clamp(2rem,4vw,3rem)",
          }}
        >
          <Breadcrumbs items={breadcrumbs} />
          <div
            className="hk-hero"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0,1.15fr) minmax(0,0.85fr)",
              gap: "clamp(2rem,5vw,4rem)",
              alignItems: "center",
              marginTop: "clamp(1.5rem,3vw,2.5rem)",
            }}
          >
            <div style={{ minWidth: 0 }}>
              <Label dot>{kicker}</Label>
              <h1
                className="hk-enter-2"
                style={{
                  font: "var(--fw-bold) var(--fs-4xl)/1.04 var(--font-display)",
                  letterSpacing: "var(--tracking-tight)",
                  color: "var(--text-strong)",
                  margin: "16px 0 0",
                  maxWidth: "17ch",
                }}
              >
                {h1}
              </h1>
              <p
                className="hk-enter-3"
                style={{
                  font: "var(--fw-light) var(--fs-md)/1.62 var(--font-body)",
                  color: "var(--text-body)",
                  maxWidth: "48ch",
                  margin: "22px 0 0",
                }}
              >
                {hero}
              </p>
              <div
                className="hk-enter-4"
                style={{ display: "flex", gap: 14, marginTop: 30, flexWrap: "wrap", alignItems: "center" }}
              >
                <Btn as="a" {...destino} data-cta="hero" size="lg">
                  {etiqueta} <ArrowRight size={18} />
                </Btn>
                {/* En las páginas de producto no hay segundo botón: el de la
                    consultoría llevaba pedidos de producción al formulario de una
                    reunión de 30 minutos (una gigantografía entró así el 17-nov) y
                    el agente de WhatsApp los agendaba como estrategia. */}
                {cotiza || destinoExterno ? null : (
                  <Btn
                    as="a"
                    href={consultoria}
                    data-cta="hero"
                    variant="secondary"
                    size="lg"
                  >
                    ¿Cómo es la primera reunión?
                  </Btn>
                )}
              </div>
            </div>
            {heroImage ? (
              <aside style={{ minWidth: 0 }}>
                {/*
                  Carga inmediata y con medidas, no diferida y sin ellas.
                  Iba con loading="lazy" y sin width/height: es la imagen más
                  importante de la página —la que suele ser el LCP— y el
                  navegador la aplazaba, y mientras no cargaba su caja medía
                  2 px, así que al llegar empujaba todo hacia abajo.

                  Con medidas va por next/image (16-nov-2026): el móvil
                  descargaba el original de 1.000-1.200 px para mostrarlo a
                  ~360, y Lighthouse marcaba ~100 KiB de sobra por página.
                  `preload` equivale al eager + fetchPriority="high" de antes.
                */}
                {heroImage.w && heroImage.h ? (
                  <Image
                    src={heroImage.src}
                    alt={heroImage.alt}
                    width={heroImage.w}
                    height={heroImage.h}
                    sizes="(min-width: 860px) 42vw, 100vw"
                    preload
                    className="hk-heroimg"
                    style={{ width: "100%", height: "auto", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)", display: "block", boxShadow: "var(--shadow-md)" }}
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={heroImage.src}
                    alt={heroImage.alt}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="hk-heroimg"
                    style={{ width: "100%", height: "auto", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)", display: "block", boxShadow: "var(--shadow-md)" }}
                  />
                )}
              </aside>
            ) : heroItems.length > 0 ? (
              // Con «En corto», en el celular esta lista se oculta (globals.css,
              // .hk-hero-resumen): repetía títulos que salen más abajo y empujaba
              // la respuesta corta —planes, precios, plazos— a la segunda
              // pantalla, justo a quien llega desde ChatGPT buscándola.
              <aside className={enCorto?.length ? "hk-hero-resumen" : undefined} style={{ minWidth: 0 }}>
                <div style={{ background: "var(--surface-raised)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", padding: "clamp(1.25rem,3vw,1.75rem)" }}>
                  <span style={{ font: "var(--fw-bold) var(--fs-micro)/1 var(--font-accent)", textTransform: "uppercase", letterSpacing: "var(--tracking-label)", color: "var(--text-muted)" }}>
                    {heroLabel}
                  </span>
                  <ul style={{ listStyle: "none", margin: "16px 0 0", padding: 0, display: "grid", gap: 12 }}>
                    {heroItems.map((t) => (
                      <li key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                        <Check size={16} style={{ color: "var(--cyan)", flexShrink: 0, marginTop: 3 }} aria-hidden />
                        <span style={{ font: "var(--fw-medium) var(--fs-sm)/1.4 var(--font-body)", color: "var(--text-strong)" }}>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            ) : null}
          </div>
        </div>
      </section>

      {/* BARRA DE PRUEBA (siempre visible; resultados reales por defecto) */}
      {proofText && (
        <div style={{ background: "var(--black)", color: "var(--white)" }}>
          <div
            style={{
              maxWidth: "var(--container-max)",
              margin: "0 auto",
              padding: "18px var(--gutter)",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span
              aria-hidden
              style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--cyan)", flexShrink: 0 }}
            />
            <p
              style={{
                font: "var(--fw-light) var(--fs-sm)/1.5 var(--font-body)",
                color: "var(--text-on-inverse-mut)",
                margin: 0,
              }}
            >
              {proofText}
            </p>
          </div>
        </div>
      )}

      {/* SECCIONES */}
      <Section tone="light">
        <div style={{ display: "grid", gap: "var(--space-8)", maxWidth: 880 }}>
          {enCorto && enCorto.length > 0 && (
            <EnCorto
              puntos={cotiza ? [...enCorto, EN_CORTO_FACTURA] : enCorto}
              enlace={
                destinoExterno
                  ? { href: destinoExterno.href, label: ctaLabel, externo: true }
                  : cotiza
                    ? { href: wa, label: ctaLabel, externo: true }
                    : { href: wa, label: CTA_WHATSAPP, externo: true }
              }
            />
          )}
          {cotizador}
          {/* Un solo render de secciones para todo el sitio: antes esta
              plantilla repetia su propia version (parrafo, sub, bullets) y por
              eso las paginas de servicio, sector y ciudad ignoraban EN SILENCIO
              los bloques de tabla, pasos, dato y nota. Se escribio contenido con
              esos bloques y sencillamente no aparecia. Ahora comparte componente
              con el blog y los casos. */}
          <Secciones secciones={secciones} />
        </div>
      </Section>

      {/* En móvil estas páginas miden hasta 18 pantallas y, entre el hero y el
          cierre, no había ninguna salida salvo el botón flotante. */}
      {banda("¿Ya te hiciste una idea?")}

      {/* EL TRABAJO, EN FOTO — fotografía propia, no banco de imágenes */}
      {galeria && galeria.length > 0 && (
        <Section tone="light" style={{ background: "var(--surface-raised)", paddingTop: "var(--section-y-tight)", paddingBottom: "var(--section-y-tight)" }}>
          <div style={{ maxWidth: 760, marginBottom: "var(--space-6)" }}>
            <Label dot>El trabajo, en foto</Label>
            <p style={{ font: "var(--fw-light) var(--fs-md)/1.6 var(--font-body)", color: "var(--text-body)", margin: "14px 0 0", maxWidth: "58ch" }}>
              Fotos tomadas por nuestro equipo.
            </p>
          </div>
          <div className="hk-serv-gal">
            {galeria.map((g) => (
              <figure key={g.src} style={{ margin: 0 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={g.alt} loading="lazy" decoding="async" />
                <figcaption>{g.cap}</figcaption>
              </figure>
            ))}
          </div>
          <Link href="/portafolio" className="hk-ulink" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: "var(--space-6)", font: "var(--fw-bold) var(--fs-sm)/1 var(--font-accent)", color: "var(--text-strong)" }}>
            Las {PORTAFOLIO.length} activaciones, con el dato de oficio de cada una <ArrowRight size={15} />
          </Link>
          <style>{`
            .hk-serv-gal { display:grid; gap:var(--space-4); grid-template-columns:1fr; }
            /* Marco cuadrado y sin recorte, no apaisado y recortado.
               El archivo del portafolio es 62 % vertical: un marco 4/3 con
               recorte se come la mitad de esas fotos. Con el cuadrado y sin
               recortar, la vertical llena a lo alto, la apaisada a lo ancho y
               la fila sigue cuadrando. */
            .hk-serv-gal img {
              width:100%; aspect-ratio:1/1; object-fit:contain; display:block;
              border-radius:var(--radius-md); border:1px solid var(--border-subtle);
              background:var(--white);
            }
            .hk-serv-gal figcaption {
              font:var(--fw-light) var(--fs-xs)/1.45 var(--font-body);
              color:var(--text-muted); margin-top:10px;
            }
            @media (min-width: 720px) {
              .hk-serv-gal { grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); }
            }
          `}</style>
        </Section>
      )}

      {/* AST — qué incluye / beneficios / proceso (transaccional) */}
      <TransactionalSections incluye={incluye} beneficios={beneficios} proceso={proceso} tema={tema} />

      {/* PLANES Y PRECIOS */}
      <PricingSection planes={precios} nombre={tema} nota={notaPrecios} />

      {/* La segunda banda solo si entre las dos se pintó algo: en las 8
          ciudades quedaban pegadas, a 125 caracteres (auditoría CON-22). */}
      {(galeria?.length || incluye?.length || beneficios?.length || proceso?.length || precios?.length) ? banda("¿Es lo que estabas buscando?") : null}

      {/* ENLAZADO INTERNO (silo) */}
      {related.length > 0 && (
        <Section tone="light" style={{ background: "var(--surface-raised)", paddingTop: "var(--section-y-tight)", paddingBottom: "var(--section-y-tight)" }}>
          <div style={{ display: "grid", gap: "var(--space-7)" }}>
            {related.map((block, i) => (
              <RelatedLinks key={i} title={block.title} links={block.links} columns={block.columns ?? 2} />
            ))}
          </div>
        </Section>
      )}

      {/* MÉTODO genérico (solo si el servicio no trae proceso propio) + POR QUÉ */}
      {!proceso && <MetodoSection />}
      <PorQueSection tone="light" produccion={cotiza} tipo={porQue} />

      {/* Cobertura (SEO on-page). Producción: Ica y sus distritos. Lo demás:
          todo el Perú, con el equipo en Ica como hecho. El titular conserva
          «Ica» porque varias de estas páginas ya aparecen en Google para
          búsquedas con «Ica» (regla del dueño, 28-dic-2026). */}
      <Section tone="light" style={{ paddingTop: "var(--section-y-tight)", paddingBottom: "var(--section-y-tight)" }}>
        <div style={{ maxWidth: 820 }}>
          <SectionHeading level={2} kicker="Cobertura" maxWidth="22ch" style={{ marginBottom: 16 }}>
            {coberturaTitulo ?? (cotiza ? "En Ica y sus distritos." : "En todo el Perú, con equipo en Ica.")}
          </SectionHeading>
          <p style={{ font: "var(--fw-light) var(--fs-md)/1.65 var(--font-body)", color: "var(--text-body)" }}>
            {cobertura ??
              COBERTURA[breadcrumbs[breadcrumbs.length - 1]?.href ?? ""] ??
              (cotiza ? COBERTURA_PRODUCCION : null) ??
              COBERTURA_NACIONAL}
          </p>
        </div>
      </Section>

      {/* FAQ */}
      {faq.length > 0 && (
        <Section tone="light" style={{ background: "var(--surface-raised)" }}>
          <div>
            <SectionHeading level={2} kicker="Preguntas frecuentes" maxWidth="20ch" style={{ marginBottom: 20 }}>
              Lo que sueles preguntarte.
            </SectionHeading>
            <div style={{ maxWidth: 820 }}>
              <Faq items={faq} />
            </div>
          </div>
        </Section>
      )}

      {/* CIERRE */}
      <section style={{ background: "var(--black)", color: "var(--white)", borderTop: "1px solid var(--hairline-inverse)" }}>
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "var(--section-y) var(--gutter)",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 26,
          }}
        >
          <SectionHeading level={2} tone="dark" maxWidth="18ch">
            {cierre.h2}
          </SectionHeading>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <Btn as="a" {...destino} data-cta="cierre" variant="onDark" size="lg">
              {etiquetaCta(cierre.cta)} <ArrowRight size={18} />
            </Btn>
            {/* El teléfono de Suggestion no va en las páginas que mandan a
                otro sitio: la demo de CierraLead se pide desde cierralead.pe. */}
            {!destinoExterno && <a
              href={wa}
              data-cta="cierre"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                font: "var(--fw-light) var(--fs-sm) var(--font-body)",
                color: "var(--white)",
              }}
            >
              <Phone size={16} style={{ color: "var(--cyan)" }} /> {site.phoneDisplay}
            </a>}
          </div>
        </div>
      </section>
    </>
  );
}
