/**
 * Artículos de CRM, gestión de leads, seguimiento y pipeline que llevan a
 * CierraLead (decisión del owner, 10-dic-2026: «que realmente lleguen visitas
 * a cierralead.pe»). Viven aparte para no alargar blog.ts; se suman a
 * BLOG_POSTS allí mismo.
 *
 * Búsquedas elegidas el 10-dic-2026 con el Planificador de Google Ads (Perú,
 * español) y las sugerencias de Google Perú:
 * - descargar clientes potenciales de facebook: «como descargar clientes
 *   potenciales de facebook», «donde veo los clientes potenciales de
 *   facebook», «descargar leads de facebook», «como descargar leads de tiktok».
 *   Quien busca esto ya pauta con formularios: es el cliente de CierraLead.
 * - gestión de leads: «gestion de leads», «sistema de gestion de leads»,
 *   «crm para gestion de leads», «gestión de leads que hace».
 * - seguimiento de clientes: «seguimiento de clientes», «… excel», «…
 *   whatsapp», «… potenciales», «planilla seguimiento de clientes».
 * - pipeline de ventas: 210 al mes; «… ejemplos», «… en excel», «… significado».
 * - kommo crm: 1,000 al mes (+640 en variantes), clic de S/25, «kommo precios».
 *
 * Fase 3 (30-dic-2026): cuánto cuesta un CRM, CRM gratis, mejores CRM,
 * control de vendedores y embudo de conversión. Fuentes en cada artículo.
 *
 * Reglas: los pasos de Meta y TikTok salen de su centro de ayuda (consultado
 * el 10-dic-2026); los precios de Kommo, de su página oficial en español
 * (misma fecha). Nada de cifras de clientes de Suggestion. Cuando se nombra a
 * CierraLead junto a otras herramientas, se dice que es nuestro.
 */
import type { BlogPost } from "./blog";

/** El argumento de la primera hora, con su fuente (mismo dato que cierralead.pe). */
const DATO_PRIMERA_HORA = {
  cifra: "~7 veces",
  texto: "más probabilidad de calificar a un lead cuando se le contacta dentro de la primera hora que cuando se le llama una hora después.",
  fuente: "Harvard Business Review, «The Short Life of Online Sales Leads», 2011",
};

