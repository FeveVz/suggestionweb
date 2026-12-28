'use client';

import React from 'react';
import { m, LazyMotion, AnimatePresence } from 'framer-motion';
import { usePrefersReduced } from './usePrefersReduced';
import { Label, Btn, Blot } from './parts';
import { whatsappLink } from '@/lib/site';
import { CTA_HABLAR, MSG_HABLAR } from '@/lib/cta';

const BLOT = (shape: number, tint: 'orange' | 'cyan') => `/assets/blots/blot-${shape}-${tint}.png`;

export { usePrefersReduced };

const cargarAnimacion = () => import('./motion-features').then((r) => r.default);

/* RevealController vive en ./RevealController.tsx (sin framer-motion: va en el layout). */

/* ============================================================
   DualReveal — la pieza estrella. La mancha es naranja
   ("lo que el mercado ve") y se revela en cian ("lo que vemos
   nosotros") al arrastrar la costura. Idle: barre sola.
   ============================================================ */
export function DualReveal({ shape = 3, size = 400 }: { shape?: number; size?: number }) {
  const [pct, setPct] = React.useState(52);
  const [touched, setTouched] = React.useState(false);
  const [enPantalla, setEnPantalla] = React.useState(true);
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = usePrefersReduced();

  // Fuera de pantalla no se anima: antes re-renderizaba React a 60 fps sin
  // pausa aunque nadie lo viera (auditoría UX-15).
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setEnPantalla(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (touched || reduce || !enPantalla) {
      if (reduce) setPct(50);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      setPct(50 + Math.sin((t - t0) / 1100) * 24);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [touched, reduce, enPantalla]);

  const setFromX = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPct(Math.max(5, Math.min(95, p)));
  };

  const start = (e: React.MouseEvent | React.TouchEvent) => {
    setTouched(true);
    const move = (ev: MouseEvent | TouchEvent) => {
      const cx = 'touches' in ev ? ev.touches[0].clientX : (ev as MouseEvent).clientX;
      setFromX(cx);
    };
    const end = () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', end);
      document.removeEventListener('touchmove', move);
      document.removeEventListener('touchend', end);
    };
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', end);
    document.addEventListener('touchmove', move, { passive: true });
    document.addEventListener('touchend', end);
    const cx = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setFromX(cx);
  };

  const teclas = (e: React.KeyboardEvent) => {
    const paso = e.shiftKey ? 15 : 5;
    const dest =
      e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? pct - paso :
      e.key === 'ArrowRight' || e.key === 'ArrowUp' ? pct + paso :
      e.key === 'Home' ? 5 : e.key === 'End' ? 95 : null;
    if (dest === null) return;
    e.preventDefault();
    setTouched(true);
    setPct(Math.max(5, Math.min(95, dest)));
  };

  const marketWins = pct > 55;
  const usWins = pct < 45;

  return (
    <figure className="hk-hero-art" style={{ margin: 0, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, width: '100%' }}>
      <div
        ref={ref}
        onMouseDown={start}
        onTouchStart={start}
        onKeyDown={teclas}
        role="slider"
        tabIndex={0}
        aria-label="Costura entre lo que el mercado ve y lo que vemos nosotros"
        aria-valuemin={5}
        aria-valuemax={95}
        aria-valuenow={Math.round(pct)}
        aria-valuetext={`${Math.round(100 - pct)} % de lo que vemos nosotros a la vista`}
        style={{ position: 'relative', width: '100%', maxWidth: size, aspectRatio: '1.35', cursor: 'ew-resize', touchAction: 'none', userSelect: 'none' }}
      >
        <img fetchPriority="low" src={BLOT(shape, 'orange')} alt="" draggable={false} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain' }} />
        <img fetchPriority="low" src={BLOT(shape, 'cyan')} alt="" draggable={false} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', clipPath: `inset(0 0 0 ${pct}%)` }} />
        <div style={{ position: 'absolute', top: '-6%', bottom: '-6%', left: `${pct}%`, width: 2, background: 'linear-gradient(var(--orange), var(--cyan))', transform: 'translateX(-1px)' }}>
          <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 38, height: 38, borderRadius: '50%', background: 'var(--black)', border: '1px solid var(--white)', display: 'grid', placeItems: 'center', boxShadow: '0 4px 18px rgba(0,0,0,.45)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 7-5 5 5 5" /><path d="m15 7 5 5-5 5" /></svg>
          </span>
        </div>
      </div>
      <figcaption className="hk-dual-cap" style={{ font: 'var(--fw-bold) var(--fs-micro)/1.25 var(--font-accent)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-label)', maxWidth: size }}>
        <span style={{ color: 'var(--orange)', opacity: marketWins ? 1 : 0.45, transition: 'opacity var(--dur-base)' }}>Lo que el mercado ve</span>
        <span style={{ color: 'var(--cyan)', opacity: usWins ? 1 : 0.45, transition: 'opacity var(--dur-base)' }}>Lo que vemos nosotros</span>
      </figcaption>
      {/* --text-muted (#696969) sobre negro da 3,83:1 y el minimo para texto
          pequeño es 4,5:1. Es el mismo error que ya aparecio en .hk-sectorrow-num
          y en "PASO n / 3": token de fondo claro usado sobre oscuro. Sobre
          oscuro va --text-on-inverse-mut (#b3b3b3, 10:1). */}
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, font: 'var(--fw-light) var(--fs-xs) var(--font-body)', color: 'var(--text-on-inverse-mut)' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 8 4 4-4 4" /><path d="M2 12h20" /><path d="m6 8-4 4 4 4" /></svg>
        {touched ? 'Esto es lo que cambia un buen marketing.' : 'Arrastra o usa las flechas y descúbrelo.'}
      </span>
    </figure>
  );
}

