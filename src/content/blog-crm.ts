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
    actualizado: "2026-12-28",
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
        enlaces: [{ label: "Qué es un lead y cómo se califica", href: "/blog/conversion/que-es-un-lead" }],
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
        enlaces: [{ label: "Gestión de leads: cómo organizar el proceso completo", href: "/blog/conversion/gestion-de-leads" }],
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
    actualizado: "2026-12-28",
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
        enlaces: [{ label: "CRM para WhatsApp: qué debe tener y cómo elegirlo", href: "/blog/ia-automatizacion/crm-para-whatsapp" }, { label: "CRM y automatización con Suggestion, para equipos de venta de cualquier rubro", href: "/servicios/crm-automatizacion" }],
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
];
