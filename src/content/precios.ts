/**
 * Precios referenciales por servicio (de la v1 de Suggestion, en soles).
 * Mapa slug → planes. Los servicios físicos (estructuras, imprenta,
 * material-pop, merchandising, gigantografías, letreros, publicidad móvil y
 * BTL) van por cotización y no listan precios aquí. Publicidad móvil y BTL
 * tenían tablas hasta el 20-nov-2026: el dueño decidió cotizarlas como el
 * resto de producción (decisión 1 de la auditoría).
 * Frecuencias corregidas respecto a la v1 (p. ej. desarrollo-web es por proyecto).
 *
 * 28-dic-2026 (copia de prueba): los nombres de los planes pasan al español
 * (Starter → Inicial, Business → Negocio, Pro → Profesional, Enterprise →
 * Empresa, Retainer → Acompañamiento mensual, E-commerce → Tienda en línea).
 * No cambió ningún precio ni período, ni lo que incluye cada plan: el dueño
 * pidió dejarlo como está hasta que él diga qué incluye de verdad cada uno.
 * FALTA DATO DEL DUEÑO: las viñetas «ilimitado», «sin límite», «24/7» y «en
 * tiempo real» siguen publicadas y chocan con lo que la propia web dice que
 * no promete (ver los comentarios FALTA DATO).
 */

import type { PlanPrecio } from "./types";

