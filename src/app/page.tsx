import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, ArrowDown, Phone, Mail, Building2, Car, Luggage, ShoppingBag, Stethoscope, Sprout, Wine,
  SearchX, UserX, Hourglass, BadgeDollarSign, MonitorX, EyeOff, MessageCircle, Video, ClipboardCheck,
} from "lucide-react";
import { Section, Btn, TaglineStrip, Blot } from "@/components/brand/parts";
import { Percepcion } from "@/components/brand/interactive";
import AuditForm from "@/components/AuditForm";
import ProofBar from "@/components/ProofBar";
import HeroPortada from "@/components/HeroPortada";
import ClientLogos from "@/components/ClientLogos";
import SectorList from "@/components/SectorList";
import SectionHeading from "@/components/SectionHeading";
import Faq from "@/components/Faq";
import CountUp from "@/components/CountUp";
import Magnetic from "@/components/Magnetic";
import MetodoPinned from "@/components/MetodoPinned";
import WorkWall from "@/components/WorkWall";
import ScrollBlot from "@/components/ScrollBlot";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { faqPageSchema, webPageSchema } from "@/lib/schema";
import { site, whatsappLink, ORG_ID } from "@/lib/site";
import { SERVICE_CATEGORIES } from "@/content/navegacion";
import { desdeCategoria } from "@/content/precios";
import { fotoPortafolio } from "@/content/portafolio-fotos";

/**
 * ── Orden de la home (octubre de 2026) ────────────────────────────────────
 * El orden sigue las preguntas que se hace quien llega, en el orden en que se
 * las hace, y todo termina en un solo paso: agendar la consultoría cero.
 *
 *   1. ¿Qué hacen y para quién?            → hero, con el botón ya visible
 *   2. ¿Son de verdad? ¿Quiénes son?       → cifras, equipo y logos
 *   3. ¿Me resuelven MI problema?          → seis problemas, cada uno con su solución
 *   4. ¿Lo han hecho antes?                → casos con cifras reales
 *   5. ¿Cómo empiezo y qué me cuesta?      → la consultoría cero, en tres pasos
 *   6. ¿Trabajan con mi rubro?             → rubros (y el test por rubro)
 *   7. ¿Qué venden exactamente y cuánto?   → servicios con precio "desde"
 *   8. ¿Cómo trabajan? ¿Por qué ustedes?   → portafolio, método, razones
 *   9. Mis dudas                           → preguntas frecuentes
 *  10. Agendar                             → cierre con formulario
 *
 * Antes, los casos estaban en la pantalla 6,5 del celular y la forma de empezar
 * no estaba explicada en ningún sitio de la home: había dos ofertas gratuitas
 * distintas (llamada y auditoría) compitiendo entre sí.
 */

/** La acción de toda la página. WhatsApp porque es el canal que la gente usa
 *  (Meta cuenta 27 clics a WhatsApp por cada 4 formularios), y el mensaje
 *  nombra la consultoría para que en la bandeja se sepa de dónde vino. */
const WA_CONSULTORIA = whatsappLink("Hola Suggestion, quiero agendar mi consultoría cero.");

/**
 * Entrada por el problema, no por el servicio.
 *
 * Sale de la tabla de /servicios ("Lo que te pasa · Dónde suele estar la causa
 * · Por dónde empezar"), la pieza más clara que hay escrita en el sitio. Aquí
 * va en la voz del cliente —"no me llegan clientes", no "no llegan
 * contactos"— y cada solución lleva a la página del servicio.
 *
 * `efecto` (30-dic-2026) es lo que pasa si no se resuelve: el segundo paso de
 * la técnica de Paulo Restrepo (docs-fuente/24). Se escribe sin cifras.
 */
