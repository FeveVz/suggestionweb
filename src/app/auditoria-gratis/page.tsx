import type { Metadata } from "next";
import { Search, Target, Zap } from "lucide-react";
import { Label } from "@/components/brand/parts";
import AuditForm from "@/components/AuditForm";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import Secciones from "@/components/Secciones";
import type { Seccion } from "@/content/types";
import { buildMetadata } from "@/lib/seo";

const FAQ = [
  { q: "¿De verdad es gratis? ¿Cuál es el truco?", a: "Sí. Si la auditoría te sirve y quieres que lo ejecutemos, hablamos de una propuesta; si no, te quedas con las 3 mejoras." },
  { q: "¿Qué necesito darles acceso?", a: "Para la auditoría, nada: trabajamos con lo público (tu web, redes y anuncios visibles) y lo que nos cuentes del negocio. Si luego avanzamos, ahí sí revisamos tus cuentas con permisos de solo lectura." },
  { q: "¿En cuánto tiempo lo recibo?", a: "En un máximo de 48 horas hábiles te contactamos con el resultado: 20 minutos por videollamada o un resumen por WhatsApp, como prefieras." },
  { q: "¿Sirve si recién estoy empezando?", a: "Sí. Si aún no inviertes en publicidad, la auditoría se enfoca en tu oferta, tu presencia digital y por dónde te conviene empezar sin quemar presupuesto." },
];

export const metadata: Metadata = buildMetadata({
  // Sin «en Ica» (28-dic-2026): la auditoría se hace con lo público y a
  // distancia, no depende del lugar, y esta página no aparece en Search
  // Console para búsquedas con «Ica».
  title: "Auditoría de Marketing Gratis en 48 Horas | Suggestion",
  description: "Auditoría gratis: revisamos lo público de tu negocio (web, redes y anuncios visibles) y recibes 3 mejoras en un máximo de 48 horas hábiles. Para negocios en Perú.",
  path: "/auditoria-gratis",
  ogImage: "/assets/og2/auditoria-gratis.png",
});

/**
 * Va DESPUES del formulario a proposito: en una pagina de conversion, el
 * contenido que empuja el formulario hacia abajo cuesta leads. Esto es para
 * quien baja porque duda, no para quien ya decidio.
 */
const SECCIONES: Seccion[] = [
  {
    h2: "Qué miramos, en concreto",
    parrafo:
      "Seguimos el recorrido de un cliente tuyo, desde que te descubre hasta que paga, para ver dónde se pierde. Casi siempre hay más ventas por recuperar ahí que en un canal nuevo.",
    pasos: [
      { titulo: "Cómo te encuentran hoy", texto: "qué aparece cuando alguien busca lo que vendes en tu zona, y si tu ficha de empresa está completa. Es lo más barato de arreglar y lo que más veces está descuidado." },
      { titulo: "Qué dice tu publicidad visible", texto: "a quién le habla, qué promete y si eso encaja con lo que el cliente busca. Lo revisamos con lo público: no necesitamos acceso a tus cuentas." },
      { titulo: "Qué pasa cuando llegan a tu web", texto: "si se entiende qué haces en cinco segundos, si es rápida en el celular y si hay una forma clara de escribirte sin buscarla." },
      { titulo: "Qué ocurre después del contacto", texto: "cuánto tardas en responder y por qué canal. Es donde más clientes se pierden." },
      { titulo: "Qué estás midiendo", texto: "si sabes cuánto te cuesta un cliente hoy. Si la respuesta es que no, ese es el primer hallazgo." },
    ],
  },
  {
    h2: "Por qué es gratis",
    parrafo:
      "Porque es la mejor forma de enseñarte cómo trabajamos: puedes juzgar la revisión sin haber pagado nada. Algunos terminan trabajando con nosotros y otros aplican las tres mejoras por su cuenta. Las dos cosas nos parecen bien.",
    nota: {
      titulo: "Lo que NO es",
      texto: "Son veinte minutos con tres cosas concretas, no una llamada de venta. Para la auditoría no pedimos acceso a tus cuentas publicitarias: trabajamos con lo público y con lo que nos cuentes.",
    },
  },
];

