import { ArrowRight, Phone } from "lucide-react";
import { Section, Btn, Label } from "@/components/brand/parts";
import SectionHeading from "@/components/SectionHeading";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import ServiceGrid, { type ServiceGridItem } from "@/components/ServiceGrid";
import RelatedLinks, { type RelatedLink } from "@/components/RelatedLinks";
import Secciones from "@/components/Secciones";
import Faq, { type FaqItem } from "@/components/Faq";
import type { Seccion } from "@/content/types";
import MetodoSection from "@/components/MetodoSection";
import PorQueSection from "@/components/PorQueSection";
import JsonLd from "@/components/JsonLd";
import { site, whatsappLink } from "@/lib/site";
import { consultoriaHref, esCotizacion, etiquetaCta, mensajePrecio } from "@/lib/cta";

/**
 * Página hub (pilar de servicios, categorías y hub de sectores):
 * hero + grid de tarjetas hijas + cierre. Server Component, SEO-safe.
 * Breadcrumb schema lo emite <Breadcrumbs>; el resto via `extraSchema`.
 */

type Json = Record<string, unknown>;

export default function HubLanding({
  breadcrumbs,
  kicker,
  h1,
  intro,
  cta,
  items,
  columns = 3,
  gridKicker,
  gridHeading,
  extraSchema,
  related,
  secciones,
  faq,
}: {
  breadcrumbs: Crumb[];
  kicker: string;
  h1: string;
  intro: string;
  cta: string;
  items: ServiceGridItem[];
  columns?: number;
  gridKicker?: string;
  gridHeading?: string;
  shape?: number;
  extraSchema?: Json | Json[];
  /** Bloques de enlaces bajo el grid: dan a las páginas hijas un enlace
   *  contextual con anchor de keyword desde su propio pilar. */
  related?: { title: string; links: RelatedLink[]; columns?: number }[];
  /** Cuerpo editorial del hub. Sin esto la página se queda en el grid de hijas
   *  (~250 palabras) y no tiene con qué competir en su propia keyword. */
  secciones?: Seccion[];
  /** Preguntas frecuentes del hub; emiten el FAQPage de esta URL. */
  faq?: FaqItem[];
}) {
  // Los pilares no tienen un tema concreto; las categorías sí.
  const tema = breadcrumbs.length > 2 ? breadcrumbs[breadcrumbs.length - 1]?.name : undefined;
  const cotiza = esCotizacion(cta);
  const wa = whatsappLink(cotiza ? `Hola Suggestion, quiero cotizar ${tema ?? "un servicio"}.` : mensajePrecio(tema));
  // PRUEBA (27-dic-2026): el botón principal abre siempre WhatsApp (ver lib/cta.ts).
  const destino = { href: wa, target: "_blank", rel: "noopener noreferrer" };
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
          <div style={{ marginTop: "clamp(1.5rem,3vw,2.5rem)", maxWidth: 760 }}>
              <Label dot>{kicker}</Label>
              <h1
                className="hk-enter-2"
                style={{
                  font: "var(--fw-bold) var(--fs-4xl)/1.04 var(--font-display)",
                  letterSpacing: "var(--tracking-tight)",
                  color: "var(--text-strong)",
                  margin: "16px 0 0",
                  maxWidth: "16ch",
                }}
              >
                {h1}
              </h1>
              <p
                className="hk-enter-3"
                style={{
                  font: "var(--fw-light) var(--fs-md)/1.62 var(--font-body)",
                  color: "var(--text-body)",
                  maxWidth: "50ch",
                  margin: "22px 0 0",
                }}
              >
                {intro}
              </p>
              <div className="hk-enter-4" style={{ display: "flex", gap: 14, marginTop: 30, flexWrap: "wrap" }}>
                <Btn as="a" {...destino} size="lg">
                  {etiquetaCta(cta)} <ArrowRight size={18} />
                </Btn>
                {/* Igual que en LandingArticle: en los hubs de producto, sin el
                    segundo botón a la consultoría (ver el comentario de allí). */}
                {cotiza ? null : (
                  <Btn
                    as="a"
                    href={consultoriaHref(tema)}
                    variant="secondary"
                    size="lg"
                  >
                    ¿Cómo es la primera reunión?
                  </Btn>
                )}
              </div>
          </div>
        </div>
      </section>

      {/* GRID DE HIJAS */}
      <Section tone="light" style={{ background: "var(--surface-raised)" }}>
        {(gridKicker || gridHeading) && (
          <SectionHeading level={2} kicker={gridKicker} maxWidth="24ch" style={{ marginBottom: 36 }}>
            {gridHeading}
          </SectionHeading>
        )}
        <div>
          <ServiceGrid items={items} columns={columns} />
        </div>
        {related && related.length > 0 && (
          <div style={{ marginTop: "var(--space-8)", display: "grid", gap: "var(--space-7)" }}>
            {related.map((b) => (
              <RelatedLinks key={b.title} title={b.title} links={b.links} columns={b.columns ?? 2} />
            ))}
          </div>
        )}
      </Section>

      {/* CUERPO EDITORIAL + FAQ (opcionales): es lo que da a un hub contenido
          propio con el que competir, en vez de ser solo un índice de hijas. */}
      {((secciones && secciones.length > 0) || (faq && faq.length > 0)) && (
        <Section tone="light">
          {secciones && secciones.length > 0 && <Secciones secciones={secciones} />}
          {faq && faq.length > 0 && (
            <div style={{ marginTop: secciones && secciones.length > 0 ? "var(--space-8)" : 0 }}>
              <Faq items={faq} />
            </div>
          )}
        </Section>
      )}

      {/* MÉTODO + POR QUÉ — más sustancia en hubs y pilares */}
      <MetodoSection />
      <PorQueSection tone="light" />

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
            gap: 24,
          }}
        >
          <SectionHeading level={2} tone="dark" maxWidth="18ch">
            Convirtamos tu atención en ventas.
          </SectionHeading>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <Btn as="a" {...destino} variant="onDark" size="lg">
              {etiquetaCta(cta)} <ArrowRight size={18} />
            </Btn>
            <a
              href={wa}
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
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