export const PRECIOS: Record<string, PlanPrecio[]> = {
  consultoria: [
    {
      nombre: "Diagnóstico",
      precio: "S/1,500",
      periodo: "pago único",
      incluye: ["Análisis completo", "Informe diagnóstico", "Recomendaciones", "1 sesión de presentación"],
    },
    {
      nombre: "Plan completo",
      precio: "S/3,500",
      periodo: "proyecto",
      popular: true,
      incluye: ["Todo lo del plan Diagnóstico", "Plan de marketing", "2 meses de seguimiento", "Sesiones quincenales"],
    },
    {
      nombre: "Acompañamiento mensual",
      precio: "S/2,000",
      periodo: "/mes",
      // FALTA DATO DEL DUEÑO: qué soporte incluye de verdad este plan (decía «Soporte ilimitado»; sigue publicado).
      incluye: ["Consultor dedicado", "Reuniones semanales", "Ajustes continuos", "Soporte ilimitado"],
    },
  ],
  // FALTA DATO DEL DUEÑO: estos planes se pisan con los de redes-sociales, seo y
  // publicidad-digital. El Inicial (S/1,500) da 2 redes y 8 publicaciones; el
  // Inicial de redes (S/800) da 2 redes y 12. El Profesional (S/2,500) da 4
  // redes y 15 publicaciones; el Negocio de redes (S/1,500) da 3 redes y 24. El
  // Empresa (S/4,500) incluye «SEO avanzado» y varias campañas, y el SEO Empresa
  // solo cuesta S/5,000. No se tocó ningún número: hace falta que el dueño diga
  // qué incluye cada plan.
  "marketing-digital": [
    {
      nombre: "Inicial",
      precio: "S/1,500",
      periodo: "/mes",
      incluye: ["Estrategia básica", "2 redes sociales", "8 publicaciones/mes", "Reporte mensual", "Soporte por correo"],
    },
    {
      nombre: "Profesional",
      precio: "S/2,500",
      periodo: "/mes",
      popular: true,
      incluye: ["Estrategia avanzada", "4 redes sociales", "15 publicaciones/mes", "1 campaña publicitaria", "Reporte quincenal", "Soporte prioritario"],
    },
    {
      nombre: "Empresa",
      precio: "S/4,500",
      periodo: "/mes",
      // FALTA DATO DEL DUEÑO: cuántas redes y cada cuánto se reporta (decía «Redes ilimitadas» y «Reporte en tiempo real»; siguen publicados).
      incluye: ["Estrategia integral", "Redes ilimitadas", "Múltiples campañas", "SEO avanzado", "Reporte en tiempo real", "Reunión semanal"],
    },
  ],
  // FALTA DATO DEL DUEÑO: qué es «una plataforma» (¿Google Ads y Meta Ads, o
  // Facebook e Instagram?) y cuáles son «todas». Estos planes salen en la página
  // de Google Ads y en la de Meta Ads, y ninguna lo aclara.
  "publicidad-digital": [
    {
      nombre: "Inicial",
      precio: "S/800",
      periodo: "/mes",
      incluye: ["1 plataforma", "3 grupos de anuncios", "Reporte semanal", "Optimización básica"],
    },
    {
      nombre: "Negocio",
      precio: "S/1,500",
      periodo: "/mes",
      popular: true,
      // FALTA DATO DEL DUEÑO: cuántos grupos de anuncios y cada cuánto se reporta
      // (decía «Grupos ilimitados» y «Reporte en tiempo real»; siguen publicados). Y si
      // la «Landing page» de este plan mensual es la misma que se vende aparte a
      // S/1,500 por proyecto.
      incluye: ["2 plataformas", "Grupos ilimitados", "Reporte en tiempo real", "Pruebas A/B", "Landing page"],
    },
    {
      nombre: "Empresa",
      precio: "S/3,000",
      periodo: "/mes",
      // FALTA DATO DEL DUEÑO: cuántas campañas (decía «Campañas ilimitadas»; sigue publicado).
      incluye: ["Todas las plataformas", "Campañas ilimitadas", "Consultor dedicado", "Embudo completo", "Modelo de atribución"],
    },
  ],
  "desarrollo-web": [
    {
      nombre: "Landing page",
      precio: "S/1,500",
      periodo: "proyecto",
      incluye: ["Diseño responsive", "Formulario de contacto", "Optimización SEO básica", "1 revisión incluida"],
    },
    {
      nombre: "Web corporativa",
      precio: "S/4,000",
      periodo: "proyecto",
      popular: true,
      incluye: ["Diseño personalizado", "CMS incluido", "SEO técnico", "Formularios", "Capacitación"],
    },
    {
      nombre: "Tienda en línea",
      precio: "S/8,000",
      periodo: "proyecto",
      // FALTA DATO DEL DUEÑO: si el catálogo tiene tope de productos (decía «Catálogo ilimitado»).
      incluye: ["Catálogo ilimitado", "Pasarela de pagos", "Gestión de inventario", "SEO avanzado", "Soporte 3 meses"],
    },
  ],
  seo: [
    {
      nombre: "Básico",
      precio: "S/1,200",
      periodo: "/mes",
      incluye: ["Auditoría inicial", "Optimización on-page", "5 palabras clave objetivo", "Reporte mensual", "Soporte por correo"],
    },
    {
      nombre: "Profesional",
      precio: "S/2,500",
      periodo: "/mes",
      popular: true,
      incluye: ["Todo lo del Básico", "SEO técnico avanzado", "15 palabras clave", "Contenido mensual", "Link building básico"],
    },
    {
      nombre: "Empresa",
      precio: "S/5,000",
      periodo: "/mes",
      // FALTA DATO DEL DUEÑO: cuántas palabras clave y cuánto contenido al mes
      // (decía «Sin límite de keywords» y «Contenido ilimitado»; siguen publicados).
      // Además, la página de SEO critica vender por número de palabras clave y
      // los planes Básico y Profesional se venden así.
      incluye: ["Estrategia completa", "Sin límite de palabras clave", "Contenido ilimitado", "Link building premium", "Consultoría dedicada"],
    },
  ],
  "redes-sociales": [
    {
      nombre: "Inicial",
      precio: "S/800",
      periodo: "/mes",
      incluye: ["2 redes sociales", "12 publicaciones/mes", "Diseño gráfico básico", "Calendario editorial", "Reporte mensual", "1 revisión de contenido"],
    },
    {
      nombre: "Negocio",
      precio: "S/1,500",
      periodo: "/mes",
      popular: true,
      incluye: ["3 redes sociales", "24 publicaciones/mes", "Historias semanales (16/mes)", "4 Reels/TikToks mensuales", "Gestión de comunidad", "Diseño profesional premium", "Reporte quincenal"],
    },
    {
      nombre: "Premium",
      precio: "S/2,800",
      periodo: "/mes",
      // FALTA DATO DEL DUEÑO: en qué horario se atiende la comunidad en este plan
      // (decía «Gestión de comunidad 24/7»; queda como en el plan Negocio).
      incluye: ["4+ redes sociales", "Publicaciones diarias", "Historias diarias", "8 Reels/TikToks mensuales", "Gestión de comunidad 24/7", "Diseño premium animado", "Reporte semanal", "Estrategia personalizada"],
    },
  ],
  "crm-automatizacion": [
    {
      nombre: "Inicial",
      precio: "S/1,800",
      periodo: "pago único",
      incluye: ["Implementación de CRM básico", "Organización de la base de datos", "Pipeline de ventas (embudo)", "Asignación automática de leads", "Integración con formularios", "Automatización básica de seguimiento", "Capacitación inicial"],
    },
    {
      nombre: "Negocio",
      precio: "S/3,500",
      periodo: "pago único",
      popular: true,
      incluye: ["Todo lo del plan Inicial", "Automatización de tareas comerciales", "Seguimiento automático por etapas", "Integración con WhatsApp y email", "Alertas y recordatorios", "Panel de control de leads", "Optimización del flujo de ventas", "Capacitación + acompañamiento"],
    },
    {
      nombre: "Empresa",
      precio: "S/6,500",
      periodo: "pago único",
      incluye: ["Todo lo del plan Negocio", "Automatizaciones avanzadas (multicanal)", "Secuencias completas de seguimiento", "Lead scoring", "Integraciones con herramientas externas", "Dashboards de métricas", "Optimización continua", "Consultoría estratégica"],
    },
  ],
  branding: [
    {
      nombre: "Inicial",
      precio: "S/1,800",
      periodo: "pago único",
      incluye: ["Diagnóstico de marca actual", "Definición de propuesta de valor", "Concepto de marca", "Diseño de logotipo principal", "Paleta de colores", "Tipografías", "Manual básico de marca"],
    },
    {
      nombre: "Negocio",
      precio: "S/3,500",
      periodo: "pago único",
      popular: true,
      incluye: ["Todo lo del plan Inicial", "Naming (si aplica)", "Construcción de identidad de marca", "Territorio y personalidad de marca", "Sistema visual completo", "Aplicaciones (redes, papelería)", "Manual de marca intermedio", "Lineamientos de comunicación"],
    },
    {
      nombre: "Empresa",
      precio: "S/6,500",
      periodo: "pago único",
      incluye: ["Todo lo del plan Negocio", "Estrategia de marca completa", "Definición de público y arquetipo", "Storytelling de marca", "Arquitectura de marca", "Tono y voz", "Aplicaciones avanzadas (campañas)", "Brandbook profesional", "Acompañamiento estratégico"],
    },
  ],
  "produccion-audiovisual": [
    {
      nombre: "Inicial",
      precio: "S/1,200",
      periodo: "/mes",
      incluye: ["1 jornada de grabación al mes", "8 piezas audiovisuales/mes", "Edición estándar de video", "Adaptación para reels e historias", "Archivos optimizados", "Reunión mensual de planificación"],
    },
    {
      nombre: "Negocio",
      precio: "S/2,500",
      periodo: "/mes",
      popular: true,
      incluye: ["3 jornadas de grabación al mes", "16 piezas audiovisuales/mes", "Edición profesional", "Reels, historias y piezas para pauta", "Cobertura de producto/servicio/marca", "Motion graphics básicos", "Reunión semanal de seguimiento"],
    },
    {
      nombre: "Empresa",
      precio: "S/4,500",
      periodo: "/mes",
      // FALTA DATO DEL DUEÑO: la escalera de piezas es 8, 16 y 31; confirmar si 31 es correcto (¿32?).
      incluye: ["5 jornadas de grabación al mes", "31 piezas audiovisuales/mes", "Edición avanzada y narrativa estratégica", "Cobertura de campañas, eventos y lanzamientos", "Motion graphics y animaciones avanzadas", "Guiones y planificación creativa", "Prioridad en entregas", "Reunión semanal de estrategia"],
    },
  ],
  "investigacion-de-mercado": [
    {
      nombre: "Inicial",
      precio: "S/1,500",
      periodo: "/proyecto",
      incluye: ["Análisis general del mercado", "Perfil de tu cliente ideal", "Análisis básico de competencia", "50 encuestas a tu público", "Conclusiones accionables", "Reporte ejecutivo"],
    },
    {
      nombre: "Negocio",
      precio: "S/3,000",
      periodo: "/proyecto",
      popular: true,
      incluye: ["Todo lo del plan Inicial", "Análisis profundo del cliente", "Mapa de competencia (precios y oferta)", "Identificación de oportunidades", "150 encuestas", "Recomendaciones estratégicas", "Reporte + presentación"],
    },
    {
      nombre: "Empresa",
      precio: "S/6,000",
      periodo: "/proyecto",
      incluye: ["Todo lo del plan Negocio", "Segmentación avanzada del mercado", "Recorrido del cliente", "Análisis de precios y posicionamiento", "300 encuestas", "10 a 15 entrevistas a clientes reales", "Estrategia basada en datos", "Presentación + sesión de consultoría"],
    },
  ],
};

