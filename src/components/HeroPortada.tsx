import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Btn } from "@/components/brand/parts";
import Magnetic from "@/components/Magnetic";
import { whatsappLink } from "@/lib/site";

/**
 * PRIMERA PANTALLA DE LA PORTADA — PRUEBA (rama prueba/portada-y-whatsapp).
 *
 * El dueño rechazó la versión anterior («S/231 por lote vendido» con una
 * llave): «no somos una agencia de marketing inmobiliario exclusivamente».
 * Tras leer toda la web, la marca y el código se le mostraron tres opciones y
 * el 28-dic-2026 eligió esta: la pregunta «¿Cuánto te cuesta cada venta?»,
 * con la etiqueta sin precio y un resultado por rubro. Las otras dos (la
 * afirmación y el problema) están en el historial de la rama, commit b9a78a3.
 *
 * El mismo día pidió cambiar la prueba: los casos del hotel y de la marca de
 * consumo son reales pero tienen poca información. La prueba de ventas sale
 * del cliente activo con más resultados del año, SIN nombrarlo y desglosado
 * por mes; los otros rubros van como servicios hechos.
 *
 * Reglas que se respetan aquí:
 *   - Sin «en Ica»: lo digital se ofrece a nivel nacional (dueño, 27-dic-2026).
 *   - Clientes por rubro, no por nombre. El cliente del desglose no se nombra
 *     ni se dice su rubro.
 *   - El botón abre WhatsApp con una frase completa, sin hueco al final,
 *     porque la línea «Ref:» se añade después del texto.
 *
 * DE DÓNDE SALEN LAS CIFRAS DEL DESGLOSE (leído el 28-dic-2026):
 *   - Ventas: unidades vendidas en el mes, por fecha de venta, a clientes cuyo
 *     origen en el CRM es la pauta pagada. Export del CRM del 21-dic-2026 (totales reconfirmados el 22 y el 23):
 *     septiembre 13, octubre 7, noviembre 16.
 *   - Publicidad: gasto mensual de la cuenta de Meta del cliente, al sol:
 *     septiembre S/3,367, octubre S/3,283, noviembre S/4,043.
 *   - Costo por venta = publicidad del mes / ventas del mes (259, 469, 253).
 *   - «Anuncio del mes»: el gancho con más gasto de las campañas de ese mes.
 *
 * QUÉ SE PUBLICA Y QUÉ ESPERA (28-dic-2026):
 *   - El desglose por mes son datos internos de un cliente que no están
 *     publicados, y las reglas escritas de ese caso (docs-fuente/21) solo
 *     autorizan las cifras de sus cortes de agosto y septiembre. El dueño dijo
 *     que sí a publicar septiembre, octubre y noviembre (lotes con origen de
 *     anuncio de Meta) el 28-dic-2026, por lo que quedó ENCENDIDO
 *     (`PRUEBA_POR_MES = true`). Apagarlo es volver esa constante a `false`.
 *     Es otra cuenta que la del caso publicado (18 lotes, por leads que
 *     entraron en el período de pauta): aquí es mes calendario y solo origen
 *     de anuncio registrado. No mezclar ni dividir cifras entre ambas.
 *   - Mientras tanto la fila de resultados usa solo cifras ya publicadas en
 *     /casos y /portafolio, una por rubro: lotes (corte de septiembre, con su
 *     frase exacta en la nota), autos y educación.
 *   - Telecomunicaciones: solo consta el dicho del dueño (tres paneles, desde
 *     el 13-nov-2026); no hay pieza en el portafolio.
 */

/** Ver «Qué se publica y qué espera» arriba. */
const PRUEBA_POR_MES = true;

const ROTULO = "Agencia de marketing · para marcas de todo el Perú";

const WA_COTIZA = whatsappLink("Hola Suggestion, quiero cotizar un trabajo.");

type Celda = { rotulo: string; n: string; u: string; c: string; a: string };

/** Un cliente activo de 2026, mes a mes. Ver «De dónde salen las cifras» arriba. */
const MESES: Celda[] = [
  { rotulo: "Septiembre", n: "13", u: "lotes", c: "S/259 por lote", a: "Precio y evento" },
  { rotulo: "Octubre", n: "7", u: "lotes", c: "S/469 por lote", a: "Un mensaje por asesor" },
  { rotulo: "Noviembre", n: "16", u: "lotes", c: "S/253 por lote", a: "Video de avance y formulario" },
];

/** Cifras ya publicadas en /casos y /portafolio, una por rubro. */
const PUBLICADOS: Celda[] = [
  { rotulo: "Inmobiliario", n: "18", u: "lotes", c: "S/230.51 por lote", a: "26 ago al 29 sep" },
  { rotulo: "Automotriz", n: "8", u: "autos", c: "vendidos en 2 eventos", a: "22 may y 25 jun" },
  { rotulo: "Educación", n: "390", u: "interesados", c: "en 3 jornadas de calle", a: "27 al 29 nov" },
];

/** Servicios hechos en otros rubros. */
const OTROS = PRUEBA_POR_MES
  ? [
      { rubro: "Automotriz", hecho: "8 autos vendidos en dos eventos" },
      { rubro: "Restaurante", hecho: "Bicivalla iluminada cuatro noches para abrir un local" },
      { rubro: "Educación", hecho: "390 interesados registrados en tres jornadas de calle" },
      { rubro: "Telecomunicaciones", hecho: "Mantenimiento de tres paneles publicitarios" },
    ]
  : [
      { rubro: "Restaurante", hecho: "Bicivalla iluminada cuatro noches para abrir un local" },
      { rubro: "Telecomunicaciones", hecho: "Mantenimiento de tres paneles publicitarios" },
    ];