const PROBLEMAS: { problema: string; causa: string; efecto: string; Icono: typeof Car; lleva: { label: string; href: string }[] }[] = [
  { problema: "No me llegan clientes nuevos", causa: "Nadie sabe que existes, o no te encuentran cuando te buscan.", efecto: "Quien te busca hoy le compra a otro.", Icono: SearchX, lleva: [{ label: "Publicidad digital", href: "/servicios/publicidad-digital" }, { label: "SEO", href: "/servicios/seo" }] },
  { problema: "Me escriben, pero no compran", causa: "Le hablas al público equivocado o nadie filtra quién está listo para comprar.", efecto: "Tu equipo gasta el día en gente que no iba a comprar.", Icono: UserX, lleva: [{ label: "Estrategia", href: "/servicios/estrategia" }, { label: "CRM", href: "/servicios/crm-automatizacion" }] },
  { problema: "Preguntan y después desaparecen", causa: "Nadie les responde a tiempo: el interés dura menos de lo que crees.", efecto: "La venta por la que pagaste se la lleva quien respondió primero.", Icono: Hourglass, lleva: [{ label: "CRM y automatización", href: "/servicios/crm-automatizacion" }] },
  { problema: "Solo me comparan por precio", causa: "No hay una razón visible para elegirte a ti y no al de al lado.", efecto: "Cada venta te deja menos, porque la cierras bajando el precio.", Icono: BadgeDollarSign, lleva: [{ label: "Branding", href: "/servicios/branding" }, { label: "Contenido", href: "/servicios/marca-contenido" }] },
  { problema: "Mi web no vende", causa: "La página tarda en cargar o no guía a nadie a escribirte; casi nunca es el diseño.", efecto: "Pagas publicidad para llevar gente a una página de la que se va.", Icono: MonitorX, lleva: [{ label: "Desarrollo web", href: "/servicios/desarrollo-web" }] },
  { problema: "En la calle nadie me ve", causa: "Toda tu inversión está en la pantalla y tu local no se nota.", efecto: "La gente pasa por tu puerta y entra al local de al lado.", Icono: EyeOff, lleva: [{ label: "BTL y activaciones", href: "/servicios/btl" }, { label: "Imprenta", href: "/servicios/imprenta" }] },
];

/** La consultoría cero, en tres pasos. Definición del owner (2026-10-15):
 *  30 minutos en los que el cliente cuenta su problema o lo que quiere
 *  mejorar, para entender su necesidad y proponerle los caminos y servicios
 *  que encajan con su objetivo. No es la auditoría de /auditoria-gratis
 *  (revisión de lo público y tres mejoras en 48 horas hábiles): aquí no hay
 *  revisión previa ni "tres mejoras", y no se promete. */
const PASOS_CONSULTORIA = [
  { Icono: MessageCircle, t: "Nos escribes", d: `Por WhatsApp o con un formulario de dos minutos. Nuestro agente de IA te responde al momento, y una persona te confirma el día y la hora de ${site.horario}.` },
  { Icono: Video, t: "Nos cuentas tu caso en 30 minutos", d: "Tu problema o lo que quieres mejorar, con tus palabras." },
  { Icono: ClipboardCheck, t: "Te proponemos el camino", d: "Qué conviene hacer y con qué servicios, según tu objetivo." },
];

export const metadata: Metadata = buildMetadata({
  // Frase exacta al inicio: la portada es la única que debe competir por
  // "agencia de marketing en Ica" (keyword comercial nº1). Se quita "Digital"
  // —que rompía la coincidencia exacta— y se cede ese término a
  // /servicios/marketing-digital, su dueña natural.
  title: "Agencia de Marketing en Ica y Perú | Suggestion",
  description:
    "Marketing digital y publicidad en Ica y todo el Perú, más producción local, para convertir atención en ventas. Agenda tu consultoría cero, gratis.",
  path: "/",
});

const SECTORES = [
  { title: "Inmobiliario", result: "Citas calificadas en tu sala de ventas.", href: "/marketing-inmobiliario", icon: Building2, shape: 1 },
  { title: "Automotriz", result: "Leads que llegan a la prueba de manejo.", href: "/marketing-automotriz", icon: Car, shape: 2 },
  { title: "Turismo", result: "Reservas en temporada y fuera de ella.", href: "/marketing-turismo", icon: Luggage, shape: 6 },
  { title: "Marcas y consumo", result: "Demanda que termina en venta.", href: "/marketing-marcas-consumo", icon: ShoppingBag, shape: 5 },
  { title: "Salud", result: "Agenda llena de pacientes sin quemar tu presupuesto.", href: "/marketing-salud", icon: Stethoscope, shape: 4 },
  { title: "Agroexportación", result: "Presencia B2B que te pone frente al importador correcto.", href: "/marketing-agroexportacion", icon: Sprout, shape: 3 },
  { title: "Pisco y vino", result: "Tu tradición, contada para vender dentro y fuera de Ica.", href: "/marketing-pisco-vino", icon: Wine, shape: 7 },
];

