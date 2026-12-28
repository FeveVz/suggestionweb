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
 *     origen en el CRM es la pauta pagada. Export del CRM del 21-dic-2026:
 *     septiembre 13, octubre 7, noviembre 16.
 *   - Publicidad: gasto mensual de la cuenta de Meta del cliente, al sol:
 *     septiembre S/3,367, octubre S/3,283, noviembre S/4,043.
 *   - Costo por venta = publicidad del mes / ventas del mes (259, 469, 253).
 *   - «Anuncio del mes»: el gancho con más gasto de las campañas de ese mes.
 *
 * PENDIENTE DEL DUEÑO antes de publicar:
 *   - Son datos internos de un cliente que no están publicados: publicarlos
 *     necesita su sí.
 *   - El caso publicado de septiembre da 18 unidades a S/230.51 con otro
 *     criterio (leads que entraron durante el período de pauta). Aquí
 *     septiembre da 13 a S/259 por fecha de venta. Hay que dejar un criterio.
 *   - Telecomunicaciones: solo consta su dicho (tres paneles, desde el
 *     13-nov-2026); no hay pieza en el portafolio.
 */

const ROTULO = "Agencia de marketing · para marcas de todo el Perú";

const WA_COTIZA = whatsappLink("Hola Suggestion, quiero cotizar un trabajo.");

/** Un cliente activo de 2026, mes a mes. Ver «De dónde salen las cifras» arriba. */
const MESES = [
  { mes: "Septiembre", n: "13", costo: "S/259", anuncio: "Precio y evento" },
  { mes: "Octubre", n: "7", costo: "S/469", anuncio: "Un mensaje por asesor" },
  { mes: "Noviembre", n: "16", costo: "S/253", anuncio: "Video de avance y formulario" },
] as const;

/** Servicios hechos en otros rubros. Los dos primeros están en /portafolio. */
const OTROS = [
  { rubro: "Restaurante", hecho: "Bicivalla iluminada cuatro noches para abrir un local" },
  { rubro: "Educación", hecho: "390 interesados registrados en tres jornadas de calle" },
  { rubro: "Telecomunicaciones", hecho: "Mantenimiento de tres paneles publicitarios" },
] as const;

const TITULAR = <>¿Cuánto te cuesta <span style={{ color: "var(--cyan-text)" }}>cada venta</span>?</>;
const SUB = <>Casi todos saben cuánto gastan en publicidad. Casi nadie, cuánto le cuesta cada venta. Nosotros medimos <strong>hasta la venta cerrada</strong>, no hasta el clic.</>;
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
      <p className="hk-h3-cab">Un cliente activo en 2026, mes a mes</p>
      <ul className="hk-h3-fila hk-h3-meses" aria-label="Ventas y costo por venta de un cliente, mes a mes">
        {MESES.map((m) => (
          <li key={m.mes}>
            <span className="hk-h3-r">{m.mes}</span>
            <span><span className="hk-h3-n">{m.n}</span> <span className="hk-h3-u">ventas</span></span>
            <span className="hk-h3-c">{m.costo} por venta</span>
            <span className="hk-h3-a">{m.anuncio}</span>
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
      <p className="hk-h2-nota hk-h3-nota">
        Ventas: unidades vendidas en el mes a personas que llegaron por anuncios. Costo: la publicidad en Meta de ese mes entre esas ventas. Leído en el CRM del cliente el 21 de diciembre de 2026.{" "}
        <Link href="/portafolio">Ver trabajos</Link>
      </p>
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
        <Arte />
      </div>
    </div>
  );
}
