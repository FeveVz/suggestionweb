import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import HeroPortada, { type VarianteHero } from "@/components/HeroPortada";
import { TaglineStrip } from "@/components/brand/parts";
import { buildMetadata } from "@/lib/seo";

/**
 * PRUEBA (27-dic-2026). Las tres opciones de primera pantalla de la portada,
 * una por dirección, para que el dueño las compare. No se indexa ni va al
 * sitemap, y esta carpeta se borra cuando elija una.
 */

const OPCIONES: { v: VarianteHero; nombre: string }[] = [
  { v: "a", nombre: "Opción 1 · la pregunta" },
  { v: "b", nombre: "Opción 2 · la afirmación" },
  { v: "c", nombre: "Opción 3 · el problema" },
];

type Params = { params: Promise<{ variante: string }> };

export function generateStaticParams() {
  return OPCIONES.map((o) => ({ variante: o.v }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { variante } = await params;
  return buildMetadata({
    title: `Prueba de portada ${variante.toUpperCase()} | Suggestion`,
    description: "Vista de prueba de la primera pantalla de la portada. No es una página pública.",
    path: `/prueba-portada/${variante}`,
    noindex: true,
  });
}

export default async function PruebaPortada({ params }: Params) {
  const { variante } = await params;
  const actual = OPCIONES.find((o) => o.v === variante);
  if (!actual) notFound();
  return (
    <>
      <section style={{ background: "var(--white)", position: "relative", overflow: "hidden" }}>
        <HeroPortada variante={actual.v} />
        <TaglineStrip items={["Marketing que se mide en ventas", "Resultados que puedes contar", "Una estrategia para cada rubro"]} />
      </section>
      <nav aria-label="Opciones de portada" className="hk-h3-opciones">
        <span>Estás viendo: <strong>{actual.nombre}</strong></span>
        {OPCIONES.filter((o) => o.v !== actual.v).map((o) => (
          <Link key={o.v} href={`/prueba-portada/${o.v}`}>{o.nombre}</Link>
        ))}
      </nav>
    </>
  );
}
