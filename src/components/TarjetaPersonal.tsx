"use client";

import { useState } from "react";
import { UserPlus, MessageCircle, Phone, Mail, Share2, Globe, ArrowRight, Check } from "lucide-react";
import { DualReveal } from "@/components/brand/interactive";
import { usePrefersReduced } from "@/components/brand/usePrefersReduced";
import CountUp from "@/components/CountUp";
import { Btn, Blot } from "@/components/brand/parts";
import { aniosActivos, site, whatsappLink } from "@/lib/site";
import { CTA_HABLAR, MSG_HABLAR } from "@/lib/cta";
import type { Talento } from "@/content/equipo";

/**
 * Tarjeta personal digital (destino del QR de la tarjeta física).
 * Mobile-first y coreografiada: la identidad "se arma" al entrar, acciones de
 * un toque (vCard, WhatsApp, llamada, correo, compartir), prueba breve de la
 * agencia y el momento Rorschach de marca al cierre.
 * Coreografía de entrada en CSS PURO (no framer): corre incluso antes de
 * hidratar, no depende de rAF (que se estrangula con batería baja o tabs
 * throttled) y es el mismo patrón hk-enter probado en los heroes del sitio.
 * Framer queda solo para micro-interacciones (whileTap) y decoración.
 */

function Rise({ delay = 0, style, children }: { delay?: number; reduce?: boolean; style?: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div className="hk-rise" style={{ ...style, ["--rise" as string]: `${delay}s` }}>
      {children}
    </div>
  );
}

