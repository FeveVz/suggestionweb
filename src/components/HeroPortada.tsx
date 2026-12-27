import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Btn } from "@/components/brand/parts";
import Magnetic from "@/components/Magnetic";
import { whatsappLink } from "@/lib/site";
import { fotoPortafolio } from "@/content/portafolio-fotos";

/**
 * PRIMERA PANTALLA DE LA PORTADA — PRUEBA (27-dic-2026, rama prueba/portada-y-whatsapp).
 *
 * El dueño rechazó la versión anterior («S/231 por lote vendido» con una
 * llave): «no somos una agencia de marketing inmobiliario exclusivamente».
 * Tras leer toda la web, la marca y el código, la prueba de la primera
 * pantalla deja de ser la cifra de un solo rubro. Hay tres opciones para que
 * elija; las tres comparten rótulo, puerta para cotizar producción y botón a
 * WhatsApp con una frase completa (sin hueco al final, porque la línea «Ref:»
 * se añade después del texto).
 *
 *   a · La pregunta: «¿Cuánto te cuesta cada venta?» + etiqueta sin precio +
 *       un resultado por rubro.
 *   b · La afirmación: «No te reportamos clics. Te contamos ventas.» + marcador
 *       por rubro que termina en «tu negocio».
 *   c · El problema: «No es que no te vean. Es que no te compran.» + cuatro
 *       fotos propias de cuatro rubros. No usa ninguna cifra de casos.
 *
 * Reglas que se respetan aquí:
 *   - Sin «en Ica»: lo digital se ofrece a nivel nacional (dueño, 27-dic-2026).
 *   - Clientes por rubro, no por nombre.
 *   - Caso de la inmobiliaria: el 18 va con su frase completa y su fecha de
 *     corte, sin redondear (docs-fuente/21_Guardarrailes_Caso_Ceinys.md).
 *   - PENDIENTE DEL DUEÑO: confirmar que los casos del hotel y de la marca de
 *     consumo son reales antes de publicar las opciones a y b.
 */

export type VarianteHero = "a" | "b" | "c";

const ROTULO = "Agencia de marketing · para marcas de todo el Perú";

const WA_COTIZA = whatsappLink("Hola Suggestion, quiero cotizar un trabajo.");

/** Un resultado por rubro, en la unidad en que vende cada negocio. */
const RESULTADOS = [
  { n: "18", unidad: "lotes", rubro: "Inmobiliaria", href: "/casos/ceinys-septiembre-2026" },
  { n: "8", unidad: "autos", rubro: "Concesionaria", href: "/casos/autoniza-eventos" },
  { n: "75", unidad: "reservas", rubro: "Hotel", href: "/casos/hoteles-senor-de-luren" },
  { n: "15", unidad: "contratos", rubro: "Marca de consumo", href: "/casos/granjas-bonanza" },
] as const;

const NOTA_RESULTADOS = (
  <>
    Inmobiliaria: 18 lotes cerrados por leads que entraron durante el período de pauta, medido al 29 de septiembre de 2026. Cada caso dice qué se contó y qué no.{" "}
    <Link href="/casos">Ver los casos</Link>
  </>
);

/** Cuatro trabajos propios, de cuatro rubros, con foto propia. */
const FOTOS = [
  { slug: "relanzamiento-mitsubishi-autoniza", n: 2, rubro: "Concesionaria", alt: "Unidad cubierta con un moño antes del destape, en el relanzamiento de una tienda de autos" },
  { slug: "xcmg-linea-amarilla-ica", n: 7, rubro: "Maquinaria pesada", alt: "Presentación de maquinaria de línea amarilla ante constructores y contratistas" },
  { slug: "bicivalla-little-caesars", n: 3, rubro: "Restaurante", alt: "Bicivalla de una cadena de pizzas recorriendo una avenida" },
  { slug: "centro-idiomas-continental", n: 2, rubro: "Centro de idiomas", alt: "Bicivalla de un centro de idiomas frente a un centro comercial, de noche" },
] as const;

const TEXTOS: Record<VarianteHero, {
  titular: React.ReactNode;
  sub: React.ReactNode;
  boton: string;
  mensaje: string;
}> = {
  a: {
    titular: <>¿Cuánto te cuesta <span style={{ color: "var(--cyan-text)" }}>cada venta</span>?</>,
    sub: <>Casi todos saben cuánto gastan en publicidad. Casi nadie, cuánto le cuesta cada venta. Nosotros medimos <strong>hasta la venta cerrada</strong>, no hasta el clic.</>,
    boton: "Averígualo en 30 minutos, gratis",
    mensaje: "Hola Suggestion, quiero saber cuánto me cuesta cada venta. Les cuento qué vendo.",
  },
  b: {
    titular: <>No te reportamos clics. <span style={{ color: "var(--cyan-text)" }}>Te contamos ventas.</span></>,
    sub: <>Lotes, autos, reservas o contratos: medimos en lo que tú vendes, <strong>hasta la venta cerrada</strong>. Y te decimos qué se contó y qué no.</>,
    boton: "Hablemos 30 minutos, gratis",
    mensaje: "Hola Suggestion, quiero que mi publicidad se mida en ventas. Les cuento qué vendo.",
  },
  c: {
    titular: <>No es que no te vean. <span style={{ color: "var(--cyan-text)" }}>Es que no te compran.</span></>,
    sub: <>Te ven, te escriben y no cierran. Revisamos tu publicidad y tu seguimiento, y te decimos <strong>dónde se pierde la venta</strong>.</>,
    boton: "Muéstrame dónde pierdo ventas",
    mensaje: "Hola Suggestion, quiero saber dónde se me están perdiendo las ventas. Les cuento qué vendo.",
  },
};