// Cada caso enlaza a su página: antes las tarjetas no llevaban a ningún sitio
// y la única salida era un "Hablemos de tu caso" que abría el índice. Las
// frases van sin jerga: "leads", "Meta Ads" o "cierre en piso" se entienden en
// una agencia, no en la cabeza de quien busca una.
const CASOS: { tag: string; title: string; metric: string; metricLocale?: string; note: string; img?: string; alt?: string; href: string }[] = [
  // El caso inmobiliario que se cita fuera de su propia página es el de
  // septiembre, con su frase exacta y su fecha de corte (reglas del caso). El
  // de «S/350,000 en ventas» ya no se usa como prueba aquí: esa cifra está
  // pendiente de confirmación del dueño (28-dic-2026).
  { tag: "Inmobiliario", title: "Grupo Inmobiliario Ceinys", metric: "18", note: "lotes cerrados por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote. Resultado medido al 29 de septiembre de 2026.", img: "/assets/casos/ceinys-campana-1.webp", alt: "Creatividad de la campaña de lotes de Grupo Inmobiliario Ceinys en Meta Ads", href: "/casos/ceinys-septiembre-2026" },
  { tag: "Consumo", title: "Granjas Bonanza", metric: "15", note: "contratos cerrados con S/2,500 invertidos en publicidad.", img: "/assets/casos/bonanza-granja.webp", alt: "Galpón de Granjas Bonanza en operación", href: "/casos/granjas-bonanza" },
  { tag: "Turismo", title: "Hoteles Señor de Luren", metric: "75", note: "reservas en una sola campaña, dentro y fuera de temporada.", href: "/casos/hoteles-senor-de-luren" },
  { tag: "Automotriz", title: "Autoniza", metric: "8", note: "autos vendidos en 2 eventos: invitamos a los compradores, montamos el evento y se vendió el mismo día.", img: fotoPortafolio("relanzamiento-mitsubishi-autoniza", 18), alt: "Unidad Mitsubishi con moño en el evento de Autoniza, en Ica", href: "/casos/autoniza-eventos" },
];

const FAQ = [
  // Las dos primeras son las que frenan a quien está por escribir: qué es la
  // consultoría y cuánto cuesta. Van arriba por eso.
  {
    q: "¿Qué es la consultoría cero y cuánto cuesta?",
    a: "Es gratis. Son 30 minutos en los que nos cuentas tu problema o lo que quieres mejorar, y te decimos qué hacer y con qué servicios. No te compromete a contratar nada.",
  },
  {
    q: "¿Cuánto cuesta trabajar con ustedes?",
    a: "Depende de lo que necesites. Los servicios con plan fijo tienen su precio publicado en su página; imprenta, letreros, estructuras, BTL y eventos se cotizan por WhatsApp. En la consultoría cero te decimos qué conviene hacer primero y cuánto tiene sentido invertir, para que no gastes en lo que todavía no necesitas.",
  },
  {
    q: "¿Qué hace una agencia de marketing y publicidad?",
    a: "Atrae a las personas correctas, las convierte en contactos y acompaña hasta el cierre. Suggestion es a la vez agencia digital y agencia de publicidad: en Ica hacemos marketing digital y publicidad física —impresos, paneles y activaciones— con el mismo equipo. Y medimos cuántos leads, citas y ventas genera cada sol invertido.",
  },
  {
    q: "¿Por qué elegir una agencia de marketing en Ica y no una de Lima?",
    a: "Porque conocemos este mercado de primera mano: cómo compra la gente en Ica, qué medios funcionan y qué precios se manejan. Esa lectura local viene con el mismo nivel técnico que una agencia de Lima.",
  },
  {
    q: "¿Atienden en todo el Perú desde Ica?",
    a: "Sí. Operamos desde Ica y manejamos campañas en todo el Perú.",
  },
  {
    q: "¿Cómo miden los resultados?",
    a: "Medimos hasta la venta: cuánto te cuesta cada persona interesada, cuántas citas salen y cuántas ventas se cierran. Recibes un reporte mensual con esos números.",
  },
];