export const POSTS_CRM: BlogPost[] = [
  // ---------------------------------------------------------------- DESCARGAR LEADS DE FACEBOOK
  {
    slug: "como-descargar-clientes-potenciales-de-facebook",
    categoria: "performance",
    title: "Cómo Descargar los Clientes Potenciales de Facebook y TikTok",
    description:
      "Dónde ver y cómo descargar los clientes potenciales de tus formularios de Facebook y TikTok, paso a paso, antes de que se borren a los 90 días.",
    h1: "Cómo descargar los clientes potenciales de Facebook (y de TikTok) antes de que se pierdan",
    excerpt:
      "Los formularios de Facebook juntan los datos de tus interesados, pero no se los mandan a nadie. Si nadie entra a descargarlos, se quedan ahí hasta que Meta los borra a los 90 días. Aquí está dónde verlos, cómo bajarlos y cómo dejar de hacerlo a mano.",
    enCorto: [
      "Los clientes potenciales de un formulario de Facebook se descargan desde el Administrador de anuncios, desde Formularios instantáneos en Meta Business Suite o desde el Centro de clientes potenciales.",
      "Meta guarda los datos 90 días desde que la persona llenó el formulario. Después ya no se pueden descargar.",
      "Para descargarlos hace falta control total de la página, permiso de mensajes o el permiso de acceso a clientes potenciales que asigne quien administra el portfolio.",
      "En TikTok es parecido: se bajan desde el Administrador de anuncios o su Centro de clientes potenciales, también durante 90 días y solo con permiso de administrador.",
    ],
    cierralead: {
      texto:
        "Si descargas los leads una vez por semana, llegan al asesor con días de retraso. CierraLead se conecta a tus formularios de Meta y TikTok y hace sonar cada lead en el celular del asesor en segundos. Si en 15 minutos nadie lo contacta, se entera el supervisor.",
    },
    imagen: { src: "/assets/blog/hero-como-descargar-clientes-potenciales-de-facebook.webp", alt: "Formulario de clientes potenciales con nombre, teléfono e interés, y los tres lugares de Meta donde se descargan los leads: Administrador de anuncios, Formularios instantáneos y Centro de clientes potenciales", w: 1200, h: 750 },
    date: "2026-12-10",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Dónde ver los clientes potenciales de Facebook",
        parrafo:
          "Meta guarda las respuestas de tus formularios instantáneos en tres lugares. Los tres muestran los mismos leads; cambia para qué sirve cada uno.",
        tabla: {
          cabeceras: ["Dónde", "Cómo llegar", "Cuándo conviene"],
          filas: [
            ["Administrador de anuncios", "Pestaña Anuncios → columna Resultados → clic en los clientes potenciales del anuncio", "Para bajar los leads de varias campañas a la vez y filtrarlos por anuncio, ubicación, idioma o fechas"],
            ["Formularios instantáneos", "Meta Business Suite → Todas las herramientas → Formularios instantáneos", "Para bajar un formulario en particular, solo los leads nuevos o por rango de fechas"],
            ["Centro de clientes potenciales", "Meta Business Suite → Centro de clientes potenciales en el menú (o en Todas las herramientas)", "Para trabajar los leads dentro de Meta: asignarles responsable y etapa"],
          ],
          nota: "El archivo del Centro de clientes potenciales trae menos campos (fecha, nombre, correo, teléfono, etapa, origen y responsable) y un máximo de 10,000 leads por archivo. Si necesitas las respuestas completas del formulario, usa una de las otras dos rutas.",
        },
      },
      {
        h2: "Cómo descargarlos desde el Administrador de anuncios, paso a paso",
        pasos: [
          { titulo: "Entra al Administrador de anuncios y abre la pestaña Anuncios", texto: "en las pestañas de campaña o de conjunto de anuncios no aparece el enlace de descarga." },
          { titulo: "Busca el anuncio de clientes potenciales", texto: "en la columna Resultados, haz clic en el número de clientes potenciales." },
          { titulo: "Elige qué bajar", texto: "en la ventana de descarga puedes juntar varios anuncios y filtrar por ubicación, idioma y rango de fechas." },
          { titulo: "Revisa y elige el formato", texto: "CSV o XLS. El XLS se abre directo en Excel; el CSV sirve para importarlo a otro sistema." },
          { titulo: "Descarga el archivo", texto: "guárdalo donde lo vea tu equipo. Lo que no se descarga antes de los 90 días se pierde." },
        ],
      },
      {
        h2: "Cómo descargarlos desde Meta Business Suite",
        parrafo: "Es la ruta más corta si solo te interesa un formulario o los leads que llegaron desde la última descarga.",
        pasos: [
          { titulo: "Abre Meta Business Suite", texto: "entra a Todas las herramientas." },
          { titulo: "Elige Formularios instantáneos", texto: "verás la biblioteca con todos los formularios de la página." },
          { titulo: "Haz clic en Descargar junto al formulario", texto: "y elige entre «Descargar clientes potenciales nuevos», que trae solo los que llegaron desde la última vez, o descargar por rango de fechas." },
          { titulo: "Elige CSV o XLS", texto: "guarda el archivo." },
        ],
      },
      {
        h2: "Por qué Facebook no te deja descargar los leads",
        parrafo: "Si el botón no aparece o el archivo sale vacío, casi siempre es una de estas razones.",
        bullets: [
          { titulo: "Pasaron más de 90 días", texto: "Meta solo guarda los datos durante 90 días desde que la persona envió el formulario. Los más antiguos ya no se pueden recuperar." },
          { titulo: "No tienes el permiso", texto: "por defecto solo descargan quienes tienen control total de la página o permiso de mensajes. Si alguien con control total del portfolio personalizó el acceso a clientes potenciales, solo pueden descargar las personas a las que se les asignó." },
          { titulo: "Estás en la pestaña equivocada", texto: "el enlace de la columna Resultados solo existe en la pestaña Anuncios." },
          { titulo: "El archivo no trae el ID del anuncio", texto: "pasa cuando el lead llegó de forma orgánica, cuando se envió desde una vista previa del anuncio o cuando no tienes permisos de anunciante en la cuenta publicitaria." },
        ],
      },
      {
        h2: "Cómo descargar los leads de TikTok",
        parrafo:
          "TikTok funciona con la misma lógica. Los leads de los formularios instantáneos se descargan desde el Administrador de anuncios de TikTok o desde su Centro de clientes potenciales, en CSV o en Excel. También los guarda 90 días, y solo los usuarios con permiso de administrador pueden descargarlos o borrarlos.",
        pasos: [
          { titulo: "Entra al Administrador de anuncios de TikTok desde la computadora", texto: "la descarga funciona en la versión web." },
          { titulo: "Abre el formulario instantáneo", texto: "en Herramientas, entra a los formularios, pasa el cursor sobre el que usaste y elige descargar los datos de los leads." },
          { titulo: "O usa el Centro de clientes potenciales", texto: "donde puedes elegir el formato del archivo, CSV o XLSX." },
        ],
      },
      {
        h2: "El problema de descargar los leads a mano",
        parrafo:
          "Descargar sirve para no perder los datos, pero no resuelve lo que más pesa en la venta: cuánto tarda alguien en llamar. Si el archivo se baja el lunes, el lead del viernes en la noche lleva todo el fin de semana esperando, y para entonces ya habló con otra empresa. Meta permite conectar Google Sheets o Excel para que cada lead nuevo aparezca solo en la hoja; es gratis y evita la descarga, pero la hoja tampoco le avisa a nadie.",
        dato: DATO_PRIMERA_HORA,
        tabla: {
          cabeceras: ["", "Descarga manual", "Hoja conectada a Meta", "CRM conectado"],
          filas: [
            ["Cuándo ve el lead el asesor", "Cuando alguien baja el archivo", "Cuando abre la hoja", "En cuanto entra, con un aviso"],
            ["Si nadie lo llama", "Nadie se entera", "Nadie se entera", "Puede alertar al supervisor"],
            ["Quién lo atendió y cuándo", "No queda registro", "Depende de que alguien lo escriba", "Queda en el historial del lead"],
            ["Riesgo de perderlo", "Alto, pasados 90 días", "Bajo", "Bajo"],
          ],
        },
        enlaces: [
          { label: "CRM y automatización con Suggestion, para equipos de venta de cualquier rubro", href: "/servicios/crm-automatizacion" },
          { label: "CRM para inmobiliarias que pautan en Meta y TikTok", href: "/servicios/crm-para-inmobiliarias" },
          { label: "CRM para concesionarios", href: "/servicios/crm-para-concesionarios" },
        ],
      },
    ],
    faq: [
      {
        q: "¿Dónde veo los clientes potenciales de Facebook?",
        a: "En tres lugares: en el Administrador de anuncios, desde la columna Resultados de la pestaña Anuncios; en Meta Business Suite, en Todas las herramientas → Formularios instantáneos; y en el Centro de clientes potenciales de Meta Business Suite.",
      },
      {
        q: "¿Cuánto tiempo guarda Facebook los clientes potenciales?",
        a: "90 días desde que la persona envía el formulario. Pasado ese plazo los datos ya no se pueden descargar, por eso conviene bajarlos con frecuencia o conectar el formulario a una hoja o a un CRM.",
      },
      {
        q: "¿Por qué no puedo descargar los clientes potenciales?",
        a: "Lo más común es la falta de permiso: hay que tener control total de la página, permiso de mensajes o el acceso a clientes potenciales asignado por quien administra el portfolio. También pasa si el lead tiene más de 90 días o si estás en la pestaña de campañas en lugar de la de anuncios.",
      },
      {
        q: "¿Puedo ver los clientes potenciales desde el celular?",
        a: "Sí, la aplicación del Administrador de anuncios permite ver y gestionar los leads desde el celular. Para bajar el archivo completo, el camino más directo es la computadora.",
      },
      {
        q: "¿Cómo paso los leads de Facebook a Excel o a un CRM sin descargarlos?",
        a: "Meta permite conectar Google Sheets o Excel para que cada lead nuevo se agregue solo a la hoja. Si necesitas que alguien lo llame de inmediato, la opción es un CRM conectado al formulario que le avise al asesor apenas entra el lead.",
      },
      {
        q: "¿Cómo descargo los leads de TikTok?",
        a: "Desde el Administrador de anuncios de TikTok, en el formulario instantáneo (opción de descargar los datos de los leads) o desde el Centro de clientes potenciales, en CSV o XLSX. TikTok los guarda 90 días y solo los administradores pueden descargarlos.",
      },
    ],
    cierre:
      "CierraLead se conecta a tus formularios de Meta y TikTok: cada lead suena en el celular del asesor en segundos, con su campaña de origen, y nadie tiene que descargar nada. CierraLead es el CRM que hicimos en Suggestion, que además implementa CRM y automatización para equipos de venta de cualquier rubro.",
    moneyPage: { label: "Ver el servicio de CRM y automatización de Suggestion", href: "/servicios/crm-automatizacion" },
    relacionados: ["gestion-de-leads", "que-es-un-lead", "seguimiento-de-clientes"],
  },

  // ---------------------------------------------------------------- GESTIÓN DE LEADS
  {
    slug: "gestion-de-leads",
    categoria: "conversion",
    title: "Gestión de Leads: Qué Es y Cómo Organizarla Paso a Paso",
    description:
      "Qué es la gestión de leads y cómo organizarla: captura, asignación, tiempo de respuesta, calificación y seguimiento, con las métricas que importan.",
    h1: "Gestión de leads: qué es y cómo organizarla para que ningún contacto se enfríe",
    excerpt:
      "Conseguir leads es la parte cara. Gestionarlos es la parte que decide si esa inversión vuelve. La gestión de leads es lo que pasa entre el formulario y la venta: quién atiende, en cuánto tiempo, cómo se califica y quién hace el seguimiento.",
    enCorto: [
      "La gestión de leads es el proceso que lleva a cada interesado desde que deja sus datos hasta que compra o se descarta: captura, asignación, primer contacto, calificación y seguimiento.",
      "Lo que más pesa es el tiempo de respuesta: contactar dentro de la primera hora multiplica las probabilidades de calificar al lead.",
      "Cada lead necesita un responsable desde el primer minuto y una próxima acción con fecha.",
      "Las métricas que importan son el tiempo de primer contacto, los leads sin gestionar y la conversión entre etapas, no solo el costo por lead.",
    ],
    cierralead: {
      texto:
        "CierraLead hace la parte de la gestión que más se cae: le avisa al asesor en segundos cuando entra un lead de Meta o TikTok, alerta al supervisor si en 15 minutos nadie lo contactó y muestra al gerente cuántos leads atendió a tiempo cada asesor.",
    },
    imagen: { src: "/assets/blog/hero-gestion-de-leads.webp", alt: "Las cinco etapas de la gestión de leads —captura, asignación, primer contacto en menos de 15 minutos, calificación A, B o C y seguimiento— con el aviso de un lead nuevo asignado a un asesor", w: 1200, h: 750 },
    date: "2026-12-10",
    secciones: [
      {
        h2: "Qué es la gestión de leads",
        parrafo:
          "Es el proceso que ordena lo que pasa con cada persona que deja sus datos, desde que llega hasta que compra o se descarta. Incluye dónde se registra, a quién se le asigna, en cuánto tiempo se le contacta, cómo se decide si vale la pena y cómo se le hace seguimiento. Sin ese proceso, los leads se reparten por WhatsApp, se anotan en cuadernos y nadie sabe cuántos se perdieron.",
      },
      {
        h2: "Las cinco etapas de la gestión de leads",
        pasos: [
          { titulo: "Captura", texto: "todos los leads entran a un solo lugar, sin importar si vienen de un formulario de Facebook, de TikTok, de la web o de una visita. Cada uno con su origen anotado desde el primer momento." },
          { titulo: "Asignación", texto: "cada lead tiene un responsable desde el primer minuto, por turnos, por zona o por producto. Un lead sin dueño es un lead que todos creen que llamó otro." },
          { titulo: "Primer contacto", texto: "en minutos, no en horas. Una llamada o un WhatsApp corto que reconozca la consulta y proponga el siguiente paso." },
          { titulo: "Calificación", texto: "decidir qué tan cerca está de comprar, con criterios que todo el equipo use igual." },
          { titulo: "Seguimiento hasta el cierre", texto: "cada lead calificado con una próxima acción y una fecha. Si no tiene próxima acción, está abandonado." },
        ],
      },
      {
        h2: "El tiempo de respuesta pesa más que el presupuesto",
        parrafo:
          "Un lead que llenó un formulario suele haber llenado otros dos esa misma noche. El que contesta primero se queda con la conversación. Por eso subir el presupuesto de la pauta rara vez arregla un equipo que tarda: solo hace llegar más leads que se van a enfriar igual.",
        dato: DATO_PRIMERA_HORA,
      },
      {
        h2: "Cómo calificar un lead",
        parrafo:
          "Calificar es ponerle una letra a cada lead para saber dónde invertir el tiempo del equipo. Un esquema simple de tres niveles funciona en casi cualquier rubro:",
        tabla: {
          cabeceras: ["Nivel", "Qué significa", "Qué se hace"],
          filas: [
            ["A", "Necesidad, presupuesto y plazo claros: quiere comprar pronto", "Cita, visita o cotización esta semana"],
            ["B", "Interés real, pero sin fecha o con una condición pendiente", "Seguimiento semanal con información útil"],
            ["C", "Solo preguntó el precio o todavía está explorando", "Seguimiento espaciado; no ocupa la agenda del asesor"],
          ],
          nota: "Las preguntas de calificación cambian por rubro: en inmobiliaria pesan el presupuesto y si la compra es para vivir o invertir; en un concesionario, el modelo, la forma de pago y si deja un auto en parte de pago.",
        },
      },
      {
        h2: "Las métricas de la gestión de leads",
        bullets: [
          { titulo: "Tiempo de primer contacto", texto: "cuánto pasa desde que entra el lead hasta el primer intento. Es la métrica que más rápido muestra si el proceso funciona." },
          { titulo: "Leads atendidos a tiempo", texto: "qué porcentaje se contactó dentro del plazo que fijaste, por ejemplo 15 minutos, medido por asesor." },
          { titulo: "Leads sin gestión", texto: "cuántos llevan más de un día sin ningún intento de contacto." },
          { titulo: "Conversión entre etapas", texto: "de cada 100 leads, cuántos se contactan, cuántos se califican, cuántos llegan a cita y cuántos compran." },
          { titulo: "Costo por venta por campaña", texto: "lo invertido en cada campaña dividido entre las ventas que trajo. Solo se puede calcular si cada lead guarda su origen." },
        ],
        enlaces: [{ label: "Control de vendedores: qué medir y planilla con fórmulas", href: "/blog/conversion/control-de-vendedores" }, { label: "Qué es un lead y cómo se califica", href: "/blog/conversion/que-es-un-lead" }],
      },
      {
        h2: "Con qué herramienta gestionar los leads",
        bullets: [
          { titulo: "Hoja de cálculo", texto: "alcanza con una o dos personas y pocos leads al día. Deja de servir cuando nadie la revisa a tiempo o cuando hay que saber quién llamó a quién." },
          { titulo: "CRM general", texto: "ordena contactos, etapas y tareas. Conviene revisar si se conecta a tus formularios y si avisa cuando un lead lleva tiempo sin atender." },
          { titulo: "Sistema con avisos para equipos de venta en campo", texto: "para inmobiliarias y concesionarios que reciben leads de Meta y TikTok y tienen asesores fuera de la oficina: el lead tiene que sonar en el celular, no esperar en un correo." },
        ],
        enlaces: [
          { label: "CRM y automatización con Suggestion, para equipos de venta de cualquier rubro", href: "/servicios/crm-automatizacion" },
          { label: "CRM para inmobiliarias", href: "/servicios/crm-para-inmobiliarias" },
          { label: "CRM para concesionarios", href: "/servicios/crm-para-concesionarios" },
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué es la gestión de leads?",
        a: "Es el proceso que ordena lo que pasa con cada persona que deja sus datos: dónde se registra, a quién se asigna, en cuánto tiempo se le contacta, cómo se califica y cómo se le hace seguimiento hasta que compra o se descarta.",
      },
      {
        q: "¿Qué hace un gestor de leads?",
        a: "Se asegura de que cada lead tenga responsable y respuesta a tiempo: reparte los leads, controla que nadie quede sin contactar, revisa la calificación y mide cuántos avanzan en cada etapa. En equipos pequeños lo hace el supervisor de ventas.",
      },
      {
        q: "¿En cuánto tiempo hay que responder a un lead?",
        a: "Lo antes posible y, como regla, dentro de la primera hora. Harvard Business Review encontró que las empresas que contactan dentro de la primera hora tienen cerca de siete veces más probabilidad de calificar al lead que las que llaman una hora después.",
      },
      {
        q: "¿Qué es un sistema de gestión de leads?",
        a: "Es la herramienta donde entran todos los leads con su origen, se asignan a un responsable y se registra cada contacto y cada etapa. Puede ser un CRM o un sistema más simple, pero tiene que avisar cuando un lead nuevo llega y cuando lleva tiempo sin atención.",
      },
      {
        q: "¿Necesito un CRM para gestionar leads?",
        a: "Con pocos leads y una sola persona, una hoja de cálculo bien llevada alcanza. Cuando hay varios asesores, leads todos los días y necesitas saber quién atendió a quién, un CRM con avisos evita que los leads se enfríen.",
      },
    ],
    cierre:
      "CierraLead ordena la gestión de leads de equipos que venden con formularios de Meta y TikTok: avisa al asesor en segundos, escala al supervisor a los 15 minutos y le muestra al gerente quién atendió a tiempo. CierraLead es el CRM que hicimos en Suggestion, que además implementa CRM y automatización para equipos de venta de cualquier rubro.",
    moneyPage: { label: "Ver el servicio de CRM y automatización de Suggestion", href: "/servicios/crm-automatizacion" },
    relacionados: ["que-es-un-lead", "seguimiento-de-clientes", "pipeline-de-ventas"],
  },

  // ---------------------------------------------------------------- SEGUIMIENTO DE CLIENTES
  {
    slug: "seguimiento-de-clientes",
    categoria: "conversion",
    title: "Seguimiento de Clientes: Excel, WhatsApp o CRM, Paso a Paso",
    description:
      "Cómo hacer seguimiento de clientes potenciales: cada cuánto escribir, qué decir por WhatsApp, cómo armar la planilla en Excel y cuándo pasar a un CRM.",
    h1: "Seguimiento de clientes: cómo hacerlo para que ninguna venta se quede a medias",
    excerpt:
      "La mayoría de clientes no compra en el primer contacto, y la mayoría de equipos deja de escribir después del segundo. El seguimiento es lo que pasa en medio: un orden para volver a contactar a cada interesado con algo útil, hasta que compre o diga que no.",
    enCorto: [
      "Hacer seguimiento es volver a contactar a cada cliente potencial con una próxima acción y una fecha, hasta que compre o se descarte.",
      "Una cadencia razonable: el mismo día, al día siguiente, a los tres días, a la semana y a las dos semanas, y luego una vez al mes.",
      "Cada mensaje tiene que aportar algo: una respuesta, una foto, una fecha disponible. «¿Pudiste verlo?» no cuenta.",
      "La planilla de Excel sirve con pocos clientes y un solo vendedor; con varios asesores hace falta un sistema que avise qué toca hoy.",
    ],
    cierralead: {
      texto:
        "En CierraLead cada lead queda con su asesor, su etapa y su historial, y el gerente ve qué leads están sin seguimiento. El primer contacto lo asegura el aviso: el lead suena en el celular del asesor en segundos y, si nadie lo llama en 15 minutos, se entera el supervisor.",
    },
    imagen: { src: "/assets/blog/hero-seguimiento-de-clientes.webp", alt: "Cadencia de seguimiento de clientes por WhatsApp: mensajes el día 0, 3, 7 y 14 sobre una línea de tiempo que termina en un contacto mensual", w: 1200, h: 750 },
    date: "2026-12-10",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué es el seguimiento de clientes",
        parrafo:
          "Es el orden con el que tu equipo vuelve a contactar a cada cliente potencial después del primer contacto. No se trata de insistir: se trata de que nadie quede olvidado. Un cliente que pidió precio y no recibió más mensajes no dijo que no; simplemente nadie volvió a escribirle. En la práctica, cada interesado debe tener tres datos al día: en qué etapa está, cuál es la próxima acción y cuándo toca.",
      },
      {
        h2: "Cada cuánto hacer seguimiento",
        parrafo:
          "No hay un número mágico, pero sí una regla: más seguido al principio, cuando el interés está caliente, y más espaciado después. Esta cadencia funciona como punto de partida para la mayoría de ventas con ciclo de semanas:",
        pasos: [
          { titulo: "Día 0: primer contacto", texto: "en minutos. Responde lo que preguntó y propón el siguiente paso." },
          { titulo: "Día 1", texto: "si no respondió, un mensaje corto con algo nuevo: una foto, un dato, una disponibilidad." },
          { titulo: "Día 3", texto: "una pregunta concreta que ayude a decidir, por ejemplo qué fecha le queda para una visita." },
          { titulo: "Día 7", texto: "información útil para su caso: una opción de financiamiento, un modelo parecido, un testimonio." },
          { titulo: "Día 14", texto: "un mensaje para cerrar el ciclo: preguntar si sigue buscando o si prefiere que le escribas más adelante." },
          { titulo: "Después, una vez al mes", texto: "solo con novedades reales: un precio nuevo, una promoción, una etapa nueva del proyecto." },
        ],
      },
      {
        h2: "Qué decir en cada mensaje de seguimiento",
        parrafo: "El seguimiento funciona cuando cada mensaje le da al cliente una razón para responder. Algunos ejemplos por WhatsApp:",
        bullets: [
          { titulo: "Responder la duda que quedó", texto: "«Hola Rosa, te comparto el plano del lote de 120 m² por el que preguntaste; está a dos cuadras del parque.»" },
          { titulo: "Proponer una fecha", texto: "«Este sábado tenemos visitas al proyecto a las 10 y a las 4. ¿Te reservo un horario?»" },
          { titulo: "Ofrecer una alternativa", texto: "«Si el modelo que viste se pasa de tu presupuesto, hay una versión con el mismo motor a un precio menor. ¿Te mando la ficha?»" },
          { titulo: "Cerrar el ciclo con respeto", texto: "«Para no escribirte de más: ¿sigues buscando o prefieres que te contacte en unos meses?»" },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Evita el «¿pudiste verlo?»",
          texto: "Un mensaje que no aporta nada le enseña al cliente que tus mensajes se pueden ignorar. Si no tienes nada nuevo que decir, espera al siguiente paso de la cadencia.",
        },
      },
      {
        h2: "Cómo armar una planilla de seguimiento de clientes en Excel",
        parrafo:
          "Si estás empezando, una hoja de Excel o Google Sheets bien armada alcanza. Estas son las columnas que no pueden faltar:",
        tabla: {
          cabeceras: ["Columna", "Para qué sirve"],
          filas: [
            ["Fecha de entrada", "Saber cuánto tiempo lleva el cliente en tu lista"],
            ["Nombre y teléfono", "Contactarlo"],
            ["Origen", "De qué campaña, formulario o canal llegó"],
            ["Responsable", "Quién lo atiende: un cliente sin responsable no lo atiende nadie"],
            ["Etapa", "Nuevo, contactado, interesado, cita, propuesta, ganado o perdido"],
            ["Último contacto", "Fecha y canal del último mensaje o llamada"],
            ["Próxima acción y fecha", "Qué toca hacer y cuándo"],
            ["Resultado o motivo de pérdida", "Para aprender por qué no compran"],
          ],
          nota: "Ordena la hoja por la columna de próxima acción: cada mañana, lo que tiene fecha de hoy o anterior es lo que hay que hacer.",
        },
      },
      {
        h2: "Cuándo el Excel deja de alcanzar",
        bullets: [
          { titulo: "Hay más de un vendedor", texto: "dos personas le escriben al mismo cliente, o ninguna porque cada una creyó que lo hacía la otra." },
          { titulo: "Entran leads todos los días", texto: "llegan de formularios de Facebook o TikTok y alguien tiene que copiarlos a mano a la hoja." },
          { titulo: "Nadie mira la hoja a tiempo", texto: "la planilla no avisa: el lead nuevo espera hasta que alguien la abra." },
          { titulo: "No puedes saber quién llamó", texto: "si el registro depende de que cada asesor lo anote, el día que no lo anota el historial desaparece." },
        ],
        enlaces: [{ label: "CRM gratis: opciones y límites", href: "/blog/ia-automatizacion/crm-gratis" }, { label: "Gestión de leads: cómo organizar el proceso completo", href: "/blog/conversion/gestion-de-leads" }],
      },
      {
        h2: "Seguimiento por WhatsApp sin perder el control",
        parrafo:
          "En Perú casi todo el seguimiento pasa por WhatsApp, y ahí está el riesgo: si cada asesor escribe desde su número personal, cuando se va se lleva a sus clientes. El seguimiento tiene que salir de números de la empresa o quedar registrado en un sistema que no dependa del celular de cada uno. Así, si un asesor renuncia, su cartera pasa a otro con todo el historial.",
        enlaces: [{ label: "CRM para WhatsApp: qué debe tener", href: "/blog/ia-automatizacion/crm-para-whatsapp" }, { label: "CRM y automatización con Suggestion, para equipos de venta de cualquier rubro", href: "/servicios/crm-automatizacion" }],
      },
    ],
    faq: [
      {
        q: "¿Qué es el seguimiento de clientes?",
        a: "Es el orden con el que el equipo vuelve a contactar a cada cliente potencial después del primer contacto, con una próxima acción y una fecha, hasta que compra o se descarta.",
      },
      {
        q: "¿Cada cuánto debo hacer seguimiento a un cliente?",
        a: "Más seguido al principio y más espaciado después. Un punto de partida: el mismo día, al día siguiente, a los tres días, a la semana, a las dos semanas y luego una vez al mes con novedades reales.",
      },
      {
        q: "¿Cómo hacer seguimiento de clientes por WhatsApp?",
        a: "Con mensajes que aporten algo en cada contacto —una respuesta, una foto, una fecha disponible— y desde un número de la empresa, para que la conversación no se pierda si el asesor cambia de trabajo.",
      },
      {
        q: "¿Qué columnas debe tener una planilla de seguimiento de clientes?",
        a: "Fecha de entrada, nombre, teléfono, origen, responsable, etapa, último contacto, próxima acción con su fecha y resultado o motivo de pérdida.",
      },
      {
        q: "¿Qué hago si el cliente no responde?",
        a: "Sigue la cadencia con mensajes útiles y, a las dos semanas, pregúntale de forma directa si sigue interesado o prefiere que le escribas más adelante. Una respuesta clara, aunque sea un no, vale más que una lista de clientes que nadie sabe si siguen buscando.",
      },
    ],
    cierre:
      "Con CierraLead cada lead de Meta o TikTok llega al asesor en segundos y queda con su responsable, su etapa y su historial, para que el seguimiento no dependa de la memoria de nadie. CierraLead es el CRM que hicimos en Suggestion, que además implementa CRM y automatización para equipos de venta de cualquier rubro.",
    moneyPage: { label: "Ver el servicio de CRM y automatización de Suggestion", href: "/servicios/crm-automatizacion" },
    relacionados: ["gestion-de-leads", "como-vender-por-whatsapp-paso-a-paso", "pipeline-de-ventas"],
  },

  // ---------------------------------------------------------------- PIPELINE DE VENTAS
  {
    slug: "pipeline-de-ventas",
    categoria: "conversion",
    title: "Pipeline de Ventas: Qué Es, Etapas y Ejemplos",
    description:
      "Qué es un pipeline de ventas, en qué se diferencia del embudo, qué etapas usar y ejemplos para inmobiliarias, concesionarios y servicios, en Excel o en un CRM.",
    h1: "Pipeline de ventas: qué es, sus etapas y cómo armarlo, con ejemplos",
    excerpt:
      "El pipeline de ventas es la lista de oportunidades abiertas ordenada por etapa. Bien armado, le dice al gerente cuánto se puede vender este mes, dónde se atascan los clientes y qué asesor necesita ayuda.",
    enCorto: [
      "Un pipeline de ventas es la lista de oportunidades abiertas, ordenadas según la etapa de la venta en que está cada una.",
      "El embudo muestra cuántos avanzan de una etapa a otra; el pipeline muestra qué oportunidades concretas hay en cada etapa y quién las lleva.",
      "Cada etapa tiene que tener un criterio claro para pasar a la siguiente, que todo el equipo entienda igual.",
      "Se puede llevar en Excel al empezar; con varios asesores conviene un CRM que muestre las oportunidades estancadas.",
    ],
    cierralead: {
      texto:
        "En CierraLead cada lead entra al pipeline en cuanto llega de Meta o TikTok, con su asesor y su etapa. El gerente ve los leads del día, cuántos se atendieron a tiempo y el costo por lead de cada campaña junto a lo que pasó con cada uno.",
    },
    imagen: { src: "/assets/blog/hero-pipeline-de-ventas.webp", alt: "Tablero de pipeline de ventas con las columnas Nuevo, Contactado, Visita, Propuesta y Ganado, y una tarjeta por cliente con su producto, su origen y su asesor", w: 1200, h: 750 },
    date: "2026-12-10",
    secciones: [
      {
        h2: "Qué es un pipeline de ventas",
        parrafo:
          "Pipeline significa «tubería» en inglés, y la imagen ayuda: es el recorrido por el que pasan las oportunidades de venta, desde el primer contacto hasta el cierre. En la práctica es una lista, o un tablero, con todas las oportunidades abiertas ordenadas por etapa. Cada oportunidad tiene un responsable, un valor estimado y una próxima acción.",
      },
      {
        h2: "Pipeline de ventas y embudo de ventas: la diferencia",
        parrafo: "Se usan como sinónimos, pero miran lo mismo desde dos lados distintos.",
        tabla: {
          cabeceras: ["", "Embudo de ventas", "Pipeline de ventas"],
          filas: [
            ["Qué muestra", "Cuántos clientes avanzan de una etapa a otra", "Qué oportunidades concretas hay en cada etapa"],
            ["Pregunta que responde", "¿Dónde se pierde la gente?", "¿Qué tengo que hacer hoy y cuánto puedo vender?"],
            ["Lo usa más", "Marketing, para ajustar la publicidad", "El equipo comercial, para trabajar cada venta"],
          ],
        },
        enlaces: [{ label: "Qué es un embudo de ventas", href: "/blog/conversion/que-es-un-embudo-de-ventas" }],
      },
      {
        h2: "Las etapas de un pipeline de ventas",
        parrafo:
          "Las etapas cambian por rubro, pero la base es casi siempre la misma. Lo importante es que cada una tenga un criterio de salida claro.",
        pasos: [
          { titulo: "Nuevo", texto: "el lead entró y todavía no se le contactó." },
          { titulo: "Contactado", texto: "hubo una conversación real, no solo un mensaje enviado." },
          { titulo: "Calificado", texto: "tiene necesidad, presupuesto y plazo que encajan con lo que vendes." },
          { titulo: "Cita, visita o demostración", texto: "aceptó ver el producto: una visita al proyecto, una prueba de manejo, una reunión." },
          { titulo: "Propuesta o cotización", texto: "recibió precio y condiciones por escrito." },
          { titulo: "Negociación", texto: "está resolviendo forma de pago, financiamiento o detalles finales." },
          { titulo: "Ganado o perdido", texto: "se cerró la venta o se descartó, con el motivo anotado." },
        ],
      },
      {
        h2: "Ejemplos de pipeline de ventas por rubro",
        tabla: {
          cabeceras: ["Rubro", "Etapas"],
          filas: [
            ["Inmobiliaria (lotes o departamentos)", "Nuevo → Contactado → Interesado → Visita agendada → Visita realizada → Separación → Venta"],
            ["Concesionario de autos", "Nuevo → Contactado → Cotización enviada → Prueba de manejo → Evaluación de crédito → Venta"],
            ["Maquinaria o venta a empresas", "Nuevo → Reunión → Demostración → Propuesta → Negociación → Orden de compra"],
            ["Servicios profesionales", "Nuevo → Diagnóstico → Propuesta → Negociación → Contrato firmado"],
          ],
          nota: "En inmobiliaria conviene separar «visita agendada» de «visita realizada»: la diferencia entre las dos son los que no se presentan, y es una de las fugas más grandes del pipeline.",
        },
        enlaces: [
          { label: "CRM y automatización con Suggestion, para equipos de venta de cualquier rubro", href: "/servicios/crm-automatizacion" },
          { label: "CRM para inmobiliarias", href: "/servicios/crm-para-inmobiliarias" },
          { label: "CRM para concesionarios", href: "/servicios/crm-para-concesionarios" },
        ],
      },
      {
        h2: "Cómo medir tu pipeline",
        bullets: [
          { titulo: "Oportunidades por etapa", texto: "cuántas hay en cada paso. Si se acumulan en una, ahí está el cuello de botella." },
          { titulo: "Tasa de paso", texto: "qué porcentaje pasa de cada etapa a la siguiente, por asesor y por campaña." },
          { titulo: "Tiempo en cada etapa", texto: "cuántos días pasa una oportunidad en cada paso. Las que superan el promedio están en riesgo." },
          { titulo: "Oportunidades sin próxima acción", texto: "las que nadie está trabajando. Son las primeras que se pierden." },
          { titulo: "Valor del pipeline", texto: "la suma del valor de las oportunidades abiertas, para estimar cuánto se puede vender en el mes." },
        ],
        enlaces: [{ label: "Control de vendedores: qué medir por persona", href: "/blog/conversion/control-de-vendedores" }],
      },
      {
        h2: "Pipeline de ventas en Excel o en un CRM",
        parrafo:
          "Para empezar, un pipeline en Excel funciona: una fila por oportunidad y columnas para el responsable, la etapa, el valor, la fecha de entrada, la próxima acción y su fecha. Su límite es que no avisa nada: no sabe que entró un lead nuevo ni que una oportunidad lleva diez días quieta. Cuando el equipo crece o los leads llegan solos de los formularios, un CRM mueve cada oportunidad por las etapas y muestra las que se están quedando.",
        enlaces: [{ label: "Seguimiento de clientes: cadencia, mensajes y planilla", href: "/blog/conversion/seguimiento-de-clientes" }],
      },
    ],
    faq: [
      {
        q: "¿Qué es un pipeline de ventas?",
        a: "Es la lista de oportunidades de venta abiertas, ordenadas según la etapa en que está cada una, con su responsable, su valor estimado y su próxima acción.",
      },
      {
        q: "¿Qué significa pipeline de ventas en español?",
        a: "Pipeline significa «tubería». En ventas se usa para nombrar el recorrido de las oportunidades desde el primer contacto hasta el cierre. También se le llama cartera de oportunidades o flujo de ventas.",
      },
      {
        q: "¿Cuál es la diferencia entre pipeline y embudo de ventas?",
        a: "El embudo mide cuántos clientes avanzan de una etapa a otra y dónde se pierden. El pipeline muestra qué oportunidades concretas hay en cada etapa y quién las lleva, para trabajarlas una por una.",
      },
      {
        q: "¿Cuántas etapas debe tener un pipeline?",
        a: "Entre cinco y siete suelen bastar. Más etapas complican el registro y el equipo deja de actualizarlas; menos esconden dónde se atascan las ventas.",
      },
      {
        q: "¿Se puede hacer un pipeline de ventas en Excel?",
        a: "Sí: una fila por oportunidad y columnas para responsable, etapa, valor, fecha de entrada, próxima acción y su fecha. Sirve para empezar, pero no avisa cuando entra un lead ni cuando una oportunidad se queda quieta.",
      },
    ],
    cierre:
      "CierraLead mete cada lead de Meta y TikTok en el pipeline en cuanto llega, con su asesor, su etapa y su historial, y le avisa al supervisor si nadie lo atendió a tiempo. CierraLead es el CRM que hicimos en Suggestion, que además implementa CRM y automatización para equipos de venta de cualquier rubro.",
    moneyPage: { label: "Ver el servicio de CRM y automatización de Suggestion", href: "/servicios/crm-automatizacion" },
    relacionados: ["que-es-un-embudo-de-ventas", "gestion-de-leads", "seguimiento-de-clientes"],
  },

  // ---------------------------------------------------------------- KOMMO CRM
  // Precios leídos el 10-dic-2026 en https://www.kommo.com/es/precios/comparar-planes/
  // (español Latinoamérica): Básico $20, Avanzado $30, Pro $45 por usuario/mes,
  // facturados por 6 meses ($120 / $180 / $270), Empresarial a la medida, sin
  // pago mensual, prueba de 14 días sin tarjeta. La versión en inglés muestra
  // $25 / $35 / $45. Cambio del 1-sep-2026: +$5 en Básico y Avanzado para
  // nuevos clientes (blog de Kommo, 30-jul-2026). Revisar al actualizar.
  {
    slug: "kommo-crm-precios",
    categoria: "ia-automatizacion",
    title: "Kommo CRM: Precios en Perú, Cómo Funciona y Alternativas",
    description:
      "Cuánto cuesta Kommo CRM en Perú (planes Básico, Avanzado y Pro), cómo se cobra, qué incluye y qué alternativas mirar según cómo te llegan los leads.",
    h1: "Kommo CRM: precios, cómo funciona y alternativas en Perú",
    excerpt:
      "Kommo es un CRM conocido entre los negocios que venden por WhatsApp. Antes de contratarlo conviene saber cómo cobra, qué trae cada plan y para qué tipo de equipo está pensado.",
    enCorto: [
      "Kommo, antes amoCRM, es un CRM pensado para vender por chat: junta WhatsApp, Instagram y Messenger en una bandeja con embudos y bots.",
      "En su página para Latinoamérica, consultada el 10 de diciembre de 2026, cuesta US$20 por usuario al mes en Básico, US$30 en Avanzado y US$45 en Pro, con un pago mínimo de seis meses.",
      "No tiene pago mensual. Ofrece una prueba gratis de 14 días sin tarjeta.",
      "Conviene sobre todo si tus clientes te escriben por WhatsApp. Si llegan por formularios de Meta o TikTok y tus asesores trabajan en campo, mira también cómo avisa cada herramienta al asesor.",
    ],
    cierralead: {
      texto:
        "Si tus leads llegan por formularios de Meta o TikTok y tus asesores trabajan desde el celular, mira también CierraLead, el CRM que hicimos en Suggestion: el lead suena en el celular del asesor en segundos y, si nadie lo llama en 15 minutos, se entera el supervisor.",
    },
    imagen: { src: "/assets/blog/hero-kommo-crm-precios.webp", alt: "Precios de Kommo CRM para Latinoamérica en diciembre de 2026: Básico US$20, Avanzado US$30 y Pro US$45 por usuario al mes, con pago mínimo de 6 meses", w: 1200, h: 750 },
    date: "2026-12-10",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué es Kommo",
        parrafo:
          "Kommo es un CRM que antes se llamaba amoCRM. Su idea central es vender por mensajería: conecta WhatsApp, Instagram y Facebook Messenger en una sola bandeja, convierte cada conversación en un lead dentro de un embudo de ventas y permite automatizar respuestas con bots. Por eso es tan común en negocios que atienden por WhatsApp.",
      },
      {
        h2: "Precios de Kommo en Perú",
        parrafo:
          "Kommo cobra por usuario, en dólares, y no permite pagar mes a mes: el período mínimo es de seis meses. Estos son los precios de su página en español para Latinoamérica, consultada el 10 de diciembre de 2026:",
        tabla: {
          cabeceras: ["Plan", "Por usuario al mes", "Pago por usuario cada 6 meses", "Lo principal"],
          filas: [
            ["Básico", "US$20", "US$120", "Hasta 2,500 leads por usuario, 1 número de WhatsApp y 1 cuenta de Instagram, varios embudos"],
            ["Avanzado", "US$30", "US$180", "Hasta 5,000 leads por usuario, 3 números de WhatsApp, embudo automatizado, difusiones y bots sin código"],
            ["Pro", "US$45", "US$270", "Hasta 10,000 leads por usuario, canales ilimitados, citas y reservas"],
            ["Empresarial", "A la medida", "Según la configuración", "Se arma según lo que necesite el equipo"],
          ],
          nota: "Fuente: kommo.com, página de comparación de planes en español, consultada el 10-dic-2026. La versión en inglés muestra US$25 y US$35 para Básico y Avanzado. Desde el 1 de septiembre de 2026, Básico y Avanzado subieron US$5 para nuevos clientes; quienes ya pagaban mantienen su precio.",
        },
      },
      {
        h2: "Cuánto cuesta Kommo de verdad: un ejemplo",
        parrafo:
          "Un equipo de cinco asesores en el plan Avanzado paga 5 × US$30 × 6 meses = US$900 por semestre, por adelantado. A eso hay que sumar lo que cobra Meta por los mensajes de plantilla de WhatsApp, que van aparte de cualquier CRM, y la implementación si la haces con un tercero: conectar el número, armar los embudos y capacitar al equipo.",
        nota: {
          tipo: "info",
          titulo: "Haz la cuenta con el equipo de dentro de seis meses",
          texto: "Como se paga por usuario y por semestre, un asesor que entra en el tercer mes también suma. Calcula con el tamaño de equipo que esperas tener, no con el de hoy.",
        },
      },
      {
        h2: "Para quién es Kommo",
        bullets: [
          { titulo: "Negocios que venden por chat", texto: "el cliente escribe por WhatsApp o Instagram y la venta se cierra conversando." },
          { titulo: "Equipos que atienden desde la computadora", texto: "varias personas responden el mismo número desde una bandeja compartida." },
          { titulo: "Quien quiere automatizar respuestas", texto: "Kommo trae bots que contestan, preguntan y reparten las conversaciones." },
        ],
      },
      {
        h2: "Cuándo conviene mirar otra opción",
        parrafo:
          "Kommo está hecho alrededor de la conversación. Si tu venta empieza de otra manera, conviene revisar si la herramienta resuelve tu problema principal antes de pagar seis meses.",
        bullets: [
          { titulo: "Tus leads llegan por formularios de Meta o TikTok", texto: "y el reto no es conversar, sino que el asesor se entere en segundos y alguien controle si llamó." },
          { titulo: "Tus asesores trabajan en campo", texto: "están en el proyecto, en el piso de ventas o en la calle, y no frente a una bandeja en la computadora." },
          { titulo: "Necesitas un CRM general con marketing", texto: "buscas correo, páginas de captura y reportes de marketing en el mismo sistema." },
          { titulo: "Vendes a empresas con ciclos largos", texto: "ahí importan más las propuestas, las reuniones y el seguimiento de varias personas por cuenta." },
        ],
      },
      {
        h2: "Alternativas a Kommo en Perú",
        parrafo:
          "No hay un CRM mejor para todos. La pregunta útil es cómo te llegan los clientes y qué se te cae hoy. Una guía rápida por enfoque:",
        tabla: {
          cabeceras: ["Herramienta", "Enfoque", "Cuándo mirarla"],
          filas: [
            ["HubSpot", "CRM con herramientas de marketing", "Si quieres CRM, correo y páginas de captura juntos; tiene un plan gratuito para empezar"],
            ["Zoho CRM", "CRM general muy configurable", "Si necesitas adaptar campos, procesos y reportes a una operación grande"],
            ["Pipedrive", "Embudo de ventas visual", "Si tu equipo trabaja oportunidades de venta consultiva, una por una"],
            ["Bitrix24", "Suite con CRM, tareas y comunicación interna", "Si quieres CRM y gestión de proyectos en el mismo lugar"],
            ["CierraLead (de Suggestion)", "Leads de formularios de Meta y TikTok, con aviso al celular del asesor", "Si pautas con formularios y tus asesores están en campo, como en una inmobiliaria o un concesionario"],
          ],
          nota: "CierraLead es el CRM que desarrollamos en Suggestion. Lo incluimos porque resuelve un caso que las demás no cubren de la misma forma, no porque sea mejor para todos.",
        },
        enlaces: [{ label: "Mejores CRM para pequeñas empresas en Perú", href: "/blog/ia-automatizacion/mejores-crm-para-pequenas-empresas-peru" }, { label: "CRM para WhatsApp: qué debe tener y cómo elegirlo", href: "/blog/ia-automatizacion/crm-para-whatsapp" }, { label: "CRM y automatización con Suggestion, para equipos de venta de cualquier rubro", href: "/servicios/crm-automatizacion" }],
      },
    ],
    faq: [
      {
        q: "¿Qué es Kommo CRM?",
        a: "Es un CRM, antes llamado amoCRM, que junta WhatsApp, Instagram y Facebook Messenger en una bandeja compartida, convierte cada conversación en un lead dentro de un embudo de ventas y permite automatizar respuestas con bots.",
      },
      {
        q: "¿Cuánto cuesta Kommo en Perú?",
        a: "Según su página en español para Latinoamérica, consultada el 10 de diciembre de 2026: US$20 por usuario al mes en Básico, US$30 en Avanzado y US$45 en Pro, con pago mínimo de seis meses. El plan Empresarial se cotiza a la medida.",
      },
      {
        q: "¿Kommo tiene plan gratis?",
        a: "Su página de precios no muestra un plan gratuito permanente. Ofrece una prueba gratis de 14 días, sin tarjeta de crédito.",
      },
      {
        q: "¿Se puede pagar Kommo mes a mes?",
        a: "No. Según su página de precios, el pago mensual no está disponible y el período mínimo de suscripción es de seis meses.",
      },
      {
        q: "¿Kommo incluye WhatsApp?",
        a: "Sí, el plan Básico incluye un número de WhatsApp y el Avanzado, tres. Los mensajes de plantilla de WhatsApp los cobra Meta, aparte de cualquier CRM.",
      },
      {
        q: "¿Qué diferencia hay entre Kommo y CierraLead?",
        a: "Kommo está pensado para vender conversando por chat desde una bandeja compartida. CierraLead, el CRM de Suggestion, está pensado para equipos que reciben leads de formularios de Meta y TikTok: hace sonar el lead en el celular del asesor en segundos y alerta al supervisor si nadie lo contacta en 15 minutos.",
      },
    ],
    cierre:
      "Si tus leads llegan por formularios y tu problema es que nadie los llama a tiempo, CierraLead le avisa al asesor en segundos y te avisa a ti si no lo hizo. Pide una demo y compáralo con lo que usas hoy. Y si lo que necesitas es que alguien implemente el CRM con tu equipo, en Suggestion también lo hacemos.",
    moneyPage: { label: "Ver el servicio de CRM y automatización de Suggestion", href: "/servicios/crm-automatizacion" },
    relacionados: ["crm-para-whatsapp", "que-es-un-crm", "gestion-de-leads"],
  },

  // ---------------------------------------------------------------- PRECIOS DE CRM (fase 3, 30-dic-2026)
  // Búsquedas: «cuanto cuesta un crm en perú», «crm precios peru», «cuanto
  // cuesta un crm al mes», «crm personalizado» (Google Suggest Perú, 30-dic-2026).
  // Precios leídos el 30-dic-2026 en las páginas oficiales:
  // - HubSpot (hubspot.es/pricing/sales): gratis 2 usuarios; Starter US$20
  //   (oferta desde US$7 para clientes nuevos); Pro US$100 o US$90 con pago
  //   anual, más US$1,500 de incorporación única.
  // - Zoho (zoho.com/es-xl/crm/zohocrm-pricing.html): gratis 3 usuarios;
  //   Standard 12/18, Professional 20/30, Enterprise 35/45, Ultimate 45/55
  //   (anual/mensual).
  // - Pipedrive (pipedrive.com/es/pricing): Lite 14/19, Growth 24/34, Premium
  //   49/64, Ultimate 69/89; prueba de 14 días.
  // - Kommo (kommo.com/es/precios/comparar-planes): 20/30/45, mínimo 6 meses.
  // - Bitrix24 (bitrix24.es/prices): por empresa; Free 1–2 usuarios y 5 GB;
  //   Basic 49/69 con 5 usuarios; Standard 99/144 con 50; Professional 199/289.
  // - Salesforce (salesforce.com/mx/small-business/pricing): Starter 25, Pro 100.
  // - Freshsales (freshworks.com/crm/pricing): Growth 9, Pro 39, Enterprise 59
  //   con pago anual; prueba de 14 días.
  // Tipo de cambio: BCRP, venta del sistema bancario, 28-dic-2026: S/3.504.
  // Los precios de implementación son los de precios.ts (crm-automatizacion).
  // CierraLead: desde S/390 al mes + IGV, dato del dueño (30-dic-2026), igual que
  // en cierralead.pe. Si cambia allá, cambia aquí y en «mejores CRM».
  {
    slug: "cuanto-cuesta-un-crm-en-peru",
    categoria: "ia-automatizacion",
    title: "Cuánto Cuesta un CRM en Perú: Precios al Mes y por Usuario",
    description:
      "Precios de HubSpot, Zoho, Pipedrive, Kommo, Bitrix24, Salesforce y Freshsales, lo que paga un equipo de 5 vendedores en soles y cuánto cuesta implementarlo.",
    h1: "Cuánto cuesta un CRM en Perú",
    excerpt:
      "El precio que muestra la página de un CRM es por usuario, en dólares y casi siempre con pago anual. Aquí están los precios oficiales de siete herramientas, la cuenta en soles para un equipo de cinco vendedores y los gastos que se suman después.",
    enCorto: [
      "Los planes de entrada pagados de los CRM más usados cuestan entre US$9 y US$25 por usuario al mes. Los intermedios van de US$20 a US$100.",
      "Un equipo de cinco vendedores paga entre S/158 y S/438 al mes en licencias con un plan de entrada, según la herramienta.",
      "La implementación se paga una vez y va aparte. En Suggestion cuesta S/1,800, S/3,500 o S/6,500 más IGV, según el alcance.",
      "HubSpot, Zoho y Bitrix24 tienen planes gratis para uno a tres usuarios.",
    ],
    cierralead: {
      texto:
        "Si tus leads llegan por formularios de Meta o TikTok, compara también CierraLead, el CRM que hicimos en Suggestion: cuesta desde S/390 al mes más IGV por equipo de hasta 4 asesores. El lead suena en el celular del asesor en segundos y, si nadie lo llama en 15 minutos, se entera el supervisor.",
    },
    imagen: { src: "/assets/blog/hero-cuanto-cuesta-un-crm-en-peru.webp", alt: "Lo que paga al mes un equipo de cinco vendedores con el plan de entrada de siete CRM: de S/158 en Freshsales a S/438 en Salesforce", w: 1200, h: 750 },
    date: "2026-12-30",
    secciones: [
      {
        h2: "Precios de CRM por usuario al mes",
        parrafo:
          "Estos son los precios de las páginas oficiales, consultadas el 30 de diciembre de 2026. Están en dólares y no incluyen impuestos. Donde hay dos cifras, la primera es con pago anual y la segunda con pago mes a mes.",
        tabla: {
          cabeceras: ["CRM", "Plan gratis", "Plan de entrada", "Plan intermedio"],
          filas: [
            ["Freshsales", "No; prueba de 14 días", "Growth: US$9 (anual)", "Pro: US$39 (anual)"],
            ["Zoho CRM", "Sí, 3 usuarios", "Standard: US$12 o US$18", "Professional: US$20 o US$30"],
            ["Pipedrive", "No; prueba de 14 días", "Lite: US$14 o US$19", "Growth: US$24 o US$34"],
            ["HubSpot", "Sí, 2 usuarios", "Starter: US$20", "Sales Hub Pro: US$90 o US$100"],
            ["Kommo", "No; prueba de 14 días", "Básico: US$20 (mínimo 6 meses)", "Avanzado: US$30 (mínimo 6 meses)"],
            ["Salesforce", "No; tiene prueba gratis", "Starter: US$25", "Pro: US$100 (anual)"],
            ["Bitrix24", "Sí, 1 o 2 usuarios", "Basic: US$49 o US$69 por empresa, con 5 usuarios", "Standard: US$99 o US$144 por empresa, con 50 usuarios"],
          ],
          nota: "HubSpot ofrecía Starter desde US$7 a clientes nuevos en la fecha de consulta, y Sales Hub Pro suma un pago único de incorporación de US$1,500. Bitrix24 cobra por empresa; los demás, por usuario. CierraLead, que es nuestro, cobra por equipo: desde S/390 al mes más IGV hasta 4 asesores.",
        },
        enlaces: [{ label: "Kommo CRM: precios en Perú y alternativas", href: "/blog/ia-automatizacion/kommo-crm-precios" }],
      },
      {
        h2: "Cuánto paga un equipo de 5 vendedores, en soles",
        parrafo:
          "La cuenta usa el plan de entrada de cada herramienta, con pago anual cuando existe, y un tipo de cambio de S/3.50 por dólar. Es el equivalente mensual: con pago anual se cobra todo el año por adelantado.",
        tabla: {
          cabeceras: ["CRM y plan", "Al mes en dólares", "Al mes en soles"],
          filas: [
            ["Freshsales Growth", "5 × US$9 = US$45", "S/158"],
            ["Bitrix24 Basic", "US$49 por los 5", "S/172"],
            ["Zoho CRM Standard", "5 × US$12 = US$60", "S/210"],
            ["Pipedrive Lite", "5 × US$14 = US$70", "S/245"],
            ["HubSpot Starter", "5 × US$20 = US$100", "S/350"],
            ["Kommo Básico", "5 × US$20 = US$100", "S/350"],
            ["Salesforce Starter", "5 × US$25 = US$125", "S/438"],
          ],
          nota: "Tipo de cambio de referencia: S/3.504, venta del sistema bancario publicada por el BCRP para el 28 de diciembre de 2026. Montos redondeados, sin impuestos.",
        },
        nota: {
          tipo: "info",
          titulo: "Compara el plan que vas a necesitar",
          texto: "La automatización, los reportes o un segundo número de WhatsApp suelen estar en el plan siguiente. Haz la lista de lo que tu equipo usará el primer día y cotiza el plan que lo incluye.",
        },
      },
      {
        h2: "Cuánto cuesta implementar un CRM",
        parrafo:
          "Implementar es dejar el CRM listo para vender: definir las etapas, cargar la base de clientes, conectar formularios y WhatsApp, repartir los leads y capacitar al equipo. En Suggestion se cobra como pago único, aparte de la licencia mensual de la herramienta.",
        tabla: {
          cabeceras: ["Plan de Suggestion", "Pago único", "Para qué alcanza"],
          filas: [
            ["Inicial", "S/1,800", "CRM básico, base de datos ordenada, embudo, asignación de leads, formularios y capacitación inicial"],
            ["Negocio", "S/3,500", "Lo anterior, más seguimiento automático por etapas, WhatsApp y correo, alertas y panel de control"],
            ["Empresa", "S/6,500", "Lo anterior, más automatización en varios canales, calificación de leads, integraciones y tableros de métricas"],
          ],
          nota: "Precios más IGV.",
        },
        enlaces: [{ label: "Planes de CRM y automatización de Suggestion", href: "/servicios/crm-automatizacion" }],
      },
      {
        h2: "Los gastos que no salen en la página de precios",
        bullets: [
          { titulo: "Mensajes de WhatsApp", texto: "Meta cobra los mensajes de plantilla aparte de cualquier CRM. Pesan si haces campañas o recordatorios masivos." },
          { titulo: "Conexiones con otros programas", texto: "unir el CRM con tu facturación o tu inventario puede necesitar una herramienta intermedia o desarrollo." },
          { titulo: "Usuarios que no venden", texto: "el gerente, el supervisor y quien hace marketing también ocupan una licencia si entran al sistema." },
          { titulo: "Cambio de dólar e impuestos", texto: "la licencia se cobra en dólares. Consulta con tu contador cómo declarar un servicio contratado en el exterior." },
          { titulo: "Horas del equipo", texto: "las primeras semanas alguien tiene que revisar que todos registren." },
        ],
      },
      {
        h2: "Ejemplo: el primer año completo",
        parrafo:
          "Un negocio con cinco vendedores contrata un plan de US$20 por usuario con pago anual y una implementación básica. Las licencias suman 5 × US$20 × 12 = US$1,200, unos S/4,200. La implementación de S/1,800 más IGV son S/2,124. El primer año cuesta S/6,324, o S/527 al mes, sin contar los mensajes de WhatsApp. Desde el segundo año queda solo la licencia, S/350 al mes.",
      },
      {
        h2: "CRM a medida: cuándo conviene pagarlo",
        parrafo:
          "Un CRM hecho a medida se cotiza por proyecto y cuesta más que una licencia, porque pagas el desarrollo. Tiene sentido cuando tu operación no entra en una herramienta existente: un inventario de lotes por etapa, un cronograma de cuotas o una regla de reparto que ningún plan permite. Si lo que falta es un campo o un reporte, casi siempre se resuelve configurando.",
        enlaces: [{ label: "CRM inmobiliario: qué debe tener", href: "/blog/ia-automatizacion/crm-inmobiliario" }],
      },
      {
        h2: "Cómo saber si se paga solo",
        parrafo:
          "Divide el costo mensual entre lo que ganas por venta. Si el CRM cuesta S/527 al mes y cada venta te deja S/300 de margen, necesitas dos ventas adicionales al mes para cubrirlo. Mira cuántos leads se quedaron sin respuesta el mes pasado: ahí está la mayor parte de esas ventas.",
        enlaces: [{ label: "Gestión de leads: cómo organizar el proceso completo", href: "/blog/conversion/gestion-de-leads" }],
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta un CRM al mes en Perú?",
        a: "Con precios oficiales del 30 de diciembre de 2026, los planes de entrada cuestan entre US$9 y US$25 por usuario al mes. Para cinco vendedores son entre S/158 y S/438 al mes, sin impuestos.",
      },
      {
        q: "¿Cuál es el CRM más barato?",
        a: "Entre los planes pagados que comparamos, Freshsales Growth, con US$9 por usuario al mes y pago anual. Si son dos o tres usuarios, HubSpot, Zoho CRM y Bitrix24 tienen planes gratis.",
      },
      {
        q: "¿Cuánto cuesta implementar un CRM?",
        a: "En Suggestion, S/1,800, S/3,500 o S/6,500 más IGV, como pago único y según el alcance. La licencia mensual de la herramienta va aparte.",
      },
      {
        q: "¿Se puede pagar un CRM mes a mes?",
        a: "En varios, sí: Zoho CRM, Pipedrive, HubSpot Starter y Bitrix24 permiten pago mensual, a un precio mayor que el anual en la mayoría de casos. Kommo pide un mínimo de seis meses.",
      },
      {
        q: "¿Cuánto cuesta un CRM inmobiliario?",
        a: "Depende del número de asesores y de si incluye inventario de lotes o departamentos; muchos se cotizan por empresa. Un CRM general configurado para inmobiliaria cuesta la licencia por usuario más la implementación.",
      },
      {
        q: "¿Cuánto cuesta CierraLead?",
        a: "Desde S/390 al mes más IGV, por equipo de hasta 4 asesores. Cobra por equipo, así que los supervisores no pagan aparte. Los planes para equipos más grandes están en cierralead.pe.",
      },
    ],
    cierre:
      "Si tus leads llegan por formularios de Meta o TikTok, pide una demo de CierraLead y compara el precio con lo que hoy se pierde por no llamar a tiempo. CierraLead es el CRM que hicimos en Suggestion, que además implementa CRM y automatización para equipos de venta de cualquier rubro.",
    moneyPage: { label: "Ver el servicio de CRM y automatización de Suggestion", href: "/servicios/crm-automatizacion" },
    relacionados: ["crm-gratis", "mejores-crm-para-pequenas-empresas-peru", "kommo-crm-precios"],
  },

  // ---------------------------------------------------------------- CRM GRATIS (fase 3)
  // Búsquedas: «crm gratis», «crm gratis para whatsapp», «crm gratis para
  // whatsapp business», «crm gratis para pymes», «crm gratis excel», «crm
  // gratuito google», «crm gratis hubspot» (Suggest Perú, 30-dic-2026).
  // Límites: hubspot.es/products/crm (2 usuarios, 1,000 contactos),
  // zoho.com/es-xl (3 usuarios, 10 plantillas, 10 exportaciones), bitrix24.es
  // (1–2 usuarios, 5 GB, 1 pipeline). WhatsApp Business: ficha de Google Play.
  {
    slug: "crm-gratis",
    categoria: "ia-automatizacion",
    title: "CRM Gratis: 5 Opciones, sus Límites y Cuándo Pagar",
    description:
      "Qué CRM son gratis de verdad (HubSpot, Zoho y Bitrix24), cuántos usuarios permiten, qué puedes hacer con WhatsApp Business o Excel y cuándo conviene pagar.",
    h1: "CRM gratis: qué opciones hay y hasta dónde alcanzan",
    excerpt:
      "Hay CRM gratis sin fecha de vencimiento y otros que solo prestan una prueba de dos semanas. Esta guía separa unos de otros, con los límites que publica cada marca, y suma dos opciones que ya tienes a mano: WhatsApp Business y una hoja de cálculo.",
    enCorto: [
      "HubSpot, Zoho CRM y Bitrix24 tienen planes gratis permanentes: para 2, 3 y hasta 2 usuarios.",
      "Kommo, Pipedrive, Freshsales y Salesforce ofrecen solo una prueba gratis; al terminar hay que pagar.",
      "WhatsApp Business es gratis y sirve si una sola persona atiende: tiene listas, notas por cliente y respuestas rápidas.",
      "Conviene pagar cuando venden más de tres personas, cuando entran leads todos los días o cuando necesitas que el sistema avise y reparta solo.",
    ],
    cierralead: {
      texto:
        "Un CRM gratis guarda el lead, pero nadie se entera hasta que alguien abre la pantalla. CierraLead lo hace sonar en el celular del asesor en segundos y le avisa al supervisor si pasaron 15 minutos sin llamada.",
    },
    imagen: { src: "/assets/blog/hero-crm-gratis.webp", alt: "Tres CRM con plan gratis permanente y su límite de usuarios: HubSpot 2, Zoho CRM 3 y Bitrix24 hasta 2", w: 1200, h: 750 },
    date: "2026-12-30",
    secciones: [
      {
        h2: "Qué CRM son gratis de verdad",
        parrafo:
          "Un plan gratis se usa sin fecha de vencimiento; una prueba termina en unos días. Estos son los tres que publican un plan permanente, con los límites que mostraban sus páginas el 30 de diciembre de 2026:",
        tabla: {
          cabeceras: ["CRM", "Usuarios", "Lo que incluye", "El límite que se siente primero"],
          filas: [
            ["HubSpot", "2", "Hasta 1,000 contactos, embudo de negocios, formularios y chat para la web", "El chat y los correos llevan la marca de HubSpot"],
            ["Zoho CRM", "3", "Contactos, tareas, llamadas, reuniones, automatización básica y app para el celular", "Hasta 10 plantillas de correo; los informes son los estándar"],
            ["Bitrix24", "1 o 2", "CRM básico, tareas, calendario, chat y videollamadas, con 5 GB", "Un solo embudo de ventas"],
          ],
          nota: "Fuentes: hubspot.es, zoho.com y bitrix24.es, consultadas el 30-dic-2026. Las marcas cambian estos límites; revísalos antes de cargar tu base.",
        },
      },
      {
        h2: "Los que parecen gratis y son una prueba",
        parrafo:
          "Kommo, Pipedrive y Freshsales dan 14 días de prueba. Salesforce también ofrece una prueba gratis de su plan Starter. Sirven para conocer la herramienta con datos reales, pero al terminar hay que elegir un plan pagado. Antes de cargar a todos tus clientes en una prueba, comprueba que puedas exportarlos.",
        enlaces: [{ label: "Cuánto cuesta un CRM en Perú: precios por usuario y al mes", href: "/blog/ia-automatizacion/cuanto-cuesta-un-crm-en-peru" }],
      },
      {
        h2: "WhatsApp Business como CRM gratis",
        parrafo:
          "Si atiende una sola persona, la app gratuita de WhatsApp Business puede cumplir la función de un CRM sencillo. Así se ordena:",
        pasos: [
          { titulo: "Crea una lista por etapa", texto: "nuevo, interesado, cotizado, cliente. Mueve cada chat cuando avance." },
          { titulo: "Escribe una nota en cada cliente", texto: "qué pidió, qué precio le diste y cuándo le toca respuesta." },
          { titulo: "Guarda respuestas rápidas", texto: "para precios, horarios, ubicación y formas de pago." },
          { titulo: "Configura el mensaje de bienvenida y el de ausencia", texto: "para que nadie quede sin respuesta fuera de horario." },
          { titulo: "Revisa las listas cada mañana", texto: "la app no te recuerda a quién le toca seguimiento, así que esa revisión depende de ti." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Lo que no resuelve",
          texto: "No reparte los chats entre vendedores, no muestra quién atendió a cada cliente ni de qué anuncio vino. Cuando entra la segunda persona a atender, empieza a quedar corta.",
        },
        enlaces: [{ label: "CRM para WhatsApp: qué debe tener y cómo elegirlo", href: "/blog/ia-automatizacion/crm-para-whatsapp" }],
      },
      {
        h2: "CRM gratis en Excel o Google Sheets",
        parrafo:
          "Google no tiene un CRM propio; lo que se usa es una hoja de Google Sheets compartida. Funciona con pocos clientes y uno o dos vendedores. Las columnas mínimas son fecha de entrada, nombre, teléfono, origen, responsable, etapa, próxima acción y fecha de esa acción.",
        enlaces: [{ label: "Cómo armar la planilla de seguimiento, columna por columna", href: "/blog/conversion/seguimiento-de-clientes" }],
      },
      {
        h2: "Cuál elegir según tu caso",
        tabla: {
          cabeceras: ["Tu situación", "Empieza con"],
          filas: [
            ["Atiendes tú solo, todo por WhatsApp", "WhatsApp Business"],
            ["Son dos personas y también captas por la web", "HubSpot gratis"],
            ["Son tres vendedores y quieres campos propios", "Zoho CRM gratis"],
            ["Quieres CRM y tareas del equipo en el mismo lugar", "Bitrix24 gratis"],
            ["Aún no sabes qué etapas tiene tu venta", "Una hoja de cálculo, durante un mes"],
          ],
        },
      },
      {
        h2: "Cuándo conviene pasar a uno pagado",
        bullets: [
          { titulo: "Venden más de tres personas", texto: "es el tope de usuarios más alto entre los planes gratis que revisamos." },
          { titulo: "Pautas y entran leads todos los días", texto: "hace falta que cada contacto llegue solo, con su campaña, y que alguien reciba un aviso." },
          { titulo: "Compartes una clave entre varios", texto: "si dos personas usan el mismo usuario, ya no se sabe quién atendió a quién." },
          { titulo: "Alguien arma los reportes a mano", texto: "si cada lunes toma una hora sacar cuántos leads se atendieron, esa hora ya cuesta más que una licencia." },
        ],
        nota: {
          tipo: "info",
          titulo: "Antes de empezar, prueba la salida",
          texto: "Carga diez contactos, expórtalos y abre el archivo. Si salen con sus notas y su etapa, podrás cambiar de herramienta sin empezar de cero.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuál es el mejor CRM gratis?",
        a: "Depende de cuántos venden. HubSpot sirve para dos personas que también captan por la web, Zoho CRM para tres vendedores y Bitrix24 para quien quiere CRM y tareas juntos. Si atiendes tú solo por WhatsApp, basta con WhatsApp Business.",
      },
      {
        q: "¿Hay un CRM gratis para WhatsApp?",
        a: "La app WhatsApp Business es gratis y permite ordenar chats en listas, escribir notas y guardar respuestas rápidas. Un CRM que reparta los chats entre varios vendedores usa la API de WhatsApp y suele ser pagado.",
      },
      {
        q: "¿HubSpot es gratis para siempre?",
        a: "Sí, su plan gratuito no vence. Según su página, consultada el 30 de diciembre de 2026, permite hasta 2 usuarios y 1,000 contactos.",
      },
      {
        q: "¿Google tiene un CRM gratis?",
        a: "No tiene uno propio. Lo que se usa es una hoja de Google Sheets con columnas de etapa, responsable y próxima acción, o un CRM de otra marca conectado a Gmail.",
      },
      {
        q: "¿Un CRM gratis sirve para una pyme?",
        a: "Sí, mientras vendan hasta tres personas y los contactos se puedan cargar a mano. Pasado ese punto, lo que se pierde por leads sin atender suele costar más que la licencia.",
      },
    ],
    cierre:
      "Si ya pautas con formularios de Meta o TikTok, prueba cómo se siente que el lead le suene al asesor en segundos: pide una demo de CierraLead. CierraLead es el CRM que hicimos en Suggestion, que además implementa CRM y automatización para equipos de venta de cualquier rubro.",
    moneyPage: { label: "Ver el servicio de CRM y automatización de Suggestion", href: "/servicios/crm-automatizacion" },
    relacionados: ["cuanto-cuesta-un-crm-en-peru", "crm-para-whatsapp", "seguimiento-de-clientes"],
  },

  // ---------------------------------------------------------------- MEJORES CRM (fase 3)
  // Búsquedas: «mejores crm para pequeñas empresas», «mejor crm para pymes»,
  // «mejores crm 2026», «crm peru» (Suggest Perú, 30-dic-2026). Se compara solo
  // con lo que publica cada marca (mismas fuentes y fecha que el artículo de
  // precios). CierraLead es nuestro: se dice en la tabla y en el texto.
  {
    slug: "mejores-crm-para-pequenas-empresas-peru",
    categoria: "ia-automatizacion",
    title: "Mejores CRM para Pequeñas Empresas en Perú: Comparativa",
    description:
      "Comparativa de 8 CRM para pymes en Perú: para qué caso sirve cada uno, precio por usuario, plan gratis y las preguntas que conviene hacer antes de contratar.",
    h1: "Los mejores CRM para pequeñas empresas en Perú, según cómo vendes",
    excerpt:
      "El mejor CRM para una pyme es el que resuelve cómo le llegan los clientes: por chat, por formularios o por propuestas largas. Esta comparativa ordena ocho herramientas por ese criterio, con el precio oficial de cada una.",
    enCorto: [
      "Si vendes por chat, mira Kommo. Si quieres empezar gratis, HubSpot o Zoho CRM.",
      "Si tu venta avanza por propuestas y reuniones, Pipedrive. Si además quieres tareas del equipo, Bitrix24, que cobra por empresa.",
      "Si tus leads llegan por formularios de Meta o TikTok y tus asesores están en campo, CierraLead, que es el CRM de Suggestion.",
      "Antes de pagar un año, pruébalo una semana con leads reales y con el vendedor que menos usa la computadora.",
    ],
    cierralead: {
      texto:
        "En inmobiliarias y concesionarios el lead llega por un formulario y el asesor está en la calle. CierraLead, el CRM que hicimos en Suggestion, está pensado para ese caso: suena en su celular en segundos y el supervisor ve quién no llamó.",
    },
    imagen: { src: "/assets/blog/hero-mejores-crm-para-pequenas-empresas-peru.webp", alt: "Qué CRM mirar según cómo vende una pequeña empresa: por chat, gratis para empezar, por propuestas o por formularios de anuncios", w: 1200, h: 750 },
    date: "2026-12-30",
    secciones: [
      {
        h2: "Comparativa rápida: 8 CRM para pymes",
        parrafo:
          "Los precios son del plan de entrada, en dólares por usuario al mes, consultados en la página oficial de cada marca el 30 de diciembre de 2026. Con pago anual cuando la marca lo ofrece.",
        tabla: {
          cabeceras: ["CRM", "Mejor para", "Desde", "Plan gratis"],
          filas: [
            ["HubSpot", "Empezar sin pagar y captar también por la web", "US$20", "Sí, 2 usuarios"],
            ["Zoho CRM", "Adaptar campos, reglas y reportes a tu operación", "US$12", "Sí, 3 usuarios"],
            ["Pipedrive", "Venta por propuestas, una oportunidad a la vez", "US$14", "No"],
            ["Kommo", "Vender conversando por WhatsApp e Instagram", "US$20, mínimo 6 meses", "No"],
            ["Bitrix24", "CRM, tareas y comunicación interna juntos", "US$49 por empresa, 5 usuarios", "Sí, 1 o 2 usuarios"],
            ["Freshsales", "Bajo costo por usuario", "US$9", "No"],
            ["Salesforce Starter", "Empresas que planean crecer dentro de Salesforce", "US$25", "No"],
            ["CierraLead (de Suggestion)", "Leads de formularios de Meta y TikTok, con asesores en campo", "S/390 más IGV por equipo de hasta 4 asesores", "No"],
          ],
          nota: "CierraLead es nuestro. Está en la lista porque atiende un caso puntual, y por eso lo comparamos en la misma tabla que los demás.",
        },
        enlaces: [{ label: "Cuánto cuesta cada CRM para un equipo de 5, en soles", href: "/blog/ia-automatizacion/cuanto-cuesta-un-crm-en-peru" }],
      },
      {
        h2: "Si vendes por WhatsApp e Instagram",
        parrafo:
          "Kommo junta los chats en una bandeja compartida y convierte cada conversación en un lead con etapa y responsable. El plan Básico trae un número de WhatsApp; el Avanzado, tres, además de bots sin código. Ten en cuenta que se paga por seis meses como mínimo.",
        enlaces: [{ label: "Kommo CRM: precios, cómo funciona y alternativas", href: "/blog/ia-automatizacion/kommo-crm-precios" }],
      },
      {
        h2: "Si quieres empezar gratis",
        parrafo:
          "HubSpot permite dos usuarios y hasta 1,000 contactos sin pagar, con formularios y chat para la web. Zoho CRM permite tres usuarios, con tareas, llamadas y app para el celular. Los dos tienen planes pagados a los que pasar sin mover la base de datos.",
        enlaces: [{ label: "CRM gratis: opciones y límites", href: "/blog/ia-automatizacion/crm-gratis" }],
      },
      {
        h2: "Si tu venta avanza por propuestas",
        parrafo:
          "En servicios a empresas, obras o equipos, la venta dura semanas y pasa por reuniones y cotizaciones. Pipedrive está armado alrededor del embudo visual: cada oportunidad es una tarjeta con su próxima actividad. Bitrix24 suma tareas, calendario y chat interno, útil cuando quien vende también coordina la entrega.",
        enlaces: [{ label: "Pipeline de ventas: qué es, etapas y ejemplos por rubro", href: "/blog/conversion/pipeline-de-ventas" }],
      },
      {
        h2: "Si pautas con formularios de Meta o TikTok",
        parrafo:
          "El lead de un formulario no te escribió: dejó su número y siguió mirando el celular. Si nadie lo llama pronto, se enfría. Aquí pesa más el aviso que la bandeja. CierraLead hace sonar el lead en el celular del asesor en segundos y, si pasan 15 minutos sin contacto, avisa al supervisor.",
        dato: DATO_PRIMERA_HORA,
      },
      {
        h2: "Qué preguntar antes de contratar",
        parrafo: "Estas preguntas sirven con cualquier marca. Pide que te las respondan mostrando la pantalla.",
        pasos: [
          { titulo: "¿Cómo entra un lead nuevo?", texto: "desde tu formulario, tu WhatsApp y tu web. Si alguien tiene que copiarlo, cuenta esa hora de trabajo diaria." },
          { titulo: "¿Cómo se entera el vendedor?", texto: "aviso en el celular, correo o solo al abrir el sistema." },
          { titulo: "¿Qué pasa si nadie lo atiende?", texto: "si se reasigna, si avisa al jefe o si se queda ahí." },
          { titulo: "¿Cuánto pago con dos vendedores más?", texto: "pide el precio con el equipo que esperas tener en un año." },
          { titulo: "¿Cómo saco mis datos?", texto: "en qué formato, con qué historial y quién puede hacerlo." },
          { titulo: "¿Quién me ayuda en español?", texto: "en qué horario, durante la instalación y después." },
        ],
      },
      {
        h2: "Cómo probarlo en una semana",
        pasos: [
          { titulo: "Escribe tus etapas en un papel", texto: "cinco o seis, con la condición para pasar de una a otra." },
          { titulo: "Carga veinte leads reales", texto: "recientes, con su origen. Los datos inventados no muestran los problemas." },
          { titulo: "Dáselo a dos vendedores", texto: "al más ordenado y al que menos usa la computadora." },
          { titulo: "Mide dos cosas", texto: "cuántos leads quedaron con próxima acción y cuánto tardó el primer contacto." },
          { titulo: "Decide el viernes", texto: "si el segundo vendedor lo siguió usando sin que se lo recuerden, sirve." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuál es el mejor CRM para una pequeña empresa en Perú?",
        a: "Depende de cómo llegan los clientes. Kommo para venta por chat, HubSpot o Zoho CRM para empezar gratis, Pipedrive para venta por propuestas y CierraLead, que es de Suggestion, para leads de formularios de Meta y TikTok.",
      },
      {
        q: "¿Cuál es el CRM más fácil de usar?",
        a: "El que tu equipo ya entiende en la primera semana. Pruébalo con leads reales y con el vendedor que menos usa la computadora antes de pagar un año.",
      },
      {
        q: "¿Hay CRM peruanos?",
        a: "Sí. CierraLead, por ejemplo, lo desarrolló Suggestion para equipos que venden con formularios de Meta y TikTok. En el rubro inmobiliario también hay opciones locales.",
      },
      {
        q: "¿Una microempresa necesita un CRM?",
        a: "Si atiende una sola persona, WhatsApp Business o una hoja de cálculo alcanzan. El CRM empieza a rendir cuando vende más de una persona o cuando entran leads todos los días.",
      },
      {
        q: "¿Puedo cambiar de CRM después?",
        a: "Sí, si puedes exportar tus contactos con su historial. Compruébalo durante la prueba, con diez contactos, antes de cargar toda la base.",
      },
    ],
    cierre:
      "Si tus leads llegan por formularios de Meta o TikTok, mete a CierraLead en tu semana de prueba: pide una demo y compáralo con los demás usando tus propios leads. CierraLead es el CRM que hicimos en Suggestion, que además implementa CRM y automatización para equipos de venta de cualquier rubro.",
    moneyPage: { label: "Ver el servicio de CRM y automatización de Suggestion", href: "/servicios/crm-automatizacion" },
    relacionados: ["cuanto-cuesta-un-crm-en-peru", "crm-gratis", "que-es-un-crm"],
  },

  // ---------------------------------------------------------------- CONTROL DE VENDEDORES (fase 3)
  // Búsquedas: «control de vendedores», «control de vendedores excel», «app para
  // control de vendedores», «planilla para control de vendedores», «como
  // controlar a los vendedores de una empresa», «funciones del supervisor de
  // ventas» (Suggest Perú, 30-dic-2026). Los números del ejemplo son inventados
  // y se dice en el texto.
  {
    slug: "control-de-vendedores",
    categoria: "conversion",
    title: "Control de Vendedores: Qué Medir, Planilla Excel y Apps",
    description:
      "Cómo controlar a los vendedores de una empresa: los 7 indicadores que importan, una planilla de Excel con fórmulas, qué app usar y qué revisa el supervisor.",
    h1: "Control de vendedores: qué medir y cómo revisarlo sin perseguir a nadie",
    excerpt:
      "Controlar vendedores es saber, sin preguntarles, a quién atendieron, qué quedó pendiente y dónde se están cayendo las ventas. Hacen falta pocos indicadores, un registro que no dependa de la memoria y una rutina de revisión.",
    enCorto: [
      "Mide actividad y resultado: tiempo de primera respuesta, contactos efectivos, citas, cotizaciones, ventas, tasa de cierre y clientes sin próxima acción.",
      "Una planilla de Excel alcanza con dos o tres vendedores. Más abajo están las columnas y las fórmulas.",
      "Hay dos tipos de app: las que registran visitas y ubicación en ruta, y los CRM, que registran leads y seguimiento.",
      "La revisión útil es corta: diez minutos al día para lo pendiente y una reunión semanal con cada vendedor.",
    ],
    cierralead: {
      texto:
        "CierraLead le muestra al supervisor qué leads recibió cada asesor, cuánto tardó en llamar y cuáles siguen sin contacto. Si pasan 15 minutos sin llamada, le llega un aviso, sin tener que preguntar en el grupo de WhatsApp.",
    },
    imagen: { src: "/assets/blog/hero-control-de-vendedores.webp", alt: "Tablero de ejemplo para controlar vendedores: leads asignados, minutos de primera respuesta, citas, ventas y clientes sin próxima acción por asesor", w: 1200, h: 750 },
    date: "2026-12-30",
    secciones: [
      {
        h2: "Qué medir en cada vendedor",
        parrafo:
          "Si solo miras ventas, te enteras tarde. Las ventas del mes dependen de lo que se hizo semanas antes, así que conviene seguir también la actividad que las produce.",
        tabla: {
          cabeceras: ["Indicador", "Cómo se calcula", "Qué te dice"],
          filas: [
            ["Tiempo de primera respuesta", "Hora del primer contacto menos hora en que entró el lead", "Si llega a tiempo o cuando el cliente ya habló con otro"],
            ["Contactos efectivos", "Clientes con los que habló de verdad, por día", "Si trabaja su cartera"],
            ["Citas o visitas cumplidas", "Las que ocurrieron, aparte de las agendadas", "Si filtra bien y si confirma"],
            ["Cotizaciones con seguimiento", "Cotizaciones con próxima acción ÷ cotizaciones enviadas", "Si persigue lo que ofreció"],
            ["Ventas y monto", "Del mes, por vendedor", "El resultado"],
            ["Tasa de cierre", "Ventas ÷ leads asignados en el mismo período", "Si el problema es la cantidad de leads o la conversión"],
            ["Clientes sin próxima acción", "Conteo de fichas sin fecha futura", "Lo que se va a perder si nadie lo mueve"],
          ],
        },
        nota: {
          tipo: "aviso",
          titulo: "Compara vendedores con leads parecidos",
          texto: "Si uno recibe a los referidos y otro los formularios de madrugada, sus tasas de cierre no se pueden comparar. Reparte por turnos o separa el cálculo por origen.",
        },
      },
      {
        h2: "Planilla de Excel para control de vendedores",
        parrafo:
          "Usa dos hojas. En la primera, «Registro», cada fila es un cliente. En la segunda, «Resumen», cada fila es un vendedor y las fórmulas cuentan solas.",
        tabla: {
          cabeceras: ["Columna de «Registro»", "Ejemplo"],
          filas: [
            ["A · Fecha y hora de entrada", "05/01/2027 10:12"],
            ["B · Cliente y teléfono", "Rosa M., 9XX XXX XXX"],
            ["C · Vendedor", "Ana"],
            ["D · Origen", "Formulario de Facebook"],
            ["E · Fecha y hora del primer contacto", "05/01/2027 10:20"],
            ["F · Etapa", "Contactado, cita, cotizado, vendido o perdido"],
            ["G · Próxima acción (fecha)", "07/01/2027"],
            ["H · Monto vendido", "Vacío hasta que compre"],
          ],
          nota: "Usa listas desplegables en Vendedor, Origen y Etapa (Datos → Validación de datos). Si cada uno escribe la etapa a su manera, las fórmulas no cuentan bien.",
        },
        bullets: [
          { titulo: "Leads asignados", texto: "=CONTAR.SI(Registro!C:C; \"Ana\")" },
          { titulo: "Ventas", texto: "=CONTAR.SI.CONJUNTO(Registro!C:C; \"Ana\"; Registro!F:F; \"Vendido\")" },
          { titulo: "Monto vendido", texto: "=SUMAR.SI(Registro!C:C; \"Ana\"; Registro!H:H)" },
          { titulo: "Próximas acciones vencidas", texto: "=CONTAR.SI.CONJUNTO(Registro!C:C; \"Ana\"; Registro!G:G; \"<\"&HOY(); Registro!F:F; \"<>Vendido\"; Registro!F:F; \"<>Perdido\")" },
          { titulo: "Minutos de primera respuesta", texto: "en una columna I de «Registro», =SI(E2=\"\"; \"\"; (E2-A2)*1440). En «Resumen», =PROMEDIO.SI(Registro!C:C; \"Ana\"; Registro!I:I)" },
        ],
        nota: {
          tipo: "info",
          titulo: "Si Excel marca error en la fórmula",
          texto: "Cambia el punto y coma por coma. El separador depende de la configuración regional de tu computadora.",
        },
        enlaces: [{ label: "Planilla de seguimiento de clientes, columna por columna", href: "/blog/conversion/seguimiento-de-clientes" }],
      },
      {
        h2: "Ejemplo: cómo se lee el resumen",
        parrafo:
          "Con números inventados, un mes de tres vendedores. Ana y Luis vendieron casi lo mismo, pero necesitan cosas distintas.",
        tabla: {
          cabeceras: ["Vendedor", "Leads", "Primera respuesta", "Citas", "Ventas", "Tasa de cierre", "Vencidas"],
          filas: [
            ["Ana", "60", "8 min", "18", "6", "10 %", "3"],
            ["Luis", "90", "95 min", "14", "5", "6 %", "31"],
            ["Marta", "55", "12 min", "20", "2", "4 %", "4"],
          ],
          nota: "Luis recibe más leads de los que alcanza a atender: hay que repartir mejor. Marta responde rápido y consigue citas, pero no cierra: necesita acompañamiento en la visita.",
        },
      },
      {
        h2: "App para control de vendedores: qué tipo necesitas",
        tabla: {
          cabeceras: ["Tipo", "Qué registra", "Para quién"],
          filas: [
            ["App de ruta o preventa", "Visitas a puntos de venta, ubicación, pedidos y stock", "Distribuidoras y consumo masivo, con vendedores que recorren bodegas o clientes fijos"],
            ["CRM", "Leads, llamadas, etapas, próximas acciones y ventas", "Inmobiliarias, concesionarios, educación, salud y servicios, donde el cliente llega por anuncios o por chat"],
            ["Hoja compartida", "Lo que cada uno anote", "Equipos de dos o tres personas que recién ordenan su venta"],
          ],
          nota: "Saber dónde estuvo un vendedor no dice si atendió bien. Si tu equipo vende con citas y seguimiento, el registro del lead te dará más información que el mapa.",
        },
        nota: {
          tipo: "aviso",
          titulo: "Si vas a registrar la ubicación",
          texto: "La ubicación de una persona es un dato personal. Informa por escrito qué se registra, para qué y en qué horario, límitalo a la jornada y revísalo con tu asesor legal antes de activarlo.",
        },
        enlaces: [{ label: "Mejores CRM para pequeñas empresas en Perú", href: "/blog/ia-automatizacion/mejores-crm-para-pequenas-empresas-peru" }],
      },
      {
        h2: "Qué hace un supervisor de ventas con esos datos",
        pasos: [
          { titulo: "Cada mañana, diez minutos", texto: "revisa los leads de ayer sin contacto y las acciones vencidas. Reasigna lo que nadie va a atender hoy." },
          { titulo: "Durante el día, solo las alertas", texto: "un lead que lleva 15 minutos sin llamada se resuelve en el momento." },
          { titulo: "Una vez por semana, con cada vendedor", texto: "veinte minutos sobre tres clientes concretos: qué pasó, qué sigue y qué necesita." },
          { titulo: "Cada quince días, escucha o acompaña", texto: "una llamada o una visita por vendedor. Los números muestran dónde se cae la venta; la visita muestra por qué." },
          { titulo: "A fin de mes, ajusta el reparto", texto: "según quién atendió a tiempo y quién cerró, por origen de lead." },
        ],
      },
      {
        h2: "Errores que vuelven inútil el control",
        bullets: [
          { titulo: "Pedir reportes por WhatsApp", texto: "el vendedor escribe lo que recuerda y tú no puedes sumar mensajes de texto." },
          { titulo: "Medir veinte cosas", texto: "con siete indicadores ya tienes trabajo para la reunión. Con veinte, nadie llena la hoja." },
          { titulo: "Premiar solo llamadas", texto: "si la meta es cantidad, aparecen llamadas de diez segundos. Ata la meta a citas cumplidas y ventas." },
          { titulo: "Usar los datos solo para llamar la atención", texto: "el equipo deja de registrar. Usa el tablero también para repartir mejor y para reconocer." },
        ],
        enlaces: [{ label: "CRM y automatización con Suggestion, para equipos de venta de cualquier rubro", href: "/servicios/crm-automatizacion" }],
      },
    ],
    faq: [
      {
        q: "¿Cómo controlar a los vendedores de una empresa?",
        a: "Registra cada cliente con su vendedor, su etapa y su próxima acción, mide unos siete indicadores de actividad y resultado, y revisa lo pendiente cada día y a cada vendedor una vez por semana.",
      },
      {
        q: "¿Qué debe tener una planilla de control de vendedores?",
        a: "Fecha de entrada, cliente, vendedor, origen, fecha del primer contacto, etapa, próxima acción y monto vendido. Con esas columnas, un resumen por vendedor se calcula con fórmulas de Excel.",
      },
      {
        q: "¿Qué app sirve para el control de vendedores?",
        a: "Para rutas y pedidos en bodegas, una app de preventa con visitas y ubicación. Para equipos que atienden leads de anuncios, un CRM que registre primera respuesta, etapas y seguimiento.",
      },
      {
        q: "¿Qué indicadores se usan para medir a un vendedor?",
        a: "Tiempo de primera respuesta, contactos efectivos, citas cumplidas, cotizaciones con seguimiento, ventas, tasa de cierre y clientes sin próxima acción.",
      },
      {
        q: "¿Cuáles son las funciones de un supervisor de ventas?",
        a: "Repartir los clientes, revisar que se atiendan a tiempo, resolver los casos trabados, acompañar llamadas o visitas, capacitar al equipo y ajustar metas según los resultados.",
      },
    ],
    cierre:
      "Con CierraLead ves en una pantalla qué asesor atendió a tiempo, qué leads siguen sin llamar y quién necesita ayuda. Pide una demo con los datos de tu equipo. CierraLead es el CRM que hicimos en Suggestion, que además implementa CRM y automatización para equipos de venta de cualquier rubro.",
    moneyPage: { label: "Ver el servicio de CRM y automatización de Suggestion", href: "/servicios/crm-automatizacion" },
    relacionados: ["gestion-de-leads", "seguimiento-de-clientes", "pipeline-de-ventas"],
  },

  // ---------------------------------------------------------------- EMBUDO DE CONVERSIÓN (fase 3)
  // Búsquedas: «embudo de conversión» 480/mes, «embudo de marketing» 390,
  // «funnel de conversión» 320 (Planificador, 10-dic-2026); «… etapas», «…
  // ejemplo», «… tofu mofu bofu», «… aida», «tasa de conversión fórmula»
  // (Suggest Perú, 30-dic-2026). Se enfoca en la web y la tienda: el recorrido
  // comercial completo está en que-es-un-embudo-de-ventas. Pasos de GA4:
  // support.google.com/analytics/answer/9327974; eventos: guía de comercio
  // electrónico de GA4 (30-dic-2026). Los ejemplos usan cifras inventadas.
  {
    slug: "embudo-de-conversion",
    categoria: "conversion",
    title: "Embudo de Conversión: Etapas, Fórmula y Ejemplos",
    description:
      "Qué es un embudo de conversión en marketing, sus etapas (TOFU, MOFU, BOFU y AIDA), la fórmula de la tasa de conversión, dos ejemplos y cómo verlo en GA4.",
    h1: "Embudo de conversión: etapas, fórmula y ejemplos",
    excerpt:
      "El embudo de conversión muestra cuántas personas completan cada paso hasta hacer lo que buscas en tu web: comprar, reservar o dejar sus datos. Con él sabes si el problema es el anuncio, la página, el formulario o el pago.",
    enCorto: [
      "Un embudo de conversión, o funnel de conversión, son los pasos que sigue una persona hasta completar una acción en tu web, con el porcentaje que avanza en cada uno.",
      "La tasa de conversión se calcula así: personas que completaron la acción ÷ personas que entraron × 100.",
      "Las etapas del embudo de marketing se conocen como TOFU, MOFU y BOFU: atraer, convencer y convertir.",
      "En Google Analytics 4 se arma en Explorar, con la plantilla «Exploración de embudos de conversión».",
    ],
    cierralead: {
      texto:
        "Un formulario enviado es el final del embudo de la web y el comienzo del de ventas. CierraLead conecta los dos: el lead de Meta o TikTok suena en el celular del asesor en segundos, con la campaña de la que vino.",
    },
    imagen: { src: "/assets/blog/hero-embudo-de-conversion.webp", alt: "Ejemplo de embudo de conversión de una tienda virtual: 10,000 visitas, 4,200 vieron un producto, 420 agregaron al carrito, 210 iniciaron el pago y 126 compraron", w: 1200, h: 750 },
    date: "2026-12-30",
    secciones: [
      {
        h2: "Qué es un embudo de conversión en marketing",
        parrafo:
          "Es la secuencia de pasos que lleva a una persona desde que entra a tu web hasta que completa una acción que te interesa, contada paso por paso. Esa acción se llama conversión y depende del negocio: una compra en la tienda virtual, un formulario enviado, una reserva o un clic a WhatsApp. En cada paso quedan menos personas, y el dibujo se angosta como un embudo.",
        enlaces: [{ label: "Embudo de ventas: el recorrido completo hasta que el cliente compra", href: "/blog/conversion/que-es-un-embudo-de-ventas" }],
      },
      {
        h2: "Etapas del embudo: TOFU, MOFU, BOFU y AIDA",
        parrafo:
          "Son dos maneras de nombrar el mismo recorrido. TOFU, MOFU y BOFU vienen del inglés y significan parte alta, media y baja del embudo. AIDA son las siglas de atención, interés, deseo y acción.",
        tabla: {
          cabeceras: ["Parte del embudo", "En AIDA", "Qué contenido funciona", "Qué se mide"],
          filas: [
            ["Alta (TOFU): te descubre", "Atención", "Anuncios, videos cortos, artículos que responden una duda", "Visitas y costo por visita"],
            ["Media (MOFU): compara", "Interés y deseo", "Página del servicio, casos, precios, preguntas frecuentes", "Vistas de producto, clics a precios, tiempo en la página"],
            ["Baja (BOFU): decide", "Acción", "Formulario corto, WhatsApp, carrito, garantía y formas de pago", "Formularios enviados, compras y costo por conversión"],
          ],
        },
      },
      {
        h2: "Fórmula de la tasa de conversión",
        parrafo:
          "Tasa de conversión = personas que completaron la acción ÷ personas que entraron × 100. Si 1,000 personas visitaron tu página y 30 dejaron sus datos, la tasa es 30 ÷ 1,000 × 100 = 3 %. La misma división se aplica entre dos pasos seguidos, y ahí es donde sirve: el total te dice cuánto conviertes; el paso a paso, dónde se van.",
        nota: {
          tipo: "aviso",
          titulo: "Divide siempre entre la misma unidad",
          texto: "Si arriba cuentas sesiones y abajo personas, la tasa sale mal. Usa usuarios en todos los pasos o sesiones en todos los pasos.",
        },
      },
      {
        h2: "Ejemplo 1: embudo de una tienda virtual",
        parrafo: "Cifras inventadas, para ver cómo se lee.",
        tabla: {
          cabeceras: ["Paso", "Personas", "Avanzó desde el paso anterior"],
          filas: [
            ["Entró a la tienda", "10,000", "—"],
            ["Vio un producto", "4,200", "42 %"],
            ["Agregó al carrito", "420", "10 %"],
            ["Inició el pago", "210", "50 %"],
            ["Compró", "126", "60 %"],
          ],
          nota: "Conversión total: 126 ÷ 10,000 = 1.26 %. La mitad de quienes llenaron el carrito no inició el pago, y de los que lo iniciaron 84 no terminaron. Si el último paso sube de 60 % a 70 %, son 147 compras: 21 más con las mismas visitas.",
        },
      },
      {
        h2: "Ejemplo 2: embudo de una landing con formulario",
        parrafo: "También con cifras inventadas, para un negocio que pauta y recibe consultas.",
        tabla: {
          cabeceras: ["Paso", "Personas", "Avanzó desde el paso anterior"],
          filas: [
            ["Hizo clic en el anuncio", "1,000", "—"],
            ["La página cargó", "850", "85 %"],
            ["Llegó al formulario", "340", "40 %"],
            ["Envió el formulario", "68", "20 %"],
            ["Alguien del equipo habló con la persona", "51", "75 %"],
          ],
          nota: "150 personas pagadas no llegaron a ver la página: conviene revisar la velocidad en el celular. Y 17 de las 68 que dejaron sus datos no fueron contactadas, que es la fuga más cara porque ya habían convertido.",
        },
        enlaces: [{ label: "Seguimiento de clientes: cada cuánto y qué decir", href: "/blog/conversion/seguimiento-de-clientes" }],
      },
      {
        h2: "Dónde se cae la gente y qué probar",
        tabla: {
          cabeceras: ["Si la caída está en…", "Causa frecuente", "Prueba primero"],
          filas: [
            ["Del clic a la página", "La página tarda o el anuncio promete otra cosa", "Aligerar imágenes y repetir en el título la oferta del anuncio"],
            ["De la página al formulario", "No se entiende la oferta o falta el precio", "Poner la oferta, el precio o un rango y el botón en la primera pantalla"],
            ["Dentro del formulario", "Pide demasiados datos", "Dejar nombre, teléfono y una pregunta que ayude a vender"],
            ["Del producto al carrito", "Dudas de envío, talla o cambio", "Mostrar costo de envío, plazos y cambios junto al precio"],
            ["Del carrito al pago", "Aparecen costos nuevos o pide crear una cuenta", "Mostrar el total antes y permitir comprar sin registrarse"],
            ["En el pago", "Falta el medio de pago que usa tu cliente", "Sumar Yape, Plin o contraentrega si tu operación lo permite"],
          ],
        },
        nota: {
          tipo: "info",
          titulo: "Un cambio a la vez",
          texto: "Si cambias el título, el formulario y el precio la misma semana, no sabrás cuál funcionó. Cambia uno, espera a tener datos suficientes y compara.",
        },
      },
      {
        h2: "Cómo ver tu embudo en Google Analytics 4",
        pasos: [
          { titulo: "Abre Explorar", texto: "elige la plantilla «Exploración de embudos de conversión»." },
          { titulo: "Edita los pasos con el lápiz", texto: "pon un nombre y un evento a cada uno. Se pueden definir hasta diez." },
          { titulo: "Usa los eventos de tu tipo de web", texto: "en una tienda: view_item, add_to_cart, begin_checkout y purchase. En una landing: la visita a la página y el envío del formulario." },
          { titulo: "Elige embudo abierto o cerrado", texto: "el cerrado cuenta solo a quienes empezaron en el primer paso; el abierto, a quienes entraron en cualquiera." },
          { titulo: "Aplica y desglosa por dispositivo", texto: "si el celular convierte mucho menos que la computadora, empieza por ahí." },
        ],
        nota: {
          tipo: "info",
          titulo: "Si no aparece ningún dato",
          texto: "Los eventos de compra no se registran solos en todas las tiendas. Revisa que la plataforma o tu desarrollador los esté enviando a GA4.",
        },
        enlaces: [{ label: "Páginas web y landing pages con Suggestion", href: "/servicios/desarrollo-web" }],
      },
    ],
    faq: [
      {
        q: "¿Qué es un embudo de conversión?",
        a: "Son los pasos que sigue una persona en tu web hasta completar una acción, como comprar o dejar sus datos, con el porcentaje que avanza en cada paso.",
      },
      {
        q: "¿Cuáles son las etapas del embudo de conversión?",
        a: "En marketing se usan tres: parte alta o TOFU (te descubre), parte media o MOFU (compara) y parte baja o BOFU (decide). En una tienda virtual los pasos concretos son ver producto, agregar al carrito, iniciar el pago y comprar.",
      },
      {
        q: "¿Cómo se calcula la tasa de conversión?",
        a: "Divide las personas que completaron la acción entre las que entraron y multiplica por 100. Con 30 formularios y 1,000 visitas, la tasa es 3 %.",
      },
      {
        q: "¿Cuál es una buena tasa de conversión?",
        a: "La que mejora frente a tu propio mes anterior con el mismo tipo de tráfico. Cambia mucho según el rubro, el precio y de dónde viene la visita, así que un promedio ajeno orienta poco.",
      },
      {
        q: "¿Cómo se dice embudo de conversión en inglés?",
        a: "Conversion funnel. En español también se usa funnel de conversión.",
      },
      {
        q: "¿Qué diferencia hay entre embudo de conversión y embudo de ventas?",
        a: "El de conversión mide los pasos dentro de la web hasta una acción. El de ventas sigue a la persona hasta que compra, incluidas las llamadas, las citas y las propuestas.",
      },
    ],
    cierre:
      "Si la fuga está después del formulario, pide una demo de CierraLead: le avisa al asesor en segundos y muestra qué leads nadie llamó. CierraLead es el CRM que hicimos en Suggestion, que además diseña landing pages e implementa CRM para equipos de venta de cualquier rubro.",
    moneyPage: { label: "Ver el servicio de páginas web de Suggestion", href: "/servicios/desarrollo-web" },
    relacionados: ["que-es-un-embudo-de-ventas", "gestion-de-leads", "que-es-un-lead"],
  },
];
