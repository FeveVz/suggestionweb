import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, Btn, Label } from "@/components/brand/parts";
import SectionHeading from "@/components/SectionHeading";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedLinks from "@/components/RelatedLinks";
import JsonLd from "@/components/JsonLd";
import { conHora } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, ORG_ID, WEBSITE_ID } from "@/lib/site";
import CarruselFotos from "@/components/CarruselFotos";
import { CARRUSEL_CSS } from "@/components/carrusel-css";
import { PORTAFOLIO, TIPOS_PORTAFOLIO, fotosDe } from "@/content/portafolio";
import { site, whatsappLink } from "@/lib/site";

/**
 * /portafolio — el trabajo de producción BTL y ATL.
 *
 * Separado de /casos a propósito. Los casos prueban RESULTADO: inversión,
 * período y cifra. Esta página prueba EJECUCIÓN: dirección, coordinación,
 * montaje y logística. Son dos servicios distintos y mezclarlos rebaja el
 * primero, porque el lector promedia: veintidós fichas sin cifras al lado de
 * «18 lotes a S/230.51» convierten el conjunto en un álbum.
 *
 * El filtro es CSS puro (radio + :checked). Sin JavaScript: si algo falla,
 * se ven todas las piezas, que es el estado correcto por defecto.
 *
 * Las fotos van en carrusel (CarruselFotos). Antes se publicaban 3 por evento
 * recortadas a 16/10 y en móvil solo se veía una: de 165 fotos del archivo
 * llegaban 60 a la web. Ahora están las 164 —una por evento era el arte de
 * una invitación, no una foto— y ninguna va recortada.
 */

export const metadata: Metadata = buildMetadata({
  title: "Portafolio de Activaciones BTL | Suggestion",
  description:
    `${PORTAFOLIO.length} activaciones de 2024 a 2026 para marcas de autos, inmobiliarias, comida, educación y telecomunicaciones: qué resolvía cada una y cómo se montó.`,
  path: "/portafolio",
  ogImage: "/assets/og2/portafolio.png",
});

// 11 del Notion + la tienda Entel de Nazca, Little Caesars y el Centro de
// Idiomas Continental (oct-nov 2026). Se escribe a mano porque «cliente»
// mezcla marca y concesionario y no se puede contar con un Set.
const MARCAS = 14;
const PIEZAS = PORTAFOLIO.length;