export default function TarjetaPersonal({ t }: { t: Talento }) {
  const reduce = usePrefersReduced();
  const [copiado, setCopiado] = useState(false);

  const waMsg = `Hola ${t.corto}, escaneé tu tarjeta digital y quiero conversar.`;

  const compartir = async () => {
    const url = `${site.url}/equipo/${t.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${t.nombre} · ${site.name}`, text: `${t.nombre} — ${t.rol}`, url });
        return;
      }
    } catch {
      /* cancelado por el usuario */
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      /* sin clipboard: no romper */
    }
  };

  const accion: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: "15px 12px",
    borderRadius: "var(--radius-sm)",
    border: "1px solid var(--border-on-inverse)",
    background: "var(--ink-800)",
    color: "var(--white)",
    font: "var(--fw-medium) var(--fs-sm)/1 var(--font-body)",
    textDecoration: "none",
    cursor: "pointer",
    transition: "border-color var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out)",
  };

  return (
    <section className="hk-grain" style={{ background: "var(--black)", color: "var(--white)", position: "relative", overflow: "hidden", minHeight: "calc(100vh - 68px)" }}>
      <span className="hk-grain-layer" aria-hidden />
      {/* Mancha de marca flotando al fondo (identidad, no ruido) */}
      <div
        aria-hidden
        className="hk-tp-blot"
        style={{ position: "absolute", top: -70, right: -90, opacity: 0.14, pointerEvents: "none", zIndex: 0 }}
      >
        <Blot shape={1} dual reveal size={340} />
      </div>

      <div style={{ position: "relative", zIndex: 1, maxWidth: 560, margin: "0 auto", padding: "clamp(2.5rem,6vw,4rem) var(--gutter) clamp(3rem,7vw,5rem)" }}>
        {/* Kicker de marca */}
        <Rise reduce={reduce} delay={0.05}>
          <span style={{ font: "var(--fw-bold) var(--fs-micro)/1 var(--font-accent)", textTransform: "uppercase", letterSpacing: "var(--tracking-label)", color: "var(--text-on-inverse-mut)", display: "inline-flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--cyan)" }} aria-hidden />
            {site.name} · Tarjeta digital
          </span>
        </Rise>

        {/* Monograma (foto-ready) */}
        <Rise reduce={reduce} delay={0.14} style={{ marginTop: 26 }}>
          <span style={{ width: 104, height: 104, borderRadius: "50%", padding: 3, background: "linear-gradient(135deg, var(--orange), var(--cyan))", display: "grid" }}>
            {t.foto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={t.foto} alt={`Foto de ${t.nombre}`} style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
            ) : (
              <span style={{ width: "100%", height: "100%", borderRadius: "50%", background: "var(--black)", display: "grid", placeItems: "center", font: "var(--fw-bold) var(--fs-2xl)/1 var(--font-display)", letterSpacing: "0.02em" }}>
                {t.iniciales}
              </span>
            )}
          </span>
        </Rise>

        {/* Identidad */}
        <Rise reduce={reduce} delay={0.23}>
          <h1 style={{ font: "var(--fw-bold) var(--fs-3xl)/1.02 var(--font-display)", letterSpacing: "var(--tracking-tight)", color: "var(--white)", margin: "22px 0 0", maxWidth: "12ch" }}>{t.nombre}</h1>
        </Rise>
        <Rise reduce={reduce} delay={0.3}>
          <p style={{ font: "var(--fw-bold) var(--fs-xs)/1.3 var(--font-accent)", textTransform: "uppercase", letterSpacing: "var(--tracking-label)", color: "var(--cyan)", margin: "12px 0 0" }}>{t.rol}</p>
        </Rise>
        <Rise reduce={reduce} delay={0.37}>
          <p style={{ font: "var(--fw-light) var(--fs-md)/1.6 var(--font-body)", color: "var(--text-on-inverse-mut)", margin: "16px 0 0", maxWidth: "44ch" }}>{t.bio}</p>
        </Rise>

        {/* Especialidades */}
        <Rise reduce={reduce} delay={0.44} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18 }}>
          {t.especialidades.map((e) => (
            <span key={e} style={{ font: "var(--fw-light) var(--fs-xs)/1 var(--font-body)", color: "var(--text-on-inverse-mut)", border: "1px solid var(--border-on-inverse)", borderRadius: 999, padding: "7px 13px" }}>
              {e}
            </span>
          ))}
        </Rise>

        {/* Acciones de un toque */}
        <Rise reduce={reduce} delay={0.52} style={{ marginTop: 30 }}>
          <a className="hk-tp-tap" href={`/api/vcard/${t.slug}`} style={{ ...accion, background: "var(--cyan)", border: "none", color: "var(--black)", font: "var(--fw-bold) var(--fs-md)/1 var(--font-body)", padding: "17px 12px" }}>
            <UserPlus size={19} strokeWidth={2.2} /> Guardar contacto
          </a>
        </Rise>
        <Rise reduce={reduce} delay={0.6} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
          <a className="hk-tp-btn" data-ref="no" href={`https://wa.me/${t.whatsapp}?text=${encodeURIComponent(waMsg)}`} target="_blank" rel="noopener noreferrer" style={accion}>
            <MessageCircle size={17} style={{ color: "#25D366" }} /> WhatsApp
          </a>
          <a className="hk-tp-btn" href={`tel:${t.telefono}`} style={accion}>
            <Phone size={17} style={{ color: "var(--cyan)" }} /> Llamar
          </a>
          <a className="hk-tp-btn" href={`mailto:${t.email}`} style={accion}>
            <Mail size={17} style={{ color: "var(--orange)" }} /> Correo
          </a>
          <button className="hk-tp-btn" onClick={compartir} style={accion} type="button">
            {copiado ? <Check size={17} style={{ color: "var(--cyan)" }} /> : <Share2 size={17} style={{ color: "var(--white)" }} />}
            {copiado ? "¡Enlace copiado!" : "Compartir"}
          </button>
        </Rise>
        <Rise reduce={reduce} delay={0.66} style={{ textAlign: "center" }}>
          <a href="/" className="hk-ulink" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 18, font: "var(--fw-light) var(--fs-sm)/1 var(--font-body)", color: "var(--text-on-inverse-mut)" }}>
            <Globe size={15} style={{ color: "var(--cyan)" }} /> {site.domain}
          </a>
        </Rise>

        {/* Prueba breve de la agencia */}
        {/* Dos por fila: con cuatro cifras, tres columnas dejaban una sola
            colgando en la segunda fila de una tarjeta pensada para el celular. */}
        <Rise reduce={reduce} delay={0.74} style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "18px 12px", marginTop: 38, paddingTop: 26, borderTop: "1px solid var(--hairline-inverse)" }}>
          {[
            [String(aniosActivos()), "años"],
            ["+50", "marcas atendidas"],
            ["24", "marcas inmobiliarias"],
            ["19", "marcas de vehículos"],
          ].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ font: "var(--fw-bold) var(--fs-xl)/1 var(--font-display)", color: "var(--white)" }}>
                <CountUp to={v} />
              </div>
              <span style={{ font: "var(--fw-light) var(--fs-micro)/1.3 var(--font-body)", textTransform: "uppercase", letterSpacing: "var(--tracking-label)", color: "var(--text-on-inverse-mut)" }}>{l}</span>
            </div>
          ))}
        </Rise>

        {/* Momento de marca: el Rorschach interactivo */}
        <Rise reduce={reduce} delay={0.82} style={{ marginTop: 44, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <span style={{ font: "var(--fw-bold) var(--fs-micro)/1 var(--font-accent)", textTransform: "uppercase", letterSpacing: "var(--tracking-label)", color: "var(--text-on-inverse-mut)" }}>
            {site.tagline}
          </span>
          <DualReveal shape={1} size={300} />
        </Rise>

        {/* CTA para el prospecto que recibió la tarjeta */}
        <Rise reduce={reduce} delay={0.9} style={{ marginTop: 40 }}>
          <div style={{ padding: "var(--space-6)", border: "1px solid var(--border-on-inverse)", borderRadius: "var(--radius-md)", background: "var(--ink-800)" }}>
            <p style={{ font: "var(--fw-medium) var(--fs-lg)/1.3 var(--font-display)", letterSpacing: "var(--tracking-snug)" }}>
              ¿Tienes un negocio? Hablemos 30 minutos.
            </p>
            <p style={{ font: "var(--fw-light) var(--fs-sm)/1.55 var(--font-body)", color: "var(--text-on-inverse-mut)", marginTop: 8 }}>
              Consultoría cero, gratis: nos cuentas tu problema o lo que quieres mejorar y te proponemos el camino.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
              <Btn as="a" href={whatsappLink(MSG_HABLAR)} target="_blank" rel="noopener noreferrer" variant="insight" size="md">
                {CTA_HABLAR} <ArrowRight size={16} />
              </Btn>
              <Btn as="a" href="/casos" variant="ghostDark" size="md">
                Ver resultados
              </Btn>
            </div>
          </div>
        </Rise>
      </div>

      <style>{`
        .hk-tp-btn:hover { border-color: var(--cyan) !important; background: var(--ink-700) !important; }
        .hk-tp-btn, .hk-tp-tap { transition: transform 120ms var(--ease-out); }
        .hk-tp-btn:active { transform: scale(0.97); }
        .hk-tp-tap:active { transform: scale(0.98); }
        .hk-tp-blot { animation: hk-tp-flota 14s ease-in-out infinite; }
        @keyframes hk-tp-flota { 0%, 100% { transform: none; } 50% { transform: translateY(26px) rotate(4deg); } }
        @media (prefers-reduced-motion: reduce) { .hk-tp-blot { animation: none; } .hk-tp-btn:active, .hk-tp-tap:active { transform: none; } }
        .hk-rise { opacity: 0; animation: hk-rise-in 0.7s var(--ease-out) var(--rise, 0s) both; }
        @keyframes hk-rise-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .hk-rise { animation: none; opacity: 1; } }
      `}</style>
    </section>
  );
}