function ArteA() {
  return (
    <>
      {/* La etiqueta sin precio: la pregunta del titular, hecha objeto. */}
      <svg className="hk-h3-etiqueta" viewBox="0 0 420 250" role="img" aria-label="Una etiqueta de precio naranja que dice S/ signo de interrogación, por cada venta tuya">
        <path d="M250 6 C 236 46, 204 52, 176 86" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" />
        <g transform="rotate(-7 210 150)">
          <path d="M112 74 L372 74 Q392 74 392 94 L392 214 Q392 234 372 234 L72 234 Q52 234 52 214 L52 126 Z" fill="#FF8D00" />
          <circle cx="112" cy="116" r="12" fill="#fff" />
          <text x="150" y="182" fontSize="92" fontWeight="700" letterSpacing="-2" fill="#000" style={{ fontFamily: "var(--font-display)" }}>S/ ?</text>
          <text x="152" y="214" fontSize="20" fontWeight="500" fill="#000" style={{ fontFamily: "var(--font-body)" }}>por cada venta tuya</text>
        </g>
      </svg>
      <ul className="hk-h3-fila" aria-label="Ventas contadas con el cliente, por rubro">
        {RESULTADOS.map((r) => (
          <li key={r.rubro}>
            <Link href={r.href}>
              <span className="hk-h3-n">{r.n}</span>
              <span className="hk-h3-u">{r.unidad}</span>
              <span className="hk-h3-r">{r.rubro}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="hk-h2-nota hk-h3-nota">{NOTA_RESULTADOS}</p>
    </>
  );
}

function ArteB() {
  return (
    <>
      <ul className="hk-h3-marcador" aria-label="Ventas contadas con el cliente, por rubro">
        {RESULTADOS.map((r) => (
          <li key={r.rubro}>
            <Link href={r.href}>
              <span className="hk-h3-n">{r.n}</span>
              <span className="hk-h3-u">{r.unidad}</span>
              <span className="hk-h3-r">{r.rubro}</span>
            </Link>
          </li>
        ))}
        <li className="hk-h3-tuyo">
          <span className="hk-h3-n">?</span>
          <span className="hk-h3-u">las tuyas</span>
          <span className="hk-h3-r">Tu negocio</span>
        </li>
      </ul>
      <p className="hk-h2-nota hk-h3-nota">{NOTA_RESULTADOS}</p>
    </>
  );
}

function ArteC() {
  return (
    <>
      <ul className="hk-h3-fotos" aria-label="Trabajos propios en cuatro rubros">
        {FOTOS.map((f) => (
          <li key={f.slug}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={fotoPortafolio(f.slug, f.n, true)} alt={f.alt} width={440} height={440} loading="eager" decoding="async" />
            <span>{f.rubro}</span>
          </li>
        ))}
      </ul>
      <p className="hk-h2-nota hk-h3-nota">
        Trabajo nuestro, con fotos nuestras. Desde 2019, siete personas, digital y calle en un mismo equipo.{" "}
        <Link href="/portafolio">Ver el portafolio</Link>
      </p>
    </>
  );
}

export default function HeroPortada({ variante = "a" }: { variante?: VarianteHero }) {
  const t = TEXTOS[variante];
  return (
    <div
      className={`hk-hero hk-h3 hk-h3-${variante}`}
      style={{ position: "relative", zIndex: 1, maxWidth: "var(--container-max)", margin: "0 auto", padding: "clamp(1.75rem,3vw,2.75rem) var(--gutter) clamp(1.25rem,2.5vw,2rem)", display: "grid", gridTemplateColumns: "minmax(0,1.1fr) minmax(0,0.9fr)", gap: "clamp(2rem,5vw,4rem)", alignItems: "center", minHeight: "min(calc(86vh - 68px), 680px)" }}
    >
      <div style={{ minWidth: 0 }}>
        <h1 className="hk-enter-2 hk-display" style={{ margin: 0, maxWidth: 720 }}>
          <span className="hk-h2-rotulo">{ROTULO}</span>
          <span className="big hk-h2-titular">{t.titular}</span>
        </h1>
        <p className="hk-enter-3 hk-h2-sub">{t.sub}</p>
        <div className="hk-enter-4 hk-hero-ctas" style={{ display: "flex", gap: 14, marginTop: 26, flexWrap: "wrap", alignItems: "center" }}>
          <Magnetic>
            <Btn as="a" href={whatsappLink(t.mensaje)} target="_blank" rel="noopener noreferrer" data-cta={`hero ${variante}`} size="lg">
              {t.boton} <ArrowRight size={18} />
            </Btn>
          </Magnetic>
        </div>
        {/* Qué pasa al tocar el botón, pegado al botón. */}
        <p className="hk-enter-4 hk-hero-garantia">
          <span>Por <strong>WhatsApp</strong> · sin compromiso</span>
          <span>Responde una persona, de lunes a sábado</span>
        </p>
        {/* La otra puerta: quien viene por un precio de producción no quiere
            una reunión. Va a WhatsApp con el pedido empezado. */}
        <p className="hk-enter-4 hk-h2-puerta">
          ¿Solo necesitas imprenta, un letrero o una activación?{" "}
          <a href={WA_COTIZA} target="_blank" rel="noopener noreferrer" data-cta="hero cotiza">
            Cotiza aquí <ArrowRight size={15} aria-hidden />
          </a>
        </p>
      </div>
      <div className="hk-enter-3 hk-h2-art" style={{ minWidth: 0 }}>
        {variante === "a" ? <ArteA /> : variante === "b" ? <ArteB /> : <ArteC />}
      </div>
    </div>
  );
}