export default function PortafolioPage() {
  const url = absoluteUrl("/portafolio");

  return (
    <>
      <JsonLd
        data={[
          // La miga la emite <Breadcrumbs>: una sola fuente (auditoría TEC-06).
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${url}#webpage`,
            isPartOf: { "@id": WEBSITE_ID },
            publisher: { "@id": ORG_ID },
            breadcrumb: { "@id": `${url}#breadcrumb` },
            inLanguage: site.hreflang,
            name: "Portafolio de activaciones BTL de Suggestion",
            description:
              "Activaciones de marca, lanzamientos de producto, auspicios y producción gráfica de Suggestion entre 2024 y 2026.",
            url,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: PIEZAS,
              itemListElement: PORTAFOLIO.map((p, i) => {
                const fotos = fotosDe(p);
                return {
                  "@type": "ListItem",
                  position: i + 1,
                  name: p.titular,
                  // Todas las fotos de la pieza, como URL. Asocia cada
                  // imagen con la activación a la que pertenece.
                  image: fotos.map((f) => absoluteUrl(f.src)),
                };
              }),
            },
          },
          /**
           * ImageObject de la portada de cada pieza.
           *
           * Solo las 22 portadas, no las 164: el resto ya va declarada en el
           * ItemList y en el sitemap de imágenes, y meter 164 objetos
           * completos aquí añadiría ~40 KB al HTML a cambio de muy poco.
           *
           * Lleva autoría y aviso de copyright porque son fotos propias,
           * tomadas en eventos que produjo la agencia. No lleva `license`
           * ni `acquireLicensePage`: esas propiedades exigen una página que
           * declare las condiciones de uso, y el sitio todavía no la tiene.
           */
          ...PORTAFOLIO.flatMap((p) => {
            const f = fotosDe(p)[0];
            if (!f) return [];
            return [{
              "@context": "https://schema.org",
              "@type": "ImageObject",
              contentUrl: absoluteUrl(f.src),
              url: `${url}#${p.slug}`,
              name: p.titular,
              description: f.alt,
              caption: f.alt,
              width: f.w,
              height: f.h,
              datePublished: conHora(p.fecha),
              creator: { "@id": ORG_ID },
              copyrightHolder: { "@id": ORG_ID },
              creditText: site.name,
              copyrightNotice: `© ${site.legalName}`,
            }];
          }),
        ]}
      />

      {/* HERO */}
      <section style={{ background: "var(--white)" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "clamp(1.25rem,3vw,2rem) var(--gutter) clamp(2rem,4vw,3rem)" }}>
          <Breadcrumbs items={[{ name: "Inicio", href: "/" }, { name: "Portafolio", href: "/portafolio" }]} />
          <div style={{ marginTop: "clamp(1.5rem,3vw,2.5rem)", maxWidth: 780 }}>
            <Label dot>Portafolio de activaciones</Label>
            <h1 className="hk-enter-2" style={{ font: "var(--fw-bold) var(--fs-4xl)/1.04 var(--font-display)", letterSpacing: "var(--tracking-tight)", color: "var(--text-strong)", margin: "16px 0 0", maxWidth: "18ch" }}>
              El trabajo de calle, montado y documentado
            </h1>
            <p className="hk-enter-3" style={{ font: "var(--fw-light) var(--fs-md)/1.62 var(--font-body)", color: "var(--text-body)", margin: "22px 0 0", maxWidth: "58ch" }}>
              Activaciones, lanzamientos, auspicios y producción gráfica entre 2024 y 2026. En cada pieza: qué resolvía, cómo se montó, cuántos promotores, horas de montaje, aforo y datos recogidos.
            </p>
          </div>
        </div>
      </section>

      {/* CIFRAS DEL INVENTARIO */}
      <div className="hk-grain" style={{ background: "var(--black)", color: "var(--white)" }}>
        <span className="hk-grain-layer" aria-hidden />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "var(--container-max)", margin: "0 auto", padding: "clamp(2rem,4vw,3rem) var(--gutter)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "var(--space-5)" }}>
          {[
            { v: String(PIEZAS), l: "Piezas producidas y documentadas" },
            { v: String(MARCAS), l: "Marcas y proyectos atendidos" },
            { v: "2024–2026", l: "Período que cubre este portafolio" },
            { v: String(TIPOS_PORTAFOLIO.length), l: "Tipos de intervención distintos" },
          ].map((s) => (
            <div key={s.l}>
              <div style={{ font: "var(--fw-bold) var(--fs-3xl)/1 var(--font-display)", letterSpacing: "var(--tracking-tight)", color: "var(--cyan)" }}>{s.v}</div>
              <p style={{ font: "var(--fw-light) var(--fs-sm)/1.4 var(--font-body)", color: "var(--text-on-inverse-mut)", marginTop: 8 }}>{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* PIEZAS */}
      <Section tone="light" style={{ background: "var(--surface-raised)" }}>
        <form className="hk-pf" aria-label="Filtrar el portafolio por tipo de intervención">
          <fieldset style={{ border: 0, padding: 0, margin: "0 0 var(--space-6)" }}>
            <legend className="hk-sr">Tipo de intervención</legend>
            <div className="hk-pf-chips">
              <input type="radio" name="tipo" id="pf-todos" defaultChecked />
              <label htmlFor="pf-todos">Todas ({PIEZAS})</label>
              {TIPOS_PORTAFOLIO.map((t, i) => (
                <span key={t} style={{ display: "contents" }}>
                  <input type="radio" name="tipo" id={`pf-${i}`} />
                  <label htmlFor={`pf-${i}`}>
                    {t} ({PORTAFOLIO.filter((p) => p.tipo === t).length})
                  </label>
                </span>
              ))}
            </div>
          </fieldset>

          <div className="hk-pf-lista">
            {PORTAFOLIO.map((p) => (
              <article key={p.slug} id={p.slug} className="hk-pf-item hk-lift" data-tipo={p.tipo}>
                <CarruselFotos fotos={fotosDe(p)} titulo={p.titular} />

                <div className="hk-pf-texto">
                  <div className="hk-pf-meta">
                    <span className="hk-pf-tipo">{p.tipo}</span>
                    <span>{p.fechaLabel}</span>
                  </div>
                  <h2 className="hk-pf-h2">{p.titular}</h2>
                  <p className="hk-pf-cliente">{p.cliente}</p>

                  <p className="hk-pf-p"><strong>El reto.</strong> {p.reto}</p>
                  <p className="hk-pf-p"><strong>Lo que hicimos.</strong> {p.hicimos}</p>
                  {p.detalle && (
                    <p className="hk-pf-detalle"><strong>El detalle.</strong> {p.detalle}</p>
                  )}
                  {p.caso && (
                    <Link href={p.caso.href} className="hk-ulink hk-pf-caso hk-enlace">
                      {p.caso.label}<ArrowRight size={15} aria-hidden className="hk-enlace-flecha" />
                    </Link>
                  )}
                  {p.enlace && (
                    <Link href={p.enlace.href} className="hk-ulink hk-pf-caso hk-enlace">
                      {p.enlace.label}<ArrowRight size={15} aria-hidden className="hk-enlace-flecha" />
                    </Link>
                  )}
                  {/* Salida en cada pieza (28-dic-2026). Antes el único botón
                      estaba al final de la página, 25 piezas más abajo. El
                      mensaje es una frase completa porque al hacer clic se le
                      añade sola la línea «Ref:». */}
                  <a
                    href={whatsappLink(`Hola Suggestion, vi en su portafolio «${p.titular}» y quiero cotizar algo así. Les cuento para qué negocio es.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="portafolio-pieza"
                    className="hk-pf-cotiza"
                  >
                    Cotizar algo así<ArrowRight size={15} aria-hidden />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </form>

        <style>{`
          ${CARRUSEL_CSS}
          .hk-sr { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }
          .hk-pf-chips { display:flex; flex-wrap:wrap; gap:10px; }
          .hk-pf-chips input { position:absolute; opacity:0; width:1px; height:1px; }
          .hk-pf-chips label {
            display:inline-block; cursor:pointer; user-select:none;
            padding:8px 15px; border-radius:999px;
            border:1px solid var(--border-subtle); background:var(--white);
            font:var(--fw-medium) var(--fs-xs)/1 var(--font-accent);
            color:var(--text-muted);
          }
          .hk-pf-chips input:checked + label { background:var(--black); border-color:var(--black); color:var(--white); }
          .hk-pf-chips input:focus-visible + label { outline:2px solid var(--cyan); outline-offset:2px; }

          .hk-pf-lista { display:grid; gap:var(--space-6); }
          .hk-pf-item {
            background:var(--white); border:1px solid var(--border-subtle);
            border-radius:var(--radius-md); overflow:hidden;
            scroll-margin-top:96px;
          }
          .hk-pf-texto { padding:clamp(1.25rem,3vw,2rem); }
          .hk-pf-meta {
            display:flex; gap:12px; align-items:center; flex-wrap:wrap;
            font:var(--fw-bold) var(--fs-micro)/1 var(--font-accent);
            text-transform:uppercase; letter-spacing:var(--tracking-label);
            color:var(--text-muted);
          }
          .hk-pf-tipo { color:var(--cyan-text-sm); }
          .hk-pf-h2 {
            font:var(--fw-medium) var(--fs-xl)/1.22 var(--font-display);
            letter-spacing:var(--tracking-snug); color:var(--text-strong);
            margin:14px 0 6px; max-width:24ch;
          }
          .hk-pf-cliente { font:var(--fw-light) var(--fs-sm)/1.4 var(--font-body); color:var(--text-muted); margin:0 0 16px; }
          .hk-pf-p { font:var(--fw-light) var(--fs-sm)/1.6 var(--font-body); color:var(--text-body); margin:0 0 10px; max-width:62ch; }
          .hk-pf-p strong { font-weight:700; color:var(--text-strong); }
          .hk-pf-detalle {
            font:var(--fw-light) var(--fs-sm)/1.6 var(--font-body); color:var(--text-body);
            margin:14px 0 0; max-width:62ch; padding-left:16px;
            border-left:2px solid var(--cyan);
          }
          .hk-pf-detalle strong { font-weight:700; color:var(--text-strong); }
          .hk-pf-cotiza {
            display:inline-flex; align-items:center; gap:8px; margin-top:18px; padding:11px 18px;
            border:1px solid var(--text-strong); border-radius:var(--radius-pill);
            font:var(--fw-bold) var(--fs-sm)/1 var(--font-accent); color:var(--text-strong); text-decoration:none;
          }
          .hk-pf-cotiza:hover { background:var(--black); color:var(--white); }
          .hk-pf-caso {
            display:block; width:fit-content; margin-top:18px;
            font:var(--fw-bold) var(--fs-sm)/1.35 var(--font-accent); color:var(--text-strong);
          }

          @media (min-width: 860px) {
            /* El carrusel trae su propia altura: align-items start evita
               que la columna oscura se estire para igualar al texto. */
            .hk-pf-item { display:grid; grid-template-columns:minmax(0,1.06fr) minmax(0,1fr); align-items:start; }
          }

          /* Filtro CSS puro: el radio marcado oculta lo que no corresponde. */
          ${TIPOS_PORTAFOLIO.map(
            (t, i) =>
              `.hk-pf:has(#pf-${i}:checked) .hk-pf-item:not([data-tipo="${t}"]) { display:none; }`
          ).join("\n          ")}
        `}</style>
      </Section>

      {/* PUENTE A LOS CASOS */}
      <Section tone="light" style={{ paddingTop: "var(--section-y-tight)", paddingBottom: "var(--section-y-tight)" }}>
        <div style={{ maxWidth: 820, marginBottom: "var(--space-7)" }}>
          <SectionHeading level={2} kicker="Dos cosas distintas" maxWidth="26ch" style={{ marginBottom: 16 }}>
            Producir un evento y vender con él no son el mismo trabajo.
          </SectionHeading>
          <p style={{ font: "var(--fw-light) var(--fs-md)/1.65 var(--font-body)", color: "var(--text-body)", maxWidth: "64ch" }}>
            Aquí está cómo se montó cada activación: convocatoria, protocolo y logística. Lo que vendieron, cuando hay una cifra medida y autorizada, está en los casos, con su inversión, su período y su fecha de corte.
          </p>
        </div>
        <RelatedLinks
          title="Dónde está el resultado medido"
          columns={3}
          links={[
            { label: "Casos con cifras", href: "/casos" },
            { label: "Autoniza · 8 autos en 2 eventos", href: "/casos/autoniza-eventos" },
            { label: "Cómo medimos una campaña", href: "/metodo" },
          ]}
        />
        <div style={{ marginTop: "var(--space-7)" }}>
          <RelatedLinks
            title="Los servicios que esto pone a trabajar"
            columns={3}
            links={[
              { label: "BTL y activaciones", href: "/servicios/btl" },
              { label: "Estructuras y letreros", href: "/servicios/estructuras-publicitarias" },
              { label: "Material POP", href: "/servicios/material-pop" },
              { label: "Merchandising", href: "/servicios/merchandising" },
              { label: "Imprenta y gran formato", href: "/servicios/imprenta" },
              { label: "Producción audiovisual", href: "/servicios/produccion-audiovisual" },
            ]}
          />
        </div>
      </Section>

      {/* CIERRE */}
      <section style={{ background: "var(--black)", color: "var(--white)", borderTop: "1px solid var(--hairline-inverse)" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--section-y) var(--gutter)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24 }}>
          <SectionHeading level={2} tone="dark" maxWidth="20ch">
            ¿Tienes un evento que producir?
          </SectionHeading>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Btn as="a" href={whatsappLink("Hola Suggestion, vi su portafolio y quiero cotizar una activación así. Les cuento para qué negocio es.")} target="_blank" rel="noopener noreferrer" variant="onDark" size="lg">
              Cotiza una activación así <ArrowRight size={18} />
            </Btn>
            <Btn as="a" href="/servicios/btl" variant="ghostDark" size="lg">
              Ver el servicio de BTL
            </Btn>
          </div>
        </div>
      </section>
    </>
  );
}
