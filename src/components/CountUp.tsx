/**
 * Muestra una cifra con su formato local (ej. "S/230.51", "+50", "75").
 *
 * Antes animaba de cero al valor al entrar en pantalla. Se quitó el
 * 28-dic-2026 (auditoría de la web): durante un segundo y medio la página
 * enseñaba cifras que no son verdad («S/97» camino de «S/230.51»), y en una
 * marca que promete medir sin adornos eso desmiente el mensaje. Ahora la
 * cifra sale correcta desde el primer fotograma y no cambia.
 *
 * Se conserva el nombre y las props para no tocar los nueve sitios que lo
 * usan; `duration` ya no hace nada.
 */

function parse(s: string) {
  const m = s.match(/^(\D*)([\d.,]+)(.*)$/);
  if (!m) return { prefix: "", raw: null as string | null, suffix: s };
  return { prefix: m[1], raw: m[2], suffix: m[3] };
}

export default function CountUp({ to, locale = "es-PE" }: { to: string; duration?: number; locale?: string }) {
  const { prefix, raw, suffix } = parse(to);
  const target = raw != null ? parseFloat(raw.replace(/,/g, "")) : null;
  if (target == null || !Number.isFinite(target)) return <span>{to}</span>;
  const decimals = raw && raw.includes(".") ? raw.split(".")[1].length : 0;

  const formatted = target.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