// Meta Ads es la misma gestión de pauta, contada por plataformas: mismos planes.
PRECIOS["meta-ads"] = PRECIOS["publicidad-digital"];

export const getPrecios = (slug: string): PlanPrecio[] | undefined => PRECIOS[slug];

/** "S/1,500" → 1500. Devuelve null si el texto no es un importe. */
const aNumero = (precio: string): number | null => {
  const n = Number(precio.replace(/[^0-9]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
};

/**
 * Precio de entrada de una categoría, para la home.
 *
 * La regla es deliberadamente estricta: **solo da una cifra cuando TODOS los
 * servicios de la categoría tienen precio publicado.** Si alguno va por
 * cotización, la categoría entera dice "a cotizar".
 *
 * No es purismo: anunciar el plan más barato de una categoría donde casi todo
 * se cotiza sería poner un piso que no existe, justo lo que /nosotros promete
 * no hacer. Con esta regla esas categorías caen solas en "a cotizar" y no hace
 * falta mantener ninguna excepción a mano. (Desde el 20-nov-2026 «Activación y
 * medios físicos» no tiene ningún servicio con precio publicado.)
 */
export function desdeCategoria(slugs: string[]): string | null {
  const minimos: number[] = [];
  for (const slug of slugs) {
    const planes = PRECIOS[slug];
    if (!planes?.length) return null; // alguno va por cotización
    const n = planes.map((p) => aNumero(p.precio)).filter((x): x is number => x !== null);
    if (!n.length) return null;
    minimos.push(Math.min(...n));
  }
  if (!minimos.length) return null;
  return `S/${Math.min(...minimos).toLocaleString("es-PE")}`;
}
