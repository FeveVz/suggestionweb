import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { Label } from "@/components/brand/parts";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import AuditForm from "@/components/AuditForm";
import { buildMetadata } from "@/lib/seo";
import { contactPageSchema } from "@/lib/schema";
import { site, whatsappLink } from "@/lib/site";

/**
 * Dos puertas (28-dic-2026, auditoría de conversión). Casi la mitad de los
 * contactos de la web piden algo físico —un impreso, un letrero, una
 * activación— y esta página solo ofrecía una reunión de 30 minutos. Quien
 * quiere un precio va a WhatsApp con el pedido empezado; quien quiere hablar
 * de su marketing, a la consultoría cero. El mensaje es una frase completa
 * porque `decorarWhatsApp` le añade la línea «Ref:» al final.
 */
const WA_COTIZAR = whatsappLink(
  "Hola Suggestion, quiero cotizar un trabajo de producción. Les paso qué necesito, las medidas, la cantidad y la fecha.",
);
const puerta: React.CSSProperties = {
  display: "grid", gap: 6, padding: "16px 18px", borderRadius: "var(--radius-md)",
  border: "1px solid var(--border-on-inverse)", color: "var(--white)", textDecoration: "none",
};
const puertaT: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: 8, font: "var(--fw-bold) var(--fs-sm)/1.25 var(--font-accent)", color: "var(--white)" };
const puertaD: React.CSSProperties = { font: "var(--fw-light) var(--fs-xs)/1.45 var(--font-body)", color: "var(--text-on-inverse-mut)" };

export const metadata: Metadata = buildMetadata({
  // Suelta la frase comercial: con 62 palabras esta página nunca debe ser la
  // que Google muestre para "agencia de marketing en Ica" (esa es la portada).
  title: "Contacto | Hablemos de tu Proyecto | Suggestion",
  description:
    "Cotiza por WhatsApp un trabajo de producción o agenda tu consultoría cero: 30 minutos gratis para contarnos qué quieres mejorar. También por teléfono o correo.",
  path: "/contacto",
  ogImage: "/assets/og2/consultoria-cero.png",
});

export default function Contacto() {
  return (
    <>
      <JsonLd data={contactPageSchema({ url: "/contacto" })} />

      {/* Migas sobre fondo claro y luego bloque oscuro de conversión */}
      <section style={{ background: "var(--white)" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "clamp(1.25rem,3vw,2rem) var(--gutter) 0" }}>
          <Breadcrumbs items={[{ name: "Inicio", href: "/" }, { name: "Contacto", href: "/contacto" }]} />
        </div>
      </section>

      <section className="hk-grain" style={{ background: "var(--black)", color: "var(--white)", position: "relative", overflow: "hidden" }}>
        <span className="hk-grain-layer" aria-hidden />
        <div className="hk-cta" style={{ position: "relative", zIndex: 1, maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--section-y) var(--gutter)", display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "clamp(2rem,5vw,4.5rem)", alignItems: "center" }}>
          <div>
            <Label tone="onDark" dot>Contacto</Label>
            <h1 style={{ font: "var(--fw-bold) var(--fs-3xl)/1.06 var(--font-display)", letterSpacing: "var(--tracking-tight)", color: "var(--white)", margin: "14px 0 0", maxWidth: "14ch" }}>
              Hablemos de tu negocio.
            </h1>
            <p style={{ font: "var(--fw-light) var(--fs-md)/1.6 var(--font-body)", color: "var(--text-on-inverse-mut)", marginTop: 20, maxWidth: "42ch" }}>
              Elige por dónde entrar. Si necesitas un precio, te cotizamos por WhatsApp. Si quieres ordenar tu marketing, agendamos tu consultoría cero: 30 minutos, gratis.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 12, marginTop: 24 }}>
              <a href={WA_COTIZAR} target="_blank" rel="noopener noreferrer" data-cta="contacto-cotizar" className="hk-lift" style={puerta}>
                <span style={puertaT}>Quiero cotizar algo <ArrowRight size={15} aria-hidden /></span>
                <span style={puertaD}>Imprenta, gigantografías, letreros, merchandising, una activación o un evento. Por WhatsApp, con medidas, cantidad y fecha.</span>
              </a>
              <a href="#agendar" data-cta="contacto-consultoria" className="hk-lift" style={puerta}>
                <span style={puertaT}>Quiero hablar de mi marketing <ArrowRight size={15} aria-hidden /></span>
                <span style={puertaD}>Consultoría cero: nos cuentas tu caso y te decimos qué conviene hacer, en qué orden y con qué servicios.</span>
              </a>
            </div>
            <p style={{ font: "var(--fw-light) var(--fs-sm)/1.5 var(--font-body)", color: "var(--text-on-inverse-mut)", marginTop: 16, maxWidth: "46ch" }}>
              ¿Prefieres que primero revisemos lo que ya tienes?{" "}
              <Link href="/auditoria-gratis" className="hk-ulink" style={{ color: "var(--white)" }}>Pide la auditoría gratis en 48 horas</Link>.
            </p>
            <div style={{ display: "grid", gap: 16, marginTop: 30 }}>
              <a href={`tel:${site.phoneE164}`} style={{ display: "inline-flex", alignItems: "center", gap: 12, font: "var(--fw-light) var(--fs-sm) var(--font-body)", color: "var(--white)" }}>
                <Phone size={16} style={{ color: "var(--cyan)" }} /> {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} style={{ display: "inline-flex", alignItems: "center", gap: 12, font: "var(--fw-light) var(--fs-sm) var(--font-body)", color: "var(--white)" }}>
                <Mail size={16} style={{ color: "var(--cyan)" }} /> {site.email}
              </a>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 12, font: "var(--fw-light) var(--fs-sm) var(--font-body)", color: "var(--text-on-inverse-mut)" }}>
                <MapPin size={16} style={{ color: "var(--cyan)" }} /> {site.city}, Perú · Atención a todo el país
              </span>
            </div>
            <div style={{ display: "flex", gap: "10px 18px", flexWrap: "wrap", marginTop: 26, paddingTop: 20, borderTop: "1px solid var(--hairline-inverse)" }}>
              <span style={{ font: "var(--fw-light) var(--fs-xs)/1.4 var(--font-body)", color: "var(--text-on-inverse-mut)" }}>Agente de IA a toda hora · una persona te responde de {site.horario}</span>
              <span style={{ font: "var(--fw-light) var(--fs-xs)/1.4 var(--font-body)", color: "var(--text-on-inverse-mut)" }}>Agencia formal · RUC {site.ruc}</span>
            </div>
          </div>
          <div id="agendar" style={{ scrollMarginTop: 80 }}>
            <AuditForm variante="consultoria" />
          </div>
        </div>
      </section>
    </>
  );
}