const CELDAS = PRUEBA_POR_MES ? MESES : PUBLICADOS;
const CABECERA = PRUEBA_POR_MES ? "Un cliente activo en 2026, mes a mes" : "Resultados de 2026, contados uno por uno";

const TITULAR = <>¿Cuánto te cuesta <span style={{ color: "var(--cyan-text)" }}>cada venta</span>?</>;
const SUB = <>Casi todos saben cuánto gastan en publicidad. Casi nadie, cuánto le cuesta cada venta, y así se siguen pagando anuncios que no venden. Nosotros medimos <strong>hasta la venta cerrada</strong>, no hasta el clic.</>;
const BOTON = "Averígualo en 30 minutos, gratis";
const WA_HERO = whatsappLink("Hola Suggestion, quiero saber cuánto me cuesta cada venta. Les cuento qué vendo.");

function Arte() {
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
      <p className="hk-h3-cab">{CABECERA}</p>
      <ul className="hk-h3-fila hk-h3-meses" aria-label={CABECERA}>
        {CELDAS.map((m) => (
          <li key={m.rotulo}>
            <span className="hk-h3-r">{m.rotulo}</span>
            <span><span className="hk-h3-n">{m.n}</span> <span className="hk-h3-u">{m.u}</span></span>
            <span className="hk-h3-c">{m.c}</span>
            <span className="hk-h3-a">{m.a}</span>
          </li>
        ))}
      </ul>
      <p className="hk-h3-cab">Y en otros rubros</p>
      <ul className="hk-h3-otros">
        {OTROS.map((o) => (
          <li key={o.rubro}>
            <span className="hk-h3-r">{o.rubro}</span>
            <span>{o.hecho}</span>
          </li>
        ))}
      </ul>
      {PRUEBA_POR_MES ? (
        <p className="hk-h2-nota hk-h3-nota">
          Lotes vendidos en cada mes calendario a compradores con origen de anuncio registrado en el CRM del cliente. Costo: la inversión en anuncios de Meta de ese mes entre esos lotes. Ventas registradas en el CRM al 21 de diciembre de 2026. Autos: 3 el 22 de mayo y 5 el 25 de junio de 2026.{" "}
          <Link href="/casos">Ver casos</Link> · <Link href="/portafolio">Ver trabajos</Link>
        </p>
      ) : (
        <p className="hk-h2-nota hk-h3-nota">
          Lotes cerrados por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote; resultado medido al 29 de septiembre de 2026. Autos: 3 el 22 de mayo y 5 el 25 de junio de 2026.{" "}
          <Link href="/casos">Ver casos</Link> · <Link href="/portafolio">Ver trabajos</Link>
        </p>
      )}
    </>
  );
}

export default function HeroPortada() {
  return (
    <div
      className="hk-hero hk-h3"
      style={{ position: "relative", zIndex: 1, maxWidth: "var(--container-max)", margin: "0 auto", padding: "clamp(1.75rem,3vw,2.75rem) var(--gutter) clamp(1.25rem,2.5vw,2rem)", display: "grid", gridTemplateColumns: "minmax(0,1.1fr) minmax(0,0.9fr)", gap: "clamp(2rem,5vw,4rem)", alignItems: "center", minHeight: "min(calc(86vh - 68px), 680px)" }}
    >
      <div style={{ minWidth: 0 }}>
        <h1 className="hk-enter-2 hk-display" style={{ margin: 0, maxWidth: 720 }}>
          <span className="hk-h2-rotulo">{ROTULO}</span>
          <span className="big hk-h2-titular">{TITULAR}</span>
        </h1>
        <p className="hk-enter-3 hk-h2-sub">{SUB}</p>
        <div className="hk-enter-4 hk-hero-ctas" style={{ display: "flex", gap: 14, marginTop: 26, flexWrap: "wrap", alignItems: "center" }}>
          <Magnetic>
            <Btn as="a" href={WA_HERO} target="_blank" rel="noopener noreferrer" data-cta="hero" size="lg">
              {BOTON} <ArrowRight size={18} />
            </Btn>
          </Magnetic>
        </div>
        {/* Qué pasa al tocar el botón, pegado al botón. */}
        <p className="hk-enter-4 hk-hero-garantia">
          <span>Por <strong>WhatsApp</strong> · sin compromiso</span>
          <span>Una persona te confirma, de lunes a sábado</span>
        </p>
        {/* La otra puerta: quien viene por un precio de producción no quiere
            una reunión. Va a WhatsApp con el pedido empezado. */}
        <p className="hk-enter-4 hk-h2-puerta">
          ¿Solo necesitas imprenta, un letrero o una activación en Ica?{" "}
          <a href={WA_COTIZA} target="_blank" rel="noopener noreferrer" data-cta="hero cotiza">
            Cotiza aquí <ArrowRight size={15} aria-hidden />
          </a>
        </p>
      </div>
      <div className="hk-enter-3 hk-h2-art" style={{ minWidth: 0 }}>
        <Arte />
      </div>
    </div>
  );
}