const ENTREGABLES = [
  { Icon: Search, t: "Leemos tu embudo de ventas completo", d: "Revisamos lo público —tu web, tus redes y tus anuncios visibles— y lo que nos cuentes: dónde se está escapando la venta." },
  { Icon: Target, t: "3 mejoras accionables", d: "Las 3 cosas que más moverían tus resultados. Puedes aplicarlas con o sin nosotros." },
  { Icon: Zap, t: "En 48 horas hábiles, sin compromiso", d: "Te lo contamos en 20 minutos por videollamada o en un resumen por WhatsApp." },
];

export default function AuditoriaGratis() {
  return (
    <>
      {/* HERO + QUÉ RECIBES */}
      <section style={{ background: "var(--white)" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "clamp(1.25rem,3vw,2rem) var(--gutter) clamp(2.5rem,5vw,3.5rem)" }}>
          <Breadcrumbs items={[{ name: "Inicio", href: "/" }, { name: "Auditoría gratis", href: "/auditoria-gratis" }]} />
          <div className="hk-enter" style={{ marginTop: "clamp(1.25rem,3vw,2rem)" }}><Label dot>Auditoría gratis en 48 horas</Label></div>
          <h1 className="hk-enter-2" style={{ font: "var(--fw-bold) var(--fs-4xl)/1.04 var(--font-display)", letterSpacing: "var(--tracking-tight)", color: "var(--text-strong)", margin: "16px 0 0", maxWidth: "17ch" }}>
            Te decimos dónde se escapa tu venta. Gratis, en 48 horas.
          </h1>
          <p className="hk-enter-3" style={{ font: "var(--fw-light) var(--fs-md)/1.62 var(--font-body)", color: "var(--text-body)", margin: "22px 0 0", maxWidth: "52ch" }}>
            Es la revisión con la que empezamos cada cuenta, aplicada a tu negocio. Si te sirve, hablamos; si no, te quedas con las mejoras.
          </p>
          <div className="hk-enter-4" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "var(--space-4)", marginTop: 40 }}>
            {ENTREGABLES.map(({ Icon, t, d }) => (
              <div key={t} style={{ padding: "var(--space-6)", background: "var(--surface-raised)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)" }}>
                <Icon size={22} style={{ color: "var(--cyan)" }} aria-hidden />
                <h2 style={{ font: "var(--fw-medium) var(--fs-lg)/1.2 var(--font-display)", color: "var(--text-strong)", margin: "14px 0 8px" }}>{t}</h2>
                <p style={{ font: "var(--fw-light) var(--fs-sm)/1.55 var(--font-body)", color: "var(--text-muted)" }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="hk-grain" style={{ background: "var(--black)", color: "var(--white)" }}>
        <span className="hk-grain-layer" aria-hidden />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 880, margin: "0 auto", padding: "var(--section-y) var(--gutter)" }}>
          <h2 style={{ font: "var(--fw-bold) var(--fs-2xl)/1.1 var(--font-display)", letterSpacing: "var(--tracking-tight)", color: "var(--white)", margin: "0 0 10px" }}>
            Pide tu auditoría
          </h2>
          <p style={{ font: "var(--fw-light) var(--fs-base)/1.6 var(--font-body)", color: "var(--text-on-inverse-mut)", margin: "0 0 30px", maxWidth: "54ch" }}>
            2 minutos. Mientras más contexto nos des, más útil será la auditoría.
          </p>
          <AuditForm />
        </div>
      </section>

      {/* FAQ (maneja objeciones; emite schema FAQPage) */}
      <section style={{ background: "var(--surface-raised)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "var(--section-y-tight) var(--gutter)" }}>
          <h2 style={{ font: "var(--fw-bold) var(--fs-2xl)/1.1 var(--font-display)", letterSpacing: "var(--tracking-tight)", color: "var(--text-strong)", margin: "0 0 24px" }}>
            Lo que sueles preguntarte.
          </h2>
          <Faq items={FAQ} />
        </div>
      </section>

      {/* DETALLE PARA QUIEN DUDA — después del formulario a propósito */}
      <section style={{ background: "var(--white)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "var(--section-y-tight) var(--gutter)" }}>
          <Secciones secciones={SECCIONES} />
        </div>
      </section>
    </>
  );
}
