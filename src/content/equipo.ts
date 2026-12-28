import { site } from "@/lib/site";

/**
 * Talentos de Suggestion — datos de las tarjetas personales (/equipo/[slug]).
 * Cada tarjeta física lleva un QR a su página. Contacto: por defecto el de la
 * empresa (los directos se agregan cuando cada talento los confirme).
 * `foto` es opcional: si existe, reemplaza al monograma (foto-ready).
 *
 * FALTA DATO DEL DUEÑO: la foto de seis de las siete personas (solo Abraham
 * tiene) y el contacto directo de cada una; hoy las siete fichas llevan el
 * teléfono, el WhatsApp y el correo de la empresa. La bio de Carolina describe
 * el cargo, heredada de quien lo ocupaba antes: falta la suya.
 */

export type Talento = {
  slug: string;
  nombre: string;
  /** Nombre corto para saludos ("Hola Abraham…"). */
  corto: string;
  rol: string;
  /** Rol abreviado SOLO para el <title> (Google corta pasando ~60 caracteres).
   *  Si no se define, se usa `rol`. No afecta a lo que se ve en la tarjeta. */
  rolSeo?: string;
  bio: string;
  iniciales: string;
  especialidades: string[];
  telefono: string; // E.164
  whatsapp: string; // solo dígitos, con código de país
  email: string;
  foto?: string;
  /** Redes personales (opcional); si no, se usan las de la empresa. */
  linkedin?: string;
  instagram?: string;
};

const T = { telefono: site.phoneE164, whatsapp: site.whatsappNumber, email: site.email };

export const EQUIPO: Talento[] = [
  {
    slug: "abraham",
    nombre: "Abraham Velásquez",
    corto: "Abraham",
    rol: "Gerente General",
    bio: "Dirige la estrategia comercial y de performance de cada cuenta, para empresas de todo el Perú, con la venta como medida.",
    iniciales: "AV",
    especialidades: ["Estrategia comercial", "Marketing de performance", "Negociación entre empresas"],
    foto: "/assets/equipo/abraham.webp",
    ...T,
  },
  {
    slug: "carolina",
    nombre: "Carolina Jorge",
    corto: "Carolina",
    rol: "Administradora",
    // La biografía y las especialidades describen el cargo, no a la persona,
    // igual que en el resto de las fichas. Se conservan del traspaso: lo que
    // cambia es quién lo ocupa.
    bio: "Administración y operación: que cada proyecto salga a tiempo, en orden y con los números claros.",
    iniciales: "CJ",
    especialidades: ["Administración", "Operaciones", "Gestión de proyectos"],
    ...T,
  },
  {
    slug: "cristofer",
    nombre: "Cristofer Amable",
    corto: "Cristofer",
    rol: "Análisis de mercado y tendencias",
    rolSeo: "Análisis de mercado",
    bio: "Investigación, datos y tendencias que guían cada estrategia antes de invertir un sol en anuncios.",
    iniciales: "CA",
    especialidades: ["Investigación de mercado", "Análisis de datos", "Tendencias"],
    ...T,
  },
  {
    slug: "diego",
    nombre: "Diego Urday",
    corto: "Diego",
    rol: "Desarrollo web",
    bio: "Construye las webs, landing pages y automatizaciones que convierten la atención en contactos.",
    iniciales: "DU",
    especialidades: ["Desarrollo web", "Landing pages", "Automatización"],
    ...T,
  },
  {
    slug: "yurayma",
    nombre: "Yurayma Vásquez",
    corto: "Yurayma",
    rol: "Diseño",
    bio: "Identidad visual y piezas gráficas de cada campaña: lo que tu público termina viendo.",
    iniciales: "YV",
    especialidades: ["Identidad visual", "Diseño de campañas", "Dirección gráfica"],
    ...T,
  },
  {
    slug: "jose-carlos",
    nombre: "José Carlos Muñoz",
    corto: "José Carlos",
    rol: "Audiovisual y edición",
    bio: "Cámaras, dirección de fotografía y edición del contenido que hace visible a cada marca.",
    iniciales: "JM",
    especialidades: ["Producción audiovisual", "Dirección de fotografía", "Edición"],
    ...T,
  },
  {
    slug: "nicolas",
    nombre: "Nicolás Montoya",
    corto: "Nicolás",
    rol: "Logística y dirección de eventos",
    rolSeo: "Eventos y logística",
    bio: "Coordina la logística y dirige las activaciones y eventos en calle, del plano al día del evento.",
    iniciales: "NM",
    especialidades: ["Eventos y activaciones", "Logística", "Producción en campo"],
    ...T,
  },
];

export const getTalento = (slug: string): Talento | undefined => EQUIPO.find((t) => t.slug === slug);
export const allTalentoSlugs = (): string[] => EQUIPO.map((t) => t.slug);