/* ============================================================
   Percepcion — "Elige lo que vendes" (test de percepción aplicado
   al negocio del visitante): (1) elige su rubro tocando una FOTO
   REAL de nuestro trabajo → (2) SU producto se anota con lo que ven
   tres compradores distintos → (3) lección de venta personalizada
   + CTA. El Rorschach queda como fallback elegante ("otro rubro").
   ============================================================ */

type Mirada = { quien: string; ve: string; dot: string; pos: React.CSSProperties };

type RubroTest = {
  k: string;
  chip: string; // etiqueta del selector
  cosa: string; // "tu lote", "tu auto"…
  img: string;
  alt: string;
  miradas: Mirada[];
  prueba: string; // evidencia del método, específica del rubro
};

const POS: React.CSSProperties[] = [
  { top: '4%', left: '52%' },
  { top: '40%', left: '-3%' },
  { top: '72%', left: '46%' },
];

const RUBROS_TEST: RubroTest[] = [
  {
    k: 'lotes', chip: 'Lotes y casas', cosa: 'tu proyecto',
    img: '/assets/sectores/inmobiliario.webp', alt: 'Render de proyecto inmobiliario',
    // Caso de septiembre, con su frase exacta (guardarraíles del caso): nunca
    // «la pauta vendió 18» ni la cifra de facturación del caso antiguo.
    prueba: 'los 18 lotes cerrados por leads que entraron durante el período de pauta de Ceinys, medidos al 29 de septiembre de 2026',
    miradas: [
      { quien: 'El inversionista', ve: 'plusvalía: comprar hoy, vender al doble', dot: 'var(--cyan)', pos: POS[0] },
      { quien: 'La pareja joven', ve: 'el patio donde crecerán sus hijos', dot: 'var(--orange)', pos: POS[1] },
      { quien: 'El escéptico', ve: '“¿tendrá los papeles en regla?”', dot: 'var(--ink-300)', pos: POS[2] },
    ],
  },
  {
    k: 'autos', chip: 'Autos', cosa: 'tu auto',
    img: '/assets/wall/wall-10.webp', alt: 'Camioneta en exhibición nocturna en la plaza',
    prueba: 'los 8 autos que Autoniza vendió en dos eventos',
    miradas: [
      { quien: 'El papá práctico', ve: 'espacio, consumo y garantía', dot: 'var(--cyan)', pos: POS[0] },
      { quien: 'El de 28', ve: 'cómo se verá llegando en él', dot: 'var(--orange)', pos: POS[1] },
      { quien: 'El escéptico', ve: 'las cuotas que no quiere pagar', dot: 'var(--ink-300)', pos: POS[2] },
    ],
  },
  {
    k: 'viajes', chip: 'Hoteles y viajes', cosa: 'tu destino',
    // Sin foto propia del destino todavía: la mancha antes que una captura ajena (CON-18).
    img: BLOT(3, 'orange'), alt: 'Mancha de marca de Suggestion',
    prueba: 'las 75 reservas de Hoteles Señor de Luren',
    miradas: [
      { quien: 'La pareja', ve: 'la escapada que se deben hace meses', dot: 'var(--cyan)', pos: POS[0] },
      { quien: 'La mamá', ve: '“¿es seguro para los niños?”', dot: 'var(--orange)', pos: POS[1] },
      { quien: 'El comparador', ve: '“¿está más barato en Booking?”', dot: 'var(--ink-300)', pos: POS[2] },
    ],
  },
  {
    k: 'producto', chip: 'Productos y consumo', cosa: 'tu producto',
    img: '/assets/sectores/marcas.webp', alt: 'Producto artesanal de marca de consumo',
    prueba: 'los 15 contratos de Granjas Bonanza',
    miradas: [
      { quien: 'El antojado', ve: 'el gusto que se va a dar el sábado', dot: 'var(--cyan)', pos: POS[0] },
      { quien: 'La mamá', ve: '“¿será fresco y confiable?”', dot: 'var(--orange)', pos: POS[1] },
      { quien: 'El tacaño', ve: '“está más caro que en el mercado”', dot: 'var(--ink-300)', pos: POS[2] },
    ],
  },
];