/**
 * Secciones de abajo que el navegador no calcula hasta que te acercas
 * (content-visibility: auto). Se ven igual; solo se diseñan y pintan más tarde.
 *
 * Por qué (22-nov-2026): con CPU 4x, al llegar la hoja de estilos el
 * navegador pasaba ~0,6 s diseñando la página entera (15.500 px de alto en
 * celular) antes de pintar el título, que es el LCP. El número es el alto
 * real de cada sección a 375 px, para reservar su espacio y que la barra de
 * scroll no salte; con «auto», una vez pintada el navegador recuerda su alto.
 * Fuera a propósito: el hero y lo que sigue (ProofBar, logos), que se ven
 * enseguida, y #metodo, que se fija al hacer scroll (position: sticky).
 */
const diferir = (alto: number) => ({ contentVisibility: "auto" as const, containIntrinsicSize: `auto ${alto}px` });

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            url: "/",
            name: "Agencia de Marketing en Ica y Perú",
            description: "Marketing digital y publicidad en Ica y todo el Perú, más producción local, para convertir atención en ventas.",
            about: ORG_ID,
            migas: false,
          }),
          faqPageSchema(FAQ),
        ]}
      />
      {/* HERO — PRUEBA (rama prueba/portada-y-whatsapp).
          La primera pantalla vive en components/HeroPortada.tsx. De tres
          opciones, el dueño eligió el 28-dic-2026 la de la pregunta:
          «¿Cuánto te cuesta cada venta?», con un resultado por rubro.
          La versión anterior ponía de prueba la cifra de un solo rubro
          («S/231 por lote vendido») y el dueño la rechazó: la agencia no es
          solo inmobiliaria. */}
      <section style={{ background: "var(--white)", position: "relative", overflow: "hidden" }}>
        <HeroPortada />
        <div className="hk-nav" style={{ position: "relative", zIndex: 1, maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--gutter) clamp(1.25rem,2.5vw,2rem)" }}>
          <a href="#problemas" className="hk-scrollcue"><ArrowDown size={14} /> Desliza</a>
        </div>
        <TaglineStrip items={["Marketing que se mide en ventas", "Resultados que puedes contar", "Una estrategia para cada rubro"]} />
      </section>

      {/* PROOF BAR (sin la fila del funnel: ya aparece en el panel del hero).
          Con el equipo: las cifras dicen cuánto, las siete personas dicen quién. */}
      <ProofBar equipo />

      {/* LOGOS DE CLIENTES */}
      <ClientLogos />

      {/* PROBLEMAS — la primera pregunta de quien llega no es "¿qué
          servicios tienen?", es "¿me pueden ayudar con lo que me pasa?". */}
      <Section id="problemas" tone="light" style={diferir(1607)}>
        <div className="reveal" style={{ maxWidth: 760, marginBottom: "clamp(1.75rem,3vw,2.5rem)" }}>
          <SectionHeading level={2} kicker="¿Qué te está pasando?" maxWidth="20ch">
            Elige tu problema. Te decimos por dónde empezar.
          </SectionHeading>
          <p style={{ font: "var(--fw-light) var(--fs-md)/1.6 var(--font-body)", color: "var(--text-body)", marginTop: 18, maxWidth: "52ch" }}>
            Casi nadie llega pidiendo «una campaña de publicidad digital»: se llega porque el teléfono no suena. Por eso empezamos por ahí.
          </p>
        </div>
        <ul className="hk-prob reveal">
          {PROBLEMAS.map(({ problema, causa, efecto, Icono, lleva }) => (
            <li key={problema} className="hk-prob-c">
              <div className="hk-prob-cab">
                <span className="hk-prob-ico" aria-hidden><Icono size={20} strokeWidth={2} /></span>
                <h3>{problema}</h3>
              </div>
              <p className="hk-prob-causa"><span>Suele pasar porque</span> {causa.charAt(0).toLowerCase() + causa.slice(1)}</p>
              <p className="hk-prob-efecto">Si sigue así, {efecto.charAt(0).toLowerCase() + efecto.slice(1)}</p>
              <p className="hk-prob-sol">
                <span aria-hidden>→</span>
                {lleva.map((s, i) => (
                  <span key={s.href}>
                    {i > 0 && " · "}
                    <Link href={s.href}>{s.label}</Link>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
        <p className="hk-prob-cta reveal">
          ¿No sabes cuál es el tuyo? <a href={WA_CONSULTORIA}>Lo vemos juntos en la consultoría cero, gratis <ArrowRight size={15} aria-hidden /></a>
        </p>
      </Section>

      {/* CASOS — subidos de la pantalla 6,5 a justo después de los
          problemas: "¿lo han resuelto antes?" es la pregunta siguiente. */}
      <Section id="casos" tone="light" style={{ background: "var(--surface-raised)", ...diferir(759) }}>
        <div className="reveal" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, marginBottom: 32, flexWrap: "wrap" }}>
          <SectionHeading level={2} kicker="Casos reales de Suggestion" maxWidth="18ch" reveal>
            Así lo resolvimos para otros negocios.
          </SectionHeading>
          <a href="/casos" className="hk-ulink" style={{ display: "inline-flex", alignItems: "center", gap: 8, font: "var(--fw-bold) var(--fs-sm)/1 var(--font-accent)", color: "var(--text-strong)" }}>
            Ver todos los casos <ArrowRight size={16} />
          </a>
        </div>
        {/* En el celular se desliza de lado: cuatro tarjetas con foto apiladas
            eran tres pantallas y media de scroll. La siguiente asoma por el
            borde para que se entienda que hay más. */}
        <div className="reveal hk-casos-fila">
          {CASOS.map((c) => (
            <a key={c.title} href={c.href} className="hk-case hk-lift" style={{ border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-md)", overflow: "hidden", display: "flex", flexDirection: "column", background: "var(--white)", color: "inherit", textDecoration: "none" }}>
              {/* Imagen real del caso (relaciona el dato con una prueba visual) */}
              <div style={{ position: "relative", aspectRatio: "16 / 10", background: "var(--surface-raised)" }}>
                {c.img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.img} alt={c.alt ?? ""} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  // Sin foto propia del caso: la mancha de marca, como en /casos.
                  <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
                    <Blot shape={3} tint="orange" size={120} />
                  </span>
                )}
                <span style={{ position: "absolute", top: 12, left: 12, font: "var(--fw-bold) var(--fs-micro)/1 var(--font-accent)", textTransform: "uppercase", letterSpacing: "var(--tracking-label)", color: "var(--white)", background: "rgba(8,8,8,0.6)", backdropFilter: "blur(4px)", padding: "6px 10px", borderRadius: "var(--radius-sm)" }}>{c.tag}</span>
              </div>
              <div style={{ padding: "var(--space-6)", display: "flex", flexDirection: "column", gap: 14 }}>
                <p style={{ margin: 0, font: "var(--fw-bold) var(--fs-sm)/1.3 var(--font-body)", color: "var(--text-strong)" }}>{c.title}</p>
                {/* Las cifras largas se salían de la tarjeta en escritorio. */}
                <div style={{ font: `var(--fw-bold) ${c.metric.length > 6 ? "clamp(1.9rem, 1.2rem + 1.6vw, 2.4rem)" : "var(--fs-4xl)"}/0.95 var(--font-display)`, letterSpacing: "var(--tracking-tight)", color: "var(--text-strong)" }}>
                  <CountUp to={c.metric} locale={c.metricLocale} />
                </div>
                <p style={{ font: "var(--fw-light) var(--fs-sm)/1.55 var(--font-body)", color: "var(--text-body)" }}>
                  {c.note}
                </p>
                <span className="hk-case-ver">Ver el caso <ArrowRight size={14} aria-hidden /></span>
              </div>
            </a>
          ))}
        </div>
      </Section>

      {/* CONSULTORÍA CERO — justo después de los casos: es el momento en
          que el visitante ya vio que resolvemos su problema y que lo hemos
          hecho antes, y la siguiente pregunta es "¿y cómo empiezo?". */}
      <Section id="consultoria" tone="light" style={diferir(1433)}>
        <div className="hk-cons reveal">
          <div className="hk-cons-intro">
            <SectionHeading level={2} kicker="Consultoría cero · gratis" maxWidth="16ch">
              Empieza por una conversación de 30 minutos.
            </SectionHeading>
            <p style={{ font: "var(--fw-light) var(--fs-md)/1.6 var(--font-body)", color: "var(--text-body)", marginTop: 18, maxWidth: "44ch" }}>
              Nos cuentas tu problema o lo que quieres mejorar, y te decimos por dónde empezar.
            </p>
            <ul className="hk-cons-gar">
              <li>Sin costo</li>
              <li>Sin compromiso</li>
              <li>Pensada para tu negocio</li>
            </ul>
          </div>
          <ol className="hk-cons-pasos">
            {PASOS_CONSULTORIA.map(({ Icono, t, d }, i) => (
              <li key={t}>
                <span className="hk-cons-n" aria-hidden><Icono size={19} strokeWidth={2} /></span>
                <div>
                  <span className="hk-cons-paso">Paso {i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="hk-cons-ctas">
            <Magnetic>
              <Btn as="a" href={WA_CONSULTORIA} size="lg">
                Agenda tu consultoría cero <ArrowRight size={18} />
              </Btn>
            </Magnetic>
            <Link href="/consultoria-cero#agendar" className="hk-ulink">Prefiero dejar mis datos en un formulario</Link>
            {/* La otra oferta gratuita, con su nombre exacto. Solo se llegaba
                a ella desde el pie de /consultoria-cero (auditoría del 27-dic-2026). */}
            <Link href="/auditoria-gratis" className="hk-ulink">O que revisemos primero lo que ya tienes: auditoría gratis en 48 horas</Link>
          </div>
        </div>
      </Section>

      {/* SECTORES */}
      <Section id="sectores" tone="dark" style={diferir(1336)}>
        <div className="reveal" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, marginBottom: 40, flexWrap: "wrap" }}>
          <SectionHeading level={2} kicker="¿Trabajan con mi rubro?" tone="dark" maxWidth="18ch" reveal>
            Cada mercado compra distinto. Estos los conocemos a fondo.
          </SectionHeading>
          {/* Decía "Cinco verticales" con siete en la lista, y "vertical" es
              palabra de agencia. El número sale de la propia lista. */}
          <p style={{ font: "var(--fw-light) var(--fs-md)/1.55 var(--font-body)", color: "var(--text-on-inverse-mut)", maxWidth: "34ch" }}>
            {SECTORES.length} rubros, cada uno con su propia forma de vender. Si el tuyo no está, igual conversemos.
          </p>
        </div>
        <SectorList items={SECTORES} />
      </Section>

      {/* ¿QUÉ VES? — momento interpretable (Rorschach) */}
      <Percepcion shape={1} />

      {/* SERVICIOS */}
      <Section id="servicios" tone="light" style={diferir(1759)}>
        <div className="hk-serv reveal" style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: "clamp(2rem,5vw,4rem)", alignItems: "start" }}>
          <div>
            <SectionHeading level={2} kicker="Servicios y precios" maxWidth="15ch" reveal>
              Todo lo que hace falta para vender, en un solo equipo.
            </SectionHeading>
            <p style={{ font: "var(--fw-light) var(--fs-md)/1.55 var(--font-body)", color: "var(--text-body)", marginTop: 18, maxWidth: "36ch" }}>
              De la estrategia a los anuncios, la web y el material en la calle. Los planes tienen su precio publicado; la producción se cotiza.
            </p>
            {/* Para el que llega hasta aquí sin saber qué elegir, que es lo
                normal: el catálogo no tiene por qué entenderlo el cliente. */}
            <p className="hk-serv-duda">
              ¿No sabes cuál necesitas? <a href={WA_CONSULTORIA}>Te lo decimos en la consultoría cero <ArrowRight size={14} aria-hidden /></a>
            </p>
            <a href="/servicios" className="hk-ulink" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 22, font: "var(--fw-bold) var(--fs-sm)/1 var(--font-accent)", color: "var(--text-strong)" }}>
              Ver todos los servicios <ArrowRight size={16} />
            </a>
          </div>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, borderBottom: "1px solid var(--hairline)" }}>
            {SERVICE_CATEGORIES.map((cat, i) => (
              <li key={cat.slug} style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "clamp(1rem,3vw,2.5rem)", padding: "22px 0", borderTop: "1px solid var(--hairline)" }}>
                <span style={{ font: "var(--fw-bold) var(--fs-micro)/1 var(--font-accent)", color: "var(--cyan-text-sm)", paddingTop: 7 }}>0{i + 1}</span>
                <div>
                  <Link href={`/servicios/${cat.slug}`} className="hk-ulink" style={{ font: "var(--fw-medium) var(--fs-lg)/1.2 var(--font-display)", letterSpacing: "var(--tracking-snug)", color: "var(--text-strong)" }}>
                    {cat.label}
                  </Link>
                  {/* Cuántos servicios y desde cuánto. Dos preguntas que el
                      visitante se hace y que la lista de nombres no contestaba:
                      "¿qué incluye esto?" y "¿me alcanza?". El precio sale de
                      PRECIOS, así que no se desincroniza. */}
                  <p className="hk-serv-meta">
                    {cat.children.length} servicios
                    {(() => {
                      const desde = desdeCategoria(cat.children.map((c) => c.href.replace("/servicios/", "")));
                      return desde ? <> · desde <strong>{desde}</strong> + IGV</> : <> · a cotizar</>;
                    })()}
                  </p>
                  <div className="hk-serv-chips">
                    {cat.children.map((c) => (
                      <Link key={c.href} href={c.href} className="hk-serv-chip">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* MURO DE TRABAJOS (+50 marcas, miniaturas flotantes) */}
      <WorkWall />

      {/* MÉTODO (pinned en desktop) */}
      <MetodoPinned />

      {/* "Por qué Suggestion" ya no va en la home: sus cuatro razones son las
          mismas de /nosotros, adonde lleva la banda del equipo, y era el
          bloque que menos ayudaba a decidir. La home ahora termina antes. */}

      {/* FAQ */}
      <Section id="faq" tone="light" style={{ background: "var(--surface-raised)", ...diferir(998) }}>
        <div className="reveal">
          <SectionHeading level={2} kicker="Preguntas frecuentes" maxWidth="20ch" style={{ marginBottom: 24 }}>
            Lo que sueles preguntarte antes de empezar.
          </SectionHeading>
          <div style={{ maxWidth: 820 }}>
            <Faq items={FAQ} emitSchema={false} />
          </div>
        </div>
      </Section>

      {/* CIERRE / CONTACTO */}
      <section id="contacto" className="hk-grain" style={{ background: "var(--black)", color: "var(--white)", borderTop: "1px solid var(--hairline-inverse)", position: "relative", overflow: "hidden", ...diferir(1001) }}>
        <span className="hk-grain-layer" aria-hidden />
        {/* Composición simétrica (Rorschach): mancha espejada que cambia naranja→cian */}
        <div aria-hidden style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "center", opacity: 0.12, zIndex: 0, pointerEvents: "none" }}>
          <ScrollBlot shape={4} size="min(34vw, 380px)" />
          <ScrollBlot shape={4} size="min(34vw, 380px)" mirror style={{ marginLeft: "-6%" }} />
        </div>
        <div className="hk-cta" style={{ position: "relative", zIndex: 1, maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--section-y) var(--gutter)", display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "clamp(2rem,5vw,4.5rem)", alignItems: "center" }}>
          <div>
            <SectionHeading level={2} kicker="Consultoría cero · gratis" tone="dark" maxWidth="14ch">
              ¿Hablamos 30 minutos?
            </SectionHeading>
            <p style={{ font: "var(--fw-light) var(--fs-md)/1.55 var(--font-body)", color: "var(--text-on-inverse-mut)", marginTop: 20, maxWidth: "40ch" }}>
              Agenda tu consultoría cero: 30 minutos para contarnos qué quieres resolver. Gratis y sin compromiso.
            </p>
            <div style={{ display: "flex", gap: 26, marginTop: 30, flexWrap: "wrap" }}>
              <a href={WA_CONSULTORIA} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 10, font: "var(--fw-light) var(--fs-sm) var(--font-body)", color: "var(--white)" }}>
                <Phone size={16} style={{ color: "var(--cyan)" }} /> {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} style={{ display: "inline-flex", alignItems: "center", gap: 10, font: "var(--fw-light) var(--fs-sm) var(--font-body)", color: "var(--white)" }}>
                <Mail size={16} style={{ color: "var(--cyan)" }} /> {site.email}
              </a>
            </div>
          </div>
          <AuditForm variante="consultoria" />
        </div>
      </section>
    </>
  );
}
