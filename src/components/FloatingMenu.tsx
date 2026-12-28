"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, ArrowRight, MessageCircle } from "lucide-react";
import { SERVICE_CATEGORIES, SECTORS, MAIN_NAV, CTA_PRIMARY, CTA_COTIZA, COTIZA_PRODUCCION, mensajeCotiza } from "@/content/navegacion";
import { whatsappLink } from "@/lib/site";
import { mensajePorRuta } from "@/lib/whatsapp-ref";

/**
 * Menú móvil como botón flotante (FAB) abajo a la derecha + WhatsApp.
 * Al pulsar abre un panel oscuro con servicios, sectores, nav y CTAs.
 * Solo visible ≤920px (la nav desktop la sirve el Header). Bloquea el scroll
 * del body mientras está abierto. Cierra al navegar, al pulsar fuera o Escape.
 *
 * Animación con CSS (@keyframes), sin framer-motion: este componente vive en
 * el layout, así que su librería se descargaba en todas las páginas, unos
 * 40 KB comprimidos solo para abrir un menú (auditoría TEC-03, 21-nov-2026).
 * El velo ya no lleva blur, que en celulares baratos traba el scroll (PERF-07).
 */
export default function FloatingMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  // Foco del panel (auditoría UX-02, tarea 3.16): al abrir, el foco va a
  // «Cerrar menú» y no sale del panel con Tab; la cabecera, el contenido y el
  // pie quedan inertes; al cerrar, el foco vuelve a quien lo abrió. La
  // cabecera recibe el estado para su aria-expanded.
  const panelRef = useRef<HTMLDivElement>(null);
  const cerrarRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("hk:menu-estado", { detail: open }));
    if (!open) return;
    const previo = document.activeElement as HTMLElement | null;
    const fuera = Array.from(document.querySelectorAll<HTMLElement>("header, main, footer"));
    fuera.forEach((el) => el.setAttribute("inert", ""));
    const t = window.setTimeout(() => cerrarRef.current?.focus(), 60);
    const atrapar = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !panelRef.current) return;
      const focos = Array.from(panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      if (!focos.length) return;
      const primero = focos[0];
      const ultimo = focos[focos.length - 1];
      if (e.shiftKey && document.activeElement === primero) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    };
    document.addEventListener("keydown", atrapar);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", atrapar);
      fuera.forEach((el) => el.removeAttribute("inert"));
      const destino = previo && document.contains(previo) && previo !== document.body ? previo : document.querySelector<HTMLElement>(".hk-menu-btn");
      destino?.focus();
    };
  }, [open]);

  // El botón de menú vive en la cabecera (Header.tsx) y avisa con este evento.
  useEffect(() => {
    const abrir = () => setOpen(true);
    window.addEventListener("hk:menu", abrir);
    return () => window.removeEventListener("hk:menu", abrir);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const otras = MAIN_NAV.filter((l) => l.href !== "/servicios" && l.href !== "/sectores");

  // Tarjetas personales: tienen su propia botonera de contacto, así que la
  // burbuja de WhatsApp no se muestra (se montaba sobre «Llamar» y «Compartir»).
  // El panel del menú SÍ se dibuja: antes este componente devolvía null aquí,
  // y al tocar el menú de la cabecera la página quedaba bloqueada (sin scroll
  // e inerte) sin ningún panel que cerrar. Auditoría del 27-dic-2026.
  const esTarjeta = !!pathname?.startsWith("/equipo/");

  return (
    <div className="hk-fab-wrap">
      {open && (
          <>
            <div className="hk-fab-ov" onClick={() => setOpen(false)} />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Menú"
              className="hk-fab-panel"
              ref={panelRef}
            >
              <div className="hk-fab-head">
                <Link href="/" onClick={() => setOpen(false)} aria-label="Suggestion — inicio" style={{ font: "var(--fw-bold) var(--fs-lg)/1 var(--font-display)", letterSpacing: "var(--tracking-tight)", color: "var(--white)" }}>
                  Suggestion
                </Link>
                <button ref={cerrarRef} onClick={() => setOpen(false)} aria-label="Cerrar menú" className="hk-fab-close">
                  <X size={18} />
                </button>
              </div>

              <div style={{ padding: "20px 20px 8px", flex: 1 }}>
                <p className="hk-fab-label">Servicios</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 0, marginBottom: 16 }}>
                  {SERVICE_CATEGORIES.map((c) => (
                    <Link key={c.slug} href={`/servicios/${c.slug}`} className="hk-fab-card">
                      {c.label}
                    </Link>
                  ))}
                </div>
                <Link href="/servicios" className="hk-fab-more">Ver todos los servicios →</Link>

                <p className="hk-fab-label" style={{ marginTop: 20 }}>Sectores</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {SECTORS.map((s) => (
                    <Link key={s.href} href={s.href} className="hk-fab-pill">
                      {s.label}
                    </Link>
                  ))}
                </div>

                <div style={{ display: "grid", gap: 2, borderTop: "1px solid var(--hairline-inverse)", marginTop: 18, paddingTop: 8 }}>
                  {otras.map((l) => (
                    <Link key={l.href} href={l.href} className="hk-fab-link">
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="hk-fab-foot">
                {COTIZA_PRODUCCION[pathname] ? (
                  <a href={whatsappLink(mensajeCotiza(COTIZA_PRODUCCION[pathname]))} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="hk-fab-cta">
                    {CTA_COTIZA} <ArrowRight size={16} />
                  </a>
                ) : (
                  // PRUEBA (27-dic-2026): el botón principal ya abre WhatsApp, así que
                  // el segundo botón «WhatsApp» que había al lado sobraba.
                  <a href={CTA_PRIMARY.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="hk-fab-cta">
                    {CTA_PRIMARY.label} <ArrowRight size={16} />
                  </a>
                )}
              </div>
            </div>
          </>
        )}

      {/* Botones flotantes */}
      <div className="hk-fab">
        {!open && !esTarjeta && (
          <a href={whatsappLink(mensajePorRuta(pathname))} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp" className="hk-fab-btn" style={{ background: "#25D366" }}>
            <MessageCircle size={24} color="#fff" />
          </a>
        )}
      </div>

      <style>{`
        /* Solo WhatsApp flota, en todos los anchos. El menú está en la cabecera. */
        .hk-fab { display: flex; position: fixed; right: max(16px, env(safe-area-inset-right)); bottom: max(20px, env(safe-area-inset-bottom)); z-index: 1002; flex-direction: column; gap: 12px; align-items: center; }
        .hk-fab-btn { width: 54px; height: 54px; border-radius: 50%; border: none; cursor: pointer; display: grid; place-items: center; box-shadow: var(--shadow-lg); transition: transform var(--dur-fast) var(--ease-out); }
        .hk-fab-btn:hover { transform: translateY(-2px) scale(1.04); }
        .hk-fab-btn:active { transform: scale(0.94); }
        .hk-fab-ov { position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 1000; animation: hk-fab-fade var(--dur-base, 220ms) var(--ease-out, ease-out) both; }
        .hk-fab-panel { position: fixed; inset: 0; width: 100%; height: 100dvh; overflow-y: auto; background: var(--black); color: var(--white); z-index: 1001; display: flex; flex-direction: column; animation: hk-fab-in 260ms cubic-bezier(.2,.8,.2,1) both; }
        @keyframes hk-fab-fade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes hk-fab-in { from { opacity: 0; transform: translateY(24px) scale(0.96); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .hk-fab-ov, .hk-fab-panel { animation: none; } }
        .hk-fab-head { position: sticky; top: 0; z-index: 2; display: flex; align-items: center; justify-content: space-between; padding: 18px 20px; background: var(--black); border-bottom: 1px solid var(--hairline-inverse); }
        .hk-fab-close { width: 44px; height: 44px; border-radius: 50%; background: var(--ink-700); border: none; color: var(--white); display: grid; place-items: center; cursor: pointer; }
        .hk-fab-label { font: var(--fw-bold) var(--fs-micro)/1 var(--font-accent); text-transform: uppercase; letter-spacing: var(--tracking-label); color: var(--text-on-inverse-mut); margin: 0 0 10px; }
        .hk-fab-card { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 56px; padding: 15px 2px; background: transparent; border: none; border-bottom: 1px solid var(--hairline-inverse); color: var(--white); font: var(--fw-medium) var(--fs-lg)/1.25 var(--font-display); letter-spacing: var(--tracking-snug); text-decoration: none; }
        .hk-fab-card::after { content: "→"; color: var(--cyan); flex-shrink: 0; font-family: var(--font-body); }
        .hk-fab-card:first-child { border-top: 1px solid var(--hairline-inverse); }
        .hk-fab-pill { padding: 11px 16px; border-radius: var(--radius-pill); background: var(--ink-800); border: 1px solid var(--border-on-inverse); color: var(--white); font: var(--fw-light) var(--fs-sm)/1 var(--font-body); white-space: nowrap; text-decoration: none; }
        .hk-fab-more { display: inline-block; font: var(--fw-bold) var(--fs-sm)/1 var(--font-accent); color: var(--cyan); }
        .hk-fab-link { display: block; padding: 13px 0; color: var(--white); font: var(--fw-medium) var(--fs-md)/1 var(--font-body); text-decoration: none; }
        .hk-fab-foot { position: sticky; bottom: 0; background: var(--black); border-top: 1px solid var(--hairline-inverse); padding: 14px 20px calc(14px + env(safe-area-inset-bottom)); display: grid; gap: 10px; }
        .hk-fab-cta { display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 14px; border-radius: var(--radius-pill); background: var(--white); color: var(--black); font: var(--fw-bold) var(--fs-sm)/1 var(--font-accent); text-decoration: none; }
        .hk-fab-wa { display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 12px; border-radius: var(--radius-pill); background: #25D366; color: var(--black); font: var(--fw-bold) var(--fs-sm)/1 var(--font-accent); text-decoration: none; }
      `}</style>
    </div>
  );
}