/** Fallback para "otro rubro": la mancha (la regla es la misma). */
const RUBRO_OTRO: RubroTest = {
  k: 'otro', chip: 'Mi rubro es otro', cosa: 'tu producto',
  img: BLOT(1, 'cyan'), alt: 'Mancha del test de percepción',
  prueba: 'los casos publicados, contados en ventas cerradas: lotes, autos, reservas y contratos',
  miradas: [
    { quien: 'El inversionista', ve: 'retorno', dot: 'var(--cyan)', pos: POS[0] },
    { quien: 'La mamá de 34', ve: 'seguridad para los suyos', dot: 'var(--orange)', pos: POS[1] },
    { quien: 'El escéptico', ve: 'un gasto que puede esperar', dot: 'var(--ink-300)', pos: POS[2] },
  ],
};

export function Percepcion({ shape = 1 }: { shape?: number }) {
  void shape;
  type Fase = 'ask' | 'scan' | 'reveal' | 'lesson';
  const [fase, setFase] = React.useState<Fase>('ask');
  const [sel, setSel] = React.useState<RubroTest | null>(null);
  const reduce = usePrefersReduced();

  // Coreografía: elegir → escaneo (1.6s) → miradas (6s de lectura) → lección.
  React.useEffect(() => {
    if (fase === 'scan') {
      const t = setTimeout(() => setFase('reveal'), 1600);
      return () => clearTimeout(t);
    }
    if (fase === 'reveal') {
      const t = setTimeout(() => setFase('lesson'), 6200);
      return () => clearTimeout(t);
    }
  }, [fase]);

  const elegir = (r: RubroTest) => {
    setSel(r);
    setFase(reduce ? 'lesson' : 'scan');
    // En el celular la pregunta va arriba y las fotos debajo; al elegir, la
    // imagen vuelve a quedar primero, así que se sube a la pieza para verla.
    if (window.matchMedia('(max-width: 920px)').matches) {
      document.getElementById('percepcion')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
    import('@/lib/tracking').then((m) => m.track('view_item', { origen: 'percepcion', rubro: r.k })).catch(() => {});
  };

  const chip: React.CSSProperties = { font: 'var(--fw-medium) var(--fs-sm)/1.3 var(--font-body)', color: 'var(--white)', background: 'transparent', border: '1px solid var(--border-on-inverse)', borderRadius: 'var(--radius-md)', padding: '12px 18px', cursor: 'pointer', transition: 'border-color var(--dur-fast) var(--ease-out), background var(--dur-fast) var(--ease-out)' };
  const esBlot = sel?.k === 'otro';
  const paso = fase === 'ask' ? 1 : fase === 'lesson' ? 3 : 2;
  const fadeSlide = {
    initial: reduce ? {} : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: reduce ? {} : { opacity: 0, y: -12 },
    transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <LazyMotion features={cargarAnimacion} strict>
    <section id="percepcion" style={{ background: 'var(--black)', color: 'var(--white)', padding: 'var(--section-y-tight) 0 var(--section-y)', position: 'relative', overflow: 'hidden', scrollMarginTop: 58 }}>
      <div className={`hk-perc hk-perc-${fase}`} style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--gutter)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(2rem,5vw,4.5rem)', alignItems: 'center' }}>
        {/* Estímulo: selector visual (2×2 de trabajo real) → morph → escaneo → miradas */}
        <div style={{ display: 'grid', placeItems: 'center', minHeight: 380 }}>
          {fase === 'ask' ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, width: '100%', maxWidth: 460 }}>
              {RUBROS_TEST.map((r, i) => (
                <m.button
                  key={r.k}
                  onClick={() => elegir(r)}
                  className="hk-perc-cell"
                  initial={reduce ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ duration: 0.5, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={reduce ? undefined : { y: -4 }}
                  style={{ position: 'relative', padding: 0, border: '1px solid var(--border-on-inverse)', borderRadius: 'var(--radius-md)', overflow: 'hidden', cursor: 'pointer', background: 'var(--ink-800)', aspectRatio: '4 / 3' }}
                >
                  <m.img layoutId={reduce ? undefined : `perc-${r.k}`} src={r.img} alt={r.alt} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span aria-hidden style={{ position: 'absolute', top: 10, left: 12, font: 'var(--fw-bold) var(--fs-micro)/1 var(--font-accent)', letterSpacing: 'var(--tracking-label)', color: 'var(--cyan)', textShadow: '0 1px 6px rgba(0,0,0,0.8)' }}>0{i + 1}</span>
                  <span style={{ position: 'absolute', inset: 'auto 0 0 0', padding: '20px 12px 10px', background: 'linear-gradient(transparent, rgba(0,0,0,0.88))', font: 'var(--fw-bold) var(--fs-sm)/1.1 var(--font-accent)', color: 'var(--white)', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    {r.chip} <span className="hk-perc-arrow" aria-hidden>↗</span>
                  </span>
                </m.button>
              ))}
            </div>
          ) : (
            <div style={{ position: 'relative', width: '100%', maxWidth: 460 }}>
              {esBlot ? (
                <img src={sel!.img} alt={sel!.alt} className="hk-fadein" style={{ width: '78%', margin: '0 auto', display: 'block' }} />
              ) : (
                <m.img
                  layoutId={reduce ? undefined : `perc-${sel!.k}`}
                  src={sel!.img}
                  alt={sel!.alt}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-on-inverse)', display: 'block', boxShadow: 'var(--shadow-lg)' }}
                />
              )}
              {/* Barrido de escaneo: "leyendo las miradas" */}
              {fase === 'scan' && !esBlot && (
                <div style={{ position: 'absolute', inset: 0, borderRadius: 'var(--radius-md)', overflow: 'hidden', pointerEvents: 'none' }} aria-hidden>
                  <m.div
                    initial={{ top: '-30%' }}
                    animate={{ top: '110%' }}
                    transition={{ duration: 1.15, delay: 0.35, ease: 'easeInOut' }}
                    style={{ position: 'absolute', left: 0, right: 0, height: '26%', background: 'linear-gradient(180deg, transparent, rgba(0,191,255,0.34), rgba(0,191,255,0.10), transparent)', borderTop: '1px solid rgba(0,191,255,0.55)' }}
                  />
                </div>
              )}
              {fase === 'scan' && (
                <m.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', left: '50%', bottom: 14, transform: 'translateX(-50%)', font: 'var(--fw-bold) var(--fs-micro)/1 var(--font-accent)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-label)', color: 'var(--cyan)', background: 'rgba(0,0,0,0.72)', border: '1px solid rgba(0,191,255,0.4)', borderRadius: 'var(--radius-pill)', padding: '8px 14px', backdropFilter: 'blur(4px)', whiteSpace: 'nowrap' }}>
                  <span className="hk-perc-blink" aria-hidden>●</span>&nbsp; Tres compradores, tres miradas
                </m.span>
              )}
              {/* Pins de compradores: caen con física + anillo */}
              {(fase === 'reveal' || fase === 'lesson') &&
                sel!.miradas.map((p, i) => (
                  <m.div
                    key={p.quien}
                    initial={reduce ? false : { opacity: 0, y: -22, scale: 0.85 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 22, delay: fase === 'reveal' ? 0.25 + i * 0.85 : 0 }}
                    className="hk-perc-nota"
                    style={{ position: 'absolute', ...p.pos }}
                  >
                    <span className="hk-perc-dot" style={{ background: p.dot, animationDelay: reduce || fase === 'lesson' ? '0s' : `${0.25 + i * 0.85}s` }} aria-hidden />
                    <span className="hk-perc-card" style={{ borderLeft: `3px solid ${p.dot}` }}>
                      <strong style={{ display: 'block', font: 'var(--fw-bold) var(--fs-xs)/1.2 var(--font-accent)', color: 'var(--white)' }}>{p.quien}</strong>
                      <span style={{ font: 'var(--fw-light) var(--fs-xs)/1.35 var(--font-body)', color: 'var(--text-on-inverse-mut)' }}>ve {p.ve}</span>
                    </span>
                  </m.div>
                ))}
            </div>
          )}
        </div>

        {/* Guion de 3 actos (transiciones coreografiadas) */}
        <div style={{ minHeight: 340, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <Label tone="onDark" dot>Test de percepción</Label>
            <span aria-hidden style={{ font: 'var(--fw-bold) var(--fs-micro)/1 var(--font-accent)', letterSpacing: 'var(--tracking-label)', color: 'var(--text-on-inverse-mut)' }}>
              PASO <span style={{ color: 'var(--cyan)' }}>{paso}</span> / 3
            </span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            {fase === 'ask' && (
              <m.div key="ask" {...fadeSlide}>
                <h2 style={{ font: 'var(--fw-bold) var(--fs-3xl)/1.04 var(--font-display)', letterSpacing: 'var(--tracking-tight)', color: 'var(--white)', margin: '14px 0 0', maxWidth: '16ch' }}>
                  ¿Qué vendes tú?
                </h2>
                <p style={{ font: 'var(--fw-light) var(--fs-md)/1.55 var(--font-body)', color: 'var(--text-on-inverse-mut)', margin: '18px 0 26px', maxWidth: '40ch' }}>
                  Cada comprador evalúa lo mismo con criterios distintos. Elige tu rubro y te mostramos <strong style={{ color: 'var(--white)', fontWeight: 700 }}>las tres miradas que deciden tu venta</strong>.
                </p>
                <button onClick={() => elegir(RUBRO_OTRO)} className="hk-chip" style={chip}>
                  Mi rubro es otro →
                </button>
              </m.div>
            )}
            {(fase === 'scan' || fase === 'reveal') && (
              <m.div key="mid" {...fadeSlide}>
                <h2 style={{ font: 'var(--fw-bold) var(--fs-3xl)/1.04 var(--font-display)', letterSpacing: 'var(--tracking-tight)', color: 'var(--white)', margin: '14px 0 0', maxWidth: '17ch' }}>
                  {esBlot ? <>Cualquier rubro. <span style={{ color: 'var(--cyan)' }}>El mismo principio</span>.</> : <>Mismo producto. <span style={{ color: 'var(--cyan)' }}>Tres compradores</span>.</>}
                </h2>
                <p style={{ font: 'var(--fw-light) var(--fs-md)/1.55 var(--font-body)', color: 'var(--text-on-inverse-mut)', margin: '18px 0 26px', maxWidth: '40ch' }}>
                  {fase === 'scan' ? <>{esBlot ? 'Tu oferta' : sel!.cosa.charAt(0).toUpperCase() + sel!.cosa.slice(1)} no se ve igual desde cada comprador.</> : <>Tres perfiles. Tres decisiones de compra distintas — sobre {esBlot ? 'la misma oferta' : `el mismo ${sel!.cosa.replace('tu ', '')}`}.</>}
                </p>
                <m.button
                  onClick={() => setFase('lesson')}
                  className="hk-chip"
                  style={{ ...chip, visibility: fase === 'reveal' ? 'visible' : 'hidden' }}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: fase === 'reveal' ? 1 : 0 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                >
                  Ver la conclusión →
                </m.button>
              </m.div>
            )}
            {fase === 'lesson' && (
              <m.div key="lesson" {...fadeSlide}>
                <h2 style={{ font: 'var(--fw-bold) var(--fs-3xl)/1.04 var(--font-display)', letterSpacing: 'var(--tracking-tight)', color: 'var(--white)', margin: '14px 0 0', maxWidth: '17ch' }}>
                  Tu venta se decide en la <span style={{ color: 'var(--cyan)' }}>percepción</span>.
                </h2>
                <p style={{ font: 'var(--fw-light) var(--fs-md)/1.55 var(--font-body)', color: 'var(--text-on-inverse-mut)', margin: '18px 0 8px', maxWidth: '42ch' }}>
                  {sel!.k === 'otro'
                    ? <>Cada perfil percibe un valor distinto en la misma oferta. Un solo mensaje para todos <strong style={{ color: 'var(--white)', fontWeight: 700 }}>desperdicia inversión</strong>.</>
                    : <>{sel!.miradas[0].quien}, {sel!.miradas[1].quien.charAt(0).toLowerCase() + sel!.miradas[1].quien.slice(1)} y {sel!.miradas[2].quien.charAt(0).toLowerCase() + sel!.miradas[2].quien.slice(1)} no compran el mismo {sel!.cosa.replace('tu ', '')}: compran lo que perciben. Un solo mensaje para los tres <strong style={{ color: 'var(--white)', fontWeight: 700 }}>desperdicia inversión</strong>.</>}
                </p>
                <p style={{ font: 'var(--fw-light) var(--fs-md)/1.55 var(--font-body)', color: 'var(--text-on-inverse-mut)', margin: '0 0 26px', maxWidth: '42ch' }}>
                  Nuestra estrategia empieza ahí: <strong style={{ color: 'var(--white)', fontWeight: 700 }}>identificamos los perfiles que deciden tu venta</strong> y construimos el mensaje que cada uno necesita ver. Es el mismo método detrás de {sel!.prueba}.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Btn as="a" href={whatsappLink(MSG_HABLAR)} target="_blank" rel="noopener noreferrer" variant="insight" size="md">{CTA_HABLAR}</Btn>
                  <button onClick={() => { setFase('ask'); setSel(null); }} className="hk-chip" style={chip}>
                    Probar con otro rubro
                  </button>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        .hk-perc-cell img { filter: grayscale(0.45) brightness(0.92); transition: filter 0.45s var(--ease-out), transform 0.6s var(--ease-out); }
        .hk-perc-cell:hover img { filter: none; transform: scale(1.05); }
        .hk-perc-cell:hover { border-color: var(--cyan) !important; }
        .hk-perc-arrow { color: var(--cyan); transition: transform var(--dur-fast) var(--ease-out); }
        .hk-perc-cell:hover .hk-perc-arrow { transform: translate(2px, -2px); }
        .hk-perc-blink { animation: hk-blink 1s steps(2, start) infinite; }
        @keyframes hk-blink { to { visibility: hidden; } }
        .hk-perc-nota { display: flex; align-items: flex-start; gap: 8px; max-width: min(215px, 56vw); z-index: 2; }
        .hk-perc-dot { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; margin-top: 4px; border: 2px solid rgba(255,255,255,0.85); animation: hk-ring 1s var(--ease-out) both; }
        .hk-perc-card { display: block; background: rgba(8,8,8,0.88); border: 1px solid var(--border-on-inverse); border-radius: var(--radius-sm); padding: 8px 11px; backdrop-filter: blur(5px); box-shadow: var(--shadow-md); }
        @keyframes hk-ring { 0% { box-shadow: 0 0 0 0 rgba(255,255,255,0.5); } 100% { box-shadow: 0 0 0 16px rgba(255,255,255,0); } }
        @media (prefers-reduced-motion: reduce) { .hk-perc-dot { animation: none; } .hk-perc-blink { animation: none; } .hk-perc-cell img { filter: none; } }
      `}</style>
    </section>
    </LazyMotion>
  );
}
