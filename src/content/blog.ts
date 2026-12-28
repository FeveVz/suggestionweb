/**
 * Blog data-driven: 8 categorías (clusters) + 24 entradas de la 1.ª tanda.
 * Copy literal de docs-fuente 09 (categorías) y 13/14/15 (entradas).
 * Cada entrada deriva a su money page y enlaza a hermanas del cluster.
 */

import type { Seccion, Faq } from "./types";
import { FOTOS_PORTAFOLIO, fotoPortafolio } from "./portafolio-fotos";
import { POSTS_CRM } from "./blog-crm";

/**
 * Foto del archivo propio, con sus medidas reales para que el navegador
 * reserve el hueco antes de cargarla y el texto no salte.
 */
const foto = (slug: string, n: number, alt: string, cap: string) => {
  const m = FOTOS_PORTAFOLIO[slug]?.[n - 1];
  return { src: fotoPortafolio(slug, n), alt, cap, w: m?.[0], h: m?.[1] };
};

/**
 * Foto o diseño propio que no es de una pieza del portafolio. Los archivos
 * salen de scripts/imagenes-propias.mjs (ahí están el original de cada uno y
 * sus medidas); `w` y `h` tienen que ser las del archivo publicado.
 * scripts/og-posts.mjs también lee esta forma para la imagen de compartir.
 */
const propia = (src: string, w: number, h: number, alt: string, cap: string) => ({ src, alt, cap, w, h });

export type BlogCategoria = {
  slug: string;
  nombre: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Cuerpo editorial bajo el listado. Sin esto la categoría es solo un índice
   *  de tarjetas (~150 palabras) y salta de H1 a H3 sin nivel intermedio. */
  secciones?: Seccion[];
  /** Preguntas frecuentes de la categoría; emiten su FAQPage. */
  faq?: Faq[];
};

export type BlogPost = {
  slug: string;
  categoria: string;
  title: string;
  description: string;
  h1: string;
  excerpt: string;
  /** Respuesta corta bajo la entradilla (ver components/EnCorto.tsx). Solo datos del propio artículo. */
  enCorto?: string[];
  /**
   * Segunda salida del bloque «En corto», por WhatsApp, para quien solo quiere
   * un número y no una reunión (decisión del owner, 4-dic-2026). La consultoría
   * sigue como salida principal. El mensaje va ya escrito; la línea «Ref» la
   * añade lib/whatsapp-ref.ts al hacer clic.
   */
  whatsappEnCorto?: { label: string; mensaje: string };
  /**
   * Artículo que lleva a CierraLead (decisión del owner, 10-dic-2026: los
   * artículos de CRM, leads, seguimiento y embudo mandan visitas a
   * cierralead.pe). El «En corto» y el cierre apuntan allí, y tras la segunda
   * sección aparece una caja con `texto`, escrito para el tema del artículo.
   * El enlace interno al servicio (moneyPage) queda como salida secundaria.
   */
  cierralead?: { texto: string };
  /**
   * Imagen del hero (pedido del owner, 10-dic-2026: «al menos una imagen en el
   * hero de cada página»). Foto propia, mockup de un producto propio o
   * ilustración hecha a medida con scripts/hero-blog.mjs; nunca banco de
   * imágenes. Con medidas reales para reservar el espacio.
   */
  imagen?: { src: string; alt: string; w: number; h: number };
  date: string;
  /**
   * Última revisión real del texto (AAAA-MM-DD), si es posterior a `date`.
   * Sale visible en el artículo, en el dateModified del schema y en el
   * sitemap (auditoría CON-09, tarea 2.12). La primera carga se sacó del
   * historial de git, artículo por artículo, el 20-nov-2026. Al cambiar el
   * texto de un artículo, se pone aquí la fecha del día; un enlace o un botón
   * no cuentan.
   */
  actualizado?: string;
  secciones: Seccion[];
  /** Preguntas frecuentes del post. Emiten FAQPage (rich snippet) y capturan
   *  las "Otras preguntas de los usuarios" de Google. Opcional. */
  faq?: Faq[];
  cierre: string;
  moneyPage: { label: string; href: string };
  relacionados?: string[];
  /** Cotizador tras la primera sección (la respuesta corta). Solo artículos de producción. */
  cotizador?: "gigantografias";
};

/** Pilar /blog (doc 09 §B0). */
export const BLOG_PILAR = {
  metaTitle: "Blog de Marketing y Ventas | Suggestion",
  metaDescription:
    "Estrategias de marketing, performance, branding y psicología de mercado, con ejemplos del Perú. Aprende y aplica con Suggestion.",
  h1: "Estrategias de marketing que sí venden",
  intro:
    "Lo que aplicamos con nuestros clientes, explicado para que lo uses.",
} as const;

export const BLOG_CATEGORIAS: BlogCategoria[] = [
  {
    slug: "performance",
    nombre: "Performance & pauta",
    metaTitle: "Performance y Pauta: Guías para Vender | Suggestion",
    metaDescription:
      "Cómo invertir en publicidad y que vuelva en ventas. Meta Ads, Google Ads y las métricas que sí importan. Guías de performance sin humo.",
    h1: "Marketing digital y pauta: guías para vender",
    intro:
      "Cómo invertir en publicidad y que vuelva en ventas. Meta Ads, Google Ads y las métricas que sí importan.",
    secciones: [
      {
        h2: "Qué encontrarás en esta sección",
        parrafo:
          "Artículos sobre la parte del marketing que se mide en dinero: cuánto invertir, qué significan las siglas que aparecen en los informes y cómo saber si una campaña rinde o solo gasta. Está pensada para quien pone su propio dinero en publicidad y quiere entender qué está comprando.",
      },
      {
        h2: "Los tres números que deciden si una campaña funciona",
        parrafo:
          "Casi todo el análisis de performance se apoya en estos tres, y ninguno sirve solo.",
        bullets: [
          { titulo: "CPL (costo por lead)", texto: "lo que te cuesta conseguir un contacto interesado. Útil, pero engañoso si lo miras aislado: un contacto barato que nunca compra sale caro." },
          { titulo: "ROAS (retorno de la inversión publicitaria)", texto: "cuántos soles vendiste por cada sol invertido. Solo es fiable cuando la venta ocurre rápido y puedes atribuirla." },
          { titulo: "Costo por venta cerrada", texto: "el que manda. Es el único que compara contra tu margen y te dice si el negocio se sostiene." },
        ],
      },
      {
        h2: "El error más común en pauta",
        parrafo:
          "Optimizar hacia lo que es fácil de medir en lugar de hacia lo que importa. Bajar el costo por contacto es sencillo: pide menos datos y promete de más. Terminas con muchos contactos baratos, un informe que se ve bien y un equipo comercial que pierde el día llamando a gente que nunca iba a comprar. La regla práctica es medir siempre un paso más abajo en el embudo de lo que estás optimizando.",
      },
      {
        h2: "Cuánto invertir cuando recién empiezas",
        parrafo:
          "No existe una cifra estándar y desconfía de quien te la dé sin preguntarte nada. El monto sale de tu margen por venta y de cuántos clientes nuevos puedes atender sin que baje la calidad. Lo que sí es una regla razonable: es mejor sostener un presupuesto modesto tres meses seguidos que hacer un mes fuerte y cortar, porque las plataformas necesitan datos acumulados para dejar de gastar en aprender.",
      },
    ],
    faq: [
      {
        q: "¿Qué es el marketing de performance?",
        a: "Es el enfoque que mide cada sol invertido contra un resultado de negocio concreto —un contacto, una cita, una venta— en lugar de contra alcance o seguidores. Es una forma de decidir dónde poner el presupuesto.",
      },
      {
        q: "¿Cuál es un buen CPL?",
        a: "Depende por completo del margen de tu producto. Un CPL de S/50 es excelente para vender un auto y ruinoso para vender un producto de S/80. Compáralo con lo que puedes pagar y seguir ganando.",
      },
      {
        q: "¿En cuánto tiempo se estabiliza una campaña?",
        a: "Entre 4 y 8 semanas habitualmente. Las primeras semanas el costo por contacto suele ser más alto porque la plataforma está aprendiendo a quién mostrarte. Juzgar una campaña por sus primeros siete días lleva a cortar cosas que iban a funcionar.",
      },
      {
        q: "¿Puedo medir resultados si vendo por WhatsApp?",
        a: "Sí, y es lo más común en Perú. Requiere anotar de dónde vino cada conversación y qué pasó con ella. No hace falta un sistema complejo: un registro ordenado y constante ya te permite calcular costo por contacto y por venta.",
      },
    ]
  },
  {
    slug: "conversion",
    nombre: "Conversión & CRO",
    metaTitle: "Conversión y CRO: Convierte Visitas en Clientes | Suggestion",
    metaDescription:
      "Por qué tu tráfico no se vuelve venta y cómo arreglarlo: landings, embudos y seguimiento. Guías de conversión y CRO.",
    h1: "Conversión y CRO: convierte visitas en clientes",
    intro:
      "Por qué tu tráfico no se vuelve venta y cómo arreglarlo: landings, embudos y seguimiento.",
    secciones: [
      {
        h2: "Qué encontrarás en esta sección",
        parrafo:
          "Artículos sobre lo que pasa después del clic: por qué una visita se va sin dejar sus datos, cómo debe estar armada una página para que convierta y qué hacer con los contactos que ya tienes. Es la parte menos glamorosa del marketing y, casi siempre, donde están escondidas las ventas que ya pagaste.",
      },
      {
        h2: "Traer más gente rara vez es la solución",
        parrafo:
          "Cuando las ventas no llegan, el reflejo es subir el presupuesto de publicidad. Pero si de cada cien visitas solo una deja sus datos, duplicar el tráfico solo duplica el gasto y mantiene el problema. Mejorar esa proporción cuesta menos y beneficia a todos los canales a la vez: al pagado, al orgánico y al que llega por recomendación.",
      },
      {
        h2: "Dónde se pierde una conversión",
        parrafo:
          "Casi siempre en uno de estos cuatro puntos, y conviene revisarlos en este orden.",
        bullets: [
          { titulo: "No se entiende qué vendes", texto: "si en cinco segundos el visitante no sabe qué problema le resuelves, se va. Suele ser un problema de orden, no de diseño." },
          { titulo: "Pides demasiado", texto: "cada campo extra en un formulario cuesta contactos. Pide lo mínimo para poder llamar." },
          { titulo: "No hay razón para actuar hoy", texto: "sin un motivo concreto, la decisión se pospone y pospuesta es perdida." },
          { titulo: "Nadie responde a tiempo", texto: "la conversión no termina en el formulario. Termina cuando alguien contesta, y en eso se juegan más ventas que en toda la página." },
        ],
      },
      {
        h2: "Prueba antes de opinar",
        parrafo:
          "La discusión de oficina sobre qué color de botón funciona mejor se resuelve en un día probando las dos versiones con gente real. Es más barato y más honesto que la opinión del que habla más fuerte. Y aplica a casi todo: el titular, la foto, el orden de las secciones, el texto del botón.",
      },
    ],
    faq: [
      {
        q: "¿Qué es la tasa de conversión?",
        a: "El porcentaje de visitantes que hace lo que querías que hicieran: dejar sus datos, escribir por WhatsApp o comprar. Si de 200 visitas 6 te escriben, tu tasa es del 3%. Lo importante no es el número absoluto sino cómo evoluciona cuando cambias algo.",
      },
      {
        q: "¿Cuál es una buena tasa de conversión?",
        a: "Varía muchísimo por rubro y por tipo de tráfico: quien llega buscando tu servicio convierte mucho más que quien vio un anuncio sin buscarte. Por eso compárate con tu propio mes anterior.",
      },
      {
        q: "¿Cuántos campos debe tener mi formulario?",
        a: "Los mínimos para poder contactar y calificar: normalmente nombre y un medio de contacto. Cada campo adicional reduce el número de personas que lo completan, así que pídelo solo si vas a usar ese dato.",
      },
      {
        q: "¿Sirve el chat en vivo o el WhatsApp flotante?",
        a: "Sirve mucho, siempre que alguien responda rápido. Un botón de WhatsApp que nadie atiende hasta el día siguiente es peor que no tenerlo, porque genera una expectativa de inmediatez que luego no se cumple.",
      },
    ]
  },
  {
    slug: "marca",
    nombre: "Marca & contenidos",
    metaTitle: "Marca y Contenidos que Dejan Huella | Suggestion",
    metaDescription:
      "Branding que vende vs. branding bonito, y contenido que mueve a la acción. Guías de marca y posicionamiento para negocios en Perú.",
    h1: "Marca y contenidos que dejan huella",
    intro: "Branding que vende vs. branding bonito, y contenido que mueve a la acción.",
    secciones: [
      {
        h2: "Qué encontrarás en esta sección",
        parrafo:
          "Artículos sobre lo que hace que te elijan cuando el precio es parecido: identidad, posicionamiento, logotipo y contenido. Menos táctica que las otras secciones y más estrategia, pero es lo que decide si compites por preferencia o por descuento.",
      },
      {
        h2: "La marca no es el logo",
        parrafo:
          "El logotipo es la parte visible de algo más grande: la promesa que haces, el tono con el que hablas, la experiencia que entregas y lo que la gente dice de ti cuando no estás. Muchos proyectos de marca empiezan y terminan en el logo, y por eso no cambian nada del negocio. El orden correcto es al revés: primero decidir qué quieres significar y para quién, y después dibujarlo.",
      },
      {
        h2: "Por qué una marca fuerte abarata la publicidad",
        parrafo:
          "Cuando alguien ya te conoce, tu anuncio no tiene que convencerlo desde cero: solo tiene que recordarle. Eso se traduce en menos esfuerzo para conseguir el mismo contacto, es decir, en un costo por resultado más bajo. Por eso recortar la inversión en marca para meterlo todo en pauta suele salir caro: encareces cada campaña futura.",
      },
      {
        h2: "El contenido demuestra lo que la marca promete",
        parrafo:
          "Puedes decir que eres serio, cercano o experto, pero la gente lo cree por lo que ve: un video del proceso, un caso contado con números, la respuesta a una duda que nadie más se molesta en explicar. El contenido es la prueba de la promesa. Sin él, la marca es solo una declaración de intenciones.",
      },
    ],
    faq: [
      {
        q: "¿Cuándo conviene cambiar de logo?",
        a: "Cuando ya no representa lo que vendes, cuando te confunden con la competencia o cuando cambió tu público. El aburrimiento propio no es razón suficiente: tú ves tu logo a diario, tu cliente lo ve unos segundos al mes, y cambiarlo sin motivo tira el reconocimiento acumulado.",
      },
      {
        q: "¿Qué diferencia hay entre marca e identidad visual?",
        a: "La identidad visual es cómo se ve —logo, colores, tipografía—. La marca incluye eso y todo lo demás: qué prometes, cómo hablas, cómo atiendes y qué recuerdan de ti. La identidad se diseña; la marca se construye con el tiempo y se puede arruinar en una mala atención.",
      },
      {
        q: "¿Vale la pena invertir en marca si soy pequeño?",
        a: "Sí, y no tiene que ser caro. Lo esencial —saber a quién le hablas, qué te diferencia y decirlo siempre igual— cuesta reflexión más que presupuesto. Un negocio pequeño con mensaje claro compite mejor que uno grande con mensaje difuso.",
      },
      {
        q: "¿Cada cuánto debo publicar contenido?",
        a: "Importa más la constancia y la utilidad que la frecuencia. Publicar poco pero bien, de forma sostenida, construye más que una racha intensa seguida de meses en silencio.",
      },
    ]
  },
  {
    slug: "ia-automatizacion",
    nombre: "IA y automatización",
    metaTitle: "IA y Automatización para Marketing | Suggestion",
    metaDescription:
      "Qué sí funciona de la inteligencia artificial en marketing —y qué es solo ruido—. Automatiza sin perder el toque humano.",
    h1: "IA y automatización aplicadas al marketing",
    intro:
      "Qué sí funciona de la inteligencia artificial en marketing —y qué es solo ruido—. Automatiza sin perder el toque humano.",
    secciones: [
      {
        h2: "Qué encontrarás en esta sección",
        parrafo:
          "Artículos sobre cómo usar la inteligencia artificial y la automatización en un negocio real, sin exageraciones. Qué tareas conviene automatizar, cuáles no, y cómo evitar que la eficiencia se convierta en una atención fría que espante clientes.",
        tabla: {
          cabeceras: ["Si lo que te pasa es…", "Empieza por"],
          filas: [
            ["Pierdo clientes porque tardo en responder", "Cómo automatizar WhatsApp en tu negocio"],
            ["No sé qué de la IA sirve y qué es ruido", "IA en el marketing: qué sí funciona"],
            ["Quiero un logo y estoy mirando herramientas de IA", "Las mejores IA para crear logos (y sus límites)"],
          ],
          nota: "El orden no es casual: automatizar la respuesta suele dar más resultado que cualquier otra cosa de esta lista.",
        },
      },
      {
        h2: "Automatiza el trámite, no la relación",
        parrafo:
          "La regla práctica es sencilla: automatiza lo repetitivo y previsible —confirmar que un mensaje llegó, recordar una cita, registrar un contacto, enviar una ficha— y deja para las personas lo que requiere criterio, como negociar, resolver un problema o cerrar. Cuando se invierte el orden y el robot atiende la conversación de venta, se nota, y el cliente se va.",
      },
      {
        h2: "Lo que la IA hace bien hoy en un negocio pequeño",
        parrafo:
          "Sin necesidad de un equipo técnico ni de grandes inversiones.",
        bullets: [
          { titulo: "Redactar borradores", texto: "primeras versiones de textos, descripciones y respuestas frecuentes. El resultado necesita revisión humana, pero ahorra el arranque en blanco." },
          { titulo: "Ordenar información", texto: "resumir conversaciones, clasificar consultas por tipo o extraer datos de mensajes sueltos." },
          { titulo: "Responder lo básico al instante", texto: "horarios, ubicación, disponibilidad. Gana tiempo mientras una persona llega a la conversación." },
          { titulo: "Producir variantes", texto: "versiones de un mismo anuncio para probar cuál funciona mejor, en minutos en vez de días." },
        ],
      },
      {
        h2: "El riesgo de automatizar mal",
        parrafo:
          "Una automatización mal puesta hace daño rápido: mensajes que llegan fuera de contexto, respuestas que no resuelven y una sensación de estar hablando con una pared. Antes de automatizar un paso conviene preguntarse si a ti te gustaría recibir eso. Y siempre debe haber una salida clara hacia una persona.",
      },
    ],
    faq: [
      {
        q: "¿La IA puede reemplazar a mi equipo de marketing?",
        a: "Hoy no. Acelera tareas —redactar borradores, generar variantes, ordenar datos— pero no decide la estrategia ni conoce tu mercado ni asume responsabilidad por un error. Lo que sí hace es que un equipo pequeño rinda como uno más grande.",
      },
      {
        q: "¿Qué debería automatizar primero?",
        a: "La respuesta inmediata al primer contacto y el registro de cada consulta. Son las dos fugas más comunes y las más baratas de cerrar. Todo lo demás puede esperar.",
      },
      {
        q: "¿Un chatbot espanta clientes?",
        a: "Espanta si finge ser humano, si no resuelve o si no deja salida. Funciona bien cuando es honesto sobre lo que es, responde lo básico al instante y ofrece pasar con una persona en cuanto la conversación se complica.",
      },
      {
        q: "¿Necesito herramientas caras para automatizar?",
        a: "No para empezar. Las respuestas rápidas de WhatsApp Business, una hoja de cálculo bien organizada y un par de conexiones simples resuelven la mayoría de los problemas de un negocio pequeño.",
      },
    ]
  },
  {
    slug: "psicologia-de-mercado",
    nombre: "Psicología de mercado",
    metaTitle: "Psicología de Mercado: Por Qué la Gente Compra | Suggestion",
    metaDescription:
      "La decisión de compra es emocional y se racionaliza después. Gatillos, sesgos y comportamiento del consumidor peruano.",
    h1: "Psicología de mercado: por qué la gente compra",
    intro:
      "La decisión de compra es emocional y se racionaliza después. Gatillos, sesgos y comportamiento del consumidor peruano.",
    secciones: [
      {
        h2: "Qué encontrarás en esta sección",
        parrafo:
          "Artículos sobre cómo decide realmente la gente: qué la mueve a comprar, qué la frena y por qué lo que dice en una encuesta no siempre coincide con lo que hace en la tienda. Aplicado al mercado peruano, con ejemplos concretos y sin promesas de fórmulas mágicas.",
      },
      {
        h2: "Lo que la gente dice y lo que la gente hace",
        parrafo:
          "Es la primera lección de este campo y la más incómoda: preguntarle a alguien si compraría tu producto casi no predice nada. Las personas responden lo que suena razonable, no lo que harán. Por eso las preguntas útiles miran hacia atrás y no hacia adelante: qué compraste la última vez, cuánto pagaste, qué te hizo dudar. La memoria de lo hecho miente mucho menos que la intención declarada.",
      },
      {
        h2: "Decidimos rápido y justificamos después",
        parrafo:
          "La mayor parte de las decisiones de compra se toma con el sistema intuitivo del cerebro —rápido, emocional, basado en atajos— y luego se explica con argumentos racionales. No significa que la gente sea irracional: significa que el precio, la ficha técnica y la comparación llegan casi siempre después de que la decisión ya se inclinó por confianza, familiaridad o el temor a equivocarse.",
      },
      {
        h2: "Aplicarlo sin manipular",
        parrafo:
          "Todos estos principios se pueden usar para comunicar mejor algo verdadero o para empujar a alguien a una mala decisión. La diferencia importa más de lo que parece, y no solo por ética: manipular consigue una venta y pierde la recompra, las reseñas y la recomendación, que es donde está el negocio a largo plazo. La prueba es simple: si tu cliente supiera exactamente por qué le comunicaste así, ¿se sentiría bien atendido?",
      },
    ],
    faq: [
      {
        q: "¿Esto es lo mismo que el neuromarketing?",
        a: "Se solapan mucho. La psicología de mercado estudia el comportamiento de compra en general; el neuromarketing se apoya además en lo que se sabe del funcionamiento del cerebro y en mediciones de respuesta no consciente. En la práctica diaria de un negocio se usan juntas.",
      },
      {
        q: "¿Necesito un estudio caro para conocer a mi cliente?",
        a: "No para empezar. Hablar con diez clientes actuales, revisar qué te preguntan por WhatsApp y observar qué compran juntos ya te da más de lo que imaginas. Los estudios formales tienen sentido cuando la decisión que depende de ellos es grande.",
      },
      {
        q: "¿Funcionan igual estos principios en Perú?",
        a: "Los mecanismos son universales, las referencias culturales no. La recomendación de un conocido, por ejemplo, pesa especialmente en el mercado peruano. Conviene tomar el principio y validarlo con tu propio público antes de darlo por hecho.",
      },
      {
        q: "¿Sirve esto para vender a empresas y no solo a personas?",
        a: "Sí. En las empresas también deciden personas, y con una presión añadida: el miedo a equivocarse frente a su jefe. Por eso en ventas entre empresas pesan tanto las señales que reducen el riesgo percibido: casos, garantías, referencias.",
      },
    ]
  },
  {
    slug: "inmobiliario",
    nombre: "Inmobiliario",
    // Intención informativa por delante: la keyword comercial "marketing
    // inmobiliario en Ica" es de /marketing-inmobiliario, no de esta categoría.
    metaTitle: "Guías y Artículos de Marketing Inmobiliario | Suggestion",
    metaDescription:
      "Cómo se vende un proyecto hoy: captación de citas, dron y mensajes que mueven la decisión. Ideas y casos de marketing inmobiliario.",
    h1: "Marketing inmobiliario: ideas y casos",
    intro:
      "Cómo se vende un proyecto hoy: captación de citas, dron y mensajes que mueven la decisión.",
    secciones: [
      {
        h2: "Qué encontrarás en esta sección",
        parrafo:
          "Artículos sobre cómo se vende un proyecto inmobiliario hoy: preventa, captación de interesados, campañas para lotes y departamentos, y el seguimiento que lleva del formulario a la sala de ventas. Escrito desde la experiencia de operar campañas para proyectos reales.",
        tabla: {
          cabeceras: ["Si lo que te pasa es…", "Empieza por"],
          filas: [
            ["No sé qué anuncios funcionan en inmobiliario", "Marketing inmobiliario: ejemplos de campañas que sí venden lotes"],
            ["Tengo leads pero nadie llega a visitar", "Publicidad inmobiliaria en redes: qué funciona en Perú"],
            ["Voy a lanzar un proyecto en preventa", "Cómo vender un proyecto en preventa"],
          ],
          nota: "Si lo que buscas es que trabajemos tu proyecto y no leer sobre el tema, la página del servicio está en Marketing inmobiliario.",
        },
      },
      {
        h2: "El problema no suele ser la cantidad de interesados",
        parrafo:
          "Casi todos los proyectos generan consultas. Donde se cae la venta es más adelante: contactos que nadie calificó, visitas que se agendan y no se concretan, y seguimientos que se abandonan al segundo intento. Antes de subir el presupuesto de publicidad conviene medir cuántos de los interesados que ya tienes llegaron efectivamente a pisar el terreno.",
      },
      {
        h2: "Dos compradores, dos mensajes",
        parrafo:
          "En un mismo proyecto conviven el que compra para vivir y el que compra para invertir. Al primero le importan la ubicación, la seguridad, los tiempos de traslado y la cuota; al segundo, a cuánto entra hoy, a cuánto podría vender después y en cuánto tiempo. Hablarles con la misma pieza es la forma más rápida de no convencer a ninguno de los dos.",
      },
      {
        h2: "La preventa es donde está el margen",
        parrafo:
          "Es la etapa con el precio más bajo del proyecto y, por eso mismo, la que tiene el argumento más fuerte: quien entra ahora entra antes de que el precio suba con el avance de obra. Comunicar bien esa escalera de valorización, con fechas y etapas concretas, mueve más que cualquier adjetivo sobre las amenidades.",
      },
    ],
    faq: [
      {
        q: "¿Cuántos contactos hacen falta para vender un lote?",
        a: "Bastantes más que en productos de ticket bajo, porque la decisión es larga y suele involucrar a una familia. Lo relevante no es el promedio del sector sino tu propia proporción: mídela durante un par de meses y trabaja con ese número.",
      },
      {
        q: "¿Conviene poner el precio en los anuncios?",
        a: "Mostrar precio o cuota reduce la cantidad de consultas y sube su calidad, porque filtra a quien no puede pagarlo. Si tu equipo comercial está saturado atendiendo gente fuera de rango, ponerlo suele ser una mejora inmediata.",
      },
      {
        q: "¿Qué material necesito antes de lanzar la campaña?",
        a: "Como mínimo, imágenes del proyecto terminado, el precio de lanzamiento con su plan de pagos y un lugar donde recibir al interesado, sea sala de ventas o punto de atención. Lanzar sin eso es quemar presupuesto.",
      },
      {
        q: "¿Redes sociales o portales inmobiliarios?",
        a: "Hacen cosas distintas. El portal captura a quien ya está buscando comprar; las redes generan interés en quien no lo estaba buscando y permiten contar el proyecto. La mayoría de proyectos termina usando ambos, con presupuestos y expectativas separadas.",
      },
    ]
  },
  {
    slug: "automotriz",
    nombre: "Automotriz",
    // Ídem: la keyword comercial la defiende /marketing-automotriz.
    metaTitle: "Guías y Artículos de Marketing Automotriz | Suggestion",
    metaDescription:
      "Del clic a la prueba de manejo: cómo llevar leads de autos hasta el cierre en piso. Ideas y casos de marketing automotriz.",
    h1: "Marketing automotriz: ideas y casos",
    intro: "Del clic a la prueba de manejo: cómo llevar leads de autos hasta el cierre en piso.",
    secciones: [
      {
        h2: "Qué encontrarás en esta sección",
        parrafo:
          "Artículos sobre marketing para concesionarios y marcas de vehículos: cómo generar prospectos que sí llegan al piso, qué mensajes mueven la decisión de compra y cómo se arma un evento de venta. Escrito desde la experiencia de atender 19 marcas de vehículos, de livianos a línea amarilla.",
      },
      {
        h2: "Un contacto que no llega al piso no vale nada",
        parrafo:
          "Es la particularidad del rubro: la venta se cierra presencialmente, casi siempre después de una prueba de manejo. Por eso optimizar hacia el clic barato o hacia el formulario es engañarse. La métrica que ordena todo el trabajo es el costo por prueba de manejo efectiva, y después el costo por unidad vendida.",
      },
      {
        h2: "Lo que realmente mueve la decisión",
        parrafo:
          "No es la ficha técnica. Es la cuota mensual, la cuota inicial, el bono vigente, la disponibilidad inmediata y qué pasa con el mantenimiento. Cuando el anuncio responde eso, el interesado llega con la decisión medio tomada y la conversación en el piso es mucho más corta.",
      },
      {
        h2: "Livianos, camiones y línea amarilla no se venden igual",
        parrafo:
          "El comprador de un vehículo liviano decide en semanas y muchas veces en familia. El de un camión o de maquinaria decide en meses, es una empresa y suele haber un comité de por medio, con criterios de rentabilidad, disponibilidad de repuestos y servicio posventa. Tratar ambos con la misma campaña y el mismo plazo de expectativa lleva a conclusiones equivocadas.",
      },
      {
        h2: "La posventa es la mina olvidada",
        parrafo:
          "Toda la atención se va a vender la unidad y casi nadie trabaja la base de clientes que ya compró: mantenimientos, repuestos, accesorios y la renovación años después. Es el público más barato de alcanzar porque ya te conoce, y el que sostiene el taller entre picos de venta.",
      },
    ],
    faq: [
      {
        q: "¿Cuántos prospectos necesito para vender un vehículo?",
        a: "Depende del segmento y del precio, y varía mucho entre un liviano y una unidad de trabajo. Lo importante es medir tu propia proporción a lo largo de un par de meses en lugar de guiarte por promedios ajenos.",
      },
      {
        q: "¿Los eventos en concesionario venden o solo llenan de gente?",
        a: "Venden si hay convocatoria segmentada previa, una oferta con fecha límite y un equipo preparado para cerrar ese mismo día. Sin esas tres cosas se convierten en una jornada concurrida sin resultado. En dos eventos que operamos se vendieron 8 vehículos: 3 en uno y 5 en el otro.",
      },
      {
        q: "¿Conviene mostrar el precio o la cuota en el anuncio?",
        a: "La cuota suele funcionar mejor porque es la cifra con la que el comprador realmente decide si puede permitírselo. Eso sí, indica la condición: si el financiamiento exige una inicial determinada, decirlo filtra a quien no califica y ahorra llamadas.",
      },
      {
        q: "¿Sirve el marketing digital para vender maquinaria pesada?",
        a: "Sí, pero con otro objetivo. Aquí no buscas una venta inmediata sino entrar en la lista corta de proveedores de una empresa. El trabajo es de presencia, credibilidad y contenido técnico sostenido, con un ciclo de decisión de meses.",
      },
    ]
  },
  {
    slug: "sectores",
    nombre: "Turismo, consumo y salud",
    metaTitle: "Marketing para Turismo, Consumo y Salud | Suggestion",
    metaDescription:
      "Estrategias por rubro: llenar temporada baja, mover el punto de venta y captar pacientes. Marketing para turismo, consumo y salud.",
    h1: "Marketing para turismo, consumo y salud",
    intro:
      "Estrategias por rubro: llenar temporada baja, mover el punto de venta y captar pacientes.",
    secciones: [
      {
        h2: "Qué encontrarás en esta sección",
        parrafo:
          "Artículos sobre marketing aplicado a rubros concretos: turismo y hotelería, salud, restaurantes, agroexportación y bodegas de pisco y vino. La lógica de fondo es la misma en todos, pero lo que funciona en cada uno cambia bastante, y ahí está la diferencia entre una campaña que rinde y una genérica.",
        tabla: {
          cabeceras: ["Tu negocio", "Empieza por"],
          filas: [
            ["Consultorio o clínica", "Cómo conseguir más pacientes para tu clínica o consultorio"],
            ["Restaurante", "Estrategias de marketing para restaurantes que llenan mesas"],
            ["Bodega de pisco o vino", "Cómo vender pisco y vino por internet"],
            ["Agroexportadora", "Marketing para agroexportadoras: cómo abrir mercados"],
          ],
          nota: "Aunque tu rubro no esté en la lista, el artículo del sector más parecido suele servir: cambian el calendario y el canal, pero la lógica es la misma.",
        },
      },
      {
        h2: "Por qué el mismo método da resultados distintos",
        parrafo:
          "Un hotel compite contra la estacionalidad; una clínica, contra la desconfianza; una agroexportadora, contra la distancia y el idioma de su comprador. Las herramientas se parecen —publicidad, web, contenido, seguimiento— pero el mensaje, el canal y hasta la definición de éxito son diferentes. Por eso las recetas universales de marketing rinden tan poco en la práctica.",
      },
      {
        h2: "Lo que casi todos los rubros comparten",
        parrafo:
          "Por muy distinto que sea el negocio, estos tres puntos aparecen una y otra vez.",
        bullets: [
          { titulo: "La velocidad de respuesta", texto: "quien contesta primero suele quedarse con el cliente, en cualquier rubro." },
          { titulo: "La prueba", texto: "casos, reseñas y material real convencen más que cualquier adjetivo sobre uno mismo." },
          { titulo: "El seguimiento", texto: "la mayoría de ventas no se cierra en el primer contacto, y casi nadie llega al tercero." },
        ],
      },
      {
        h2: "Cómo trabajar la estacionalidad",
        parrafo:
          "Turismo, gastronomía y agro viven de temporadas, y el error clásico es invertir solo cuando la demanda ya está alta. Los meses flojos no se arreglan bajando el precio: se trabajan con una oferta distinta, dirigida a otro público —normalmente más cercano y de escapada corta— y preparada con anticipación.",
      },
    ],
    faq: [
      {
        q: "¿Por qué el marketing cambia según el sector?",
        a: "Porque cambia cómo decide el cliente. El plazo de decisión, quién decide, qué genera confianza y dónde busca son distintos en cada rubro. Las herramientas se parecen; la estrategia no debería.",
      },
      {
        q: "¿Y si mi rubro no aparece en esta sección?",
        a: "Los principios de fondo —entender a quién le vendes, medir la cadena completa y cerrar las fugas del seguimiento— se aplican a cualquier negocio. Los artículos de las otras secciones cubren esa parte común.",
      },
      {
        q: "¿Cómo lleno mi negocio en temporada baja?",
        a: "Con una propuesta distinta a la de temporada alta y dirigida a otro público. En alta el mensaje apunta a quien ya decidió venir; en baja hay que crear el motivo del viaje o la visita, y anticiparse con semanas, no con días.",
      },
      {
        q: "¿Sirve el marketing digital para negocios que venden a otras empresas?",
        a: "Sí, con otro enfoque. No busca una venta inmediata sino credibilidad y estar presente cuando la empresa evalúa proveedores: web sólida, contenido técnico y material institucional serio.",
      },
    ]
  },
  {
    slug: "imprenta-btl",
    nombre: "Imprenta, BTL y publicidad física",
    metaTitle: "Imprenta y Publicidad Física: Guías y Precios | Suggestion",
    metaDescription:
      "Gigantografías, letreros, tarjetas, polos y material POP: medidas, materiales, cantidades mínimas y rangos de precio del mercado peruano. Para cotizar sabiendo.",
    h1: "Imprenta y publicidad física: lo que conviene saber antes de pedir",
    intro:
      "Medidas, materiales, cantidades mínimas y cuánto cuesta cada cosa en el mercado peruano. Para que llegues a cotizar sabiendo lo que pides.",
    secciones: [
      {
        h2: "Por qué publicamos precios de referencia",
        parrafo:
          "Pedir una gigantografía o un millar de tarjetas sin tener idea de lo que cuestan deja al cliente en desventaja, y el que vende lo sabe. Los rangos que aparecen en estos artículos son del mercado peruano, con su fecha de consulta y su fuente al lado: el extremo bajo sale de fichas de producto con precio listado y el alto, de referencias publicadas por proveedores del rubro. No son nuestras tarifas ni una cotización.",
        nota: {
          tipo: "aviso",
          titulo: "Los precios de imprenta caducan",
          texto: "Se mueven con el dólar y con el papel. Cada artículo lleva la fecha en que se consultó el dato; si han pasado muchos meses desde esa fecha, tómalo como orden de magnitud y pide cotización.",
        },
      },
      {
        h2: "Lo que casi nadie te dice antes de cotizar",
        parrafo:
          "Cuatro datos cambian por completo si una pieza es viable para tu negocio, y rara vez aparecen en la publicidad del proveedor.",
        bullets: [
          { titulo: "La cantidad mínima", texto: "muchos productos promocionales no se fabrican por debajo de 50 o 100 unidades. Enamorarte de una pieza que no puedes pedir en tu volumen es perder una semana." },
          { titulo: "El costo de arranque", texto: "bordados, troqueles y matrices se pagan una sola vez pero se pagan. En tirajes cortos pesan más que el producto." },
          { titulo: "El ancho del material", texto: "en gran formato, el rollo manda. Una medida que desperdicia medio rollo se paga igual." },
          { titulo: "La instalación", texto: "en letreros y paneles puede ser una parte importante del total y casi nunca viene incluida en el precio que te muestran primero." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Los precios que publican son los de Suggestion?",
        a: "No. Son rangos del mercado peruano, con su fuente y su fecha, para que llegues a cotizar con una referencia. Nuestras tarifas se ven en las páginas de servicio o pidiendo una cotización.",
      },
      {
        q: "¿Por qué el mismo producto varía tanto de precio?",
        a: "Por el material, el acabado y sobre todo la cantidad. En imprenta casi todo el costo está en preparar la máquina: por eso el segundo millar siempre sale mucho más barato que el primero, y pedir de a pocos es la forma más cara de comprar.",
      },
      {
        q: "¿Conviene imprimir en Lima o en provincia?",
        a: "Depende del volumen y del plazo. En tirajes grandes, Lima suele tener mejor precio por unidad; cuando se suma el flete, el plazo y la posibilidad de revisar una prueba antes de imprimir, el proveedor local gana en casi todo lo demás.",
      },
    ]
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "como-crear-un-logo",
    categoria: "marca",
    title: "Cómo Crear un Logo Paso a Paso | Suggestion",
    description:
      "Cómo crear un logo que funcione: el proceso paso a paso, qué hace bueno a un logo, los archivos y versiones que debes exigir y cómo evaluarlo.",
    h1: "Cómo crear un logo paso a paso",
    excerpt:
      "Buscar “crear logo” devuelve mil herramientas que prometen un logo en cinco minutos. Algunas sirven; otras te dan un dibujo bonito que no aguanta el primer mes de tu negocio. Antes de elegir, entiende los tres caminos y qué pierdes (o ganas) en cada uno.",
    enCorto: [
      "Hay tres caminos: herramientas gratis, inteligencia artificial o un profesional. Lo gratis o la IA sirven para un proyecto temporal, un evento o una prueba; un negocio que quiere crecer y verse serio necesita un profesional.",
      "Un logo se juzga por si funciona: legible a 16 píxeles, a una sola tinta, bordado en un polo o visto de lejos.",
      "Exige los archivos: el vectorial editable (SVG, AI o EPS), un PDF vectorial para imprenta, PNG con fondo transparente, la versión para fondo oscuro y el ícono cuadrado.",
    ],
    imagen: { src: "/assets/blog/hero-como-crear-un-logo.webp", alt: "Logo de Aura Andina aplicado en el empaque negro y cobre de Black Maca Reserve", w: 1200, h: 750 },
    date: "2026-01-14",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Los 3 caminos para crear un logo",
        sub: [
          { h3: "1. Crear un logo gratis (editores online)", texto: "Herramientas tipo editor con plantillas. A favor: cero costo, inmediato. En contra: plantillas que comparten miles de marcas, baja resolución para imprenta, sin archivos vectoriales ni versiones, y casi siempre te cobran al descargar en buena calidad. Sirve para una idea rápida o un proyecto temporal, no para una marca que quiere durar." },
          { h3: "2. Crear un logo con IA", texto: "La IA genera opciones en segundos a partir de tu nombre y rubro. A favor: rápido, barato, buen punto de partida para explorar ideas. En contra: no entiende tu estrategia, repite estilos, y suele fallar en versiones, tipografía y aplicaciones reales." },
          { h3: "3. Diseño de logo profesional", texto: "Un proceso que parte de tu estrategia de marca. A favor: logo único, archivos vectoriales, versiones (principal, secundaria, isotipo), manual de marca y coherencia en todo. En contra: cuesta más y toma más tiempo. Es la opción cuando el logo va a representar tu negocio por años." },
        ],
      },
      {
        h2: "¿Cuál te conviene?",
        bullets: [
          { titulo: "Proyecto temporal, evento o prueba", texto: "gratis o IA está bien." },
          { titulo: "Negocio que quiere crecer y verse serio", texto: "profesional. Un logo barato que tienes que rehacer en seis meses termina costando más." },
        ],
        parrafo:
          "Antes de elegir, conviene preguntarse cuánto te cuesta una marca que no te diferencia.",
      },
      {
        h2: "De un logo a una marca que vende",
        foto: propia("/assets/blog/logo-aura-andina.webp", 1080, 1080, "Logo de Aura Andina: una cordillera dibujada con líneas sobre el nombre de la marca", "Logo que diseñamos para Aura Andina, marca de suplementos andinos. Después vinieron los empaques, con la misma identidad."),
        parrafo:
          "Un logo es la punta del iceberg. Lo que hace que te elijan y paguen más es la marca completa: nombre, identidad visual, tono y coherencia. Eso no lo da una plantilla ni la IA.",
      },
      {
        h2: "Qué hace bueno a un logo (no es que sea bonito)",
        parrafo:
          "«Bonito» es una opinión y cambia cada temporada. Un logo se juzga por si funciona en las condiciones reales en las que va a vivir: bordado en un polo, impreso a una tinta en una factura, reducido a 16 píxeles en la pestaña del navegador, visto de lejos en una gigantografía. La mayoría de logos que hay que rehacer al año no eran feos: eran imposibles de usar.",
        bullets: [
          { titulo: "Legible en pequeño", texto: "si a 16 px se convierte en una mancha, no sirve como ícono, y el ícono es donde más veces lo va a ver tu cliente." },
          { titulo: "Funciona en una sola tinta", texto: "prueba a ponerlo todo negro. Si se cae, dependía del color para leerse y va a fallar en sellos, bordados y grabados." },
          { titulo: "Tiene aire alrededor", texto: "un área de respeto definida evita que acabe pegado a un texto o al borde de una pieza." },
          { titulo: "No depende de un degradado ni de una sombra", texto: "los efectos se pierden en producción física. El logo tiene que aguantar plano." },
          { titulo: "Es distinto al del vecino", texto: "si cambiando el nombre podría ser de otro negocio del rubro, no te está diferenciando." },
        ],
      },
      {
        h2: "El proceso, en orden",
        parrafo:
          "Un logo no se empieza dibujando. Se empieza decidiendo qué tiene que comunicar y a quién, porque eso es lo único que permite elegir entre dos propuestas sin caer en «me gusta más el azul».",
        pasos: [
          { titulo: "Define qué debe transmitir y a quién", texto: "tres adjetivos, el cliente al que le hablas y con quién te comparan. Sin esto, aprobar un logo es cuestión de gusto personal." },
          { titulo: "Mira a la competencia antes de dibujar", texto: "no para copiar, para saber qué está ocupado. Si en tu rubro todos usan verde y una hoja, ahí no hay diferenciación posible." },
          { titulo: "Explora en blanco y negro", texto: "sin color, la forma tiene que sostenerse sola. El color se decide después y se equivoca menos." },
          { titulo: "Reduce a dos o tres direcciones", texto: "presentar veinte opciones es no haber decidido. Pocas propuestas bien argumentadas valen más." },
          { titulo: "Pruébalo donde va a vivir", texto: "en una tarjeta, en el ícono de WhatsApp, en un polo, en un banner. Si sobrevive a las cuatro, está listo." },
          { titulo: "Cierra las versiones y los archivos", texto: "principal, horizontal, ícono, en negativo. Y los formatos, que es donde más proyectos quedan cojos." },
          { titulo: "Escribe las reglas de uso", texto: "colores exactos, tipografías, área de respeto y qué no se puede hacer. Sin esto, cada proveedor lo aplicará a su manera." },
        ],
      },
      {
        h2: "Los archivos que tienes que exigir",
        parrafo:
          "Aquí es donde se nota si un logo está terminado o solo entregado. Si te dan una sola imagen y nada más, tendrás que pagar dos veces la primera vez que necesites un banner grande o un bordado.",
        tabla: {
          cabeceras: ["Formato", "Para qué sirve", "¿Imprescindible?"],
          filas: [
            ["SVG / AI / EPS", "Vectorial: escala a cualquier tamaño sin perder nitidez. Es el original", "Sí, es el archivo maestro"],
            ["PDF vectorial", "Lo que pide cualquier imprenta", "Sí"],
            ["PNG con fondo transparente", "Web, presentaciones, documentos", "Sí, en varios tamaños"],
            ["JPG", "Usos rápidos donde no hace falta transparencia", "Opcional"],
            ["Versión en negativo", "Para fondos oscuros o fotos", "Sí"],
            ["Ícono cuadrado", "Perfiles, favicon, apps", "Sí"],
          ],
          nota: "La diferencia clave es vectorial contra mapa de bits: el vectorial se agranda sin pixelarse, el mapa de bits no. Sin el vectorial no tienes el original, tienes una foto de él.",
        },
        nota: {
          tipo: "aviso",
          titulo: "Pregunta esto antes de pagar",
          texto: "¿Me entregan el archivo vectorial editable y los derechos de uso por escrito? Si la respuesta es que solo entregan imágenes, o que el vectorial se paga aparte, estás comprando una foto de tu logo y no tu logo. Es el problema más común con los paquetes muy baratos.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto tiempo toma crear un logo?",
        a: "La parte de dibujar es la más corta. Lo que marca el plazo es decidir qué debe transmitir y a quién, y las rondas de revisión. Un proceso ordenado con el brief claro desde el principio avanza mucho más rápido que uno que empieza mostrando propuestas.",
      },
      {
        q: "¿Qué archivos me deben entregar?",
        a: "Como mínimo el vectorial editable —SVG, AI o EPS—, un PDF vectorial para imprenta, PNG con fondo transparente en varios tamaños, la versión para fondo oscuro y el ícono cuadrado. Si solo te dan imágenes, no tienes el original.",
      },
      {
        q: "¿Cuántas propuestas es normal recibir?",
        a: "Pocas y bien argumentadas. Veinte opciones suele significar que nadie decidió nada y traslada la decisión a tu gusto personal. Dos o tres rumbos, cada uno con su razón de ser, permiten elegir con criterio.",
      },
      {
        q: "¿Mi logo tiene que decir a qué me dedico?",
        a: "No necesariamente, y la mayoría de marcas grandes no lo hace. Lo literal ayuda al principio, cuando nadie te conoce, pero encierra al negocio si algún día amplías lo que vendes. Es una decisión estratégica.",
      },
      {
        q: "¿Cada cuánto se debe cambiar un logo?",
        a: "Idealmente casi nunca. Un logo bien resuelto aguanta años y solo pide ajustes menores. Cambiarlo con frecuencia destruye el reconocimiento que tanto cuesta construir; si te dan ganas de cambiarlo cada temporada, el problema suele estar en el posicionamiento, no en el dibujo.",
      },
    ],
    cierre: "En Suggestion el logo se entrega con su concepto, su paleta, sus tipografías y un manual básico: es el plan Inicial de branding, S/1,800, pago único más IGV.",
    moneyPage: { label: "Ver planes y precios de branding", href: "/servicios/branding" },
    relacionados: ["crear-logo-con-ia", "mejores-ia-para-crear-logos", "cuanto-cuesta-registrar-una-marca-en-indecopi"],
  },
  {
    slug: "crear-logo-con-ia",
    categoria: "marca",
    title: "Crear un Logo con IA: Paso a Paso y Prompts | Suggestion",
    description: "Cómo crear un logo con IA en ChatGPT, Gemini o Canva: el brief, prompts de ejemplo, cómo pasarlo a vector y qué dijo INDECOPI sobre registrarlo.",
    h1: "Cómo crear un logo con IA, paso a paso",
    excerpt: "La IA crea logos en segundos y, bien usada, ahorra semanas de exploración. Este es el paso a paso para hacerlo con ChatGPT, Gemini o Canva, con prompts de ejemplo, y las dos cosas que casi nadie cuenta: el formato y el registro.",
    enCorto: [
      "Antes de abrir la IA, define en tres líneas qué debe transmitir el logo, a quién le hablas y si quieres símbolo o solo tipografía.",
      "Pide en blanco y negro, fondo blanco y estilo plano; genera varias rondas cambiando una cosa a la vez y quédate con dos o tres rumbos.",
      "La IA entrega PNG: para imprimir hay que pasarlo a vector. Y en Perú el INDECOPI rechazó en 2024 registrar por derecho de autor obras hechas solo con IA; registrar la marca es otro trámite.",
    ],
    imagen: { src: "/assets/blog/hero-crear-logo-con-ia.webp", alt: "Prompt para crear un logo con IA y cuatro variantes del logo de una panadería de ejemplo, del PNG de la IA al vector para imprimir", w: 1200, h: 750 },
    date: "2026-01-21",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Antes de abrir la IA: tu brief en tres líneas",
        parrafo: "La IA dibuja lo que le describes, y si la descripción es vaga, el resultado también. Antes de escribir el primer prompt, responde esto en una hoja: te va a servir para pedir y, sobre todo, para elegir.",
        bullets: [
          {
            titulo: "Qué tiene que transmitir",
            texto: "tres adjetivos, no diez. Por ejemplo: «cercano, artesanal, confiable».",
          },
          { titulo: "A quién le hablas", texto: "el cliente al que quieres atraer, no «a todos»." },
          {
            titulo: "Con quién te comparan",
            texto: "mira los logos de tu competencia para saber qué está ocupado y no repetirlo.",
          },
          {
            titulo: "Símbolo o solo tipografía",
            texto: "un ícono acompañado del nombre, o solo el nombre bien escrito.",
          },
          {
            titulo: "Dónde se va a usar",
            texto: "fachada, empaque, bordado, perfil de redes. Si va a ir pequeño, tiene que ser simple.",
          },
        ],
      },
      {
        h2: "El paso a paso, de la idea al archivo final",
        parrafo: "Sirve con cualquiera de las herramientas de uso general. El orden importa más que la herramienta: casi todos los logos de IA que no funcionan se saltaron el paso cinco.",
        pasos: [
          {
            titulo: "Escribe el prompt con tu brief",
            texto: "rubro, nombre, sensación y estilo, en una sola instrucción clara. Más abajo tienes ejemplos para copiar y adaptar.",
          },
          {
            titulo: "Pide blanco y negro, fondo blanco y estilo plano",
            texto: "sin degradados ni sombras. Trabajar sin color obliga a que la forma se sostenga sola, y es lo que después se puede pasar a vector.",
          },
          {
            titulo: "Genera varias rondas y cambia una cosa a la vez",
            texto: "si te gusta el ícono pero no la letra, pide solo ese cambio. Cambiar todo a la vez te hace perder lo que sí funcionaba.",
          },
          {
            titulo: "Quédate con dos o tres rumbos",
            texto: "lo que sale de esta etapa es una dirección visual. Compárala con tu brief, no con tu gusto del día.",
          },
          {
            titulo: "Pásalo a vector",
            texto: "si el trazo es simple, un vectorizador automático puede bastar con retoques; si no, hay que redibujarlo tomando la imagen como referencia. Sin vector no hay logo para imprimir.",
          },
          {
            titulo: "Prueba en tamaño real",
            texto: "a 16 píxeles, como ícono; en una sola tinta, como sello; y sobre fondo oscuro. Si falla en alguno, simplifica.",
          },
          {
            titulo: "Busca por imagen y registra la marca",
            texto: "una búsqueda inversa por imagen descarta parecidos con logos existentes, y el registro de marca ante el INDECOPI protege el uso comercial en tu categoría.",
          },
        ],
      },
      {
        h2: "Prompts de ejemplo para crear un logo con IA",
        parrafo: "Cámbiale el rubro, el nombre y los adjetivos, y mantén la estructura: qué es, cómo se llama, qué debe transmitir y las restricciones de estilo. Los ejemplos usan una panadería inventada.",
        tabla: {
          cabeceras: ["Qué quieres", "Prompt de ejemplo"],
          filas: [
            [
              "Un ícono simple",
              "Logo minimalista para una panadería artesanal llamada «Trigal»: un ícono plano de una espiga de trigo, en negro sobre fondo blanco, sin degradados ni sombras, que se entienda en tamaño pequeño.",
            ],
            [
              "Solo el nombre",
              "Logotipo tipográfico para «Trigal», panadería artesanal: letras sans serif gruesas y cálidas, en negro sobre fondo blanco, sin ícono, estilo plano.",
            ],
            [
              "Ícono y nombre juntos",
              "Logo para «Trigal», panadería artesanal: ícono de una espiga a la izquierda y el nombre a la derecha en letras sans serif, en negro sobre fondo blanco, estilo plano y simple.",
            ],
            [
              "Variantes de una idea",
              "Dame cuatro variantes del mismo logo cambiando solo la forma del ícono. Mantén la tipografía y el blanco y negro.",
            ],
            [
              "Corregir un detalle",
              "Usa el mismo logo, pero con trazos más gruesos y sin el círculo de fondo.",
            ],
          ],
          nota: "Si el nombre sale con letras deformadas, pide solo el ícono y pon el nombre después con una tipografía real, o usa una herramienta que maneje mejor el texto.",
        },
      },
      {
        h2: "ChatGPT, Gemini o Canva: cuál usar para qué",
        parrafo: "ChatGPT y Gemini generan desde la conversación, así que son cómodas para explorar y corregir sobre la marcha; las dos entregan PNG. Canva parte de plantillas y te deja ajustar texto, colores y tipografía a mano, aunque el SVG y el fondo transparente están en Canva Pro. Si necesitas el vector desde el principio, hay herramientas que lo generan directamente: las comparamos en la guía de las mejores IA para crear logos.",
        enlaces: [
          {
            label: "Las mejores IA para crear logos en 2027",
            href: "/blog/ia-automatizacion/mejores-ia-para-crear-logos",
          },
        ],
      },
      {
        h2: "El problema del formato que descubres tarde",
        parrafo:
          "Hay un detalle técnico que arruina más proyectos que el debate legal, y aparece el día que necesitas imprimir. Los generadores de imagen con IA entregan mapas de bits —PNG o JPG—, es decir, una rejilla de píxeles. Un logo necesita ser vectorial: una descripción matemática de las formas que se puede agrandar a cualquier tamaño sin perder nitidez. Cuando llevas un PNG a una imprenta para una gigantografía, el resultado sale borroso, y no hay ajuste que lo salve. Convertirlo a vector después significa redibujarlo, y a menudo cuesta más que haberlo diseñado bien desde el principio.",
        tabla: {
          cabeceras: ["", "Lo que entrega la IA", "Lo que necesita un logo"],
          filas: [
            ["Tipo de archivo", "Mapa de bits (PNG, JPG)", "Vectorial (SVG, AI, EPS)"],
            ["Al agrandarlo", "Se pixela", "Nítido a cualquier tamaño"],
            ["Para imprenta y gigantografía", "No sirve", "Es lo que piden"],
            ["Editar un color o una forma", "Prácticamente no se puede", "Se edita en minutos"],
            ["Versiones y variantes", "Hay que generar de nuevo y no coinciden", "Se derivan del original"],
          ],
        },
      },
      {
        h2: "Lo que dijo INDECOPI sobre las obras hechas con IA",
        parrafo:
          "Esta es la parte que casi nadie menciona y que en Perú ya tiene criterio establecido. En septiembre de 2024, la Dirección de Derecho de Autor del INDECOPI emitió dos resoluciones rechazando el registro de obras puramente generadas por inteligencia artificial. El razonamiento: la autoría exige una persona natural y una originalidad humana significativa, y escribir un prompt no alcanza para ser autor. La puerta no está cerrada del todo —una obra con intervención creativa humana significativa sí puede registrarse—, pero cada caso se evalúa por separado.",
        dato: {
          cifra: "2",
          texto: "resoluciones del INDECOPI, en septiembre de 2024, rechazando el registro por derecho de autor de obras puramente generadas por IA. El criterio: un prompt simple no constituye autoría.",
          fuente: "Dirección de Derecho de Autor del INDECOPI",
        },
        nota: {
          tipo: "aviso",
          titulo: "Derecho de autor y marca no son lo mismo",
          texto: "Que una obra no se pueda registrar por derecho de autor no significa que el logo no se pueda registrar como MARCA, que es otro trámite, con otros requisitos —lo que se evalúa ahí es que sea distintivo— y una vigencia de 10 años renovables. Son dos protecciones distintas y conviene no confundirlas. Esto es información general, no asesoría legal: para un caso concreto, sobre todo si es híbrido humano-IA, consulta a un especialista en propiedad intelectual.",
        },
      },
      {
        h2: "Dónde se queda corta la IA",
        parrafo: "Nada de lo anterior significa que no sirva: significa que sirve para una parte del trabajo. Estos son los límites que conviene tener claros antes de poner el logo en una fachada.",
        bullets: [
          {
            titulo: "No entiende tu estrategia",
            texto: "no sabe a quién le vendes ni por qué te eligen. Diseña sobre estética, no sobre posicionamiento.",
          },
          {
            titulo: "Repite estilos",
            texto: "genera lo que ya vio mil veces, y terminas pareciéndote a tu competencia.",
          },
          {
            titulo: "No entrega un sistema",
            texto: "versiones, tipografías, colores y reglas de uso siguen siendo trabajo humano.",
          },
          {
            titulo: "Un logo genérico es difícil de proteger",
            texto: "para registrar una marca, lo que se evalúa es que sea distintiva.",
          },
          {
            titulo: "Cuándo no usarla como entrega final",
            texto: "cuando el logo va a ser la cara de un negocio que quiere durar y diferenciarse.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿Cómo se crea un logo con IA?",
        a: "Define en tres líneas qué debe transmitir y a quién le hablas, pídelo a la IA en blanco y negro, fondo blanco y estilo plano, genera varias rondas cambiando una cosa a la vez y quédate con dos o tres rumbos. Después hay que pasarlo a vector y probarlo en tamaño real antes de usarlo.",
      },
      {
        q: "¿Qué prompt uso para crear un logo con IA?",
        a: "Uno que diga qué es el negocio, cómo se llama, qué debe transmitir y las restricciones de estilo. Por ejemplo: «logo minimalista para una panadería artesanal llamada Trigal, ícono plano de una espiga, en negro sobre fondo blanco, sin degradados ni sombras». Los adjetivos sueltos, como «moderno» o «bonito», dan resultados genéricos.",
      },
      {
        q: "¿Se puede crear un logo con IA gratis?",
        a: "Para explorar, sí: ChatGPT, Gemini y Canva tienen planes gratis con límites. Lo que suele costar es el archivo final: el vector y, en algunas herramientas, el permiso de uso comercial.",
      },
      {
        q: "¿Puedo registrar en Perú un logo hecho con IA?",
        a: "Hay que separar dos cosas. Por derecho de autor, el INDECOPI rechazó en 2024 registrar obras puramente generadas por IA: exige una persona natural y originalidad humana significativa, y un prompt simple no basta. Como marca, en cambio, el trámite es otro y lo que se evalúa es que sea distintiva. Es información general: para tu caso concreto consulta a un especialista en propiedad intelectual.",
      },
      {
        q: "¿Por qué mi logo hecho con IA sale borroso al imprimirlo?",
        a: "Porque la IA entrega mapas de bits —PNG o JPG—, que son rejillas de píxeles, y un logo necesita ser vectorial para escalar sin perder nitidez. Al agrandarlo para una gigantografía, los píxeles se estiran. No hay ajuste que lo arregle: hay que redibujarlo en vectorial.",
      },
      {
        q: "¿Se puede convertir un logo de IA a vector?",
        a: "Existen vectorizadores automáticos y funcionan razonablemente con trazos simples. Con dibujos complejos, degradados o texturas el resultado queda sucio y con cientos de puntos imposibles de editar. En la práctica, lo que se hace es redibujarlo tomando el archivo de IA como referencia.",
      },
    ],
    cierre: "En Suggestion usamos la IA para explorar rumbos y un diseñador cierra el logo, con sus archivos vectoriales y su manual básico. Es el plan Inicial de branding: S/1,800, pago único más IGV.",
    moneyPage: { label: "Ver planes y precios de branding", href: "/servicios/branding" },
    relacionados: ["mejores-ia-para-crear-logos", "como-crear-un-logo", "cuanto-cuesta-un-logotipo-en-peru"],
  },
  {
    slug: "que-es-rebranding",
    categoria: "marca",
    title: "Qué es un Rebranding y Cuándo Conviene | Suggestion",
    description:
      "Qué es un rebranding, cuándo conviene y cuándo NO, la diferencia entre refresh y cambio total, y cómo hacerlo sin perder el posicionamiento que ya tienes.",
    h1: "Qué es un rebranding y cuándo tu marca lo necesita",
    excerpt:
      "Rebranding no es “cambiar el logo porque ya aburre”. Es realinear tu marca con lo que tu negocio es hoy y con el cliente que quieres. Hecho por moda, es un gasto. Hecho por estrategia, recupera ventas.",
    enCorto: [
      "Un rebranding es renovar la identidad de una marca: puede tocar el nombre, el logo, la identidad visual, el mensaje y el posicionamiento. Puede ser un refresh, que actualiza lo visual y conserva la esencia, o un cambio total.",
      "Conviene cuando la marca ya no representa lo que el negocio hace hoy, no conecta con el cliente que quieres o cambió tu modelo de negocio. No porque a ti ya te aburre.",
      "Cuanto más te conocen tus clientes, más caro sale romper con lo anterior. Si cambia el dominio, cada URL antigua necesita su redirección para no perder posicionamiento.",
    ],
    imagen: { src: "/assets/blog/hero-que-es-rebranding.webp", alt: "Diferencia entre un refresh, que actualiza el logo y conserva el nombre, y un rebranding total, que cambia el nombre y la identidad", w: 1200, h: 750 },
    date: "2026-01-28",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué es un rebranding",
        parrafo:
          "Es el proceso de renovar la identidad de una marca: puede tocar el nombre, el logo, la identidad visual, el mensaje y hasta el posicionamiento. Hay dos niveles: rebranding parcial (refresh), donde actualizas lo visual manteniendo la esencia; y rebranding total, donde rediseñas la marca de raíz por un cambio de fondo en el negocio.",
      },
      {
        h2: "6 señales de que tu marca lo necesita",
        bullets: [
          { texto: "Tu marca se ve desactualizada frente a la competencia." },
          { texto: "Ya no representa lo que tu negocio hace hoy." },
          { texto: "No conectas con el cliente que quieres atraer." },
          { texto: "Tu identidad es inconsistente (cada pieza se ve distinta)." },
          { texto: "Cambió tu modelo de negocio, público o propuesta." },
          { texto: "Te confunden con un competidor." },
        ],
      },
      {
        h2: "Qué NO es un rebranding",
        parrafo:
          "No es solo un logo nuevo. Si cambias la cara pero no la estrategia detrás, en seis meses estás igual. El rebranding empieza en el posicionamiento.",
      },
      {
        h2: "Refresh o cambio total: no cuestan lo mismo",
        parrafo:
          "La decisión más cara del proceso se toma al principio y casi siempre por intuición. Un refresh actualiza lo visual manteniendo el reconocimiento; un cambio total rompe con lo anterior. La regla práctica: cuanto más te conozcan tus clientes, más caro sale romper. Si llevas años en el mercado, tirar el reconocimiento acumulado tiene que estar justificado por un cambio real en el negocio, no por cansancio interno con el logo.",
        tabla: {
          cabeceras: ["", "Refresh", "Rebranding total"],
          filas: [
            ["Qué cambia", "Colores, tipografía, aplicaciones", "Nombre, posicionamiento, identidad completa"],
            ["Qué conserva", "El reconocimiento acumulado", "Poco o nada"],
            ["Cuándo tiene sentido", "La marca envejeció, pero sigue siendo la correcta", "El negocio ya no es el mismo"],
            ["Riesgo principal", "Quedarse corto y tener que repetirlo", "Que el cliente no te reconozca"],
            ["Esfuerzo de comunicación", "Bajo: se puede hacer sin anunciarlo", "Alto: hay que explicarlo y sostenerlo meses"],
          ],
        },
      },
      {
        h2: "Cómo hacerlo sin perder lo que ya tienes",
        parrafo:
          "Un rebranding mal ejecutado destruye en un fin de semana posicionamiento que costó años. Lo que se rompe no es el diseño: son las conexiones —enlaces, fichas, reseñas, recuerdo del cliente—. Estos pasos evitan la mayor parte del daño y ninguno es caro; lo caro es descubrirlos después.",
        pasos: [
          { titulo: "Inventaría dónde apareces", texto: "web, perfil de empresa, redes, directorios, facturas, rotulación, vehículos, uniformes. La lista siempre es más larga de lo que uno cree y es la base del calendario." },
          { titulo: "Si cambia el dominio, redirige todo", texto: "cada URL antigua necesita un redirect 301 a su equivalente. Sin eso, el posicionamiento y los enlaces que apuntaban a ti se pierden, y ese es el daño más difícil de revertir." },
          { titulo: "Actualiza el perfil de empresa antes que las redes", texto: "es donde la gente comprueba que sigues existiendo. Cambiar el nombre ahí sin avisar genera más confusión que en cualquier otro sitio." },
          { titulo: "Convive un tiempo con las dos identidades", texto: "un «antes conocidos como…» durante unos meses cuesta poco y evita que un cliente de años crea que cerraste." },
          { titulo: "Cambia lo físico por lotes, no de golpe", texto: "rotulación, packaging y uniformes se renuevan según se agotan o según prioridad de visibilidad. Hacerlo todo a la vez multiplica el costo sin multiplicar el efecto." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "El error que más caro sale",
          texto: "Cambiar el dominio o las URLs sin redirecciones. Google trata las direcciones nuevas como un sitio nuevo, sin el historial del anterior: puedes perder de golpe años de posicionamiento y tardar meses en recuperarlo. Es reversible solo si actúas rápido, y evitable por completo si lo planificas antes.",
        },
      },
      {
        h2: "Cuándo NO hacerlo",
        parrafo:
          "Casi tan importante como saber cuándo toca es reconocer cuándo un rebranding es una distracción cara. En estos cuatro casos el problema está en otro sitio y cambiar la identidad solo lo tapa unos meses.",
        bullets: [
          { titulo: "Porque a ti ya te aburre", texto: "tú ves tu marca cien veces al día; tu cliente, unas pocas al año. El cansancio interno llega mucho antes que el desgaste real." },
          { titulo: "Para tapar un problema de producto o servicio", texto: "si la gente se queja de los plazos o de la atención, una identidad nueva solo consigue que la queja se vea más moderna." },
          { titulo: "Porque un competidor cambió", texto: "reaccionar a la marca ajena es la forma más rápida de parecerse a ella." },
          { titulo: "Sin presupuesto para sostener el cambio", texto: "un rebranding a medias —logo nuevo en la web, el viejo en la fachada y en las facturas— comunica desorden, que es peor que verse anticuado." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Cada cuánto se hace un rebranding?",
        a: "No hay calendario. Se hace cuando el negocio cambió o cuando la marca dejó de conectar con el cliente al que quieres llegar, no por antigüedad. Muchas marcas fuertes llevan décadas con ajustes menores y ningún cambio de fondo.",
      },
      {
        q: "¿Un rebranding afecta mi posicionamiento en Google?",
        a: "Si cambias el dominio o las URLs, mucho, y por eso las redirecciones 301 no son opcionales. Si solo cambias lo visual y el nombre se mantiene, el impacto es mínimo. La parte técnica es la que hay que planificar antes de anunciar nada.",
      },
      {
        q: "¿Puedo cambiar solo el logo?",
        a: "Puedes, y a veces es lo correcto: si el posicionamiento sigue siendo válido y solo la ejecución envejeció, un refresh visual resuelve. Pero si lo que falla es qué representas, el logo nuevo no va a arreglarlo.",
      },
      {
        q: "¿Cómo les explico el cambio a mis clientes?",
        a: "Contando el porqué, no el resultado. A nadie le interesa que estrenaste tipografía; sí le interesa saber que ampliaste servicios o cambiaste de enfoque. El cambio visual es solo la consecuencia.",
      },
      {
        q: "¿Cuánto dura la transición?",
        a: "Lo digital cambia en días; lo físico y el recuerdo del cliente, meses. Conviene planificar una convivencia de varios meses entre la identidad antigua y la nueva, sobre todo si tu marca tiene años de reconocimiento local.",
      },
    ],
    cierre: "¿Tu marca ya no te representa? En Suggestion el rebranding empieza por revisar qué conviene conservar antes de cambiar nada. Los planes de branding cuestan S/1,800, S/3,500 y S/6,500, pago único más IGV. Si quieres contarnos tu caso primero, la consultoría cero es una reunión de 30 minutos, gratis, para ver tu caso.",
    moneyPage: { label: "Ver planes y precios de branding", href: "/servicios/branding" },
    relacionados: ["posicionamiento-de-marca", "como-crear-un-logo", "cuanto-cuesta-registrar-una-marca-en-indecopi"],
  },
  {
    slug: "que-es-el-marketing-digital",
    categoria: "performance",
    title: "Qué es el Marketing Digital y Cómo Funciona | Suggestion",
    description:
      "Qué es el marketing digital, cómo funciona y qué canales lo componen. Guía 2027 para que dejes de medir likes y empieces a medir ventas.",
    h1: "Qué es el marketing digital y cómo funciona",
    excerpt:
      "El marketing digital es usar canales digitales —buscador, redes, web, WhatsApp, correo— para atraer clientes, convertirlos y fidelizarlos. Suena simple, pero la mayoría lo hace mal por una razón: mide likes en vez de ventas. Aquí va lo que cuesta empezar en Perú y lo que puedes esperar.",
    enCorto: [
      "El marketing digital es usar canales digitales (buscador, redes, web, WhatsApp, correo) para que la persona correcta te encuentre, te deje un dato y termine comprando.",
      "Funciona en tres etapas: atraer, convertir y fidelizar. Si una falla, se cae la cadena entera.",
      "Se mide en leads, citas, cierres y costo por lead. Los primeros leads pueden llegar en la primera semana de pauta; saber si el canal es rentable toma unos 90 días, y el SEO, de 6 a 12 meses.",
    ],
    imagen: { src: "/assets/blog/hero-que-es-el-marketing-digital.webp", alt: "Las tres etapas del marketing digital, atraer, convertir y fidelizar, con sus canales y las métricas con que se mide", w: 1200, h: 750 },
    date: "2026-02-04",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "¿Qué es el marketing digital, en una frase?",
        parrafo:
          "El marketing digital es usar canales digitales —buscador, redes, web, WhatsApp, correo— para que la persona correcta te encuentre, te deje un dato y termine comprando. Es el trabajo comercial de siempre, hecho donde tu cliente ya pasa el día. La diferencia con un volante o un panel es que aquí cada paso deja rastro: sabes cuántos vieron el anuncio, cuántos escribieron y cuántos compraron. Ese rastro lo vuelve útil, y también incómodo para quien vende humo.",
      },
      {
        h2: "Qué NO es marketing digital (aunque te lo vendan así)",
        parrafo:
          "Postear tres veces por semana no es una estrategia. Es producción de contenido, una parte del trabajo.",
        bullets: [
          { titulo: "No es solo redes", texto: "Instagram y TikTok son un canal más. Si toda tu venta depende de un algoritmo ajeno, corres un riesgo." },
          { titulo: "No es suerte", texto: "Una campaña que funciona se puede explicar: a quién le habló y qué le ofreció." },
          { titulo: "No arregla un mal producto", texto: "La pauta acelera lo que ya funciona. Si tu precio o tu atención fallan, solo logra que más gente se entere." },
        ],
      },
      {
        h2: "Cómo funciona: atraer, convertir, fidelizar",
        parrafo:
          "Todo lo que vende en digital sigue tres etapas. Cuando una falla, se cae la cadena entera: por eso no sirve tener muchos seguidores si nadie agenda, ni buenos vendedores si no les llega nadie. Antes de invertir más, revisa cuál de las tres está rota. Casi siempre es la segunda.",
        bullets: [
          { titulo: "Atraer", texto: "que la persona correcta te descubra (pauta, buscador, contenido, redes)." },
          { titulo: "Convertir", texto: "que esa visita se vuelva contacto o venta (landing o página de aterrizaje, oferta, seguimiento)." },
          { titulo: "Fidelizar", texto: "que vuelva a comprar y te recomiende (correo, base de clientes, comunidad)." },
        ],
      },
      {
        h2: "¿Para qué sirve cada canal?",
        parrafo:
          "Cada canal hace un trabajo distinto. Tratarlos a todos igual es el error más caro.",
        bullets: [
          { titulo: "Buscador: SEO y Google Ads", texto: "el SEO te posiciona sin pagar por clic; Google Ads compra el lugar. Ambos capturan a quien ya busca lo que vendes." },
          { titulo: "Redes y pauta en Meta", texto: "despiertan interés en quien no te buscaba. Llenan el embudo (el recorrido desde que te descubre hasta que compra)." },
          { titulo: "WhatsApp", texto: "en Perú es donde se cierra. Un lead (contacto interesado) que escribe y no recibe respuesta en minutos se enfría." },
          { titulo: "Correo", texto: "el canal más barato para la segunda venta y para recuperar cotizaciones a medias." },
          { titulo: "Tu web", texto: "la única propiedad que sí controlas. El resto es alquilado." },
        ],
      },
      {
        h2: "Contenido o publicidad pagada: ¿por dónde empiezo?",
        parrafo:
          "No compiten, se turnan. El contenido —artículos, videos, fichas de producto— acumula: lo que publicas hoy puede seguir trayendo gente en un año, pero tarda meses en despegar. La pauta se enciende y se apaga: el día que dejas de pagar, deja de llegar. Si necesitas ventas este mes, empieza por pauta. Si además quieres dejar de depender de ella, construye contenido en paralelo desde el primer día.",
      },
      {
        h2: "¿Cómo se mide el marketing digital?",
        parrafo:
          "Los números que deciden si sigues invirtiendo se leen en cadena. Si no puedes seguir un contacto desde el anuncio hasta la boleta, estás adivinando.",
        bullets: [
          { titulo: "Leads", texto: "contactos con nombre y teléfono, no visitas." },
          { titulo: "Citas o visitas", texto: "cuántos de esos leads llegaron a la sala, al local o a la llamada." },
          { titulo: "Cierres", texto: "cuántos compraron. Es el único número que va al banco." },
          { titulo: "CPL y retorno", texto: "el CPL es lo que costó cada contacto; el retorno, cuántos soles vendiste por cada sol invertido." },
        ],
      },
      {
        h2: "¿Cuánto cuesta empezar en Perú?",
        parrafo:
          "Son dos bolsillos distintos y conviene no mezclarlos: lo que le pagas a quien ejecuta el trabajo y lo que le pagas a la plataforma. Lo segundo es la pauta, y se va completo en anuncios. La cifra correcta no sale de una tabla: sale de tu margen por venta y de cuántos clientes nuevos puedes atender sin que se te caiga la calidad. Empieza por ahí y calcula hacia atrás. Lo que le pagas a quien ejecuta tiene precio publicado: los planes de marketing digital de Suggestion cuestan S/1,500, S/2,500 y S/4,500 al mes más IGV, y la pauta va aparte. Como referencia de lo que rinde una inversión modesta bien dirigida: una marca de consumo cerró 15 contratos con S/2,500 de pauta (S/167 por contrato), y en dos eventos de un concesionario se vendieron 8 autos (3 el 22 de mayo y 5 el 25 de junio de 2026). No es promesa —cada mercado es distinto—, pero sirve para dimensionar.",
      },
      {
        h2: "Qué esperar en los primeros 90 días",
        parrafo:
          "Asumiendo que tu producto y tu atención ya funcionan, esto es lo razonable. El posicionamiento en buscadores va en otra escala: de 6 a 12 meses.",
        sub: [
          { h3: "Mes 1: puesta en marcha", texto: "Se instala la medición, se arma la oferta y salen las primeras campañas. Llegan leads, pero caros: la plataforma recién aprende a quién mostrarte." },
          { h3: "Mes 2: ajuste", texto: "Ya sabes qué anuncio y qué público responden. Se corta lo que no rinde y se concentra el presupuesto: el CPL baja y aparecen los primeros cierres." },
          { h3: "Mes 3: lectura real", texto: "Recién aquí hay datos para saber si el canal te funciona. Con tres meses decides con criterio; con tres semanas, no." },
        ],
      },
      {
        h2: "Los errores que más plata le cuestan a una pyme",
        bullets: [
          { titulo: "Mandar el tráfico al perfil de Instagram", texto: "sin un lugar donde dejar el dato, pagas por visitas que se evaporan." },
          { titulo: "Responder tarde", texto: "buena parte del resultado se decide en la velocidad de respuesta." },
          { titulo: "Cambiar de rumbo cada dos semanas", texto: "apagar una campaña a los 10 días es pagar el aprendizaje y no cobrarlo." },
          { titulo: "No medir el cierre", texto: "sin saber cuántos leads compraron, optimizas por el lead más barato, que casi nunca es el mejor." },
          { titulo: "Competir solo por precio", texto: "si tu único argumento es el descuento, atraes a quien se irá con el siguiente." },
        ],
      },
      {
        h2: "¿Lo haces tú o contratas una agencia?",
        parrafo:
          "Hacerlo tú tiene sentido si tienes tiempo real —no “los ratos libres”—, ticket bajo y un solo canal. Tu primer mes de pauta será el curso pagado. Contratar tiene sentido cuando equivocarte cuesta más que el honorario: tickets altos, varios canales o un equipo comercial esperando leads que no llegan. Lo que pagas es criterio para decidir dónde no gastar. Si alguien te promete el primer puesto en Google o retorno garantizado, ya sabes qué te está vendiendo.",
      },
    ],
    faq: [
      {
        q: "¿Qué es el marketing digital en palabras simples?",
        a: "Es vender por internet de forma ordenada: que te encuentren en el buscador o en redes, que te dejen un dato y que alguien haga seguimiento hasta la venta. Lo digital es el canal; el objetivo comercial es el de siempre.",
      },
      {
        q: "¿Cuáles son los tipos de marketing digital?",
        a: "Posicionamiento en buscadores (SEO), publicidad pagada en Google y Meta, redes sociales, contenidos, correo y WhatsApp. Casi ningún negocio necesita todos: se eligen dos o tres según dónde está tu cliente y cuánto cuesta tu producto.",
      },
      {
        q: "¿Sirve para un negocio pequeño?",
        a: "Sí. Con presupuestos moderados hemos medido resultados concretos en consumo, inmobiliaria, hotelería y autos: contratos, lotes, reservas y autos vendidos, cada caso con su período. Lo que no perdona es la falta de seguimiento: si nadie contesta el WhatsApp, no hay campaña que lo salve.",
      },
      {
        q: "¿En cuánto tiempo veo resultados?",
        a: "Los primeros leads pueden llegar en la primera semana de pauta. Saber si el canal es rentable toma unos 90 días: hay que ver cuántos de esos contactos cerraron. El SEO es más lento, de 6 a 12 meses.",
      },
      {
        q: "¿Necesito página web o me basta con redes?",
        a: "Puedes empezar con redes, pero vas a tocar techo. Sin página propia no mides bien, no apareces en el buscador y dependes de una cuenta ajena. Una landing simple resuelve lo básico.",
      },
      {
        q: "¿Cuál es la diferencia entre marketing digital y publicidad digital?",
        a: "La publicidad digital es una parte del todo: el tramo que se paga por aparecer. El marketing digital suma la estrategia, el contenido, la web, la medición y el seguimiento posventa.",
      },
    ],
    cierre: "Ya sabes qué es el marketing digital; falta saber qué aplica en tu caso. Para eso está la consultoría cero: una reunión de 30 minutos, gratis, en la que revisamos tus números y te decimos qué canal te conviene primero —y qué todavía no vale la pena pagar.",
    moneyPage: { label: "Ver planes y precios de marketing digital", href: "/servicios/marketing-digital" },
    relacionados: ["cuanto-cuesta-publicidad-en-facebook-e-instagram-en-peru", "que-es-un-embudo-de-ventas", "que-es-un-lead"],
  },
  {
    slug: "cuanto-invertir-en-ads-peru",
    categoria: "performance",
    title: "Cuánto Invertir en Google y Meta Ads en Perú | Suggestion",
    description:
      "Cómo calcular tu presupuesto de Google Ads y Meta Ads en Perú a partir de tu meta de ventas, no de una cifra mágica: el método, la tabla y los errores.",
    h1: "¿Cuánto invertir en Google Ads y Meta Ads en Perú?",
    excerpt:
      "La respuesta es «depende», y aquí está de qué. Un número dado sin conocer tu negocio no te sirve. Esto es lo que sí determina tu presupuesto.",
    enCorto: [
      "No hay una cifra que sirva para todos: el presupuesto se calcula al revés, desde tu meta de ventas.",
      "La cuenta es ventas que quieres, entre tu tasa de cierre, por tu costo por lead. Con 10 ventas al mes, 1 cierre de cada 5 leads y S/15 por lead, la pauta base es S/750.",
      "Meta necesita unos 50 eventos de optimización por semana en cada conjunto de anuncios para salir de la fase de aprendizaje. Si tu presupuesto no llega, optimiza por un evento más frecuente.",
      "En Perú el costo por lead va de S/3 a S/40 según el rubro (rangos de mercado de octubre de 2026, sin la gestión).",
      "La gestión se paga aparte de la inversión en anuncios: en Suggestion cuesta S/800, S/1,500 o S/3,000 al mes más IGV, según las plataformas.",
    ],
    imagen: { src: "/assets/blog/hero-cuanto-invertir-en-ads-peru.webp", alt: "Cálculo del presupuesto de publicidad desde la meta: 10 ventas, 20 % de cierre, 50 leads a S/15 cada uno, S/750 de pauta al mes", w: 1200, h: 750 },
    date: "2026-02-11",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "El presupuesto no se adivina, se calcula al revés",
        parrafo:
          "Empieza por la meta, no por el monto. Si quieres 10 ventas al mes y cierras 1 de cada 5 leads, necesitas 50 leads. Si tu costo por lead histórico es S/15, tu pauta base es S/750. Sin ese dato, todo es tirar plata y rezar.",
      },
      {
        h2: "Qué define cuánto invertir",
        bullets: [
          { titulo: "Tu objetivo", texto: "¿reconocimiento, leads o ventas directas? Cada uno cuesta distinto." },
          { titulo: "Tu sector y competencia", texto: "un rubro muy competido sube el costo por clic." },
          { titulo: "Tu precio de venta", texto: "un producto de S/50 no soporta el mismo costo por lead que un auto o un tratamiento dental." },
          { titulo: "Tu embudo", texto: "si tu landing y tu seguimiento convierten bien, cada sol rinde más." },
        ],
      },
      {
        h2: "Google Ads vs Meta Ads: ¿en cuál invertir?",
        parrafo:
          "Google Ads captura demanda existente (gente que ya busca lo que vendes): ideal para servicios e intención alta. Meta Ads genera demanda (interrumpe con una oferta atractiva): ideal para productos y captación masiva. La mayoría de negocios necesita ambos, en proporciones según su caso.",
      },
      {
        h2: "La métrica que importa: cuánto te cuesta cada venta",
        parrafo:
          "No preguntes «¿cuánto gasto?» sino «¿cuánto me cuesta cada venta y cuánto me deja?». Dos referencias medidas, de rubros distintos: en venta de lotes, 18 lotes cerrados por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote (resultado medido al 29 de septiembre de 2026); en consumo, 15 contratos con S/2,500 de pauta, S/167 por contrato. El monto importa menos que saber qué devolvió.",
        enlaces: [
          { label: "Caso Ceinys: 18 lotes cerrados a S/230.51 de publicidad por lote", href: "/casos/ceinys-septiembre-2026" },
          { label: "Caso Granjas Bonanza: 15 contratos con S/2,500 de pauta", href: "/casos/granjas-bonanza" },
        ],
      },
      {
        h2: "El método, paso a paso",
        parrafo:
          "Este es el cálculo completo. Se hace al revés, desde la meta hacia el monto, y sirve igual para un consultorio que para un concesionario o un proyecto inmobiliario. Lo que cambia mucho de un rubro a otro es la tasa de cierre: en ventas de precio alto y decisión lenta compra una parte bastante menor de los contactos, así que usa tu número real y no el del ejemplo. Si te falta algún dato, el propio ejercicio te dice cuál tienes que empezar a medir.",
        pasos: [
          { titulo: "Define la meta en ventas, no en leads", texto: "«quiero 10 ventas este mes». Una meta en leads es una meta a medias: puedes cumplirla y no facturar nada." },
          { titulo: "Aplica tu tasa de cierre real", texto: "si cierras 1 de cada 5, esas 10 ventas necesitan 50 leads. Usa tu número, no el que te gustaría tener." },
          { titulo: "Multiplica por tu costo por lead", texto: "si tu CPL histórico es S/15, la pauta base son S/750. Si nunca lo has medido, este es el dato que te falta." },
          { titulo: "Comprueba que el volumen da para aprender", texto: "las plataformas necesitan un mínimo de conversiones semanales para optimizar. Si tu presupuesto no llega, sube el objetivo de conversión a algo más frecuente." },
          { titulo: "Contrasta con tu margen", texto: "en este ejemplo, captar cada venta cuesta S/75 (S/750 entre 10 ventas). Si cada venta te deja menos que eso, el problema está en la oferta o en el proceso de cierre." },
        ],
      },
      {
        h2: "Por qué un presupuesto demasiado pequeño no funciona",
        parrafo:
          "Hay un mínimo por debajo del cual la pauta no es «más lenta», simplemente no aprende. Meta lo documenta de forma explícita: cada conjunto de anuncios necesita unos 50 eventos de optimización por semana para salir de la fase de aprendizaje, y mientras está en ella los resultados son inestables y el costo por resultado más alto. Si tu evento de optimización es una compra y solo consigues 8 al mes, el sistema nunca llega a entender a quién mostrarle el anuncio.",
        dato: {
          cifra: "50",
          texto: "eventos de optimización por conjunto de anuncios y semana: el umbral que Meta necesita para salir de la fase de aprendizaje. Por debajo, el costo por resultado es más alto e inestable.",
          fuente: "Meta, Servicio de ayuda para empresas — «Información sobre la fase de aprendizaje»",
        },
        nota: {
          tipo: "aviso",
          titulo: "El error que más presupuesto quema",
          texto: "Cambiar el presupuesto, el público o el creativo cada dos días. Cada cambio importante reinicia la fase de aprendizaje, así que una campaña retocada a diario vive permanentemente en su fase más cara. Si vas a mover algo, muévelo y espera a tener resultados suficientes antes de volver a tocar.",
        },
      },
      {
        h2: "Google Ads y Meta Ads: qué hace cada uno",
        parrafo:
          "No compiten, hacen cosas distintas. Uno recoge demanda que ya existe y el otro la crea. Elegir mal el reparto es más caro que elegir mal el monto.",
        tabla: {
          cabeceras: ["", "Google Ads", "Meta Ads"],
          filas: [
            ["Qué hace", "Captura demanda: aparece cuando alguien ya está buscando", "Genera demanda: interrumpe con una propuesta"],
            ["Intención del usuario", "Alta — te está buscando", "Baja al principio, se construye"],
            ["Cuándo conviene", "Servicios y urgencias: «imprenta en Ica», «dentista cerca»", "Productos y proyectos: inmobiliario, retail, lanzamientos"],
            ["Costo por clic", "Más alto, pero el clic vale más", "Más bajo, hace falta más volumen"],
            ["Techo", "El número de personas que buscan al mes", "Prácticamente el tamaño del público"],
            ["Se nota en", "Semanas", "Días para leads, semanas para ventas"],
          ],
          nota: "La mayoría de negocios necesita los dos; lo que cambia es el reparto.",
        },
      },
      {
        h2: "Lo que cobran las plataformas en Perú",
        parrafo:
          "Antes de decidir tu presupuesto conviene saber a qué precio se compra la atención en este mercado. Estos son los costos de referencia en Perú, y varían sobre todo por rubro: cuanto más caro el ticket y más competido el sector, más alto el costo de llegar.",
        tabla: {
          cabeceras: ["Métrica", "Rango en Perú", "Qué significa"],
          filas: [
            ["CPM, costo por mil impresiones (rango habitual)", "de S/8 a S/25", "Lo que cuesta que tu anuncio se vea mil veces"],
            ["CPC en campañas de tráfico", "de S/0.20 a S/0.70", "Lo que cuesta cada clic hacia tu web"],
            ["CPC general", "de S/0.30 a S/1.50", "Varía mucho con el objetivo de campaña"],
            ["Costo por lead", "de S/3 a S/40", "Lo que cuesta un contacto registrado"],
            ["CPM en rubros competidos (educación, seguros)", "de S/15 a S/25", "Precio alto y mucha competencia por el mismo público"],
            ["CPM en consumo masivo (restaurantes, ropa)", "de S/5 a S/12", "Público amplio y menos pujas por el mismo espacio: por eso puede quedar por debajo del rango habitual"],
          ],
          nota: "Rangos publicados por otras agencias del Perú, consultados el 4 de octubre de 2026. Son costos de medios —lo que se le paga a la plataforma—, sin incluir la gestión. La gestión de Suggestion se cobra aparte: S/800, S/1,500 o S/3,000 al mes más IGV, según las plataformas.",
        },
        nota: {
          tipo: "aviso",
          titulo: "El costo por lead del panel no es tu costo por lead",
          texto: "Esas cifras cuentan lo que la plataforma registra. Tu costo real sale de dividir la inversión entre los leads que tu equipo pudo trabajar, y casi siempre es más alto. Es la diferencia entre una campaña que parece rentable y una que lo es.",
        },
      },
      {
        h2: "Cuánto público hay realmente en Perú",
        parrafo:
          "Antes de decidir el monto conviene saber el tamaño del terreno. Perú es un mercado digital maduro, no emergente: eso significa que tu cliente está online, pero también que tu competencia ya está pujando por él. En mercados así, la ventaja rara vez viene de pagar más por clic; viene de convertir mejor lo que ya estás pagando.",
        dato: {
          cifra: "82%",
          texto: "de la población peruana usa internet —28.4 millones de personas—, y el 99.5 % de quienes usan internet está en al menos una red social. TikTok ya es la segunda plataforma del país por número de usuarios.",
          fuente: "Digital 2026 Report — Perú",
        },
      },
      {
        h2: "Cuánto tarda en dar resultado",
        parrafo:
          "Es la pregunta que más malentendidos genera, porque la respuesta depende de qué llames resultado. Los primeros datos llegan en días; las conclusiones fiables, no. Apagar una campaña a la semana porque «no vendió» es la forma más común de tirar el dinero de la fase de aprendizaje justo antes de recuperarlo.",
        tabla: {
          cabeceras: ["Plazo", "Qué ya se puede leer", "Qué todavía no"],
          filas: [
            ["Días 1-7", "Que la campaña entrega y a qué costo por clic", "Nada sobre rentabilidad: sigue en fase de aprendizaje"],
            ["Semanas 2-4", "Costo por lead estable, qué creativo gana", "El costo por venta, si tu ciclo de cierre es largo"],
            ["Mes 2-3", "Costo por venta real y qué públicos rinden", "El efecto de marca, que tarda más"],
          ],
        },
      },
    ],
    faq: [
      {
        q: "¿Cuál es el presupuesto mínimo para hacer publicidad en Perú?",
        a: "No hay un mínimo oficial, pero sí uno práctico: el que permita conseguir suficientes conversiones semanales para que la plataforma aprenda. Si tu presupuesto no llega a ese volumen con el evento que te importa —una compra, un lead—, conviene optimizar por un evento más frecuente, como un inicio de conversación.",
      },
      {
        q: "¿Cuánto cuesta un clic en Google Ads en Perú?",
        a: "Varía muchísimo según el rubro y la competencia, y por eso desconfía de cualquiera que te dé una cifra sin conocer tu sector. Lo que sí es constante es la lógica: cuanto más cara sea la venta que hay detrás de una búsqueda, más gente puja por ella y más sube el clic. Más que el costo del clic, importa cuántos clics necesitas para una venta.",
      },
      {
        q: "¿Es mejor invertir todo en una plataforma o repartir?",
        a: "Al principio suele rendir más concentrar, porque repartir un presupuesto pequeño entre dos plataformas hace que ninguna llegue al volumen que necesita para aprender. Una vez que una funciona de forma estable, abrir la segunda tiene sentido para no depender de un solo canal.",
      },
      {
        q: "¿Cada cuánto debo revisar el presupuesto?",
        a: "Mirarlo a diario, sí; tocarlo a diario, no. Cada cambio importante reinicia la fase de aprendizaje. Un ritmo razonable es revisar los números todos los días y hacer ajustes una vez por semana, con datos suficientes detrás.",
      },
      {
        q: "¿Qué hago si no conozco mi costo por lead?",
        a: "Empezar por medirlo. Se puede reservar un presupuesto pequeño durante unas semanas con el único objetivo de averiguarlo: cuánto cuesta traer un contacto y qué porcentaje termina comprando. Ese dato convierte cualquier decisión posterior de presupuesto en un cálculo en vez de una apuesta.",
      },
    ],
    cierre: "¿Quieres saber cuánto necesitas invertir para tu objetivo? Escríbenos por WhatsApp con tu rubro y tu meta de ventas y hacemos la cuenta contigo. La gestión de Google Ads y Meta Ads parte de S/800 al mes más IGV, aparte de la inversión en anuncios.",
    moneyPage: { label: "Ver planes y precios de publicidad digital", href: "/servicios/publicidad-digital" },
    relacionados: ["cuanto-cuesta-publicidad-en-facebook-e-instagram-en-peru", "cpl-vs-roas", "que-es-el-remarketing"],
  },
  {
    slug: "como-crear-una-pagina-web",
    categoria: "conversion",
    title: "Cómo Crear una Página Web Paso a Paso | Suggestion",
    description:
      "Los 7 pasos para crear una página web que traiga clientes: dominio a tu nombre, estructura, contenido, velocidad y medición. Qué hacer y en qué orden.",
    h1: "Cómo crear una página web paso a paso",
    excerpt:
      "Crear una página web nunca fue tan fácil… ni tan fácil de hacer mal. Hoy puedes armar una en una tarde con Wix, o invertir en una hecha para vender. La diferencia está en si trae clientes o solo “se ve bonita”.",
    enCorto: [
      "Hay dos caminos: hacerla tú con Wix o WordPress, barato y rápido, que sirve para empezar o para un negocio muy simple; o contratar desarrollo profesional, la opción cuando la web es un canal de ventas.",
      "El orden correcto empieza por definir una sola acción principal y registrar el dominio a tu nombre. El diseño es la última capa.",
      "Google evalúa la experiencia con tres medidas de usuarios reales, las Core Web Vitals. Para que la carga se considere buena, el LCP tiene que estar por debajo de 2,5 segundos.",
    ],
    imagen: { src: "/assets/blog/hero-como-crear-una-pagina-web.webp", alt: "Página web de ejemplo con una sola acción principal y las tres Core Web Vitals con sus umbrales: LCP, INP y CLS", w: 1200, h: 750 },
    date: "2026-02-18",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Opción 1: hacerla tú (Wix, WordPress, etc.)",
        parrafo:
          "A favor: barato, rápido, control total. En contra: te tomará tiempo aprender, suele quedar lenta, sin estructura de conversión ni SEO, y con plantillas que usan miles. Sirve para empezar o para un negocio muy simple.",
      },
      {
        h2: "Opción 2: contratar desarrollo profesional",
        parrafo:
          "A favor: diseño a medida, rápida, optimizada para SEO y pensada para convertir (UX, copy, CTAs). En contra: mayor inversión y plazo. Es la opción cuando tu web es un canal de ventas.",
      },
      {
        h2: "Las 4 cosas que toda web debería tener",
        bullets: [
          { titulo: "Velocidad", texto: "una web lenta pierde clientes y posiciones." },
          { titulo: "Estructura de conversión", texto: "que guíe a la acción." },
          { titulo: "SEO técnico de base", texto: "para que Google la encuentre." },
          { titulo: "Mobile-first", texto: "la mayoría te visita desde el celular." },
        ],
      },
      {
        h2: "El orden correcto para hacerla",
        parrafo:
          "Casi todo el mundo empieza por el diseño y deja la estructura para el final. Es al revés: el diseño es la última capa, y cambiarlo es barato. Reordenar una web ya publicada —cambiar las URLs, rehacer la navegación— es lo que cuesta caro y lo que suele romper el posicionamiento que ya tenías.",
        pasos: [
          { titulo: "Define qué tiene que hacer la web", texto: "«que la gente me escriba por WhatsApp», «que pidan cotización», «que compren». Una sola acción principal. Sin esto, todo lo demás son opiniones sobre colores." },
          { titulo: "Registra el dominio a tu nombre", texto: "no al de la agencia ni al del sobrino que te la hace. Es el activo que no puedes perder y el paso donde más gente se equivoca." },
          { titulo: "Escribe la estructura antes que el diseño", texto: "qué páginas hay, cómo se llaman sus URLs y cómo se enlazan entre sí. Este esqueleto es el que define si Google te entiende." },
          { titulo: "Redacta pensando en la pregunta del cliente", texto: "cada página responde a una duda concreta. El texto se escribe antes del diseño, no se rellena después." },
          { titulo: "Diseña sobre el celular primero", texto: "porque es donde va a entrar la mayoría. Lo que funciona en 375 px funciona en escritorio; al revés casi nunca." },
          { titulo: "Monta la medición desde el día uno", texto: "analítica y eventos de contacto. Una web sin medir es una web sobre la que solo puedes opinar." },
          { titulo: "Publica y corrige con datos", texto: "ninguna web nace terminada. Lo que la mejora es ver dónde abandona la gente." },
        ],
      },
      {
        h2: "Los cimientos técnicos que Google mira",
        parrafo:
          "Hay tres medidas concretas —las Core Web Vitals— que Google evalúa con datos de usuarios reales, no de laboratorio, y sobre el percentil 75: para aprobar, el 75% de las visitas tiene que tener una buena experiencia. Son las mismas tres para cualquier web del mundo, así que sirven como lista de verificación objetiva cuando alguien te entrega un sitio.",
        tabla: {
          cabeceras: ["Métrica", "Qué mide", "Umbral bueno"],
          filas: [
            ["LCP", "Cuánto tarda en aparecer el elemento más grande de la pantalla", "menos de 2,5 s"],
            ["INP", "Cuánto tarda la página en responder cuando alguien toca algo", "menos de 200 ms"],
            ["CLS", "Cuánto se mueve el contenido solo mientras carga", "menos de 0,1"],
          ],
          nota: "Se miden sobre usuarios reales (informe CrUX de Chrome) y en el percentil 75, no con una prueba puntual desde tu computadora.",
        },
        dato: {
          cifra: "2,5 s",
          texto: "es el límite del LCP para que Google considere buena la carga de tu página. Por encima, no solo baja la experiencia: Google prefiere al competidor que sí lo cumple.",
          fuente: "Google — umbrales de Core Web Vitals",
        },
      },
      {
        h2: "Los errores que cuestan rehacerla",
        parrafo:
          "Estos cuatro no se arreglan con un retoque: obligan a volver a empezar. Merece la pena revisarlos antes de aprobar cualquier propuesta.",
        bullets: [
          { titulo: "El dominio no está a tu nombre", texto: "si la relación con quien te la hizo se rompe, pierdes la dirección, el correo y el posicionamiento de golpe. Comprueba a nombre de quién está registrado." },
          { titulo: "No tienes acceso al hosting ni al gestor", texto: "una web que solo puede tocar otra persona es una web que no controlas. Pide los accesos aunque no vayas a usarlos." },
          { titulo: "Las URLs cambian sin redirección", texto: "cada dirección antigua que muere sin un redirect 301 se lleva su posicionamiento. Es la forma más común de perder tráfico al estrenar web." },
          { titulo: "No hay forma de contactar en cada página", texto: "el visitante puede decidirse en cualquier punto de la página. Si tiene que buscar cómo escribirte, no escribe." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Antes de firmar nada",
          texto: "Pregunta explícitamente a nombre de quién quedará el dominio, quién tendrá los accesos y qué pasa con el sitio si dejan de trabajar juntos. Una respuesta clara a esas tres preguntas vale más que cualquier portafolio.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto tarda en hacerse una página web?",
        a: "Depende mucho más del contenido que del desarrollo. La parte técnica suele ser la más previsible; lo que alarga los proyectos es esperar textos, fotos y decisiones. Si llegas con el contenido listo, los plazos se acortan a la mitad.",
      },
      {
        q: "¿Qué necesito tener antes de empezar?",
        a: "El objetivo de la web en una frase, el dominio disponible o registrado, los textos de las páginas principales, fotos reales de tu negocio y los datos de contacto definitivos. Con eso el proyecto avanza sin bloqueos.",
      },
      {
        q: "¿La web sola trae clientes?",
        a: "Casi nunca por sí sola. Una web es donde convierte el tráfico que llega desde otro sitio: búsqueda, publicidad, redes o recomendación. Sin ninguna de esas fuentes, funciona como una tarjeta de presentación bien hecha, no como un canal de ventas.",
      },
      {
        q: "¿Cómo sé si mi web es rápida?",
        a: "Mirando sus Core Web Vitals con datos de usuarios reales, no con una prueba desde tu propia computadora —que suele tener mejor conexión que tus clientes—. Los umbrales son LCP por debajo de 2,5 s, INP por debajo de 200 ms y CLS por debajo de 0,1.",
      },
      {
        q: "¿Necesito blog en mi web?",
        a: "Solo si vas a mantenerlo. Un blog abandonado con tres entradas de hace dos años resta credibilidad. Si no hay quien escriba con regularidad, es mejor invertir ese esfuerzo en que las páginas de servicio respondan bien las dudas reales de tus clientes.",
      },
    ],
    cierre: "En Suggestion diseñamos webs para una sola cosa: que la visita se convierta en contacto. La landing page cuesta S/1,500 y la web corporativa S/4,000, por proyecto y más IGV.",
    moneyPage: { label: "Ver planes y precios de desarrollo web", href: "/servicios/desarrollo-web" },
    relacionados: ["crear-pagina-web-wix-vs-profesional", "que-es-un-lead", "posicionamiento-web-como-aparecer-en-google"],
  },
  {
    slug: "posicionamiento-web-como-aparecer-en-google",
    categoria: "conversion",
    title: "Cómo Hacer que tu Página Aparezca en Google | Suggestion",
    description:
      "Por qué tu página no aparece en Google y qué revisar primero: si está indexada, con qué intención te buscan y si tu rubro se busca en local o en nacional.",
    h1: "Cómo hacer que tu página aparezca en Google: qué revisar primero",
    excerpt:
      "Antes de contratar nada ni de escribir una palabra clave, hay una comprobación de dos minutos que casi nadie hace y que explica la mitad de los casos: saber si Google tiene tu página.",
    enCorto: [
      "Primero comprueba si Google tiene tu página: busca entre comillas una frase literal de ella. Si no aparece, no está indexada, y eso se resuelve antes que cualquier palabra clave.",
      "Estar indexado no es estar posicionado: Google muestra la página que mejor responde a lo que se buscó, así que necesitas una página por intención.",
      "Decide si tu servicio se busca con el nombre de tu ciudad o sin él, y abre Search Console, que es gratis, para ver qué páginas tiene Google y con qué búsquedas apareces.",
    ],
    imagen: { src: "/assets/blog/hero-posicionamiento-web-como-aparecer-en-google.webp", alt: "Cuatro búsquedas con intenciones distintas y la página que le corresponde a cada una: artículo, guía, servicio y ficha local", w: 1200, h: 750 },
    date: "2026-10-04",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Lo primero: ¿Google tiene tu página o ni la conoce?",
        parrafo:
          "Hay dos problemas distintos que se confunden todo el tiempo. Uno es no estar posicionado: Google te conoce pero te pone detrás de otros. El otro es no estar indexado: Google no tiene tu página en absoluto, y entonces no hay posición que mejorar porque no estás jugando. El segundo es más común de lo que parece y se arregla antes, así que conviene descartarlo primero.",
        nota: {
          titulo: "Cómo comprobarlo en dos minutos",
          texto: "Copia una frase literal y poco común de tu página —media línea basta— y búscala en Google entre comillas. Si tu página aparece, está indexada. Si no aparece, Google no la tiene. Es más fiable que el truco de buscar «site:» con la ruta completa, que devuelve falsos negativos con bastante frecuencia.",
        },
      },
      {
        h2: "Estar indexado tampoco es estar posicionado",
        parrafo:
          "Que Google tenga tu página significa que puede mostrarla, no que vaya a hacerlo. Para que la muestre tiene que considerar que responde mejor que las demás a lo que alguien escribió. Y ahí entran tres cosas, en este orden: que la página trate a fondo el tema, que el sitio tenga algo de credibilidad en ese tema, y que la experiencia no espante —velocidad, celular, que se lea—.",
        bullets: [
          { titulo: "Una página por intención", texto: "una sola página intentando posicionar para diez cosas distintas no posiciona para ninguna. Es el error más repetido en webs de servicios." },
          { titulo: "El texto que nadie lee sí cuenta", texto: "el título que sale en el buscador y la descripción deciden si te hacen clic. Dos páginas con el mismo título compiten entre ellas." },
          { titulo: "Los enlaces internos enseñan de qué va cada página", texto: "si ninguna página de tu sitio enlaza a otra con un texto que la describa, Google tiene que adivinar." },
          { titulo: "La velocidad no te sube, pero te hunde", texto: "los umbrales razonables son 2,5 s de carga del elemento principal y menos de 200 ms de respuesta a la primera interacción." },
        ],
      },
      {
        h2: "Local o nacional: la decisión que va antes que las palabras clave",
        parrafo:
          "Antes de elegir términos hay que saber si tu servicio se busca con el nombre de tu ciudad o sin él, porque la respuesta cambia dónde se gana. Y la intuición falla: mucha gente asume que su rubro es local porque su oficina lo es.",
        tabla: {
          cabeceras: ["", "Se busca en local", "Se busca en nacional"],
          filas: [
            ["Ejemplos de rubro", "Imprenta, taller, clínica, restaurante, ferretería", "Agencias, software y todo lo que se presta a distancia"],
            ["Cómo lo escribe la gente", "Servicio más ciudad, o «cerca de mí»", "El servicio a secas"],
            ["Dónde se decide", "El perfil de empresa en Google, las reseñas y el mapa", "El contenido y la credibilidad del sitio"],
            ["Contra quién compites", "Los negocios de tu zona", "Todo el país"],
          ],
          nota: "Se comprueba gratis: escribe tu servicio seguido del nombre de tu ciudad en el buscador y mira las sugerencias que aparecen solas. Si lo que sugiere no tiene nada que ver con tu rubro, nadie busca así y ese no es tu camino.",
        },
      },
      {
        h2: "La intención: por qué atraer visitas equivocadas no sirve de nada",
        parrafo:
          "Dos personas pueden escribir palabras parecidas y querer cosas opuestas. Una está estudiando el tema; la otra está a punto de contratar. Si tu página de servicio está escrita para la primera, vas a tener visitas y ninguna consulta, y es un problema que no se ve en las métricas de tráfico.",
        tabla: {
          cabeceras: ["Lo que escribe", "Qué quiere", "Qué página le corresponde"],
          filas: [
            ["«qué es…», «ejemplos de…», «…pdf»", "Entender. A veces es un estudiante", "Un artículo del blog"],
            ["«cómo hacer…», «…paso a paso»", "Resolverlo por su cuenta, por ahora", "Una guía"],
            ["«agencia de…», «empresa de…», «…precio»", "Contratar a alguien", "La página de servicio"],
            ["«servicio + ciudad»", "Contratar cerca, hoy", "La ficha de empresa y una página local"],
          ],
          nota: "Un truco rápido para saber qué intención tiene un término: escríbelo en el buscador y mira qué arrastra. Si sugiere «curso», «carrera» o «pdf», quien lo busca quiere aprender, no comprar.",
        },
      },
      {
        h2: "Qué revisar esta semana, en este orden",
        parrafo:
          "Si tuvieras que hacer una sola cosa, haz la primera. La mayoría de sitios con problemas de visibilidad se atascan ahí y gastan el presupuesto en el paso cuatro.",
        pasos: [
          { titulo: "Comprueba qué está indexado", texto: "con el truco de la frase entre comillas, página por página, empezando por las que te darían dinero. Es normal descubrir que el blog está entero y las páginas de servicio no." },
          { titulo: "Abre Search Console", texto: "es gratis y es la única fuente que dice la verdad sobre tus impresiones, tus clics y tu posición media. Lo demás son estimaciones de terceros." },
          { titulo: "Mira para qué te encuentran hoy", texto: "las consultas reales casi nunca son las que crees. Ahí suele estar la victoria más rápida: un término en el que ya estás en la segunda página y solo necesita una página decente." },
          { titulo: "Y recién entonces, escribe", texto: "una página por intención, con el término principal en el título, y enlazada desde las páginas que ya reciben visitas." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Una advertencia sobre los plazos",
          texto: "Lo técnico se nota en semanas. Posicionar un término con competencia real lleva meses, y nadie puede garantizarte una posición concreta porque nadie controla el buscador. Quien te garantice el primer puesto te está diciendo algo que no puede cumplir.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto tarda el posicionamiento web?",
        a: "Depende de qué tan competido esté el término y de dónde partas. Los arreglos técnicos se notan en semanas; posicionar una palabra con competencia real es cosa de meses. Si el sitio es nuevo, suma el tiempo que tarda Google en tomárselo en serio. Desconfía de cualquier plazo cerrado que te den sin haber mirado tu sitio.",
      },
      {
        q: "¿Cómo sé si Google tiene mi página indexada?",
        a: "Busca entre comillas una frase literal y poco común de esa página. Si aparece, está indexada. Si no aparece nada, Google no la tiene y hay que resolver eso antes que cualquier otra cosa. Search Console te lo confirma con la herramienta de inspección de URL.",
      },
      {
        q: "¿Cuál es la diferencia entre SEO y SEM?",
        a: "El SEO es aparecer en los resultados que no se pagan; el SEM es pagar por aparecer. El primero tarda más pero no se apaga cuando dejas de invertir; el segundo trae visitas desde el primer día y se corta en cuanto paras. No compiten entre ellos: responden a plazos distintos.",
      },
      {
        q: "¿Tengo que poner el nombre de mi ciudad en todo?",
        a: "Solo si tu servicio se busca así, y eso se comprueba en el propio buscador antes de decidirlo. En servicios que se prestan en persona suele funcionar muy bien. En servicios que se prestan a distancia suele ser esfuerzo perdido, porque la gente escribe el servicio a secas.",
      },
      {
        q: "¿Sirve de algo tener un blog para posicionar?",
        a: "Sirve si responde dudas reales de tu cliente y si enlaza hacia las páginas que venden. Un blog que recibe visitas y no lleva a ninguna parte entretiene y no convierte. Un blog abandonado con tres entradas viejas resta más de lo que suma.",
      },
      {
        q: "¿Cómo hago para que mi página web aparezca en Google?",
        a: "Primero confirma que Google la tiene: copia una frase literal de tu página y búscala entre comillas, o mírala en Google Search Console. Si no sale, envíala desde Search Console. Después revisa que cada página tenga en su título lo que tu cliente escribe y, si atiendes en una ciudad, que tu ficha de Google esté verificada y completa.",
      },
      {
        q: "¿En qué página de Google aparece mi web?",
        a: "Search Console te lo dice: en Rendimiento ves la posición promedio de cada búsqueda. Buscarte a mano engaña, porque Google personaliza los resultados según quién busca y desde dónde.",
      },
    ],
    cierre: "En Suggestion empezamos cada proyecto de posicionamiento por lo mismo: comprobar qué tiene Google de ti hoy, antes de proponer nada. Los planes de SEO cuestan S/1,200, S/2,500 y S/5,000 al mes más IGV. Para empezar sin costo, la auditoría gratis en 48 horas revisa lo público de tu negocio —web, redes y anuncios visibles— y te entrega 3 mejoras.",
    moneyPage: { label: "Ver planes y precios de SEO", href: "/servicios/seo" },
    relacionados: ["como-crear-una-pagina-web", "crear-pagina-web-wix-vs-profesional", "que-es-un-lead"],
  },
  {
    slug: "mejores-ia-para-crear-logos",
    categoria: "ia-automatizacion",
    title: "Mejores IA para Crear Logos en 2027: 7 Opciones | Suggestion",
    description: "7 IA para crear logos revisadas en noviembre de 2026: ChatGPT, Gemini, Ideogram, Recraft, Illustrator, Canva y Looka. Cuáles son gratis y cuáles dan vector.",
    h1: "Las mejores IA para crear logos en 2027 y qué entrega cada una",
    excerpt: "Hay decenas de IA que prometen un logo en segundos. Estas son siete que vale la pena conocer: qué hace bien cada una, cuáles tienen plan gratis y cuáles entregan el archivo vectorial que vas a necesitar el día que imprimas.",
    enCorto: [
      "Para explorar ideas gratis, ChatGPT y Gemini; si el logo lleva el nombre escrito, Ideogram; si necesitas el archivo en vector, Recraft o Illustrator; y para algo listo en una tarde, Canva o Looka.",
      "Casi todas entregan PNG en el plan gratis. El vector, que es lo que pide una imprenta, suele estar en los planes de pago.",
      "Antes de pagar, revisa si permite uso comercial y si lo que generas queda público: el plan gratis de Recraft no permite uso comercial y en el de Ideogram las imágenes son públicas.",
    ],
    imagen: { src: "/assets/blog/hero-mejores-ia-para-crear-logos.webp", alt: "Comparación de siete IA para crear logos: ChatGPT, Gemini, Ideogram, Recraft, Illustrator, Canva y Looka, con lo que mejor hace y el formato que entrega cada una", w: 1200, h: 750 },
    date: "2026-02-25",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Las 7 IA para crear logos, en una tabla",
        parrafo: "Las elegimos por lo que resuelven, no por moda: dos para explorar ideas conversando, una que escribe bien el nombre, dos que entregan vector y dos que dejan algo listo en una tarde. Los planes y los límites cambian seguido, así que la tabla dice lo que había en noviembre de 2026.",
        tabla: {
          cabeceras: ["IA", "Lo que mejor hace", "Qué entrega", "¿Plan gratis?"],
          filas: [
            [
              "ChatGPT",
              "Explorar ideas conversando y corregir sobre la marcha",
              "PNG",
              "Sí, con un límite de imágenes que OpenAI no publica",
            ],
            [
              "Gemini",
              "Explorar ideas y editar una imagen con instrucciones",
              "PNG",
              "Sí, con un tope diario que Google ajusta",
            ],
            [
              "Ideogram",
              "Escribir bien el nombre dentro del logo",
              "PNG; SVG en planes de pago",
              "Sí, pero lo que generas es público",
            ],
            ["Recraft", "Generar vectores de verdad", "SVG y PNG", "Sí, pero sin uso comercial"],
            [
              "Adobe Illustrator",
              "Pasar de una descripción a un vector editable",
              "Vector editable",
              "No: es parte de Illustrator, de pago",
            ],
            [
              "Canva",
              "Partir de plantillas y ajustar texto y colores",
              "PNG y PDF; SVG con Canva Pro",
              "Sí, con un límite de usos de la IA",
            ],
            [
              "Looka",
              "Armar el logo y un kit de marca en minutos",
              "PNG; vector en el paquete premium",
              "Diseñar es gratis; descargar se paga",
            ],
          ],
          nota: "Datos revisados en noviembre de 2026. Los planes, los límites y los términos cambian seguido: confírmalos en la web de cada herramienta antes de pagar o de usar el logo en tu negocio.",
        },
      },
      {
        h2: "Qué hace bien cada una (y dónde se queda corta)",
        sub: [
          {
            h3: "ChatGPT",
            texto: "Genera imágenes dentro de la conversación, así que puedes pedir un cambio concreto sin empezar de cero: «la misma idea, pero más simple» o «sin el círculo de fondo». Es la forma más cómoda de explorar rumbos. Entrega PNG, y el fondo transparente no siempre sale aunque lo pidas: revisa el archivo antes de usarlo. En el plan gratis hay un límite de imágenes.",
          },
          {
            h3: "Gemini",
            texto: "La IA de Google genera y edita imágenes a partir de instrucciones, y sirve igual que ChatGPT para explorar. El plan gratis tiene un tope diario que Google cambia según la demanda, y la resolución es menor que en los planes de pago. Entrega PNG.",
          },
          {
            h3: "Ideogram",
            texto: "Su fuerte es el texto dentro de la imagen: es de las que mejor escriben el nombre de la marca sin letras deformadas, algo en lo que otras fallan. Tiene plan gratis sin tarjeta, pero lo que generas ahí es público, así que no es el lugar para un concepto que todavía no quieres mostrar. La descarga en SVG está en los planes de pago.",
          },
          {
            h3: "Recraft",
            texto: "Es de las pocas que generan vectores reales (SVG), que no hay que redibujar. El matiz está en los términos: en el plan gratis, lo que creas es público, queda a nombre de Recraft y no se puede usar comercialmente. Para el logo de un negocio hace falta un plan de pago.",
          },
          {
            h3: "Adobe Illustrator",
            texto: "Su función Texto a gráfico vectorial crea íconos y gráficos vectoriales editables a partir de una descripción, en el mismo programa donde después se termina el logo. Es la opción más profesional de la lista y la menos accesible: requiere la suscripción de Illustrator. Adobe la presenta como segura para uso comercial.",
          },
          {
            h3: "Canva",
            texto: "Combina plantillas de logos con un generador con IA, y te deja cambiar el texto, los colores y la tipografía sin saber diseño. El plan gratis tiene un límite de usos de la IA al mes; el SVG y el fondo transparente necesitan Canva Pro. Como se parte de plantillas, el riesgo de parecerte a otro negocio es mayor.",
          },
          {
            h3: "Looka",
            texto: "Arma el logo a partir de tu nombre, tu rubro y tus gustos, y propone un kit de marca alrededor. Diseñar es gratis; pagas al descargar. Ojo con el paquete básico: trae solo un PNG de baja resolución, y los archivos vectoriales vienen en el paquete premium.",
          },
        ],
      },
      {
        h2: "Cuál elegir según lo que necesitas",
        parrafo: "Depende de para qué la vas a usar. Lo normal es combinar dos: una para explorar y otra para el archivo final.",
        tabla: {
          cabeceras: ["Tu situación", "Qué usar"],
          filas: [
            ["Quiero explorar ideas sin pagar", "ChatGPT o Gemini"],
            ["Mi logo lleva el nombre escrito y tiene que leerse bien", "Ideogram"],
            ["Necesito el archivo en vector para imprimir", "Recraft (plan de pago) o Illustrator"],
            ["Necesito algo presentable para un evento o una prueba", "Canva o Looka"],
            ["Voy a abrir un negocio y quiero verme serio", "IA para explorar y un diseñador para cerrar"],
          ],
        },
        enlaces: [
          { label: "Cómo crear un logo con IA, paso a paso", href: "/blog/marca/crear-logo-con-ia" },
        ],
      },
      {
        h2: "Antes de pagar una descarga, revisa esto",
        parrafo: "Lo que separa un logo usable de una imagen bonita no se ve en la pantalla donde lo generaste. Son cinco preguntas para hacer antes de pagar.",
        bullets: [
          {
            titulo: "¿Incluye el archivo vectorial?",
            texto: "si la descarga es solo PNG, el día que necesites una gigantografía o un bordado habrá que redibujarlo.",
          },
          {
            titulo: "¿Permite uso comercial?",
            texto: "algunas lo prohíben en el plan gratis, y un logo es, por definición, uso comercial.",
          },
          {
            titulo: "¿Lo que generas queda público?",
            texto: "en varios planes gratis, sí: cualquiera puede ver tu idea antes de que la lances.",
          },
          { titulo: "¿Lleva marca de agua?", texto: "hay herramientas que marcan las imágenes del plan gratis." },
          {
            titulo: "¿Se parece al de otro negocio?",
            texto: "búscalo por imagen antes de adoptarlo. Estas herramientas se entrenan con lo que ya existe y repiten patrones del rubro.",
          },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Usarlo no es lo mismo que protegerlo",
          texto: "Aunque la herramienta te dé derechos comerciales, en Perú el INDECOPI rechazó en 2024 registrar por derecho de autor obras generadas solo con IA. El registro de marca es otro trámite. Lo explicamos en el artículo sobre cómo crear un logo con IA.",
        },
      },
      {
        h2: "Lo que ninguna de estas IA hace por ti",
        parrafo: "Ninguna sabe a quién le vendes, con quién te comparan ni qué tienes que transmitir para que te elijan. Tampoco entrega un sistema de marca: versiones, colores, tipografías y reglas de uso. Para un proyecto temporal eso da igual. Para un negocio que quiere durar, la IA acelera la exploración y el resto sigue siendo trabajo de criterio.",
        enlaces: [
          { label: "Cuánto cuesta un logotipo en Perú", href: "/blog/marca/cuanto-cuesta-un-logotipo-en-peru" },
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuál es la mejor IA para crear logos?",
        a: "Depende del uso. Para explorar ideas sin pagar, ChatGPT o Gemini. Si el logo lleva el nombre escrito, Ideogram, que es de las que mejor manejan el texto. Si necesitas el archivo en vector, Recraft en un plan de pago o Illustrator. Y para algo listo en una tarde, Canva o Looka.",
      },
      {
        q: "¿Hay IA gratis para crear logos?",
        a: "Sí, para explorar: ChatGPT, Gemini, Ideogram, Recraft y Canva tienen planes gratis con límites, y en Looka diseñar es gratis. Lo que suele quedar fuera del plan gratis es justo lo que necesita un logo: el archivo vectorial y, en algunos casos, el permiso de uso comercial.",
      },
      {
        q: "¿Qué IA entrega el logo en vector?",
        a: "Recraft genera SVG de forma nativa e Illustrator crea vectores editables a partir de una descripción. Ideogram y Canva permiten descargar en SVG en sus planes de pago, y Looka incluye vectores en su paquete premium. ChatGPT y Gemini entregan PNG.",
      },
      {
        q: "¿Puedo usar comercialmente un logo hecho con una IA gratis?",
        a: "Depende de los términos de cada herramienta, y cambian. En noviembre de 2026, el plan gratis de Recraft no permitía uso comercial y el de Ideogram dejaba públicas las imágenes. Léelos antes de rotular un local o imprimir un empaque, y recuerda que poder usarlo no es lo mismo que poder protegerlo.",
      },
      {
        q: "¿Dos negocios pueden terminar con el mismo logo de IA?",
        a: "Es posible, sobre todo con plantillas y con estilos muy pedidos dentro de un mismo rubro. Estas herramientas se entrenan con lo que ya existe y tienden a repetir patrones. Una búsqueda inversa por imagen antes de adoptarlo cuesta dos minutos y evita un problema caro.",
      },
    ],
    cierre: "En Suggestion usamos la IA para explorar y un diseñador cierra el logo, con el archivo vectorial que vas a necesitar el día que imprimas. Es el plan Inicial de branding: S/1,800, pago único más IGV.",
    moneyPage: { label: "Ver planes y precios de branding", href: "/servicios/branding" },
    relacionados: ["crear-logo-con-ia", "cuanto-cuesta-un-logotipo-en-peru", "como-crear-un-logo"],
  },
  {
    slug: "que-es-un-lead",
    categoria: "conversion",
    title: "Qué es un Lead y Cómo Dejar de Perderlos | Suggestion",
    description:
      "Qué es un lead, los tipos que existen y por qué se enfrían. Aprende a capturarlos y darles seguimiento para convertir más sin gastar más.",
    h1: "Qué es un lead y cómo dejar de perderlos",
    excerpt:
      "Un lead es una persona que mostró interés en lo que vendes y te dejó un dato para contactarla. Suena obvio, pero ahí empieza el problema: la mayoría de negocios genera leads y los pierde por no saber qué hacer con ellos. Esta es la guía completa, sin tecnicismos.",
    enCorto: [
      "Un lead es una persona que mostró interés en lo que vendes y te dejó una forma de contactarla: su número, su correo o un mensaje por WhatsApp. Quien entra a tu web y se va sin dejar rastro es tráfico, no un lead.",
      "Los leads se enfrían por lo que pasa después del anuncio: tardar en responder o no hacer seguimiento. Quien escribe a tres proveedores suele quedarse con el que contestó primero.",
      "Antes de subir la publicidad, cierra las fugas: todo lead en un solo lugar con su origen anotado, respuesta rápida y seguimiento con calendario.",
    ],
    // 10-dic-2026: lleva a CierraLead (caja a media lectura, «En corto» y cierre).
    // Solo botones y enlaces: «actualizado» no cambia.
    cierralead: {
      texto:
        "Un lead pierde valor con cada hora que pasa sin respuesta. CierraLead conecta tus formularios de Meta y TikTok y hace sonar cada lead en el celular del asesor en segundos; si nadie lo contacta en 15 minutos, se entera el supervisor.",
    },
    imagen: { src: "/assets/blog/hero-que-es-un-lead.webp", alt: "Un formulario con nombre y teléfono convertido en un lead con origen, interés, plazo, responsable y calificación A", w: 1200, h: 750 },
    date: "2026-03-04",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "¿Qué es un lead, en palabras simples?",
        parrafo:
          "Un lead es un contacto interesado: alguien que levantó la mano y te dejó una forma de ubicarlo —su número, su correo o un mensaje por WhatsApp—. Esa es la diferencia con una visita. Quien entra a tu web y se va sin dejar rastro es solo tráfico. El lead empieza a existir en el momento en que puedes iniciar una conversación con esa persona.",
      },
      {
        h2: "Visita, lead, prospecto y cliente",
        parrafo:
          "Se usan como sinónimos y eso genera desorden en el equipo comercial. Vale la pena separarlos, porque cada etapa se trabaja distinto.",
        bullets: [
          { titulo: "Visita", texto: "vio tu contenido o tu anuncio. No sabes quién es y no puedes contactarla." },
          { titulo: "Lead", texto: "te dejó un dato. Ya puedes escribirle." },
          { titulo: "Prospecto", texto: "además de dejarte el dato, encaja con lo que vendes y tiene una necesidad real." },
          { titulo: "Cliente", texto: "compró. Y aquí no termina: es a quien más barato resulta volver a venderle." },
        ],
      },
      {
        h2: "Tipos de leads: no todos valen igual",
        parrafo:
          "Tratar a todos por igual es el error más caro: persigues a los que todavía no van a comprar y descuidas a los que ya estaban listos. Verás estas siglas en cualquier herramienta, así que conviene entenderlas.",
        bullets: [
          { titulo: "Lead frío", texto: "mostró interés mínimo, quizá solo curiosidad. Necesita información antes que una llamada de venta." },
          { titulo: "Lead tibio (MQL)", texto: "interactuó varias veces y encaja con tu cliente ideal. MQL solo significa que marketing lo considera listo para que ventas lo mire." },
          { titulo: "Lead caliente (SQL)", texto: "pidió precio, disponibilidad o una cita. SQL quiere decir que ventas ya lo aceptó como oportunidad real. Aquí la velocidad lo es todo." },
        ],
      },
      {
        h2: "¿De dónde salen los leads?",
        parrafo:
          "No todos llegan de internet, y confundir el origen hace que midas mal. Conviene registrar de dónde vino cada uno para saber qué canal sostener.",
        bullets: [
          { titulo: "Formulario de tu web", texto: "el más ordenado: llega con los datos que tú pediste." },
          { titulo: "WhatsApp", texto: "en Perú es el rey. Rápido y cercano, pero se pierde entre conversaciones si nadie lo registra." },
          { titulo: "Llamada o visita al local", texto: "el más caliente de todos y, curiosamente, el que casi nadie anota." },
          { titulo: "Redes sociales", texto: "comentarios y mensajes directos. Son leads aunque no se sientan como tales." },
          { titulo: "Ferias, activaciones y referidos", texto: "cierran muy bien porque llegan con confianza previa. Merecen su propio registro." },
        ],
      },
      {
        h2: "Por qué se te enfrían los leads",
        parrafo:
          "Un lead no se pierde de golpe: se enfría. Y casi siempre por las mismas tres razones, que no tienen que ver con la publicidad sino con lo que pasa después.",
        bullets: [
          { titulo: "Tardas en responder", texto: "el interés dura poco. Quien escribe a tres proveedores suele quedarse con el que contestó primero, no con el mejor." },
          { titulo: "No haces seguimiento", texto: "un 'lo voy a pensar' no es un no. La mayoría de ventas se cierra después de varios contactos, y casi nadie llega al tercero." },
          { titulo: "No los organizas", texto: "si los leads viven en mensajes sueltos, cuadernos y capturas de pantalla, se pierden. No por mala intención: por desorden." },
        ],
      },
      {
        h2: "¿Cómo saber si un lead es bueno? (calificar)",
        parrafo:
          "Calificar es hacerle cuatro preguntas al contacto —a veces sin preguntárselas directamente— para saber cuánto esfuerzo merece. No es filtrar por filtrar: es dejar de gastar tu mejor hora en quien nunca iba a comprar.",
        sub: [
          { h3: "¿Tiene una necesidad real?", texto: "Busca resolver algo concreto o solo estaba mirando. La forma en que pregunta suele delatarlo." },
          { h3: "¿Puede pagarlo?", texto: "Sirve para ubicar tu oferta. Si tu producto no está a su alcance hoy, quizá lo esté en seis meses." },
          { h3: "¿Decide él?", texto: "En ventas a empresas casi nunca decide quien escribe. Saber quién firma cambia toda la conversación." },
          { h3: "¿Para cuándo?", texto: "El que compra este mes y el que compra el año que viene necesitan seguimientos distintos." },
        ],
      },
      {
        h2: "¿Necesito un CRM si vendo por WhatsApp?",
        parrafo:
          "Un CRM es simplemente el lugar donde vive cada contacto con su historial: qué pidió, qué se le respondió y cuándo toca volver a escribirle. Puede empezar siendo una hoja de cálculo bien llevada. Hazte esta pregunta: si mañana tu vendedor renuncia y se va con su celular, ¿pierdes las conversaciones? Si la respuesta es sí, ya lo necesitas.",
      },
      {
        h2: "¿Cuánto cuesta un lead y por qué el barato puede salir caro?",
        parrafo:
          "El costo por lead (CPL) es lo que pagaste en publicidad dividido entre los contactos que entraron. Es útil, pero engaña si lo miras solo. Bajar el CPL es fácil: pides menos datos, prometes más de lo que puedes cumplir y te llenas de contactos que nunca iban a comprar. Terminas pagando poco por cada lead y mucho por cada venta. El número que manda es el costo por venta cerrada, no el costo por contacto.",
      },
      {
        h2: "Cómo dejar de perder leads: los cuatro básicos",
        parrafo:
          "Antes de aumentar el presupuesto de publicidad, cierra las fugas. Casi siempre hay más ventas escondidas aquí que en un anuncio nuevo.",
        bullets: [
          { titulo: "Captura ordenada", texto: "todo lead entra a un solo lugar, venga de donde venga, y con su origen anotado." },
          { titulo: "Respuesta rápida", texto: "un primer mensaje automático gana tiempo, pero no reemplaza a una persona. Que el humano llegue pronto." },
          { titulo: "Seguimiento con calendario", texto: "cada lead con una próxima acción y una fecha. Sin eso, el seguimiento depende de la memoria." },
          { titulo: "Calificación", texto: "prioriza a los calientes hoy y nutre a los fríos con información útil, sin acosarlos." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Un lead es lo mismo que un cliente potencial?",
        a: "Casi. Todo lead es un cliente potencial, pero no todo cliente potencial es un lead: para serlo tiene que haberte dejado una forma de contactarlo. Esa es la diferencia práctica, porque sin dato no hay conversación posible.",
      },
      {
        q: "¿Qué significan MQL y SQL?",
        a: "Son etiquetas para saber en qué momento va cada contacto. MQL es el lead que marketing considera listo para que ventas lo revise; SQL es el que ventas ya aceptó como oportunidad real porque pidió precio, cita o disponibilidad. Si tu equipo es pequeño, basta con llamarlos tibio y caliente.",
      },
      {
        q: "¿En cuánto tiempo debería responderle a un lead?",
        a: "Lo antes posible, y en WhatsApp eso significa minutos. El interés se enfría rápido y quien pregunta suele estar consultando a varios a la vez. Si no puedes sostener esa velocidad todo el día, al menos ten un primer mensaje automático que confirme la recepción y diga cuándo responderá una persona.",
      },
      {
        q: "¿Cuántos leads necesito para lograr una venta?",
        a: "Depende del rubro y del precio. En productos de ticket bajo pueden bastar unos pocos; en inmobiliario o vehículos hacen falta bastantes más, porque la decisión es larga. Lo importante es medir el tuyo durante un par de meses y trabajar con ese número.",
      },
      {
        q: "¿Sirve un CRM si soy un negocio pequeño?",
        a: "Sí, y no tiene que ser caro. Lo esencial es que exista un solo lugar donde estén todos los contactos con su historial y su próxima acción. Una hoja de cálculo ordenada es infinitamente mejor que varias conversaciones sueltas en distintos celulares.",
      },
      {
        q: "¿Es mejor tener muchos leads baratos o pocos caros?",
        a: "Ninguno de los dos por sí solo. Lo que importa es cuántos terminan comprando. Un lead más caro que cierra con frecuencia sale más barato que diez que solo consumen el tiempo de tu equipo. Mide el costo por venta.",
      },
    ],
    cierre: "Si tus leads se están enfriando entre WhatsApp, correos y cuadernos, el problema está en el proceso. Eso se ordena: en Suggestion implementamos el CRM y el seguimiento con tu equipo. La implementación de CRM y automatización cuesta S/1,800, S/3,500 o S/6,500, pago único más IGV.",
    moneyPage: { label: "Ver planes y precios de CRM y automatización", href: "/servicios/crm-automatizacion" },
    relacionados: ["que-es-un-embudo-de-ventas", "como-automatizar-whatsapp", "que-es-el-marketing-digital"],
  },
  {
    slug: "que-es-neuromarketing",
    categoria: "psicologia-de-mercado",
    title: "Qué es el Neuromarketing y Cómo Aplicarlo | Suggestion",
    description:
      "Qué es el neuromarketing, cómo funciona y 6 sesgos para aplicarlo en tu negocio sin manipular. La ciencia detrás de por qué la gente compra.",
    h1: "Qué es el neuromarketing y cómo usarlo para vender más",
    excerpt:
      "El neuromarketing estudia cómo decide el cerebro de tu cliente: no lo que dice que decide, sino lo que realmente hace. Es un campo con mucha evidencia útil y también con mucho charlatán, así que aquí va la versión honesta: qué sirve, qué no, y qué puedes aplicar sin un laboratorio.",
    enCorto: [
      "El neuromarketing aplica la neurociencia y la psicología del comportamiento al marketing: cómo la atención, la emoción y la memoria influyen en la decisión de compra.",
      "No lee la mente ni es un botón de compra: muestra tendencias en grupos. Lo aplicable son sesgos como el ancla de precio y la prueba social.",
      "No necesitas un laboratorio: con pruebas comparativas y mapas de calor se consigue la mayor parte del beneficio.",
    ],
    imagen: { src: "/assets/blog/hero-que-es-neuromarketing.webp", alt: "Ficha de un producto de ejemplo con mapa de calor de la mirada, precio ancla tachado y reseñas como prueba social", w: 1200, h: 750 },
    date: "2026-03-11",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "¿Qué es el neuromarketing?",
        parrafo:
          "Es la aplicación de la neurociencia y la psicología del comportamiento al marketing: entender cómo la atención, la emoción y la memoria influyen en la decisión de compra. La idea de fondo está bien documentada: decidimos con el sistema rápido e intuitivo del cerebro y después justificamos la decisión con argumentos racionales. Por eso una persona puede jurar que compró por el precio cuando en realidad compró por confianza.",
      },
      {
        h2: "Qué NO es el neuromarketing",
        parrafo:
          "Aquí es donde conviene ser claro, porque se vende mucho humo con esta palabra.",
        bullets: [
          { titulo: "No lee la mente", texto: "ninguna técnica te dice qué está pensando un cliente. Muestra tendencias en grupos, no certezas individuales." },
          { titulo: "No es un botón de compra", texto: "no existe una palabra ni un color que obligue a nadie a pagar. Si alguien te lo vende así, desconfía." },
          { titulo: "No reemplaza a la investigación", texto: "complementa lo que ya sabes de tu mercado; no sustituye hablar con tus clientes." },
          { titulo: "No arregla un mal producto", texto: "puede hacer que más gente lo pruebe. También hará que se enteren más rápido de que no cumple." },
        ],
      },
      {
        h2: "Los tres resortes: atención, emoción y memoria",
        parrafo:
          "Casi todo lo aplicable se reduce a estos tres. Tu comunicación primero tiene que ser vista, luego sentida y por último recordada. Si falla el primero, los otros dos no llegan a ocurrir.",
        sub: [
          { h3: "Atención", texto: "El cerebro descarta casi todo lo que ve para ahorrar energía. Ganan el contraste, el movimiento, las caras y lo inesperado; pierde lo genérico." },
          { h3: "Emoción", texto: "Lo que no genera ninguna reacción no se procesa a fondo. No hace falta drama: basta con que sea relevante para la situación de esa persona." },
          { h3: "Memoria", texto: "Recordamos historias, no listas de características. Por eso un caso concreto pesa más que cinco viñetas de beneficios." },
        ],
      },
      {
        h2: "Sesgos que sí puedes aplicar hoy",
        parrafo:
          "Un sesgo es un atajo mental. No son trucos: son la forma en que tu cliente ya decide, la aproveches o no.",
        bullets: [
          { titulo: "Ancla de precio", texto: "la primera cifra que ve condiciona todo lo demás. Mostrar primero el plan completo hace que el intermedio se lea como razonable." },
          { titulo: "Prueba social", texto: "confiamos en lo que otros ya validaron. Una reseña con nombre y foto pesa más que diez frases anónimas." },
          { titulo: "Escasez real", texto: "las últimas unidades o el precio de lanzamiento mueven la decisión, pero solo si es verdad. La escasez inventada se descubre y quema la marca." },
          { titulo: "Aversión a la pérdida", texto: "perder algo duele más de lo que ilusiona ganarlo. «No pierdas tu descuento» suele mover más que «aprovecha tu descuento»." },
          { titulo: "Menos opciones", texto: "demasiadas alternativas paralizan. Tres opciones bien explicadas venden más que doce." },
          { titulo: "Historias antes que datos", texto: "el dato respalda, el relato convence. Cuenta el caso y después pon la cifra." },
        ],
      },
      {
        h2: "Cómo se aplica en tu web y en tus anuncios",
        parrafo:
          "No hace falta rediseñar nada para empezar. Los cambios que más rinden suelen ser los más aburridos: reducir el esfuerzo que le pides al visitante y quitar los motivos de duda. Una sola idea por pantalla, el beneficio antes que la característica, un botón que diga exactamente qué pasa al tocarlo, y las señales de confianza —reseñas, garantía, datos de contacto visibles— cerca del punto donde la persona tiene que decidir. En un anuncio, los tres primeros segundos deciden si existe el resto.",
      },
      {
        h2: "Qué puedes medir sin un laboratorio",
        parrafo:
          "El neuromarketing de manual usa seguimiento ocular o lectura de actividad cerebral, cosas fuera del alcance de casi cualquier negocio. La buena noticia es que la mayor parte del beneficio se consigue con herramientas simples.",
        bullets: [
          { titulo: "Pruebas comparativas", texto: "dos versiones del mismo anuncio o de la misma página, y que decida lo que hace la gente." },
          { titulo: "Mapas de calor", texto: "muestran dónde miran y dónde hacen clic los visitantes. Suelen revelar que nadie ve eso que tanto discutieron." },
          { titulo: "Grabaciones de sesión", texto: "ver a cinco personas usar tu web enseña más que cualquier informe." },
          { titulo: "Preguntar bien", texto: "no preguntes si comprarían: pregunta qué hicieron la última vez que compraron algo parecido. La memoria de lo hecho miente menos que la intención declarada." },
        ],
      },
      {
        h2: "Qué es ciencia asentada y qué es marketing de agencias",
        parrafo:
          "Conviene distinguir. Que la emoción y los atajos mentales influyen en la decisión es algo con décadas de investigación detrás y no está en discusión. En cambio, muchas afirmaciones que circulan —porcentajes exactos sobre cuánto decide el subconsciente, o colores con supuestos efectos universales— son simplificaciones que se repiten sin fuente. Aplica los principios, desconfía de las cifras redondas y prueba en tu propio mercado: lo que funciona en un rubro puede no funcionar en el tuyo.",
      },
      {
        h2: "El límite ético (que además es comercial)",
        parrafo:
          "El neuromarketing potencia un mensaje verdadero; no salva uno falso. Manipular consigue una venta y mata la recompra, que es donde está el negocio. La prueba es sencilla: si tu cliente supiera exactamente por qué le comunicaste así, ¿se sentiría bien atendido o engañado? Si es lo segundo, no lo hagas. Además del daño reputacional, en Perú la publicidad engañosa tiene consecuencias ante Indecopi.",
      },
    ],
    faq: [
      {
        q: "¿El neuromarketing manipula a las personas?",
        a: "No, si se usa bien. Comunicar claro y en el orden en que el cerebro procesa la información facilita una decisión que la persona ya quería tomar. La manipulación empieza cuando la afirmación es falsa, la urgencia es inventada o se oculta información importante.",
      },
      {
        q: "¿Necesito equipos caros para aplicarlo?",
        a: "No. El seguimiento ocular y las mediciones de actividad cerebral están fuera del alcance de la mayoría de negocios, y tampoco hacen falta. Con pruebas comparativas, mapas de calor y observar a unos pocos usuarios reales se consigue casi todo el beneficio práctico.",
      },
      {
        q: "¿Funciona igual en Perú que en otros países?",
        a: "Los principios son universales porque el funcionamiento del cerebro lo es, pero las referencias culturales no. La prueba social, por ejemplo, pesa mucho en mercados donde la recomendación cercana manda, como el peruano. Lo prudente es tomar el principio y validarlo con tu propio público.",
      },
      {
        q: "¿Sirve para un negocio pequeño?",
        a: "Sobre todo para un negocio pequeño, porque la mayoría de mejoras no cuesta dinero: reordenar una página, cambiar el texto de un botón, poner las reseñas donde se ven o simplificar las opciones. Son decisiones de criterio, no de presupuesto.",
      },
      {
        q: "¿Cuál es la diferencia con la psicología del consumidor?",
        a: "Se solapan bastante. La psicología del consumidor estudia el comportamiento de compra en general; el neuromarketing se apoya además en lo que sabemos del funcionamiento del cerebro y en mediciones de respuesta no consciente. En la práctica del día a día, se usan juntas.",
      },
    ],
    cierre: "Entender cómo decide tu cliente sirve poco si tu marca y tus mensajes no lo reflejan. Ahí es donde este conocimiento se vuelve ventas. Los planes de branding cuestan S/1,800, S/3,500 y S/6,500, pago único más IGV.",
    moneyPage: { label: "Ver planes y precios de branding", href: "/servicios/branding" },
    relacionados: ["psicologia-de-ventas", "comportamiento-del-consumidor-peruano"],
  },
  {
    slug: "cpl-vs-roas",
    categoria: "performance",
    title: "CPL vs ROAS: Las Métricas de Pauta que Importan | Suggestion",
    description:
      "Qué es el CPL, qué es el ROAS, en qué se diferencian y cuál mirar según tu objetivo, con un ejemplo en soles.",
    h1: "CPL vs ROAS: las métricas de pauta que importan",
    excerpt:
      "Si tu reporte de campañas habla de alcance y likes, te están distrayendo. Las dos métricas que dicen si tu inversión funciona son CPL y ROAS. Aquí, sin tecnicismos.",
    enCorto: [
      "El CPL es lo que cuesta conseguir un contacto interesado: con S/1,000 invertidos y 50 leads, el CPL es S/20. Sirve cuando el cierre ocurre después, como en servicios, inmobiliario o salud.",
      "El ROAS es cuánto vendiste por cada sol invertido: S/1,000 que se vuelven S/5,000 en ventas dan un ROAS de 5. Sirve cuando la venta es directa, como en e-commerce.",
      "Un ROAS no dice nada sin tu margen: divide 1 entre tu margen bruto y sabrás por debajo de qué ROAS pierdes dinero. Con 50 % de margen, el equilibrio es 2.",
    ],
    imagen: { src: "/assets/blog/hero-cpl-vs-roas.webp", alt: "CPL y ROAS con ejemplo: S/1,000 entre 50 leads da un CPL de S/20; S/5,000 en ventas entre S/1,000 invertidos da un ROAS de 5", w: 1200, h: 750 },
    date: "2026-03-18",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué es el CPL (costo por lead)",
        parrafo:
          "Cuánto te cuesta conseguir un contacto interesado. Si invertiste S/1,000 y obtuviste 50 leads, tu CPL es S/20. Sirve para campañas de captación, donde el cierre ocurre después (servicios, inmobiliario, salud).",
      },
      {
        h2: "Qué es el ROAS (retorno de la inversión publicitaria)",
        parrafo:
          "Cuánto vendiste por cada sol invertido. Si gastaste S/1,000 y vendiste S/5,000, tu ROAS es 5. Sirve cuando la venta es directa y medible (e-commerce, productos).",
      },
      {
        h2: "¿Cuál mirar?",
        bullets: [
          { titulo: "Vendes servicios / leads que cierras después", texto: "prioriza CPL (y el costo por cita/cierre)." },
          { titulo: "Vendes productos online", texto: "prioriza ROAS." },
        ],
        parrafo: "La mayoría de negocios debe mirar ambos, conectando el CPL con la tasa de cierre real.",
      },
      {
        h2: "El error que cuesta caro",
        parrafo:
          "Optimizar por clics o alcance baratos. Un lead barato que no cierra es más caro que un lead caro que sí compra. La métrica final siempre es la venta.",
      },
      {
        h2: "Antes del CPL: qué cuenta como lead y qué no",
        parrafo:
          "El CPL solo significa algo si todos entienden lo mismo por «lead». Un lead es una persona que dejó una forma de contactarla y mostró interés en lo que vendes. No es una visita a la web, no es un seguidor nuevo y no es alguien que comentó «precio?» y desapareció. Cuando una agencia y un cliente discuten porque «los leads no sirven», casi siempre están contando cosas distintas.",
        bullets: [
          { titulo: "Lead frío", texto: "dejó sus datos por un contenido o un sorteo, pero no tenía intención de comprar ahora. Sirve para nutrir, no para llamar hoy." },
          { titulo: "Lead tibio", texto: "preguntó por el producto o servicio. Hay interés real, pero falta información, presupuesto o momento." },
          { titulo: "Lead caliente", texto: "pidió precio, disponibilidad o una cita concreta. Es el que se enfría si tardas horas en responder." },
        ],
      },
      {
        h2: "Del CPL al costo por venta: la cuenta que casi nadie hace",
        parrafo:
          "El CPL es solo el primer eslabón. Lo que decide si la campaña es rentable es cuánto te cuesta cada venta cerrada, y eso depende de lo que pasa después del formulario. Un ejemplo con números redondos: inviertes S/2,000 y consigues 100 leads, así que tu CPL es S/20. De esos 100 contestan 60, de los 60 agendan 20 y de los 20 cierran 5. Tu costo por venta real es S/400, no S/20. Si tu margen por venta es S/1,200, la campaña funciona. Si es S/300, estás perdiendo dinero con un CPL que parecía excelente.",
        bullets: [
          { titulo: "Tasa de contacto", texto: "cuántos leads logras que te respondan. Es la que más sube si contestas en minutos en vez de en días." },
          { titulo: "Tasa de cita", texto: "cuántos de los contactados aceptan una reunión, visita o prueba." },
          { titulo: "Tasa de cierre", texto: "cuántas de esas citas terminan en venta. Aquí manda el equipo comercial, no la pauta." },
        ],
        enlaces: [{ label: "Caso Granjas Bonanza: 15 contratos con S/2,500 de pauta", href: "/casos/granjas-bonanza" }],
      },
      {
        h2: "Cómo saber qué ROAS necesitas",
        parrafo:
          "«Un ROAS de 3» no quiere decir nada sin conocer tu margen. Lo que importa es el punto de equilibrio: divide 1 entre tu margen bruto y sabrás por debajo de qué ROAS pierdes dinero. Con un margen del 50%, el equilibrio está en 2: por cada sol invertido necesitas vender dos para no perder. Con un margen del 20%, el equilibrio sube a 5, y un ROAS de 4 —que suena bien— te está costando dinero. Este cálculo cambia por completo la conversación sobre si una campaña «va bien».",
      },
      {
        h2: "Por qué tus números no cuadran con los de la plataforma",
        parrafo:
          "Es normal que Meta o Google reporten más conversiones que tu sistema interno, y no siempre es que mientan. Cada plataforma se atribuye las ventas de personas que vieron o tocaron su anuncio dentro de una ventana de tiempo, así que si alguien ve un anuncio en Instagram y luego busca tu marca en Google, las dos se atribuyen la misma venta. A eso se suman los bloqueadores de anuncios, que impiden que parte de los datos vuelva, y las conversiones contadas dos veces cuando hay más de una etiqueta midiendo lo mismo. La salida es tener una fuente propia (el CRM o la hoja donde registras las ventas reales) y usar las plataformas para decidir dónde mover el presupuesto.",
      },
    ],
    faq: [
      {
        q: "¿Qué es un lead caliente?",
        a: "Alguien que ya pidió algo concreto: precio, disponibilidad, una cita o una cotización. Se diferencia del lead tibio en que no le falta interés, le falta cerrar. Es también el que más rápido se pierde: la probabilidad de contactarlo cae mucho a partir de la primera hora.",
      },
      {
        q: "¿Cuál es un CPL bueno?",
        a: "No existe un número universal. Un CPL de S/10 puede ser malo si esos leads no cierran nunca, y uno de S/80 puede ser excelente si cada venta te deja miles de soles. La referencia útil es tu propio costo por venta comparado con tu margen.",
      },
      {
        q: "¿Cuál es la diferencia entre CPL y CPA?",
        a: "El CPL mide lo que cuesta conseguir un contacto interesado. El CPA mide lo que cuesta conseguir la acción que te importa, que normalmente es la venta. Entre uno y otro está todo tu proceso comercial: velocidad de respuesta, calidad de la atención y capacidad de cierre.",
      },
      {
        q: "¿Se pueden mirar CPL y ROAS a la vez?",
        a: "Sí, y en la mayoría de negocios conviene. El CPL te dice si la captación está sana y el ROAS si el dinero vuelve. Cuando el CPL baja pero el ROAS también, casi siempre significa que estás atrayendo leads más baratos y peores.",
      },
      {
        q: "¿Por qué mi campaña tiene buen ROAS y aun así no gano dinero?",
        a: "Porque el ROAS mide ingresos, no beneficio. No descuenta el costo del producto, la comisión de la plataforma de pago, la logística ni el trabajo de tu equipo. Un ROAS por encima de tu punto de equilibrio —1 dividido entre tu margen bruto— es lo que indica rentabilidad real.",
      },
    ],
    cierre: "En Suggestion el reporte trae costo por lead, retorno y ventas cerradas, cruzados con tu registro de ventas. La gestión de anuncios cuesta S/800, S/1,500 o S/3,000 al mes más IGV, aparte de la inversión en anuncios.",
    moneyPage: { label: "Ver planes y precios de publicidad digital", href: "/servicios/publicidad-digital" },
    relacionados: ["cuanto-invertir-en-ads-peru", "cuanto-cuesta-publicidad-en-facebook-e-instagram-en-peru", "que-es-un-embudo-de-ventas"],
  },
  {
    slug: "crear-pagina-web-wix-vs-profesional",
    categoria: "conversion",
    title: "Wix vs Web Profesional: ¿Cuál te Conviene? | Suggestion",
    description:
      "Wix o desarrollo profesional: comparativa de costo, velocidad, SEO, control y qué cuesta migrar después, y cuándo gana cada uno.",
    h1: "Crear una página web con Wix vs profesional: qué te conviene",
    excerpt:
      "Wix y similares democratizaron las webs: cualquiera arma una. La duda real es si esa web te va a traer clientes o solo a «estar en internet». Comparemos con calma.",
    enCorto: [
      "Wix y los constructores parecidos son baratos y rápidos, y los manejas sin saber código. Sirven para validar una idea, un negocio muy simple o empezar con poco.",
      "El desarrollo profesional cuesta más y tarda semanas, pero permite optimizar la velocidad, el SEO técnico y la conversión: es la opción cuando la web es tu canal de ventas.",
      "El costo que casi nadie cuenta es migrar: el contenido no se exporta de forma útil y las URLs cambian, así que dejar un constructor es rehacer la web.",
    ],
    imagen: { src: "/assets/blog/hero-crear-pagina-web-wix-vs-profesional.webp", alt: "Comparación entre un constructor como Wix y el desarrollo profesional en tiempo, costo, velocidad, SEO y diseño", w: 1200, h: 750 },
    date: "2026-03-25",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Wix (y constructores similares)",
        parrafo:
          "A favor: barato, rápido, lo haces tú sin saber código. En contra: plantillas genéricas, menos control de velocidad y SEO técnico, y limitaciones cuando creces. Perfecto para validar una idea, un negocio muy simple o empezar con poco.",
      },
      {
        h2: "Desarrollo profesional",
        parrafo:
          "A favor: diseño a medida, optimizado para velocidad (Core Web Vitals), SEO técnico de base y estructura de conversión. En contra: más inversión y plazo. Es la opción cuando la web es un canal de ventas serio.",
      },
      {
        h2: "Comparativa rápida",
        bullets: [
          { titulo: "Costo", texto: "Wix gana al inicio. A largo plazo, rehacer una web limitada cuesta más." },
          { titulo: "Velocidad y SEO", texto: "ventaja clara del desarrollo profesional." },
          { titulo: "Conversión", texto: "una web pro se diseña para que el visitante actúe; una plantilla, no." },
          { titulo: "Escalabilidad", texto: "si planeas crecer (tienda, integraciones), lo pro evita migrar después." },
        ],
        tabla: {
          cabeceras: ["", "Constructor (Wix y similares)", "Desarrollo profesional"],
          filas: [
            ["Puesta en marcha", "Horas o días", "Semanas"],
            ["Estructura del costo", "Suscripción mensual, para siempre", "Inversión inicial mayor, mantenimiento menor"],
            ["Control de la velocidad", "Limitado: cargas lo que la plataforma decide", "Total: se optimiza lo que haga falta"],
            ["SEO técnico", "Lo básico resuelto, el detalle no", "Sin techo"],
            ["Diseño", "Plantilla que usan miles", "A medida de tu marca"],
            ["Integraciones", "Las del catálogo de la plataforma", "Las que necesite tu operación"],
            ["Si quieres cambiar", "Migrar es rehacer: el contenido no sale limpio", "El código y el contenido son tuyos"],
          ],
        },
      },
      {
        h2: "El costo que casi nadie cuenta: migrar",
        parrafo:
          "La comparación de precios suele quedarse en el primer año, y ahí el constructor gana siempre. El cálculo honesto incluye qué pasa cuando el negocio crece y la plataforma se queda corta, porque entonces no hay «actualización»: hay que rehacer. El contenido no se exporta limpio, las URLs cambian y, si no se redirigen una por una, se pierde el posicionamiento que costó años construir. Ese es el momento en el que un ahorro de dos años se paga de golpe.",
        nota: {
          tipo: "aviso",
          titulo: "La pregunta que evita el problema",
          texto: "Antes de elegir plataforma, pregúntate qué necesitará tu web dentro de dos años: ¿va a vender online, a conectarse con tu sistema de facturación, a tener versiones en otro idioma? Si alguna respuesta es sí, empezar donde vas a terminar sale más barato que migrar.",
        },
      },
      {
        h2: "Cuándo gana cada uno",
        parrafo:
          "No hay una respuesta universal, y desconfía de quien te la dé sin preguntarte nada. Estos son los casos en los que la decisión es bastante clara.",
        tabla: {
          cabeceras: ["Tu situación", "Qué conviene"],
          filas: [
            ["Estás validando una idea y necesitas estar online ya", "Constructor"],
            ["Negocio simple: informar, mostrar y que te escriban", "Constructor"],
            ["Presupuesto muy ajustado y nadie que mantenga la web", "Constructor"],
            ["La web es tu canal de ventas principal", "Profesional"],
            ["Compites por búsquedas donde el SEO decide", "Profesional"],
            ["Necesitas conectarla con CRM, facturación o inventario", "Profesional"],
            ["Tu marca tiene que verse distinta a las demás", "Profesional"],
          ],
        },
        enlaces: [{ label: "Cuánto cuesta una tienda virtual en Perú", href: "/blog/conversion/cuanto-cuesta-una-tienda-virtual-en-peru" }],
      },
      {
        h2: "Cómo decidir sin arrepentirte",
        parrafo:
          "Tres preguntas, en este orden. Si las tres se responden con honestidad, la decisión se toma sola y no hace falta comparar funcionalidades.",
        pasos: [
          { titulo: "¿Qué papel juega la web en tus ventas?", texto: "si es un folleto que la gente mira después de conocerte, con el constructor te basta. Si es donde llega el desconocido que va a comprarte, no." },
          { titulo: "¿De dónde va a venir el tráfico?", texto: "si viene de tu red de contactos o de redes sociales, la plataforma importa poco. Si tiene que venir de Google, importa mucho." },
          { titulo: "¿Quién la va a mantener?", texto: "una web profesional abandonada envejece igual que una plantilla. Si no hay nadie que la actualice, elige la opción que puedas tocar tú." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Wix es malo para el SEO?",
        a: "No es malo, es limitado. Resuelve bien lo básico —títulos, descripciones, sitemap— pero te deja poco margen en lo técnico: control fino de la velocidad, del marcado de datos estructurados o de cómo se sirven las imágenes. Para competir por búsquedas poco disputadas suele bastar; para pelear en un sector saturado, se queda corto.",
      },
      {
        q: "¿Puedo empezar con Wix y migrar después?",
        a: "Puedes, pero cuenta con que migrar es rehacer. El contenido no se exporta de forma que sirva en otra plataforma y las URLs cambian, así que hay que redirigir una por una para no perder posicionamiento. Es una opción razonable si estás validando; es cara si ya sabes hacia dónde vas.",
      },
      {
        q: "¿Una web profesional es siempre más rápida?",
        a: "No por definición: una web a medida mal hecha puede ser lentísima. Lo que da el desarrollo profesional es la posibilidad de optimizarla, que en un constructor simplemente no existe. Pide siempre ver las Core Web Vitals medidas con usuarios reales.",
      },
      {
        q: "¿Qué pasa si dejo de pagar la suscripción del constructor?",
        a: "La web deja de estar online. Es la diferencia de fondo entre alquilar y tener: con desarrollo propio pagas hosting y dominio, que son mucho más baratos y se pueden mover de proveedor; con un constructor, el sitio vive mientras dure la suscripción.",
      },
      {
        q: "¿Necesito saber programar para mantener una web profesional?",
        a: "No, si te la entregan con un gestor de contenidos y te enseñan a usarlo. Es una condición razonable que pedir antes de contratar: que puedas cambiar textos, fotos y precios sin depender de nadie.",
      },
    ],
    cierre: "En Suggestion la landing page cuesta S/1,500 y la web corporativa S/4,000, por proyecto y más IGV. Si aún no sabes cuál te conviene, cuéntanos por WhatsApp qué papel juega la web en tus ventas.",
    moneyPage: { label: "Ver planes y precios de desarrollo web", href: "/servicios/desarrollo-web" },
    relacionados: ["como-crear-una-pagina-web", "que-es-un-lead"],
  },
  {
    slug: "como-automatizar-whatsapp",
    categoria: "ia-automatizacion",
    title: "Cómo Automatizar WhatsApp en tu Negocio | Suggestion",
    description:
      "Automatiza WhatsApp para responder al instante, calificar y agendar sin vivir pegado al celular: qué se automatiza, App o API, y el error de sonar a robot.",
    h1: "Cómo automatizar WhatsApp en tu negocio",
    excerpt:
      "WhatsApp es donde tu cliente peruano quiere hablar. El problema: si no respondes rápido, el lead se enfría. Automatizar resuelve eso sin que vivas pegado al celular.",
    enCorto: [
      "Se automatiza lo repetitivo: la respuesta al primer mensaje, las preguntas frecuentes, la calificación de leads, el agendamiento y el seguimiento a quien no respondió.",
      "La app gratuita de WhatsApp Business basta para un negocio pequeño con una persona atendiendo; la API es para equipos con varios asesores y volumen alto.",
      "No se automatiza un reclamo ni una negociación de precio. Y pasadas 24 horas desde el último mensaje del cliente, WhatsApp solo permite plantillas aprobadas.",
    ],
    imagen: { src: "/assets/blog/hero-como-automatizar-whatsapp.webp", alt: "Conversación de WhatsApp con una respuesta automática que deriva un lead caliente a una asesora, y los cinco pasos para automatizar", w: 1200, h: 750 },
    date: "2026-04-01",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué se puede automatizar (y conviene)",
        bullets: [
          { titulo: "Respuesta instantánea", texto: "al primer mensaje, 24/7." },
          { titulo: "Preguntas frecuentes", texto: "precios, horarios, ubicación, respondidas solas." },
          { titulo: "Calificación de leads", texto: "preguntas que filtran al interesado real." },
          { titulo: "Agendamiento", texto: "de citas o llamadas sin intervención manual." },
          { titulo: "Seguimiento", texto: "automático a quien no respondió." },
        ],
      },
      {
        h2: "Cómo empezar, paso a paso",
        bullets: [
          { titulo: "Quién contesta y cuándo se pasa a una persona", texto: "es lo primero: las reglas de derivación a humano, sobre todo cuando el lead está caliente." },
          { titulo: "La versión de WhatsApp que te corresponde", texto: "la app gratuita de WhatsApp Business basta si atiende una persona; la API es para equipos con varios asesores y volumen alto." },
          { titulo: "Integración con tu CRM", texto: "para que cada conversación quede registrada." },
          { titulo: "Un chatbot o flujo conversacional", texto: "al final, cuando lo anterior ya funciona: que responda y derive según la respuesta." },
        ],
      },
      {
        h2: "El error común",
        parrafo:
          "Automatizar todo y sonar a robot. La automatización atiende lo repetitivo; la persona cierra. El equilibrio es responder al instante y derivar al humano en el momento justo.",
      },
      {
        h2: "Por qué los minutos deciden la venta",
        parrafo:
          "La urgencia de responder rápido no es una intuición de vendedores: está medida. El estudio de referencia sobre tiempo de respuesta analizó más de 15,000 contactos y 100,000 intentos de llamada, y encontró que las probabilidades de calificar un lead se desploman al pasar de cinco a treinta minutos. Y sin embargo la mayoría de empresas tarda muchísimo más: una auditoría de más de dos mil compañías midió un promedio de primera respuesta de 42 horas. Ahí está la oportunidad completa —contestar rápido es una ventaja competitiva porque casi nadie lo hace—, y es exactamente lo que resuelve automatizar el primer contacto.",
        dato: {
          cifra: "21×",
          texto: "menos probabilidades de calificar un lead si lo contactas a los 30 minutos en vez de a los 5. Y la media de primera respuesta medida en 2,241 empresas fue de 42 horas.",
          fuente: "Lead Response Management Study (MIT / InsideSales.com) y Oldroyd, McElheran y Elkington, Harvard Business Review",
        },
      },
      {
        h2: "App de WhatsApp Business o API: cuál necesitas",
        parrafo:
          "Es la primera decisión y la que más gente se salta. La aplicación gratuita basta para muchos negocios pequeños; la API existe para cuando el volumen o el equipo la superan. Pasar a la API antes de tiempo añade costo y complejidad sin beneficio, y quedarse en la app cuando ya no da es lo que hace que se pierdan conversaciones.",
        tabla: {
          cabeceras: ["", "App WhatsApp Business", "WhatsApp Business API"],
          filas: [
            ["Para quién", "Negocio pequeño, una persona atendiendo", "Equipo, varios asesores, volumen alto"],
            ["Usuarios a la vez", "Limitado y atado a un teléfono", "Varios agentes sobre el mismo número"],
            ["Automatización", "Respuestas rápidas y mensaje de ausencia", "Flujos completos, calificación y derivación"],
            ["Integración con CRM", "No", "Sí, es su razón de ser"],
            ["Costo", "Gratis", "Por mensaje de plantilla, más la plataforma"],
            ["Cuándo dar el salto", "—", "Cuando se pierden mensajes o no sabes quién respondió qué"],
          ],
        },
        enlaces: [{ label: "CRM para WhatsApp: qué debe tener y cómo elegirlo", href: "/blog/ia-automatizacion/crm-para-whatsapp" }],
      },
      {
        h2: "Cómo montarlo sin romper la atención",
        parrafo:
          "El orden importa: casi todos los proyectos que fracasan empezaron por el chatbot y dejaron para el final quién contesta cuando el bot no sabe. Hazlo al revés.",
        pasos: [
          { titulo: "Escribe las 10 preguntas que más te hacen", texto: "sácalas de tus conversaciones reales de los últimos meses. Ese listado es el 80% de la automatización." },
          { titulo: "Define qué es un lead caliente para ti", texto: "sin ese criterio, el bot no sabe a quién derivar y acaba pasándolo todo o nada. Suelen bastar dos o tres condiciones." },
          { titulo: "Decide el punto de traspaso a una persona", texto: "y quién es esa persona, con horario. La automatización aguanta hasta que hay que negociar; ahí empieza el trabajo humano." },
          { titulo: "Conecta la conversación al CRM", texto: "si el chat no deja registro, no hay seguimiento posible y vuelves al punto de partida con más tecnología." },
          { titulo: "Mide y recorta", texto: "revisa cada semana en qué punto la gente abandona el flujo. Casi siempre sobran preguntas, no faltan." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "La ventana de 24 horas",
          texto: "WhatsApp solo permite escribir libremente a un cliente durante las 24 horas siguientes a su último mensaje. Pasado ese plazo hay que usar plantillas aprobadas previamente. Es la regla que más planes de seguimiento rompe: si tu flujo asume que puedes escribir cuando quieras, dejará de funcionar en cuanto el contacto tarde un día en responder.",
        },
      },
      {
        h2: "Qué NO automatizar",
        parrafo:
          "La automatización tiene un límite claro y cruzarlo cuesta clientes. Todo lo que sea repetitivo, previsible y sin carga emocional es candidato. Todo lo que implique negociar, disculparse o decidir algo fuera de lo estándar, no.",
        bullets: [
          { titulo: "Un reclamo", texto: "quien escribe molesto y recibe un menú de opciones se va más molesto. Detectar la molestia y pasarlo a una persona es más valioso que cualquier respuesta automática." },
          { titulo: "Una negociación de precio o condiciones", texto: "un bot no puede ceder ni leer el margen que hay disponible." },
          { titulo: "El cierre", texto: "la automatización acerca al cliente hasta la puerta; el que la abre es alguien del equipo." },
          { titulo: "Preguntas que no estaban previstas", texto: "es mejor un «te paso con alguien del equipo» inmediato que una respuesta genérica que no resuelve nada." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Se puede automatizar el WhatsApp normal?",
        a: "El WhatsApp personal no. La app de WhatsApp Business permite lo básico —mensaje de bienvenida, mensaje de ausencia y respuestas rápidas—, que ya cubre a muchos negocios pequeños. Para flujos de calificación, varios agentes sobre el mismo número o conexión con un CRM hace falta la API.",
      },
      {
        q: "¿Un chatbot espanta a los clientes?",
        a: "Espanta el que finge ser humano y el que no deja salir. Uno que responde al instante, dice claramente que es automático y ofrece hablar con una persona en el primer mensaje suele mejorar la experiencia, sobre todo fuera de horario, cuando la alternativa era el silencio.",
      },
      {
        q: "¿Qué se automatiza primero?",
        a: "La respuesta inmediata al primer mensaje y las preguntas frecuentes. Son lo más repetitivo y lo que más rápido se nota, porque atacan justo el punto donde se pierden los leads: el tiempo muerto entre que alguien escribe y alguien contesta.",
      },
      {
        q: "¿Puedo escribirle a un cliente cuando quiera?",
        a: "No. Fuera de la ventana de 24 horas desde su último mensaje, WhatsApp solo permite plantillas aprobadas de antemano. Conviene diseñar el seguimiento contando con esa restricción desde el principio.",
      },
      {
        q: "¿Cómo sé si la automatización está funcionando?",
        a: "Tres números: cuánto tardas en dar el primer contacto, qué porcentaje de conversaciones llega hasta el final del flujo y cuántas terminan en cita o venta. Si el tiempo de respuesta baja pero las citas no suben, el problema está en el traspaso a la persona, no en el bot.",
      },
    ],
    cierre: "En Suggestion montamos la automatización de WhatsApp conectada al CRM, con las reglas para pasar a una persona definidas primero. La implementación de CRM y automatización cuesta S/1,800, S/3,500 o S/6,500, pago único más IGV.",
    moneyPage: { label: "Ver planes y precios de CRM y automatización", href: "/servicios/crm-automatizacion" },
    relacionados: ["que-es-un-lead", "ia-en-el-marketing", "como-vender-por-whatsapp-paso-a-paso"],
  },
  {
    slug: "comportamiento-del-consumidor-peruano",
    categoria: "psicologia-de-mercado",
    title: "Comportamiento del Consumidor Peruano | Suggestion",
    description:
      "Cómo decide el consumidor peruano: qué lo frena, qué lo motiva y cómo adaptar tu mensaje. Confianza, WhatsApp y aversión al riesgo, con datos del mercado.",
    h1: "Comportamiento del consumidor peruano: cómo decide tu cliente",
    excerpt:
      "Vender en Perú con un manual gringo no funciona. El consumidor peruano tiene motivaciones, desconfianzas y aspiraciones propias. Entenderlas es la diferencia entre una campaña que conecta y una que se ignora.",
    enCorto: [
      "El consumidor peruano decide por confianza antes que por precio. Cuando una venta no se cierra, casi siempre falló el riesgo percibido: el cliente no estaba seguro de que fueras a cumplir.",
      "El 82 % de la población usa internet, sobre todo desde el celular (Digital 2026 Report — Perú), y la conversación comercial ocurre en WhatsApp.",
      "Segmenta por momento, no solo por perfil: la campaña escolar, Fiestas Patrias, Navidad, la vendimia o un cambio de vida explican por qué alguien compra hoy.",
    ],
    imagen: { src: "/assets/blog/hero-comportamiento-del-consumidor-peruano.webp", alt: "Promotora con catálogos junto a visitantes que se registran desde su celular durante una exhibición en Ica", w: 1100, h: 688 },
    date: "2026-04-08",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué motiva la decisión de compra en Perú",
        bullets: [
          { titulo: "Confianza antes que precio", texto: "el peruano desconfía del humo; la prueba social y las referencias pesan mucho." },
          { titulo: "Aspiración y progreso", texto: "muchas compras son validación de un avance personal o familiar." },
          { titulo: "Relación cercana", texto: "WhatsApp, trato directo y atención rápida cierran más que un formulario frío." },
          { titulo: "Sensibilidad al riesgo", texto: "garantías, facilidades y reseñas reducen el miedo a equivocarse." },
        ],
      },
      {
        h2: "Segmentar más allá de la edad",
        parrafo:
          "La segmentación útil no es solo demográfica. Estilos de vida y actitud (más progresista o más conservador) explican mejor por qué alguien compra. Un mismo producto necesita mensajes distintos según a quién le hables.",
      },
      {
        h2: "Cómo aplicarlo a tu marketing",
        parrafo:
          "Define a quién le vendes, qué teme y a qué aspira, y construye el mensaje desde ahí. No le hables a «todos»: háblale a tu cliente real, en su idioma.",
      },
      {
        h2: "El terreno real: un país conectado",
        parrafo:
          "Conviene empezar por descartar una idea vieja: que el cliente peruano «todavía no está online». Lo está, de forma masiva y sobre todo desde el celular. Eso cambia la conversación: la ventaja está en hacerlo mejor que el competidor que también está ahí. Y un negocio sin presencia digital ordenada genera sospecha.",
        dato: {
          cifra: "82%",
          texto: "de la población peruana usa internet —28.4 millones de personas—, y el 99.5 % de quienes usan internet está en al menos una red social. TikTok ya es la segunda plataforma del país.",
          fuente: "Digital 2026 Report — Perú",
        },
      },
      {
        h2: "La desconfianza es el freno principal, no el precio",
        parrafo:
          "Cuando una venta no se cierra, el vendedor suele concluir que estaba caro. En la mayoría de los casos lo que falló fue el riesgo percibido: el cliente no estaba seguro de que fueras a cumplir. Es una desconfianza razonable en un mercado donde mucha gente ha pagado por adelantado algo que no llegó. La consecuencia práctica es que reducir el riesgo suele mover más que bajar el precio, y cuesta menos.",
        tabla: {
          cabeceras: ["Lo que el cliente teme", "Lo que lo desactiva"],
          filas: [
            ["Que no exista el negocio de verdad", "Dirección, fotos reales del local, RUC visible, perfil de empresa verificado"],
            ["Pagar y que no llegue", "Pago contra entrega, adelanto parcial, comprobante formal"],
            ["Que no le respondan después", "Tiempo de respuesta corto y un canal donde ya te escribió antes"],
            ["Que le vendan humo", "Casos con cifras, reseñas recientes, hablar también de lo que no haces"],
            ["Que sea peor de lo que parece", "Fotos sin retoque, video del producto real, política de cambios clara"],
          ],
        },
      },
      {
        h2: "WhatsApp es el canal principal",
        parrafo:
          "En Perú, la conversación comercial ocurre en WhatsApp. Un formulario que promete respuesta «en 24 a 48 horas» compite contra un chat que responde en minutos, y pierde. Esto tiene una consecuencia incómoda para muchas webs: el botón más importante es el que abre una conversación. Y la contraparte es que si abres ese canal tienes que atenderlo: un WhatsApp que no responde hace más daño que no tenerlo.",
        nota: {
          titulo: "Un detalle que cambia la tasa de respuesta",
          texto: "Una llamada de un número desconocido a menudo no se contesta; un mensaje escrito, casi siempre se lee. Si tu proceso comercial arranca llamando, prueba a arrancar escribiendo y llamar después de la primera respuesta.",
        },
      },
      {
        h2: "Segmentar por momento, no solo por perfil",
        parrafo:
          "Edad, distrito y nivel socioeconómico describen a la persona, pero no explican por qué compra hoy y no el mes pasado. Lo que suele explicarlo es el momento: un cambio de trabajo, un hijo que entra al colegio, una campaña escolar, una fiesta patronal, la gratificación. Construir el calendario de esos momentos para tu categoría rinde más que afinar el rango de edad, y es información que sale de tus propias ventas del año pasado.",
        bullets: [
          { titulo: "Momentos del calendario", texto: "campaña escolar, Fiestas Patrias, Navidad, vendimia. Marcan picos previsibles que se pueden preparar con semanas de anticipación." },
          { titulo: "Momentos de la vida", texto: "mudanza, negocio nuevo, ascenso, boda. No se pueden predecir uno a uno, pero sí estar presente cuando alguien los busca." },
          { titulo: "Momentos de urgencia", texto: "algo se rompió, hay que entregar mañana. Aquí gana quien responde primero, no quien tiene mejor precio." },
        ],
      },
    ],
    faq: [
      {
        q: "¿En qué se diferencia el consumidor peruano de otros?",
        a: "Más que en gustos, en el peso que le da a la confianza y en el canal donde conversa. El riesgo percibido —que no cumplan, que no respondan— pesa mucho en la decisión, y la conversación comercial ocurre por mensajería y no por correo o formulario. Una estrategia copiada de otro mercado suele fallar justamente en esos dos puntos.",
      },
      {
        q: "¿Es cierto que en Perú todo se decide por precio?",
        a: "Es cierto cuando el cliente no percibe ninguna otra diferencia. Cuando dos opciones parecen iguales, el precio es el único criterio disponible. La salida es dar razones visibles para elegirte: prueba social, garantías, velocidad de respuesta o una especialización clara.",
      },
      {
        q: "¿Cómo genero confianza si mi negocio es nuevo?",
        a: "Con señales verificables en vez de adjetivos: fotos reales de tu local y tu equipo, datos formales de la empresa, un perfil de empresa verificado, y respuestas rápidas y concretas. Los primeros clientes se consiguen quitando motivos para desconfiar, no añadiendo promesas.",
      },
      {
        q: "¿Sirve segmentar solo por nivel socioeconómico?",
        a: "Sirve para dimensionar el mercado, no para escribir el mensaje. Dos personas del mismo nivel compran cosas distintas según su momento y su actitud. Cruzar el perfil con el motivo de compra da campañas mucho más precisas.",
      },
      {
        q: "¿Cada cuánto cambia este comportamiento?",
        a: "Los frenos de fondo —desconfianza, aversión al riesgo, preferencia por la conversación directa— son bastante estables. Lo que cambia rápido son las plataformas donde ocurre: la migración de atención hacia el video corto de los últimos años es el ejemplo más claro.",
      },
    ],
    cierre: "En Suggestion empezamos por cómo decide tu cliente y recién después elegimos canales. Los planes de marketing digital cuestan S/1,500, S/2,500 y S/4,500 al mes más IGV; la consultoría cero es una reunión de 30 minutos, gratis, para ver tu caso.",
    moneyPage: { label: "Ver planes y precios de marketing digital", href: "/servicios/marketing-digital" },
    relacionados: ["psicologia-de-ventas", "que-es-neuromarketing"],
  },
  {
    slug: "psicologia-de-ventas",
    categoria: "psicologia-de-mercado",
    title: "Psicología de Ventas: 6 Gatillos que Funcionan | Suggestion",
    description:
      "6 gatillos de la psicología de ventas para vender más sin manipular ni quemar tu marca. Principios reales aplicados al marketing peruano.",
    h1: "6 gatillos de la psicología de ventas (sin trucos baratos)",
    excerpt:
      "Los gatillos mentales funcionan porque así decide el cerebro. Usados con honestidad, aceleran la venta. Usados con humo, queman tu marca. Aquí los 6 que sí valen.",
    enCorto: [
      "Los 6 gatillos que funcionan son reciprocidad, prueba social, autoridad, escasez, compromiso y coherencia, y aversión a la pérdida.",
      "Funcionan porque el cerebro decide por atajos. Cada uno tiene que apoyarse en algo verdadero: la escasez falsa y los testimonios inventados funcionan una vez y destruyen la confianza.",
      "Se prueban cambiando una sola cosa a la vez y mirando citas o ventas.",
    ],
    imagen: { src: "/assets/blog/hero-psicologia-de-ventas.webp", alt: "Exhibición nocturna de una camioneta Mitsubishi en la Plaza de Armas de Ica, con visitantes pidiendo información", w: 1200, h: 750 },
    date: "2026-04-15",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Los 6 gatillos",
        bullets: [
          { titulo: "Reciprocidad", texto: "da valor primero (un diagnóstico, un consejo) y la gente querrá devolver el gesto." },
          { titulo: "Prueba social", texto: "casos y testimonios reales bajan la desconfianza." },
          { titulo: "Autoridad", texto: "demostrar que sabes (datos, resultados) genera confianza." },
          { titulo: "Escasez", texto: "lo limitado se valora más —solo si es real." },
          { titulo: "Compromiso y coherencia", texto: "un pequeño “sí” inicial facilita el “sí” grande." },
          { titulo: "Aversión a la pérdida", texto: "muestra lo que se pierde por no actuar." },
        ],
      },
      {
        h2: "La regla de oro",
        parrafo:
          "Cada gatillo debe apoyarse en algo verdadero. La escasez falsa, los testimonios inventados y la urgencia de mentira funcionan una vez y destruyen la confianza para siempre.",
      },
      {
        h2: "Dónde aplicarlos",
        parrafo:
          "En tus anuncios, landings y guiones de venta. El mismo presupuesto de pauta rinde más cuando el mensaje activa los gatillos correctos.",
      },
      {
        h2: "Por qué funcionan: cómo decide realmente el cerebro",
        parrafo:
          "Son atajos que el cerebro usa porque no puede analizar todo con calma. Decidir a fondo cuesta energía y tiempo, así que la mayoría de decisiones cotidianas se toman por vía rápida —intuición, contexto, lo que hacen los demás— y solo después buscamos razones para justificarlas. Por eso una persona puede explicarte con argumentos impecables una compra que hizo en tres segundos. Por eso se escribe para que la vía rápida no encuentre motivos para frenar.",
        bullets: [
          { titulo: "El esfuerzo es un costo", texto: "un formulario largo, un precio confuso o un proceso poco claro no solo molestan: se leen como riesgo, y ante el riesgo la respuesta por defecto es no hacer nada." },
          { titulo: "Lo familiar se percibe como más seguro", texto: "por eso la repetición coherente funciona, y por eso cambiar de mensaje cada mes cuesta caro." },
          { titulo: "El contexto define el valor", texto: "el mismo precio parece caro o barato según con qué se compare. La comparación se la das tú o se la inventa el cliente." },
        ],
      },
      {
        h2: "Cómo se ve cada gatillo en un anuncio real",
        parrafo:
          "El error habitual es dejar el gatillo en abstracto. Estos son los mismos seis, escritos como aparecerían en una pieza concreta.",
        bullets: [
          { titulo: "Reciprocidad", texto: "en vez de «contáctanos», entregar algo aprovechable sin condiciones: un diagnóstico, una plantilla, una respuesta útil. La deuda de gratitud es real y no hace falta forzarla." },
          { titulo: "Prueba social", texto: "«8 autos vendidos en 2 eventos» dice más que «somos líderes». Un número verificable pesa más que cualquier adjetivo." },
          { titulo: "Autoridad", texto: "mostrar el método, no el título. Explicar cómo se hace algo demuestra que sabes hacerlo mejor que declararlo." },
          { titulo: "Escasez", texto: "solo si el límite existe: quedan tres cupos este mes, la promoción termina el viernes de verdad. Si el «último día» se repite cada semana, deja de funcionar y ensucia la marca." },
          { titulo: "Compromiso y coherencia", texto: "pedir un paso pequeño antes del grande. Una pregunta respondida por WhatsApp acerca más a la cita que un botón de «comprar»." },
          { titulo: "Aversión a la pérdida", texto: "contar qué cuesta no decidir —el precio que sube el próximo mes, el mes de agenda vacía— en vez de repetir lo bueno que es tu producto." },
        ],
      },
      {
        h2: "Los que NO deberías usar",
        parrafo:
          "Hay técnicas que funcionan en el corto plazo y que se pagan después. Todas comparten el mismo problema: le enseñan al cliente que tus mensajes no son fiables. Y en cualquier mercado donde la gente se conoce y se pregunta entre sí, esa reputación se propaga mucho más rápido de lo que cualquier campaña puede reparar.",
        tabla: {
          cabeceras: ["Gatillo", "Uso honesto", "Uso que quema la marca"],
          filas: [
            ["Escasez", "Quedan tres cupos este mes y es verdad", "«Últimas unidades» permanente"],
            ["Urgencia", "La promoción termina el viernes y termina", "Cuenta regresiva que se reinicia al recargar"],
            ["Prueba social", "Casos reales con cifras verificables", "Testimonios comprados o inventados"],
            ["Autoridad", "Mostrar el método y los resultados", "Premios y sellos que nadie puede comprobar"],
            ["Anclaje de precio", "Comparar con la alternativa real", "Tachar un precio que nunca existió"],
          ],
        },
        nota: {
          tipo: "aviso",
          titulo: "La prueba de la transparencia",
          texto: "Si te incomodaría que el cliente supiera exactamente cómo montaste ese mensaje, no lo uses.",
        },
      },
      {
        h2: "Cómo saber si tu mensaje está funcionando",
        parrafo:
          "La psicología de ventas se puede probar, y probarla evita discusiones de gustos. Lo único que hace falta es cambiar una cosa a la vez y darle volumen suficiente para que el resultado no sea azar. Cambiar el titular y la imagen y el público a la vez y ver que mejoró no enseña nada, porque no sabes qué lo movió. Y cuidado con la métrica que se mira: un anuncio que dispara los clics pero no las citas no está persuadiendo, solo está llamando la atención.",
        bullets: [
          { titulo: "Una variable por prueba", texto: "titular, o imagen, o llamada a la acción. Nunca las tres." },
          { titulo: "Mira la métrica del final", texto: "citas o ventas, no clics. El clic barato es la trampa más común." },
          { titulo: "Da tiempo suficiente", texto: "con pocos resultados, cualquier diferencia es ruido. Decidir con veinte datos es tirar una moneda con más pasos." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Los gatillos mentales son manipulación?",
        a: "Lo son cuando el argumento es falso. La escasez es honesta si el límite existe y manipuladora si te lo inventas; la prueba social es honesta si los testimonios son reales. El gatillo no es el problema: describe cómo decidimos las personas. Lo que se juzga es si lo que dice es verdad.",
      },
      {
        q: "¿Qué es la psicología de mercado?",
        a: "Es el estudio de cómo deciden realmente las personas cuando compran: qué las frena, qué las acelera y qué peso tienen la emoción, el contexto y lo que hacen los demás. Aplicada al marketing sirve para escribir mensajes que encajan con cómo se toma la decisión, en vez de asumir que el cliente compara opciones con una hoja de cálculo.",
      },
      {
        q: "¿En qué se diferencia del neuromarketing?",
        a: "El neuromarketing mide respuestas del cuerpo y del cerebro —atención, mirada, reacción emocional— con instrumentos. La psicología de ventas trabaja con principios de comportamiento ya establecidos y los aplica al mensaje. Una necesita laboratorio; la otra se puede usar mañana en un anuncio.",
      },
      {
        q: "¿Cuál de los seis gatillos funciona mejor?",
        a: "Depende del freno que tenga tu cliente. Si desconfía, prueba social y autoridad. Si duda del momento, escasez y aversión a la pérdida. Si le da pereza empezar, reciprocidad y un primer paso pequeño. Aplicar los seis a la vez en la misma pieza suele conseguir que no se note ninguno.",
      },
      {
        q: "¿Sirven igual en negocios que venden a empresas?",
        a: "Sirven, pero cambia el peso. En B2B la decisión es más lenta, hay más de una persona implicada y el riesgo personal de equivocarse pesa mucho: la autoridad y la prueba social —casos de empresas parecidas— rinden bastante más que la urgencia.",
      },
    ],
    cierre: "En Suggestion escribimos campañas que persuaden con argumentos verdaderos y las medimos en ventas cerradas, no en clics. La gestión de anuncios cuesta S/800, S/1,500 o S/3,000 al mes más IGV, aparte de la inversión en anuncios.",
    moneyPage: { label: "Ver planes y precios de publicidad digital", href: "/servicios/publicidad-digital" },
    relacionados: ["que-es-neuromarketing", "comportamiento-del-consumidor-peruano"],
  },
  {
    slug: "publicidad-inmobiliaria-en-redes",
    categoria: "inmobiliario",
    title: "Publicidad Inmobiliaria en Redes: Qué Funciona | Suggestion",
    description:
      "Cómo hacer publicidad inmobiliaria en redes que genera citas. Formatos, mensajes y errores a evitar en Meta Ads para proyectos.",
    h1: "Publicidad inmobiliaria en redes: qué funciona en Perú",
    excerpt:
      "Vender un lote o departamento por redes no es subir fotos bonitas y esperar. Es atraer al comprador correcto, filtrar curiosos y llevarlo a una cita. Esto es lo que funciona.",
    enCorto: [
      "Lo que funciona: video y recorridos con dron, mensajes de valorización como «precio de lanzamiento», segmentación por intención y zona, y formularios conectados a WhatsApp.",
      "El formulario instantáneo da más leads y más baratos, pero con más ruido; una landing propia da menos volumen y mejor intención.",
      "La publicidad genera el interés y el seguimiento lo convierte en cita: sin respuesta rápida, pagas por leads que se enfrían.",
    ],
    imagen: { src: "/assets/blog/hero-publicidad-inmobiliaria-en-redes.webp", alt: "Vista de dron de las áreas comunes de Paso Alto: losa deportiva techada, veredas y áreas verdes", w: 1200, h: 750 },
    date: "2026-04-22",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Lo que funciona",
        foto: propia("/assets/blog/post-inmobiliario-mirador.webp", 1000, 1000, "Publicación de La Reserva que invita a conocer su mirador panorámico, con una pareja bajo la pérgola mirando el paisaje", "Post para La Reserva sobre su mirador panorámico."),
        bullets: [
          { titulo: "Video y recorridos (incluido dron)", texto: "el inmueble se vende mostrándolo bien; la toma aérea vende ubicación y avance de obra." },
          { titulo: "Mensajes de valorización", texto: "“precio de lanzamiento”, “etapa inicial”, “antes que suba” mueven al inversor." },
          { titulo: "Segmentación por intención y zona", texto: "llegar a quien puede comprar." },
          { titulo: "Formularios + WhatsApp", texto: "captura el dato y responde al instante." },
        ],
      },
      {
        h2: "Lo que no funciona (y quema presupuesto)",
        bullets: [
          { texto: "Vender solo “metros y precio” sin aspiración." },
          { texto: "No filtrar: terminas con cientos de curiosos y cero citas." },
          { texto: "Tardar en responder al lead (se enfría en minutos)." },
        ],
      },
      {
        h2: "Del lead a la cita",
        parrafo:
          "La publicidad genera el interés; el seguimiento lo convierte en cita. Sin un CRM y respuesta rápida, pagas por leads que se enfrían. Es lo que explica un caso medido de venta de lotes: 18 lotes cerrados por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote (resultado medido al 29 de septiembre de 2026).",
        enlaces: [{ label: "Caso Ceinys: 18 lotes cerrados a S/230.51 de publicidad por lote", href: "/casos/ceinys-septiembre-2026" }],
      },
      {
        h2: "Cómo segmentar sin tirar el presupuesto",
        parrafo:
          "En inmobiliario, el error más caro es enseñarle el anuncio a quien no puede comprar. Segmentar por «interesados en bienes raíces» suena lógico y es de lo peor que puedes hacer: ese interés lo tiene también quien mira propiedades por entretenimiento. Lo que sirve es acotar por señales que se parezcan a las de tus compradores reales, y para eso tienes que mirar quiénes te compraron el año pasado antes de tocar el administrador de anuncios.",
        bullets: [
          { titulo: "Radio geográfico realista", texto: "el radio se define por de dónde vienen los que compran. En proyectos de segunda vivienda, el comprador suele vivir a horas de distancia." },
          { titulo: "Públicos similares a tus clientes", texto: "cargar la lista de quienes ya compraron y pedir a la plataforma gente parecida rinde más que cualquier interés predefinido." },
          { titulo: "Quien ya interactuó", texto: "los que vieron el 75% de tu video o entraron a la landing valen mucho más que un público frío, y cuestan menos por resultado." },
          { titulo: "Excluir a los que ya compraron", texto: "obvio y casi nadie lo hace: sigues pagando por mostrarle el proyecto a quien ya firmó." },
        ],
      },
      {
        h2: "Formulario instantáneo o landing: cuál conviene",
        parrafo:
          "Es la decisión que más cambia la calidad del lead y casi siempre se toma sin pensar. El formulario instantáneo de la plataforma se llena solo con los datos de la cuenta: consigue muchísimos más contactos y bastante más baratos, pero también más gente que dio un toque sin querer. La landing obliga a salir de la red y escribir los datos, así que trae menos leads, más caros y mucho mejor informados. Depende de dónde tengas el cuello de botella. Si tu equipo comercial está ocioso, formulario instantáneo. Si está saturado llamando a gente que no contesta, landing.",
        bullets: [
          { titulo: "Formulario instantáneo", texto: "volumen y bajo costo por lead, a cambio de más ruido. Añadir una pregunta abierta reduce el relleno accidental." },
          { titulo: "Landing propia", texto: "menos volumen, mejor intención, y te deja medir todo lo que pasa después con tus propias herramientas." },
          { titulo: "WhatsApp directo", texto: "el que menos fricción tiene en Perú, pero no deja un registro ordenado salvo que lo conectes a un CRM." },
        ],
        tabla: {
          cabeceras: ["", "Formulario instantáneo", "Landing propia"],
          filas: [
            ["Volumen de leads", "Alto", "Bajo"],
            ["Costo por lead", "Bajo", "Más alto"],
            ["Calidad del contacto", "Variable: hay formularios llenados por accidente", "Mejor: hubo intención de escribir"],
            ["Datos que puedes pedir", "Los de la cuenta, poco más", "Los que necesites"],
            ["Qué puedes medir después", "Poco: pasa dentro de la red", "Todo: es tu web"],
            ["Cuándo conviene", "Equipo comercial con capacidad libre", "Equipo saturado de leads que no califican"],
          ],
        },
      },
      {
        h2: "Cómo se estructura una campaña por fases",
        parrafo:
          "Un proyecto no se anuncia igual en el mes uno que en el seis, y meter todo el presupuesto en «captación» desde el primer día es la forma habitual de agotar el público y ver cómo sube el costo por lead semana a semana. La estructura que aguanta divide la inversión en tres frentes que conviven: alguien que no te conoce, alguien que ya te vio y alguien que ya dejó sus datos y no ha venido.",
        bullets: [
          { titulo: "Descubrimiento", texto: "video de recorrido a público frío. Objetivo: que la gente correcta sepa que el proyecto existe y dónde está." },
          { titulo: "Captación", texto: "formulario o landing a quienes ya mostraron interés. Aquí es donde el costo por lead tiene sentido mirarlo." },
          { titulo: "Recuperación", texto: "a quien dejó datos y no agendó. Un avance de obra o un cambio de condiciones da un motivo nuevo para volver a aparecer." },
        ],
      },
      {
        h2: "Por qué sube tu costo por lead con el tiempo",
        parrafo:
          "Casi todas las campañas inmobiliarias empiezan bien y se van encareciendo, y la explicación rara vez es que «el algoritmo cambió». En una ciudad el público disponible es finito: cuando llevas semanas mostrando el mismo anuncio a la misma gente, los que iban a responder ya respondieron y el resto lo ignora. Eso se ve en la frecuencia —cuántas veces ve tu anuncio la misma persona— antes de que se note en el costo. La solución es cambiar el creativo o abrir público nuevo. Subir el presupuesto sin cambiar nada solo acelera el desgaste.",
      },
    ],
    faq: [
      {
        q: "¿Qué red funciona mejor para publicidad inmobiliaria en Perú?",
        a: "Meta —Facebook e Instagram— concentra la mayor parte de la captación porque permite generar demanda y segmentar por zona con precisión. Google sirve para capturar a quien ya está buscando activamente un proyecto o un distrito concreto, que suele ser menos gente pero con intención más alta. La mayoría de proyectos usa ambos con presupuestos muy distintos.",
      },
      {
        q: "¿Conviene poner el precio en los anuncios de lotes?",
        a: "Depende de tu cuello de botella. Ponerlo reduce el volumen de leads y sube su calidad, porque filtra a quien no puede pagarlo. No ponerlo genera más contactos y más trabajo de calificación. Si tu equipo se pasa el día llamando a gente que no califica, ponerlo casi siempre mejora el resultado final aunque el costo por lead suba.",
      },
      {
        q: "¿Cuánto tarda en verse resultado una campaña inmobiliaria?",
        a: "Los leads llegan en días; las ventas, no. El ciclo de decisión de un inmueble se mide en semanas o meses, así que juzgar una campaña por las ventas de la primera quincena lleva a apagarla justo cuando empezaba a llenar el embudo. Lo que sí se puede evaluar pronto es el costo por lead y, sobre todo, el porcentaje que llega a visita.",
      },
      {
        q: "¿Sirve el retargeting en proyectos inmobiliarios?",
        a: "Es donde mejor funciona, precisamente porque la decisión es lenta. Quien vio el recorrido completo o entró a la landing y no dejó datos sigue siendo un candidato semanas después, y volver a aparecer con el avance de obra cuesta una fracción de lo que cuesta un público frío.",
      },
      {
        q: "¿Por qué recibo muchos leads y ninguna visita?",
        a: "Suele ser una de tres: el anuncio promete algo que el proyecto no es, el formulario es tan fácil que se llena sin intención, o el primer contacto tarda demasiado. Antes de tocar la campaña vale la pena medir cuánto se tarda en llamar al primer lead del día: si la respuesta se cuenta en horas, el problema no está en la pauta.",
      },
    ],
    cierre: "En Suggestion conectamos pauta, página del proyecto, dron y CRM, y medimos en lotes vendidos: 18 lotes cerrados por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote (resultado medido al 29 de septiembre de 2026).",
    moneyPage: { label: "Ver marketing inmobiliario: servicios y casos", href: "/marketing-inmobiliario" },
    relacionados: ["marketing-inmobiliario-ejemplos", "vender-proyecto-en-preventa"],
  },
  {
    slug: "marketing-para-restaurantes",
    categoria: "sectores",
    title: "Marketing para Restaurantes: Cómo Llenar Mesas | Suggestion",
    description:
      "Marketing para restaurantes que llena los días flojos: búsqueda local y reseñas, contenido que da hambre, promociones que no queman el margen y qué medir.",
    h1: "Estrategias de marketing para restaurantes que llenan mesas",
    excerpt:
      "Un buen restaurante con mesas vacías un martes no tiene un problema de comida: tiene un problema de marketing. Estas estrategias llenan los días flojos y suben el ticket.",
    enCorto: [
      "Lo primero es que te encuentren en el mapa, con ficha verificada, horarios reales, fotos actuales y reseñas recientes.",
      "Las reseñas se piden en el momento: al pagar, con un QR en la cuenta o en la mesa que lleve directo a escribirla.",
      "Para llenar los días flojos, mueve el día y no el precio: una propuesta que solo existe de martes a jueves. Mide reservas, pedidos y ticket promedio.",
    ],
    imagen: { src: "/assets/blog/hero-marketing-para-restaurantes.webp", alt: "Tarjeta de mesa con QR para pedir reseñas, la semana con martes a jueves destacados y los números que mide un restaurante", w: 1200, h: 750 },
    date: "2026-04-29",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Estrategias que funcionan",
        bullets: [
          { titulo: "Contenido que da hambre", texto: "fotos y video reales del plato venden más que cualquier texto." },
          { titulo: "Promociones para días flojos", texto: "un incentivo de martes a jueves equilibra la semana." },
          { titulo: "Reseñas en Google", texto: "el comensal decide por las estrellas; pedirlas activamente cambia el juego." },
          { titulo: "Publicidad local geolocalizada", texto: "llegar a quien está cerca y con hambre ahora." },
          { titulo: "Fidelización", texto: "un cliente que vuelve cuesta menos que uno nuevo." },
        ],
      },
      {
        h2: "El error típico",
        parrafo:
          "Postear por postear sin objetivo. El contenido tiene que llevar a una acción: reservar, pedir delivery o visitar. Bonito no es lo mismo que rentable.",
      },
      {
        h2: "Mide lo que importa",
        parrafo: "Reservas, pedidos y ticket promedio. No seguidores.",
      },
      {
        h2: "Antes que Instagram, que te encuentren en el mapa",
        foto: propia("/assets/blog/salon-restaurante-al-toque.webp", 1100, 825, "Salón de Al Toque Venezolano con sus mesas, la pared con el nombre del local y un árbol decorativo de flores amarillas", "Salón de Al Toque Venezolano. Fotos así, del local como es hoy, son las que van en la ficha de Google."),
        parrafo:
          "La mayoría de restaurantes invierte su energía en redes y descuida el sitio donde se decide: la búsqueda local. Cuando alguien tiene hambre y busca dónde comer cerca, no abre Instagram, abre el mapa. Quien busca así está a punto de decidir. Un perfil de empresa completo —horarios correctos, fotos reales del local y de los platos, carta actualizada y reseñas recientes— convierte mejor que cualquier campaña, y no tiene costo por clic.",
        dato: {
          cifra: "76%",
          texto: "de quienes buscan en el celular algo cercano visita un negocio relacionado en menos de un día. Es el tipo de búsqueda que menos tarda en convertirse en una visita real.",
          fuente: "Think with Google, estudio de 2016 en Estados Unidos",
        },
        nota: {
          titulo: "Antes de pagar publicidad",
          texto: "Comprueba que tu ficha esté verificada, con el horario real —incluidos feriados—, la ubicación exacta en el mapa y fotos que representen lo que sirves hoy. Un perfil abandonado hace que la publicidad traiga gente a un local que parece cerrado.",
        },
      },
      {
        h2: "Las reseñas se piden",
        parrafo:
          "Casi ningún cliente contento escribe una reseña por iniciativa propia; el que sí escribe sin que se lo pidan suele ser el que se fue molesto. Por eso un restaurante con buena comida puede acabar con una nota mediocre: no es que tenga muchos detractores, es que solo ellos hablan. Pedirlas de forma sistemática corrige ese sesgo, y no requiere ninguna herramienta.",
        pasos: [
          { titulo: "Elige el momento", texto: "justo después de una experiencia buena, cuando pagan y todavía están en la mesa. Un mensaje al día siguiente rinde una fracción." },
          { titulo: "Hazlo fácil", texto: "un QR en la cuenta o en la mesa que lleve directo a escribir la reseña. Cada paso extra pierde a la mitad." },
          { titulo: "Que lo pida una persona", texto: "el mesero que atendió, en una frase. Convierte mucho más que un cartel." },
          { titulo: "Responde a todas", texto: "sobre todo a las malas, sin discutir y ofreciendo solucionarlo. La respuesta la lee el próximo cliente." },
          { titulo: "Nunca las compres", texto: "las plataformas las detectan y penalizan la ficha completa. El daño dura más que el beneficio." },
        ],
      },
      {
        h2: "Cada canal resuelve un problema distinto",
        parrafo:
          "«Hacer marketing» para un restaurante no es una sola cosa. Antes de repartir tiempo y presupuesto conviene saber qué problema tienes: que no te conocen, que no te encuentran, que no vuelven o que el martes está vacío.",
        tabla: {
          cabeceras: ["Canal", "Qué problema resuelve", "Cuándo priorizarlo"],
          filas: [
            ["Perfil de empresa y mapa", "Que no te encuentren cuando ya tienen hambre", "Siempre. Es lo primero y no cuesta pauta"],
            ["Instagram y TikTok", "Que no te conozcan ni deseen tu plato", "Para construir demanda y atraer público nuevo"],
            ["Publicidad geolocalizada", "Llenar un día concreto o lanzar algo", "Cuando hay una promoción con fecha"],
            ["WhatsApp", "Reservas y pedidos sin fricción", "En cuanto el volumen de mensajes supere al mesero"],
            ["Fidelización", "Que vengan una vez y no vuelvan", "Cuando ya llenas fines de semana"],
          ],
          nota: "El orden no es negociable: sin ficha ordenada, todo lo demás trae gente a un sitio que parece cerrado.",
        },
      },
      {
        h2: "Promociones que no queman tu margen",
        parrafo:
          "El descuento es la herramienta más fácil y la más cara. Rebajar el precio de lo que ya vendes bien te quita margen sin traer a nadie nuevo, y acostumbra al cliente a esperar la rebaja. Las promociones que funcionan no bajan el precio: cambian el comportamiento —el día, la hora o lo que pide el cliente.",
        bullets: [
          { titulo: "Mueve el día, no el precio", texto: "una propuesta que solo existe de martes a jueves llena los días flojos sin tocar lo que cobras el sábado." },
          { titulo: "Sube el ticket en vez de bajarlo", texto: "una combinación que añade entrada o bebida deja más margen que un porcentaje de descuento sobre el plato." },
          { titulo: "Pon un motivo", texto: "una promoción con una razón —temporada, aniversario, plato nuevo— no le enseña al cliente que tu precio normal está inflado." },
          { titulo: "Ponle fecha de fin y respétala", texto: "la que se renueva sola deja de ser promoción y pasa a ser tu precio." },
        ],
      },
      {
        h2: "Qué medir, en concreto",
        parrafo:
          "Un restaurante no necesita un panel complicado. Con cuatro números apuntados cada semana se ve casi todo lo que hace falta decidir, y ninguno de ellos es «seguidores».",
        tabla: {
          cabeceras: ["Número", "Qué te dice", "Dónde sale"],
          filas: [
            ["Reservas y pedidos por día", "Qué días están flojos", "Tu propio registro"],
            ["Ticket promedio", "Si las promociones suman o restan margen", "Caja"],
            ["Reseñas nuevas y calificación promedio", "Si el sistema de pedirlas funciona", "Tu perfil de empresa"],
            ["Clientes que vuelven", "Si el problema es atraer o retener", "Reservas o programa de fidelización"],
          ],
        },
      },
    ],
    faq: [
      {
        q: "¿Qué es lo primero que debe hacer un restaurante en marketing?",
        a: "Ordenar su presencia en la búsqueda local: ficha verificada, horarios reales, ubicación exacta, fotos actuales y reseñas recientes. Es donde ocurre la decisión con más intención —quien busca dónde comer cerca ya tiene hambre— y no requiere presupuesto de publicidad.",
      },
      {
        q: "¿Cómo lleno el restaurante los días de semana?",
        a: "Con una propuesta que solo exista esos días, para que no se pasen a ella los clientes que igual iban a venir el fin de semana. Funciona mejor cambiar el comportamiento —un menú de mediodía, una noche temática— que rebajar el precio de lo que ya vendes.",
      },
      {
        q: "¿Cuántas reseñas necesito?",
        a: "Más que una cifra concreta, importa el flujo: es mejor recibir unas pocas cada semana que muchas de golpe y ninguna en un año. Las reseñas antiguas pesan menos, y una nota alta con la última reseña de hace dos años genera desconfianza.",
      },
      {
        q: "¿Vale la pena estar en apps de delivery?",
        a: "Depende de tu margen. Las comisiones son altas, así que un plato pensado para el local puede dejar de ser rentable en delivery. Muchos restaurantes lo resuelven con una carta distinta para ese canal en vez de renunciar a él o perder dinero en cada pedido.",
      },
      {
        q: "¿Publicar todos los días en redes ayuda?",
        a: "Publicar por publicar, no. Lo que mueve la aguja es el contenido que provoca una acción concreta —reservar, pedir, venir hoy— y que muestre comida real bien grabada. Tres publicaciones que dan hambre valen más que treinta de relleno.",
      },
    ],
    cierre: "En Suggestion trabajamos el marketing de restaurantes y hoteles para llenar mesas y habitaciones en los días flojos. En turismo, una sola campaña de un hotel generó 75 reservas.",
    moneyPage: { label: "Ver marketing para turismo y restaurantes", href: "/marketing-turismo" },
    relacionados: ["como-conseguir-mas-pacientes", "como-promocionar-un-hotel"],
  },
  {
    slug: "como-conseguir-mas-pacientes",
    categoria: "sectores",
    title: "Cómo Conseguir Más Pacientes para tu Clínica | Suggestion",
    description:
      "Cómo conseguir más pacientes para tu clínica o consultorio sin quemar presupuesto: publicidad segmentada, web de confianza y seguimiento.",
    h1: "Cómo conseguir más pacientes para tu clínica o consultorio",
    excerpt:
      "Conseguir más pacientes depende de captar al correcto y no perderlo en el camino. Esto es lo que funciona en salud.",
    enCorto: [
      "Para captar pacientes: publicidad segmentada por especialidad y zona, una web que transmita confianza, reseñas reales y respuesta rápida.",
      "La cita perdida cuesta más que el lead caro: una confirmación por WhatsApp el día anterior reduce las ausencias y cuesta prácticamente nada.",
      "En publicidad de salud, las plataformas rechazan los anuncios que dan por hecho el estado de salud de quien los ve o que prometen resultados. Escribirlos en tercera persona suele bastar.",
    ],
    imagen: { src: "/assets/blog/hero-como-conseguir-mas-pacientes.webp", alt: "Recordatorio de cita por WhatsApp confirmado por la paciente y la agenda del día siguiente con citas confirmadas", w: 1200, h: 750 },
    date: "2026-05-06",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Las claves para captar pacientes",
        bullets: [
          { titulo: "Publicidad segmentada por especialidad y zona", texto: "llegar a quien busca tu servicio cerca de ti." },
          { titulo: "Una web que transmita confianza", texto: "en salud la confianza decide: testimonios, credenciales y claridad." },
          { titulo: "Reseñas reales", texto: "el paciente nuevo confía en la experiencia de otros." },
          { titulo: "Respuesta y recordatorios", texto: "responder rápido y recordar la cita reduce ausencias." },
        ],
      },
      {
        h2: "El sector dental: búsquedas con intención de cita",
        parrafo:
          "Quien busca un dentista suele necesitarlo pronto: es una búsqueda con intención de cita. Si tienes un consultorio dental, una campaña específica captura esa demanda.",
      },
      {
        h2: "No quemes presupuesto",
        parrafo:
          "Apuntar a “todos” gasta de más. Segmenta por especialidad, zona e intención, y conecta la publicidad con un buen seguimiento. Menos desperdicio, más citas.",
      },
      {
        h2: "Lo que sí y lo que no puedes decir en publicidad de salud",
        parrafo:
          "Salud es una de las categorías más reguladas por las plataformas y, además, está sujeta a las normas sanitarias y de publicidad del país. Antes de escribir un anuncio conviene saber dónde está la línea, porque una cuenta rechazada retrasa semanas. Como criterio práctico: puedes describir el servicio, la especialidad y la experiencia del equipo; no puedes prometer resultados, sugerir que el paciente tiene una condición ni usar imágenes de antes y después como argumento principal.",
        bullets: [
          { titulo: "Evita el «tú» diagnóstico", texto: "las plataformas rechazan anuncios que dan por hecho el estado de salud de quien los ve («¿tienes dolor de rodilla?»). Reformularlo en tercera persona suele bastar." },
          { titulo: "Nada de garantías", texto: "«resultados garantizados» o «cura definitiva» son rechazo seguro y, en varias especialidades, también un problema regulatorio." },
          { titulo: "Credenciales verificables", texto: "número de colegiatura, especialidad y años de ejercicio construyen más confianza que cualquier adjetivo, y no dan problemas de aprobación." },
        ],
      },
      {
        h2: "La cita perdida cuesta más que el lead caro",
        parrafo:
          "En consultorios y clínicas el problema rara vez es conseguir contactos: es que no lleguen. Una agenda con ausentismo alto desperdicia horas de profesional que ya estaban pagadas, y esas horas cuestan mucho más que el anuncio que trajo al paciente. Antes de subir el presupuesto de captación vale la pena mirar cuántas de las citas agendadas se convierten en consulta efectiva; en muchos casos, recuperar ese porcentaje llena la agenda sin gastar un sol más.",
        bullets: [
          { titulo: "Confirmación el día anterior", texto: "un recordatorio por WhatsApp reduce las ausencias de forma notable y cuesta prácticamente nada." },
          { titulo: "Cancelación fácil", texto: "parece contraintuitivo, pero permitir cancelar libera el espacio a tiempo para otro paciente en vez de perderlo." },
          { titulo: "Lista de espera", texto: "tener a quién llamar cuando se libera un turno convierte una cancelación en una consulta." },
        ],
      },
      {
        h2: "Las reseñas y el perfil local pesan más que la pauta",
        parrafo:
          "Cuando alguien busca un profesional de salud cerca, lo que decide muchas veces no es un anuncio sino lo que ve en el mapa: cuántas reseñas hay, de qué fecha son y cómo responde el consultorio a las críticas. Un perfil verificado, con horarios correctos, fotos reales del local y reseñas recientes convierte mejor que la mayoría de campañas, y no tiene costo por clic. Pedir la reseña en el momento adecuado —justo después de una consulta que salió bien, no por mensaje masivo semanas después— es lo que marca la diferencia entre tener tres reseñas y tener cincuenta.",
      },
      {
        h2: "El paciente que ya tienes vale más que el que persigues",
        parrafo:
          "En salud la recurrencia y la recomendación son el canal más rentable y el más ignorado. Un control anual recordado a tiempo, un tratamiento que quedó a medias o una familia que llega porque alguien quedó conforme cuestan una fracción de lo que cuesta captar a un desconocido. Antes de ampliar la inversión publicitaria conviene revisar la base de pacientes: cuántos no vuelven desde hace más de un año y cuántos dejaron un tratamiento incompleto. Casi siempre hay más agenda disponible ahí que en una campaña nueva.",
      },
    ],
    faq: [
      {
        q: "¿Cómo atraer pacientes a mi consultorio si recién empiezo?",
        a: "Empieza por lo que no depende de presupuesto: un perfil de empresa verificado con horarios y fotos reales, la especialidad y la zona claras en la web, y un canal de contacto que se responda rápido. Con esa base, una campaña pequeña segmentada por especialidad y distrito rinde mucho más que una grande sin ella.",
      },
      {
        q: "¿Qué presupuesto de publicidad necesita una clínica?",
        a: "La cifra importa menos que la relación entre el costo de captar un paciente y lo que ese paciente deja a lo largo del tratamiento. En especialidades donde el paciente vuelve varias veces, se puede pagar bastante más por la primera cita que en una consulta única. Calcula primero ese valor y el presupuesto se deduce solo.",
      },
      {
        q: "¿Por qué me rechazan los anuncios de salud?",
        a: "Casi siempre por interpelar directamente al usuario sobre su estado de salud, prometer resultados o usar imágenes de antes y después como gancho. Reescribir el mismo mensaje en tercera persona y sin promesa de resultado suele resolverlo.",
      },
      {
        q: "¿Sirven las reseñas para conseguir más pacientes?",
        a: "Mucho, y más que en otros sectores: en salud la decisión se toma por confianza. Lo que pesa no es solo la calificación promedio, sino la cantidad, lo recientes que sean y cómo responde el consultorio a las reseñas negativas.",
      },
      {
        q: "¿Cómo reduzco las citas a las que el paciente no llega?",
        a: "Con confirmación el día anterior, cancelación fácil y una lista de espera para cubrir los turnos libres. Es la mejora de rentabilidad más rápida en una agenda de salud, porque no requiere aumentar la captación.",
      },
    ],
    cierre: "En Suggestion la captación de pacientes se arma con publicidad segmentada, una web que dé confianza y seguimiento de cada consulta. Para empezar sin costo, la auditoría gratis en 48 horas revisa lo público de tu negocio —web, redes y anuncios visibles— y te entrega 3 mejoras.",
    moneyPage: { label: "Ver marketing para salud", href: "/marketing-salud" },
    relacionados: ["marketing-para-restaurantes", "marketing-para-clinicas-dentales"],
  },
  {
    slug: "posicionamiento-de-marca",
    categoria: "marca",
    title: "Posicionamiento de Marca: Guía Práctica | Suggestion",
    description:
      "Qué es el posicionamiento de marca, por qué define tu precio y tu cliente, y cómo lograrlo paso a paso. La base de toda marca que vende.",
    h1: "Posicionamiento de marca: qué es y cómo lograrlo",
    excerpt:
      "El posicionamiento es el lugar que tu marca ocupa en la mente de tu cliente. No es tu logo ni tu eslogan: es lo que la gente piensa y siente cuando te nombran. Y define cuánto puedes cobrar.",
    enCorto: [
      "El posicionamiento de marca es el lugar que ocupas en la mente del cliente frente a la competencia. Va más allá del logo y el eslogan, y define cuánto puedes cobrar.",
      "Se logra eligiendo a quién le hablas, tu diferencial real y una idea simple y propia, y sosteniéndola en todo. Querer ser todo para todos es el error más caro.",
      "Funciona cuando los clientes repiten tus palabras, te buscan por nombre y el precio deja de ser la discusión principal. Se construye en meses, no en semanas.",
    ],
    imagen: { src: "/assets/blog/hero-posicionamiento-de-marca.webp", alt: "Gorra de El Charcutero junto a un pack de cerveza y una caja de chorizo artesanal", w: 1200, h: 750 },
    date: "2026-05-13",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué es el posicionamiento de marca",
        parrafo:
          "Es la percepción que tu cliente tiene de ti frente a la competencia. Una marca bien posicionada no compite por precio: compite por significado. Por eso unas cobran más que otras por lo mismo.",
      },
      {
        h2: "Cómo lograrlo (paso a paso)",
        bullets: [
          { titulo: "Define a quién le hablas", texto: "no puedes posicionarte para todos." },
          { titulo: "Identifica tu diferencial real", texto: "qué haces distinto y mejor." },
          { titulo: "Elige el territorio que quieres ocupar", texto: "una idea simple y propia (la nuestra: “convertimos atención en ventas”)." },
          { titulo: "Sé coherente en todo", texto: "mensaje, identidad y experiencia alineados." },
          { titulo: "Repite y sostén", texto: "el posicionamiento se construye con consistencia en el tiempo." },
        ],
      },
      {
        h2: "El error más caro",
        parrafo:
          "Querer ser todo para todos. Una marca que dice mucho no dice nada. Posicionar es elegir —y renunciar a lo que no eres.",
      },
      {
        h2: "Cómo se escribe un posicionamiento en una frase",
        parrafo:
          "Un posicionamiento que no cabe en una frase no se va a sostener en el tiempo, porque nadie en el equipo lo va a recordar. La estructura clásica sigue funcionando porque obliga a decidir las cuatro cosas que importan: para quién, en qué categoría, qué prometes y por qué te van a creer. Escribirla es incómodo justamente porque cada hueco exige renunciar a algo.",
        bullets: [
          { titulo: "Para quién", texto: "el cliente concreto al que le sirves mejor que nadie. Si la respuesta es «cualquiera que necesite lo que vendo», todavía no hay posicionamiento." },
          { titulo: "En qué categoría", texto: "con qué te comparan en la cabeza del cliente. A veces la mejor decisión estratégica es cambiar de categoría en vez de competir mejor dentro de la actual." },
          { titulo: "Qué prometes", texto: "el beneficio principal, uno solo. Dos beneficios son cero beneficios." },
          { titulo: "Por qué te creen", texto: "la razón para creer: un dato, un método, una trayectoria, algo verificable. Sin esto, la promesa es publicidad." },
        ],
      },
      {
        h2: "Cómo saber si tu posicionamiento está funcionando",
        parrafo:
          "El posicionamiento no vive en tu manual de marca, vive en la cabeza de otras personas, así que la única forma de evaluarlo es escuchar. La prueba más barata y más brutal es preguntar a diez clientes que ya te compraron por qué te eligieron a ti, y comparar sus palabras con las tuyas. Cuando coinciden, el posicionamiento está entrando. Cuando cada uno dice algo distinto —o cuando todos dicen «porque estaban disponibles» o «porque eran más baratos»—, todavía no ocupas ningún lugar propio.",
        bullets: [
          { titulo: "Repiten tus palabras", texto: "cuando un cliente te explica a otro usando tu frase, el posicionamiento ya no depende de tu publicidad." },
          { titulo: "Te buscan por nombre", texto: "el aumento de búsquedas de tu marca es la señal más limpia de que ocupas un lugar." },
          { titulo: "El precio deja de ser la primera pregunta", texto: "cuando lo primero que preguntan es cómo trabajas y no cuánto cuestas, cambiaste de terreno." },
        ],
      },
      {
        h2: "Posicionamiento, identidad y rebranding no son lo mismo",
        foto: propia("/assets/blog/empaque-aura-andina-turmeric.webp", 1254, 1254, "Empaque negro con detalles cobre del suplemento Turmeric Reserva de Aura Andina", "Empaque de Aura Andina: el nombre en inglés y el «Reserva» lo presentan como producto premium."),
        parrafo:
          "Se confunden a diario y la confusión sale cara. El posicionamiento es la decisión estratégica: qué lugar quieres ocupar y para quién. La identidad visual es la consecuencia: cómo se ve y se oye esa decisión. Y el rebranding es el cambio de una o de las dos, normalmente porque el negocio cambió. Rediseñar el logo sin haber decidido el posicionamiento es la forma más cara de no cambiar nada: la marca se ve distinta y el cliente sigue pensando exactamente lo mismo de ella.",
      },
      {
        h2: "Cuánto tarda en notarse",
        parrafo:
          "Más de lo que casi nadie está dispuesto a esperar. Un posicionamiento se construye por repetición coherente, y la repetición necesita tiempo: los mismos mensajes, el mismo tono y las mismas decisiones sostenidos durante meses. El error habitual es cambiar de territorio cada trimestre porque «no está funcionando», justo cuando empezaba a calar. Si algo tiene que cambiar rápido son las campañas; el posicionamiento es lo que las mantiene apuntando al mismo sitio.",
      },
    ],
    faq: [
      {
        q: "¿Qué es el posicionamiento de marca en palabras simples?",
        a: "Es el lugar que tu marca ocupa en la cabeza del cliente cuando piensa en tu categoría. Es lo que la otra persona recuerda y siente cuando te nombran, comparado con las alternativas que conoce.",
      },
      {
        q: "¿En qué se diferencia del branding?",
        a: "El posicionamiento es la decisión —qué lugar quieres ocupar y para quién—. El branding es cómo se expresa esa decisión: nombre, identidad visual, tono, experiencia. Uno es la estrategia y el otro su ejecución; hacer el segundo sin el primero es decorar sin saber qué se está diciendo.",
      },
      {
        q: "¿Cómo elijo el territorio que quiero ocupar?",
        a: "Buscando el cruce entre tres cosas: algo que a tu cliente le importe, algo que tú puedas sostener mejor que la competencia y algo que nadie esté ocupando ya con fuerza. Si falta cualquiera de las tres, el territorio no se sostiene.",
      },
      {
        q: "¿Puede una empresa pequeña posicionarse frente a una grande?",
        a: "Suele ser más fácil, precisamente por ser pequeña: puede elegir un nicho estrecho y ser inequívocamente la mejor opción ahí, algo que una marca grande no puede hacer sin renunciar a volumen. Competir de frente en la misma categoría y con el mismo mensaje es lo que no funciona.",
      },
      {
        q: "¿Cada cuánto se debe revisar el posicionamiento?",
        a: "Se revisa cuando cambia el negocio —nuevo público, nueva oferta, nuevo mercado— o cuando la evidencia dice que los clientes te perciben de una forma que ya no te sirve. Cambiarlo por calendario o por cansancio interno es la forma más rápida de no llegar nunca a ocupar un lugar.",
      },
    ],
    cierre: "En Suggestion definimos el posicionamiento antes de diseñar nada. Los planes de branding cuestan S/1,800, S/3,500 y S/6,500, pago único más IGV.",
    moneyPage: { label: "Ver planes y precios de branding", href: "/servicios/branding" },
    relacionados: ["que-es-rebranding", "que-es-neuromarketing", "cuanto-cuesta-registrar-una-marca-en-indecopi"],
  },
  {
    slug: "ia-en-el-marketing",
    categoria: "ia-automatizacion",
    title: "IA en el Marketing: Qué Sí Funciona en 2027 | Suggestion",
    description:
      "Qué usos de la IA en marketing dan resultados reales y cuáles son ruido, por dónde empezar y qué cuidar con los datos de tus clientes. Guía 2027.",
    h1: "IA en el marketing: qué sí funciona en 2027 (y qué es ruido)",
    excerpt:
      "La IA está en todos los discursos de marketing, pero no todo lo que brilla vende. Aquí separamos lo que mueve resultados de lo que solo suena moderno.",
    enCorto: [
      "La IA sí funciona para producir borradores y variantes más rápido, automatizar respuestas y seguimiento, analizar datos y optimizar campañas.",
      "Es ruido creer que reemplaza la estrategia, o publicar contenido 100 % automático sin edición: se nota y daña la marca.",
      "Empieza por una sola tarea repetitiva y medible, anota cuánto te toma hoy y comprueba si ahorra tiempo.",
    ],
    imagen: { src: "/assets/blog/hero-ia-en-el-marketing.webp", alt: "Lo que la IA sí hace bien en marketing y lo que necesita siempre a una persona", w: 1200, h: 750 },
    date: "2026-05-20",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Lo que sí funciona",
        bullets: [
          { titulo: "Producción de contenido más rápida", texto: "borradores, variantes de anuncios e ideas: la IA acelera, tú editas con criterio." },
          { titulo: "Automatización de respuestas y seguimiento", texto: "chatbots y flujos que atienden al instante." },
          { titulo: "Análisis de datos y segmentación", texto: "encontrar patrones en tus clientes más rápido." },
          { titulo: "Optimización de campañas", texto: "las plataformas ya usan IA para pujar y segmentar mejor." },
        ],
      },
      {
        h2: "Lo que es ruido",
        bullets: [
          { titulo: "“La IA reemplaza la estrategia”", texto: "no. Ejecuta, no decide el rumbo." },
          { titulo: "Contenido 100% automático sin edición", texto: "se nota, suena genérico y daña la marca." },
          { titulo: "Herramientas mágicas que “venden solas”", texto: "no existen." },
        ],
      },
      {
        h2: "La regla",
        parrafo:
          "La IA es un multiplicador: potencia a un buen equipo y expone a uno malo. Úsala para ganar velocidad, no para apagar el criterio.",
      },
      {
        h2: "Dónde ayuda y dónde no",
        parrafo:
          "Lo que cambia es quién asume el costo del error. Cuando equivocarse es barato y se detecta al instante —un borrador flojo se reescribe—, la IA rinde. Cuando el error es caro o pasa desapercibido —un dato inventado en una propuesta, una decisión de rumbo—, sale mucho más cara de lo que ahorra.",
        tabla: {
          cabeceras: ["Tarea", "¿Ayuda la IA?", "Por qué"],
          filas: [
            ["Primeros borradores y variantes", "Sí, mucho", "Equivocarse es gratis y tú editas antes de publicar"],
            ["Responder preguntas frecuentes", "Sí", "Es repetitivo y previsible, justo lo que hace bien"],
            ["Resumir y ordenar información", "Sí", "Ahorra horas de lectura, tú validas lo importante"],
            ["Traducir y adaptar textos", "Sí, con revisión", "Buena base; el vocabulario técnico necesita ojo humano"],
            ["Decidir la estrategia", "No", "No conoce tu margen, tu equipo ni tu mercado real"],
            ["Datos y cifras para una propuesta", "No sin verificar", "Puede inventarlos con total aplomo"],
            ["Hablar con un cliente molesto", "No", "Requiere criterio y capacidad de ceder"],
          ],
        },
      },
      {
        h2: "Por dónde empezar sin quemar el intento",
        parrafo:
          "El fracaso típico es comprar una herramienta cara, usarla dos semanas y abandonarla. Suele funcionar mejor al revés: empezar por una tarea concreta que te robe tiempo cada semana y medir si lo ahorra.",
        pasos: [
          { titulo: "Elige una tarea repetitiva y medible", texto: "responder las mismas cinco preguntas, redactar la primera versión de los anuncios, ordenar los leads del mes. Una sola, no cinco." },
          { titulo: "Mide cuánto te toma hoy", texto: "sin ese número de partida, después no vas a saber si mejoró o solo lo parece." },
          { titulo: "Prueba dos semanas con revisión humana siempre", texto: "nada sale sin que alguien lo lea. Es la regla que evita casi todos los desastres." },
          { titulo: "Compara y decide", texto: "si ahorra tiempo real y la calidad se sostiene, se queda. Si no, se descarta sin drama y pruebas otra cosa." },
          { titulo: "Documenta lo que funciona", texto: "las instrucciones que dan buen resultado son un activo del equipo. Guardadas, cualquiera obtiene el mismo nivel; en la cabeza de una persona, se pierden." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Cuidado con los datos de tus clientes",
          texto: "Antes de pegar una base de datos, una conversación o información sensible en una herramienta de IA, comprueba qué hace esa herramienta con lo que le mandas: hay servicios que usan lo que escribes para entrenar sus modelos. En Perú, los datos personales están protegidos por la Ley 29733, y tratarlos implica responsabilidades. Ante la duda, anonimiza antes de subir.",
        },
      },
      {
        h2: "La ventaja ya no es usarla",
        parrafo:
          "Hace un par de años, usar IA era una ventaja en sí misma. Hoy la usa todo el mundo, así que la ventaja se desplazó a otro sitio: al criterio para saber qué pedirle, a los datos propios que tú tienes y tu competencia no, y a la parte del trabajo que sigue siendo insustituiblemente humana —conocer a tu cliente, decidir a qué renuncias, sostener una relación—. El resultado paradójico es que cuanto más se generaliza la IA, más vale lo que no se puede generar: un caso real, una foto de tu equipo, un dato de tu propia operación, una opinión que alguien firma.",
      },
    ],
    faq: [
      {
        q: "¿La IA va a reemplazar al marketing?",
        a: "Reemplaza tareas, no el criterio. Escribe borradores, resume y clasifica muy rápido, pero no decide a quién le vendes, qué te diferencia ni a qué renuncias. Lo que sí está cambiando es qué parte del trabajo se paga: la ejecución repetitiva vale menos, el criterio vale más.",
      },
      {
        q: "¿Se nota cuando un contenido lo hizo una IA?",
        a: "Cuando se publica sin editar, se nota: suena correcto y no dice nada, y no contiene nada que solo tú puedas saber. A un texto automático lo delata la falta de experiencia propia, ejemplos concretos y datos de primera mano.",
      },
      {
        q: "¿Google penaliza el contenido hecho con IA?",
        a: "Lo que penaliza es el contenido sin valor, con independencia de cómo se produjo. Un artículo útil, verificado y con experiencia real detrás funciona aunque el borrador lo escribiera una IA; uno genérico y repetido no funciona aunque lo escribiera una persona.",
      },
      {
        q: "¿Qué herramienta de IA me conviene?",
        a: "Empieza por la tarea, no por la herramienta. Define qué te roba tiempo cada semana y busca qué lo resuelve; una suscripción cara que nadie usa es más común que un problema de elegir mal la marca.",
      },
      {
        q: "¿Puedo darle a la IA los datos de mis clientes?",
        a: "Con cuidado y sabiendo qué hace el servicio con esa información: algunos la usan para entrenar sus modelos. En Perú los datos personales están protegidos por la Ley 29733, así que lo prudente es anonimizar antes de subir cualquier base o conversación.",
      },
    ],
    cierre: "En Suggestion integramos IA en flujos de trabajo y automatización, con una persona al mando. La implementación de CRM y automatización cuesta S/1,800, S/3,500 o S/6,500, pago único más IGV.",
    moneyPage: { label: "Ver planes y precios de CRM y automatización", href: "/servicios/crm-automatizacion" },
    relacionados: ["como-automatizar-whatsapp", "que-es-un-lead"],
  },
  {
    slug: "marketing-inmobiliario-ejemplos",
    categoria: "inmobiliario",
    title: "Marketing Inmobiliario: Ejemplos que Venden | Suggestion",
    description:
      "Ejemplos de marketing inmobiliario y un caso medido: 18 lotes cerrados por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote.",
    h1: "Marketing inmobiliario: ejemplos de campañas que sí venden lotes",
    excerpt:
      "Los mejores ejemplos de marketing inmobiliario tienen algo en común: venden valorización, oportunidad y futuro. Aquí van los ángulos que funcionan y un caso real con sus cifras.",
    enCorto: [
      "Los ejemplos de marketing inmobiliario que venden no hablan de metros y precio: venden valorización, oportunidad con fecha y proyección de vida.",
      "El formato decide si te creen: un recorrido en video vertical por el terreno real trae menos leads que un anuncio bonito, pero mejor informados.",
      "La venta suele perderse entre el lead y la visita: agenda cerrada («el sábado a las 10»), recordatorio con la ubicación exacta y, en proyectos alejados, transporte resuelto.",
    ],
    imagen: { src: "/assets/blog/hero-marketing-inmobiliario-ejemplos.webp", alt: "Video vertical de recorrido por un terreno y los tres ángulos que venden un lote: valorización, oportunidad con fecha y proyección de vida", w: 1200, h: 750 },
    date: "2026-05-27",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Ejemplos de ángulos que venden",
        bullets: [
          { titulo: "Valorización", texto: "“compra en etapa inicial, antes que suba”. Activa al inversor." },
          { titulo: "Oportunidad con tiempo", texto: "“precio de lanzamiento por tiempo limitado”. Urgencia real." },
          { titulo: "Proyección de vida", texto: "mostrar el estilo de vida, no solo el terreno. Activa al comprador de hogar." },
          { titulo: "Recorrido con dron", texto: "ubicación, avance de obra y entorno en video. Vende lo que una foto no puede." },
        ],
      },
      {
        h2: "Un caso real",
        parrafo:
          "Grupo Inmobiliario Ceinys, del 26 de agosto al 29 de septiembre de 2026: con S/4,149.21 en Meta Ads, 18 lotes cerrados por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote (resultado medido al 29 de septiembre de 2026). En esos 35 días se cerraron 25 lotes en total; 7 venían de cartera anterior y no se cuentan. En una campaña anterior del mismo cliente, S/3,000 en Meta Ads trajeron 350 leads, 20 visitas y 8 lotes vendidos. En las dos, la clave no fue solo el anuncio: fue segmentar bien, registrar de dónde vino cada contacto y un seguimiento que no dejó enfriar al interesado.",
        enlaces: [
          { label: "Caso Ceinys: 18 lotes cerrados a S/230.51 de publicidad por lote", href: "/casos/ceinys-septiembre-2026" },
          { label: "Caso Ceinys: 350 leads, 20 visitas y 8 lotes con S/3,000", href: "/casos/inmobiliaria-ceinys" },
        ],
      },
      {
        h2: "El patrón detrás de todo ejemplo que vende",
        parrafo:
          "Mensaje aspiracional + segmentación precisa + captura ordenada + seguimiento rápido. Falla uno y la campaña no cierra.",
      },
      {
        h2: "Más ejemplos por formato",
        parrafo:
          "El ángulo decide qué dices; el formato decide si te creen. En inmobiliario, donde el comprador no puede tocar el producto antes de pagar, el formato hace la mitad del trabajo.",
        bullets: [
          { titulo: "Recorrido en video vertical", texto: "grabado a pie por el terreno o la obra, sin música épica: se ve el acceso, el entorno y el estado real. Genera menos leads que un anuncio bonito, pero llegan mejor informados." },
          { titulo: "Antes y después del entorno", texto: "cómo estaba la zona hace tres años y cómo está hoy. Es el argumento de valorización contado con evidencia en vez de con promesas." },
          { titulo: "Mapa con referencias", texto: "la ubicación explicada por lo que hay alrededor —colegio, vía principal, tiempo al centro— en vez de por coordenadas." },
          { titulo: "Testimonio de un comprador", texto: "alguien que ya compró explicando por qué. En una decisión de tanto dinero, la prueba social pesa más que cualquier adjetivo." },
          { titulo: "Comparativa honesta", texto: "en qué caso este proyecto NO conviene. Filtra curiosos y genera confianza en quien sí encaja." },
        ],
      },
      {
        h2: "Dónde se cae la venta: entre el lead y la visita",
        parrafo:
          "Los ejemplos que se comparten suelen ser del anuncio, pero el punto donde se pierde el dinero casi siempre está después. En la campaña de S/3,000 del caso de arriba, de 350 leads llegaron 20 a la visita: eso es menos de 1 de cada 17, y aun así fue suficiente para vender 8 lotes. La diferencia entre una campaña rentable y una que no lo es rara vez está en el creativo; está en cuánto tarda alguien en llamar, en si la visita se agenda con día y hora concretos o queda en «cuando puedas», y en si hay alguien esperando cuando el interesado llega.",
        bullets: [
          { titulo: "Agenda cerrada, no abierta", texto: "«el sábado a las 10» convierte mucho más que «avísame cuando quieras venir»." },
          { titulo: "Recordatorio antes de la visita", texto: "con la ubicación exacta y el nombre de quien lo va a recibir." },
          { titulo: "Transporte resuelto", texto: "en proyectos alejados, ofrecer movilidad multiplica la asistencia." },
        ],
      },
      {
        h2: "Preventa y entrega inmediata no se anuncian igual",
        parrafo:
          "Vender un lote en preventa es vender una proyección: el comprador paga hoy por algo que existirá después, así que lo que hay que sostener es la credibilidad del proyecto —quién está detrás, qué ha entregado antes, en qué estado está la habilitación—. Vender con entrega inmediata es lo contrario: el producto se puede pisar, y lo que decide es la comparación directa con lo que hay en la zona. Usar el mismo anuncio para los dos casos es el error más común: al comprador de preventa le sobra el detalle del acabado y al de entrega inmediata le falta ver el terreno.",
      },
      {
        h2: "Cómo saber si tu marketing inmobiliario funciona",
        parrafo:
          "El número de leads es la métrica más fácil de conseguir y la que menos dice. En proyectos con ticket alto y ciclo largo, un mes puede cerrarse con pocos leads y mucha venta, o al revés. Las señales de salud son cuántos de esos contactos llegan a pisar el terreno, cuántas visitas terminan en separación y cuánto tarda el proceso completo desde el primer mensaje. Si el costo por visita baja y la tasa de cierre se mantiene, la campaña está mejorando aunque el costo por lead haya subido.",
      },
    ],
    faq: [
      {
        q: "¿Cuáles son los mejores ejemplos de marketing inmobiliario?",
        a: "Los que dan una razón para decidir: valorización con evidencia, proyección de vida, o una comparación honesta con las alternativas de la zona. El formato que mejor acompaña esos ángulos suele ser el video de recorrido real, porque muestra lo que una foto retocada no puede.",
      },
      {
        q: "¿Cómo promocionar terrenos en venta sin bajar el precio?",
        a: "Cambiando el argumento en vez del número. Un terreno se compra por lo que va a valer y por lo que permite hacer, no por lo que cuesta hoy. Mostrar el desarrollo del entorno, los accesos y los plazos de habilitación sostiene el precio mejor que cualquier descuento.",
      },
      {
        q: "¿Cuántos leads hacen falta para vender un lote?",
        a: "Varía enormemente según el proyecto y el precio. Lo útil es tu propia cadena: cuántos leads llegan a visita y cuántas visitas cierran. Con esos dos porcentajes puedes calcular exactamente cuántos contactos necesitas para la meta del mes.",
      },
      {
        q: "¿Sirve el video con dron en marketing inmobiliario?",
        a: "Sirve cuando responde una pregunta real del comprador: dónde está, qué hay alrededor y en qué estado está la obra. Cuando es solo una toma aérea bonita sin contexto, se ve mucho y decide poco.",
      },
      {
        q: "¿Conviene poner el precio en el anuncio?",
        a: "Depende de qué problema tengas. Ponerlo reduce el número de leads y sube su calidad, porque filtra a quien no puede pagarlo. No ponerlo genera más volumen y más trabajo de calificación. Si tu equipo comercial está saturado de contactos que no califican, ponerlo suele ser la mejor decisión.",
      },
    ],
    cierre: "En Suggestion medimos el marketing inmobiliario en lotes vendidos, no en formularios: 18 lotes cerrados por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote (resultado medido al 29 de septiembre de 2026).",
    moneyPage: { label: "Ver marketing inmobiliario: servicios y casos", href: "/marketing-inmobiliario" },
    relacionados: ["publicidad-inmobiliaria-en-redes", "vender-proyecto-en-preventa"],
  },
  {
    slug: "vender-proyecto-en-preventa",
    categoria: "inmobiliario",
    title: "Vender un Proyecto Inmobiliario en Preventa | Suggestion",
    description:
      "Cómo vender un proyecto inmobiliario en preventa: estrategia de valorización, captación de citas y seguimiento para cerrar antes de construir.",
    h1: "Cómo vender un proyecto inmobiliario en preventa",
    excerpt:
      "La preventa es la etapa más rentable y la más difícil: vendes algo que aún no existe. Se vende con percepción de valorización y confianza. Así se hace.",
    enCorto: [
      "La preventa funciona porque el comprador entra al precio más bajo de toda la vida del proyecto: el argumento es que el precio sube cuando avance la obra, y se muestra con una escalera de precios por etapa.",
      "Antes del primer sol en pauta necesitas render y recorrido del terreno, precio de lanzamiento por etapas, plan de pagos y alguien que responda rápido.",
      "La mayoría de ventas se cae entre el «sí, quiero ir» y la visita: confirmar por escrito, mandar la ubicación y recordar el día anterior sube las visitas efectivas.",
    ],
    imagen: { src: "/assets/blog/hero-vender-proyecto-en-preventa.webp", alt: "Vista aérea de una lotización trazada en terreno desértico", w: 990, h: 619 },
    date: "2026-06-03",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "¿Por qué la preventa es la etapa donde más se vende un proyecto inmobiliario?",
        parrafo:
          "Vender un proyecto inmobiliario en preventa funciona porque el comprador entra al precio más bajo de toda la vida del proyecto. Conforme avanza la obra, el precio sube: ese es tu argumento más fuerte. A ti te da flujo para construir y te confirma, con plata sobre la mesa, si el precio está bien puesto. Cuando la preventa no se mueve, el problema casi nunca es el mercado: es el mensaje o el proceso comercial.",
      },
      {
        h2: "¿Cómo se vende algo que todavía no está construido?",
        foto: propia("/assets/blog/avance-de-obra-la-reserva-dron.webp", 1100, 620, "Vista de dron del avance de obra de La Reserva: áreas verdes ya sembradas y maquinaria abriendo vías en el arenal", "Avance de obra de La Reserva visto con dron, abril de 2025."),
        bullets: [
          { titulo: "Vende la valorización, no el ladrillo", texto: "el argumento es “el precio sube cuando avance la obra”. Muéstralo con la escalera de precios por etapa." },
          { titulo: "Genera urgencia real", texto: "condiciones de lanzamiento por etapas: quien espera, paga más. Si la urgencia es inventada, el comprador la huele." },
          { titulo: "Construye confianza", texto: "renders, avance de obra y entregas anteriores bajan el miedo a comprar sobre plano." },
          { titulo: "Capta y agenda rápido", texto: "pauta segmentada, página del proyecto y cita cerrada. Cada paso de más te cuesta interesados." },
          { titulo: "Sigue sin descanso", texto: "el seguimiento ordenado sostiene al interesado hasta que pisa el terreno." },
        ],
      },
      {
        h2: "Los dos compradores de una preventa (y qué mueve a cada uno)",
        parrafo:
          "En un mismo proyecto conviven dos personas distintas. Si les hablas igual, pierdes a las dos.",
        sub: [
          { h3: "El que compra para vivir", texto: "Le importa la ubicación, la seguridad, cuánto se demora al colegio o al trabajo y, sobre todo, la cuota: quiere saber si le alcanza. Le vendes cómo será su vida ahí, con plazos claros y papeles en regla." },
          { h3: "El inversionista", texto: "Decide con números: a cuánto entra hoy, a cuánto podría vender o alquilar después y en cuánto tiempo. Muéstrale la escalera de precios por etapa, el avance comprometido y qué se está construyendo alrededor." },
          { h3: "Un mensaje para cada uno", texto: "No hagas una sola pieza para los dos. Separa campañas y mide cuál trae mejores citas: casi siempre un público sostiene la venta y el otro solo hace ruido." },
        ],
      },
      {
        h2: "¿Qué necesitas antes de lanzar la preventa de tu proyecto?",
        parrafo:
          "Lanzar sin material es la forma más rápida de quemar presupuesto. Antes del primer sol en pauta:",
        bullets: [
          { titulo: "Render y recorrido", texto: "imágenes del proyecto terminado y video del terreno. El dron vende ubicación y entorno como ninguna foto." },
          { titulo: "Precio de lanzamiento por etapas", texto: "el precio de hoy solo convence si se ve cuánto costará en la siguiente etapa." },
          { titulo: "Plan de pagos escrito", texto: "inicial, número de cuotas y tipo de financiamiento. La primera pregunta real es “¿cómo pago?”." },
          { titulo: "Sala de ventas o punto de atención", texto: "un lugar físico, aunque sea un módulo en el terreno. La preventa se cierra cara a cara." },
          { titulo: "Documentación a la mano", texto: "partida, licencias y estado del trámite. Comprar sobre plano da miedo; los papeles lo bajan." },
          { titulo: "Quién responde y en cuánto", texto: "persona, horario y tiempo máximo de respuesta, definidos antes de encender la campaña." },
        ],
      },
      {
        h2: "¿Cómo conseguir citas calificadas y no curiosos?",
        parrafo:
          "Un formulario lleno no es una venta. El número que manda es cuántas personas se sientan contigo. Y el filtro empieza en el anuncio: con el rango de precio y la inicial a la vista, se autodescarta quien no puede comprar.",
        bullets: [
          { titulo: "Condiciones en la pieza", texto: "precio desde, inicial y forma de pago filtran mejor que cualquier pregunta posterior." },
          { titulo: "Pregunta poco, pero pregunta", texto: "zona, forma de pago y cuándo piensa comprar separan al interesado real del que solo mira." },
          { titulo: "Agenda en el primer contacto", texto: "el objetivo de la conversación es poner día y hora." },
          { titulo: "Responde en minutos", texto: "el interesado escribe a varios proyectos; el primero en contestar se queda con la cita." },
        ],
      },
      {
        h2: "El seguimiento hasta la visita: ahí se pierde la mayoría de ventas",
        parrafo:
          "Entre el “sí, quiero ir” y llegar al terreno hay una semana de vida real: trabajo, familia, imprevistos. Ahí se cae la mayoría de ventas. Confirmar por escrito, mandar la ubicación y recordar el día anterior sube las visitas efectivas —las citas que sí llegan— sin gastar un sol más. Esperar que el interesado decida solo es el error que hace perder lotes.",
        bullets: [
          { titulo: "Todo en un CRM", texto: "el CRM es el sistema donde queda registrado cada interesado y cuándo toca volver a buscarlo. En el chat del celular, se pierde." },
          { titulo: "Tres o cuatro contactos, no uno", texto: "casi nadie decide un lote en la primera llamada." },
          { titulo: "El que no vino no está perdido", texto: "reprograma. Un “este sábado no puedo” no es un no." },
        ],
      },
      {
        h2: "¿Qué medir en una preventa?",
        parrafo:
          "Mide el embudo completo —el camino del interesado desde el anuncio hasta la firma—. Cinco números te dicen dónde se rompe la venta:",
        bullets: [
          { titulo: "Leads y costo por lead", texto: "cuántos dejan sus datos y cuánto te cuesta cada uno." },
          { titulo: "Citas agendadas", texto: "cuántos de ellos aceptaron día y hora." },
          { titulo: "Visitas efectivas", texto: "cuántas citas llegaron. Si agendas 20 y llegan 6, el problema es el seguimiento, no la pauta." },
          { titulo: "Separaciones y unidades vendidas", texto: "el único número que paga la obra." },
          { titulo: "Costo por venta", texto: "inversión total entre unidades vendidas. Te dice si el proyecto aguanta más presupuesto." },
        ],
      },
      {
        h2: "Caso real: 18 lotes cerrados a S/230.51 de publicidad por lote",
        parrafo:
          "Grupo Inmobiliario Ceinys, venta de lotes, del 26 de agosto al 29 de septiembre de 2026: con S/4,149.21 en Meta Ads, 18 lotes cerrados por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote (resultado medido al 29 de septiembre de 2026). En el período se cerraron 25 lotes en total; 7 los cerró gente que ya estaba en cartera y por eso no entran en la cuenta. La campaña en Meta y el CRM usaron el mismo nombre de campaña, así que el origen de cada contacto quedó escrito al crearlo, y el reporte cruzó lo que dice Meta con lo que dice el CRM. En una campaña anterior del mismo cliente, de 350 interesados solo 20 llegaron a la visita y se vendieron 8 lotes con S/3,000: lo que cuenta es lo que haces con los contactos.",
        enlaces: [{ label: "Caso Ceinys: 18 lotes cerrados a S/230.51 de publicidad por lote", href: "/casos/ceinys-septiembre-2026" }],
      },
      {
        h2: "¿Cambia algo vender en preventa fuera de Lima?",
        parrafo:
          "Sí, y a favor. En una ciudad de provincia el boca a boca pesa más: el comprador pregunta por quién está detrás del proyecto antes de ir a verlo, así que la reputación es parte del plan de ventas. Y las distancias son cortas: en una ciudad como Ica, del centro al terreno hay minutos. Puedes agendar la visita para el mismo fin de semana en que el interesado escribió, y esa velocidad vende.",
      },
    ],
    faq: [
      {
        q: "¿Qué es la preventa inmobiliaria?",
        a: "Es vender unidades antes de terminar la obra, muchas veces antes de empezarla. El comprador paga menos porque asume el tiempo de espera; el desarrollador consigue flujo para construir y una señal real de si el precio está bien puesto.",
      },
      {
        q: "¿Cuándo se lanza la preventa de un proyecto?",
        a: "Depende de tus permisos y de tu cronograma. Lo que sí conviene es no lanzar hasta tener render, precio de lanzamiento, plan de pagos y alguien que responda rápido. Lanzar sin eso quema presupuesto y desgasta al proyecto.",
      },
      {
        q: "¿Cuánto hay que invertir para vender en preventa?",
        a: "No hay cifra estándar: depende del precio de la unidad, de la competencia en tu zona y de cuántas necesitas colocar. Como referencia real, con Grupo Inmobiliario Ceinys S/4,149.21 en Meta Ads dieron 18 lotes cerrados por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote (resultado medido al 29 de septiembre de 2026). No es promesa; es prueba de que se puede empezar medido.",
      },
      {
        q: "¿Cómo logro que el interesado sí llegue a la visita?",
        a: "Confirma día, hora y punto de encuentro por escrito, manda la ubicación y recuerda el día anterior. Y reprograma al que no llegó en vez de darlo por perdido: ahí es donde más citas se recuperan.",
      },
      {
        q: "¿Funciona igual para lotes que para departamentos?",
        a: "El mecanismo es el mismo —precio de lanzamiento, confianza y seguimiento—, pero cambia el comprador. En lotes suele pesar más el inversionista y la decisión es más corta; en departamentos manda el financiamiento bancario y la fecha de entrega.",
      },
    ],
    cierre: "En Suggestion armamos la preventa completa: mensaje de lanzamiento, campañas separadas por tipo de comprador, página del proyecto y seguimiento hasta que el interesado se sienta en tu sala de ventas. Si vas a vender un proyecto inmobiliario en preventa, conversemos antes del lanzamiento.",
    moneyPage: { label: "Ver marketing inmobiliario: servicios y casos", href: "/marketing-inmobiliario" },
    relacionados: ["marketing-inmobiliario-ejemplos", "publicidad-inmobiliaria-en-redes", "como-vender-un-terreno-rapido-en-peru"],
  },
  {
    slug: "marketing-automotriz-ejemplos",
    categoria: "automotriz",
    title: "Marketing Automotriz: Ejemplos que Funcionan | Suggestion",
    description:
      "Ejemplos de marketing automotriz que llevan del clic a la prueba de manejo: ofertas, formatos y mensajes que generan leads de autos que sí cierran.",
    h1: "Marketing automotriz: ejemplos que llevan del clic a la prueba de manejo",
    excerpt:
      "Pedir “ejemplos de marketing automotriz” y recibir piezas bonitas no le sirve a nadie. Acá tienes siete acciones concretas, del modelo del mes al taller, con qué se hace, por qué funciona y qué número mirar para saber si valió la pena.",
    enCorto: [
      "Los ejemplos de marketing automotriz que venden piden una sola acción, filtran al que no puede comprar y se miden en unidades vendidas.",
      "Son siete acciones: el modelo del mes, la cuota al frente, el evento con convocatoria previa, la posventa, el auto en uso, volver a quien cotizó y la venta de línea amarilla a empresas.",
      "Si solo puedes hacer una cosa, ordena tu base y activa posventa y remarketing antes de invertir en captación nueva.",
    ],
    imagen: { src: "/assets/blog/hero-marketing-automotriz-ejemplos.webp", alt: "Activación en la tienda de AutoPlan: camioneta en exhibición, ruleta de premios y la mascota de la marca", w: 1100, h: 688 },
    date: "2026-06-08",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "¿Qué tienen en común los ejemplos de marketing automotriz que sí venden?",
        parrafo:
          "La mayoría de ejemplos de marketing automotriz que circulan son piezas lindas sin objetivo. Los que mueven la caja comparten tres cosas: piden una sola acción, filtran al que no puede comprar y se miden en unidades vendidas. Desde 2019, con 19 marcas de vehículos atendidas —livianos, camiones y línea amarilla, incluida XCMG—, comprobamos que el formato importa menos que esa disciplina. Van siete ejemplos aplicables desde esta semana: qué se hace, por qué funciona y qué medir.",
      },
      {
        h2: "Ejemplo 1: la campaña del modelo del mes",
        parrafo:
          "Eliges un solo vehículo del stock y le dedicas el mes completo: pauta, contenido orgánico, la web y el guion del asesor. Un mensaje repetido treinta días entra; seis en paralelo se anulan.",
        bullets: [
          { titulo: "Qué se hace", texto: "un modelo, una oferta y una pieza principal en video vertical. El resto del catálogo se calla ese mes." },
          { titulo: "Por qué funciona", texto: "nadie compara veinte opciones, compara dos o tres. Simplificar la decisión acorta el camino al piso." },
          { titulo: "Qué medir", texto: "citas agendadas para ese modelo y unidades salidas de ese stock. Las impresiones no dicen nada." },
        ],
      },
      {
        h2: "Ejemplo 2: financiamiento con la cuota al frente",
        parrafo:
          "La barrera casi nunca es el precio total: es la cuota. El anuncio pone inicial, cuota y plazo en los primeros segundos, y lleva a un simulador o a un asesor por WhatsApp.",
        bullets: [
          { titulo: "Qué se hace", texto: "condiciones visibles y un formulario corto que pregunta lo justo para saber si califica (dependiente o independiente, rango de inicial)." },
          { titulo: "Por qué funciona", texto: "filtra solo. Quien sabe que no califica no deja sus datos, y tu asesor deja de quemar mañanas con quien no iba a calificar." },
          { titulo: "Qué medir", texto: "qué porcentaje de tus leads (interesados que dejan sus datos) llega aprobado por la financiera." },
        ],
        enlaces: [{ label: "Qué poner en el anuncio para vender autos", href: "/blog/automotriz/publicidad-para-venta-de-autos" }],
      },
      {
        h2: "Ejemplo 3: el evento que sale con autos firmados",
        foto: propia("/assets/blog/exhibicion-camioneta-plaza-ica.webp", 1100, 825, "Camioneta Mitsubishi L200 exhibida de noche en la Plaza de Armas de Ica, con público y el escenario del aniversario de la ciudad al fondo", "Exhibición de Autoniza en la Plaza de Armas de Ica, durante el aniversario de la ciudad (junio de 2026)."),
        parrafo:
          "Un día de puertas abiertas no vende solo. Vende la convocatoria previa: dos semanas de pauta dirigida a un perfil con intención y capacidad, más una condición que solo existe ese día. Con Autoniza, en Ica, así salieron 3 autos vendidos el 22 de mayo y 5 el 25 de junio.",
        bullets: [
          { titulo: "Qué se hace", texto: "invitación pagada con registro previo, recordatorio el día anterior y la oferta del día por escrito." },
          { titulo: "Por qué funciona", texto: "la fecha límite es verdadera y el cliente ya está frente al auto. Del interés a la firma queda una tarde." },
          { titulo: "Qué medir", texto: "registrados, asistentes y unidades firmadas el mismo día. Si vino gente y no firmó nadie, falló la oferta." },
        ],
        enlaces: [{ label: "Caso Autoniza: 8 autos vendidos en 2 eventos", href: "/casos/autoniza-eventos" }],
      },
      {
        h2: "Ejemplo 4: posventa y taller, la mina olvidada del marketing automotriz",
        parrafo:
          "Casi nadie invierte en el taller y es el ingreso más predecible de un concesionario: cada unidad vendida vuelve por mantenimiento. Con la posventa te adelantas a que el cliente termine en el taller de la esquina.",
        bullets: [
          { titulo: "Qué se hace", texto: "mensajes a tu propia base según fecha de compra o kilometraje, con precio y horarios. Paquetes por temporada: revisión antes del feriado largo." },
          { titulo: "Por qué funciona", texto: "le hablas a gente que ya te compró y ya confía. Y quien mantiene su vehículo contigo vuelve cuando toca cambiarlo." },
          { titulo: "Qué medir", texto: "órdenes de trabajo agendadas, ticket promedio del taller y qué parte de tu base regresó este año." },
        ],
      },
      {
        h2: "Ejemplo 5: contenido que muestra el auto en uso",
        parrafo:
          "El error típico es publicar la ficha técnica. Al comprador peruano le importa cómo se porta el vehículo en su realidad: la trocha, la carga, el consumo en carretera, cuántas maletas entran de verdad.",
        bullets: [
          { titulo: "Qué se hace", texto: "videos verticales cortos, un tema por pieza: la entrega de un cliente, la suspensión en camino malo, cuánto carga la tolva." },
          { titulo: "Por qué funciona", texto: "responde objeciones antes de que el cliente las diga y le deja material al asesor para mandar mientras negocia." },
          { titulo: "Qué medir", texto: "conversaciones iniciadas desde cada pieza y cuántas terminan en cita. Guardados y compartidos son pista; el conteo de me gusta, no." },
        ],
      },
      {
        h2: "Ejemplo 6: volver a quien cotizó y no compró",
        parrafo:
          "La mayoría de cotizaciones no cierra en la primera visita. Esa base —nombre, modelo consultado, fecha— es tu activo más barato y suele estar en un cuaderno o en el celular de un asesor que ya renunció.",
        bullets: [
          { titulo: "Qué se hace", texto: "ordenarla en un CRM (sistema que registra cada contacto y su seguimiento) y hacer remarketing (volver a mostrar anuncios a quien ya te contactó) con la novedad que cambia su decisión: llegó stock, cambió la tasa, hay bono." },
          { titulo: "Por qué funciona", texto: "ya sabes qué modelo quería y cuánto podía pagar. No arrancas de cero." },
          { titulo: "Qué medir", texto: "cierres de base antigua frente a cierres de contactos nuevos, y el costo de cada uno." },
        ],
      },
      {
        h2: "Ejemplo 7: línea amarilla y camiones, cuando el comprador es una empresa",
        parrafo:
          "Vender una excavadora o una flota no se parece a vender un auto familiar. Decide un comité, el ciclo dura meses y el argumento es costo por hora, repuestos y respaldo técnico. La campaña no busca venta rápida: busca entrar en la lista corta.",
        bullets: [
          { titulo: "Qué se hace", texto: "contenido técnico —fichas, máquina trabajando, tiempos de respuesta del servicio—, pauta dirigida a construcción, minería y agroindustria, y formularios que piden empresa y uso del equipo." },
          { titulo: "Por qué funciona", texto: "el comprador empresarial investiga antes de escribirte. Si no encuentra información seria, no te considera." },
          { titulo: "Qué medir", texto: "oportunidades abiertas y valor del embudo (las negociaciones en curso), no contactos sueltos. El cierre puede caer dos trimestres después." },
        ],
        enlaces: [{ label: "Cómo vender maquinaria pesada: del primer contacto a la demostración", href: "/blog/automotriz/como-vender-maquinaria-pesada" }],
      },
      {
        h2: "¿Por dónde empiezas si solo puedes hacer una cosa?",
        parrafo:
          "Ordena tu base y activa posventa y remarketing: es lo más barato y lo que responde más rápido, porque le hablas a gente que ya te conoce. Recién después mete plata en captación nueva. En marketing automotriz, el error que más presupuesto quema es hacerlo al revés. Otros tres errores que también queman presupuesto:",
        bullets: [
          { titulo: "Repartir el presupuesto en todo el catálogo", texto: "seis campañas chicas rinden menos que una bien hecha." },
          { titulo: "Prometer una condición y cambiarla en el piso", texto: "el cliente lo cuenta, y eso cuesta más que el descuento." },
          { titulo: "Dejar el mensaje del sábado para el lunes", texto: "cuando llamas, ya cotizó en otros dos sitios." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto debe invertir un concesionario en marketing digital?",
        a: "No hay cifra estándar, y desconfía de quien te la dé de frente. Trabájalo al revés: cuántas unidades quieres mover al mes, cuántas citas necesitas según tu tasa de cierre y cuánto cuesta hoy generar una cita. De ahí sale el presupuesto, y tienes que poder sostenerlo tres meses.",
      },
      {
        q: "¿Qué funciona mejor para vender autos, Meta o Google?",
        a: "Hacen trabajos distintos. Meta despierta el interés de quien todavía no está buscando; Google atiende al que ya escribió “camioneta 4x4 precio” y está comparando. Si alcanza para una sola, empieza donde ya hay intención de compra.",
      },
      {
        q: "¿Los eventos en concesionario venden o solo llenan de gente?",
        a: "Venden si la convocatoria está segmentada y hay una condición que solo existe ese día. Autoniza cerró 3 unidades el 22 de mayo y 5 el 25 de junio con ese esquema. Sin convocatoria previa, un evento es un gasto en toldo y bocaditos.",
      },
      {
        q: "¿Cuántos leads necesito para vender un vehículo?",
        a: "Depende de tu marca, tu precio y sobre todo de tu equipo comercial, así que no copies un ratio de internet. Saca el tuyo: divide los interesados del último trimestre entre las unidades vendidas en ese periodo. Ese número te dice si el problema está en la campaña o en el seguimiento.",
      },
      {
        q: "¿En cuánto tiempo se ven resultados?",
        a: "En livianos, las primeras citas suelen aparecer en los primeros días de campaña; el cierre depende de tu ciclo y de tu equipo. En camiones y línea amarilla se habla de meses, porque decide un comité. Nadie honesto te garantiza un plazo.",
      },
    ],
    cierre: "En Suggestion aplicamos estos ejemplos de marketing automotriz con concesionarios de todo el Perú: convocatoria, piso, posventa y base de datos, medidos en unidades vendidas. En dos eventos se vendieron 8 autos: 3 el 22 de mayo y 5 el 25 de junio de 2026.",
    moneyPage: { label: "Ver marketing automotriz: servicios y casos", href: "/marketing-automotriz" },
    relacionados: ["leads-para-concesionarios", "publicidad-para-venta-de-autos"],
  },
  {
    slug: "leads-para-concesionarios",
    categoria: "automotriz",
    title: "Leads para Concesionarios que Sí Cierran | Suggestion",
    description:
      "Cómo generar leads para concesionarios que llegan a la prueba de manejo y cierran: segmentación, calificación y seguimiento que bajan el costo por venta.",
    h1: "Cómo conseguir leads para concesionarios que sí cierran",
    excerpt:
      "Generar leads de autos es fácil; generar leads que llegan al piso y compran, no. La diferencia está en a quién atraes y qué haces después del formulario.",
    enCorto: [
      "Un lead de autos sirve si llega al piso y compra: segmenta por intención y capacidad, y pon en el anuncio las condiciones que descartan a quien no califica.",
      "Quien contesta primero se lleva la mayoría de las ventas, porque el comprador llena el formulario de tres o cuatro concesionarios la misma tarde. Cada lead necesita un dueño desde que entra.",
      "Califica con tres preguntas dentro de la conversación: para cuándo lo necesita, cómo piensa pagar y qué vehículo tiene hoy.",
    ],
    // 10-dic-2026: lleva a CierraLead (caja a media lectura, «En corto» y cierre).
    // Solo botones y enlaces: «actualizado» no cambia.
    cierralead: {
      texto:
        "CierraLead, el CRM que hicimos en Suggestion para equipos de venta, hace sonar cada lead de Meta o TikTok en el celular del asesor en segundos, con su campaña de origen, y avisa al jefe de ventas si en 15 minutos nadie lo llamó.",
    },
    imagen: { src: fotoPortafolio("relanzamiento-mitsubishi-autoniza", 10), alt: "Asesor mostrando el motor de una camioneta Mitsubishi a un grupo de interesados durante un evento de Autoniza en Ica", w: 1173, h: 880 },
    date: "2026-06-13",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "El problema de los leads “basura”",
        parrafo:
          "Campañas mal armadas traen cientos de contactos que solo “miraban”. El equipo comercial se quema persiguiendo curiosos y pierde a los que sí iban a comprar.",
      },
      {
        h2: "Cómo conseguir leads que cierran",
        foto: propia("/assets/blog/registro-de-datos-en-exhibicion.webp", 1100, 825, "Promotora de Mitsubishi con catálogos en la mano junto a visitantes que usan su celular durante una exhibición en Ica", "Exhibición de Autoniza en Ica: el interesado recibe el catálogo y se registra desde su celular."),
        bullets: [
          { titulo: "Segmenta por intención y capacidad", texto: "llega a quien busca cambiar de auto y puede hacerlo." },
          { titulo: "Filtra en el anuncio", texto: "menciona condiciones (financiamiento, modelo) que descartan al que no califica." },
          { titulo: "Califica al ingresar", texto: "preguntas simples separan al lead caliente del tibio." },
          { titulo: "Responde en minutos", texto: "en automotriz, el primero en contactar suele ganar la venta." },
          { titulo: "Da seguimiento", texto: "la mayoría de ventas se cierra al tercer o cuarto contacto." },
        ],
      },
      {
        h2: "La métrica correcta",
        parrafo:
          "No mires “cuántos leads”, mira cuántas pruebas de manejo y cierres. Menos leads buenos valen más que muchos malos.",
      },
      {
        h2: "Por qué el tiempo de respuesta decide la venta",
        parrafo:
          "En automotriz, quien contesta primero se lleva la mayoría de las ventas. No porque venda mejor, sino porque el comprador de auto casi nunca deja sus datos en un solo sitio: llena el formulario de tres o cuatro concesionarios la misma tarde y compara. Cuando tu asesor llama al día siguiente, la conversación ya la tuvo con otro. Un lead contactado en los primeros minutos y uno contactado al día siguiente no valen lo mismo aunque hayan costado igual, y esa diferencia no se arregla con más presupuesto de pauta.",
        bullets: [
          { titulo: "Turno asignado", texto: "que cada lead tenga dueño desde que entra. Sin dueño, todos asumen que lo llamó otro." },
          { titulo: "Primer contacto inmediato", texto: "aunque sea un mensaje corto que reconozca la consulta y proponga hora de llamada." },
          { titulo: "Canal que el cliente usa", texto: "en Perú, WhatsApp se responde y una llamada de número desconocido a menudo no." },
        ],
        dato: {
          cifra: "21×",
          texto: "menos probabilidades de calificar un lead si lo contactas a los 30 minutos en vez de a los 5. La media de primera respuesta medida en 2,241 empresas fue de 42 horas: por eso llegar primero sigue siendo una ventaja disponible.",
          fuente: "Lead Response Management Study (MIT / InsideSales.com) y Oldroyd, McElheran y Elkington, Harvard Business Review",
        },
        // 10-dic-2026: salida al CRM de Suggestion (CierraLead). Solo enlace:
        // no cambia el texto, así que «actualizado» se queda como está.
        enlaces: [{ label: "CRM para concesionarios: el lead suena en el celular del asesor en segundos", href: "/servicios/crm-para-concesionarios" }],
      },
      {
        h2: "Qué preguntar para calificar sin espantar",
        parrafo:
          "Calificar no es interrogar. Tres preguntas bien puestas separan al comprador real del que está mirando, y ninguna necesita sonar a filtro: se pueden hacer dentro de una conversación normal. Las tres apuntan a lo que cambia la venta: cuándo compra, cómo paga y qué maneja hoy.",
        bullets: [
          { titulo: "Plazo", texto: "«¿para cuándo lo necesitas?» ordena la agenda mejor que cualquier puntaje. Quien responde «este mes» va primero." },
          { titulo: "Forma de pago", texto: "contado o financiado cambia el proceso completo. Si es financiado, saberlo temprano evita ilusionar a quien no va a calificar." },
          { titulo: "Vehículo actual", texto: "si hay una unidad de por medio, hay una parte de pago y también una fecha real de decisión." },
        ],
      },
      {
        h2: "Por qué el seguimiento vale más que el volumen",
        parrafo:
          "La mayoría de ventas de vehículo no se cierra en el primer contacto, y sin embargo la mayoría de los equipos comerciales abandona ahí. Un lead que dijo «lo voy a pensar» en marzo puede comprar en mayo, y comprará donde alguien se acordó de él. Ese seguimiento consiste en aparecer con algo útil (una unidad que encaja mejor, un cambio de condiciones, la llegada de un modelo) en vez de preguntar «¿ya decidiste?». Un CRM ayuda, pero antes que la herramienta está la regla: ningún lead se cierra sin una fecha de próximo contacto.",
      },
      {
        h2: "Camiones y línea amarilla no se venden como un auto",
        parrafo:
          "Cuando el vehículo es de trabajo, la lógica cambia. La decisión es de empresa, el ciclo es más largo, casi siempre hay más de una persona involucrada y lo que pesa no es el diseño sino el costo por kilómetro, la disponibilidad de repuestos y el respaldo del taller. Un anuncio que funciona para un auto familiar rara vez funciona aquí. En Suggestion hemos atendido 19 marcas de vehículos, entre livianos, camiones y línea amarilla, y la diferencia práctica es esa: en livianos compites por atención; en pesados compites por confianza y por tiempo de respuesta del servicio postventa.",
        enlaces: [{ label: "Cómo vender maquinaria pesada: del primer contacto a la demostración", href: "/blog/automotriz/como-vender-maquinaria-pesada" }],
      },
    ],
    faq: [
      {
        q: "¿Cuántos leads necesita un concesionario al mes?",
        a: "Depende de tu tasa de cierre, no del sector. Si cierras 1 de cada 20 leads y quieres 10 ventas al mes, necesitas 200. La pregunta más útil es la inversa: si subes la tasa de cierre del 5% al 8%, necesitas 75 leads menos para el mismo resultado, y eso suele salir más barato que comprar más tráfico.",
      },
      {
        q: "¿Qué es un lead calificado en automotriz?",
        a: "Uno del que sabes tres cosas: en qué plazo quiere comprar, cómo piensa pagar y qué vehículo tiene hoy. Con eso el asesor puede priorizar la agenda del día. Sin eso, solo tiene una lista de nombres.",
      },
      {
        q: "¿Sirve pedir muchos datos en el formulario para filtrar?",
        a: "Filtra, pero también espanta. Cada campo extra reduce el número de personas que lo completan, y entre las que abandonan hay compradores reales que simplemente estaban apurados. Suele funcionar mejor un formulario corto y una calificación en el primer contacto.",
      },
      {
        q: "¿Por qué llegan leads que dicen que nunca dejaron sus datos?",
        a: "Casi siempre son formularios llenados por error desde el celular o campañas segmentadas por interés genérico en autos, no por intención de compra. Se corrige apuntando a señales de intención —búsquedas de modelo, financiamiento, comparativas— en vez de a quien «le gustan los autos».",
      },
      {
        q: "¿Cuántas veces conviene insistir con un lead que no responde?",
        a: "Más de lo que la mayoría hace y de forma más espaciada. Varios intentos repartidos en semanas, por canales distintos y con un motivo nuevo cada vez, rinden mucho más que tres llamadas el mismo día. Lo que quema al contacto es repetir el mismo mensaje.",
      },
    ],
    cierre: "En Suggestion generamos y calificamos leads conectados a tu equipo comercial, con aviso al asesor y al jefe de ventas para que cada contacto tenga respuesta a tiempo. Hemos atendido 19 marcas de vehículos.",
    moneyPage: { label: "Ver marketing automotriz: servicios y casos", href: "/marketing-automotriz" },
    relacionados: ["marketing-automotriz-ejemplos", "publicidad-para-venta-de-autos"],
  },
  {
    slug: "publicidad-para-venta-de-autos",
    categoria: "automotriz",
    title: "Publicidad para Venta de Autos: Ideas y Medios | Suggestion",
    description:
      "Qué mensaje mueve al comprador, dónde pautar y cómo medir si tu publicidad para venta de autos trajo pruebas de manejo y ventas.",
    h1: "Publicidad para venta de autos: ideas que funcionan",
    excerpt:
      "La publicidad de autos compite por atención en un mercado saturado. Lo que separa un anuncio que llena el piso de uno que solo junta comentarios es el mensaje, el filtro y lo que pasa en los cinco minutos siguientes al formulario. Esto es lo que mueve al comprador a actuar.",
    enCorto: [
      "El anuncio que vende autos habla de condiciones, no de adjetivos: cuota mensual, cuota inicial, un bono, un modelo del mes y entrega inmediata.",
      "Meta Ads genera deseo y capta interesados; Google Ads captura a quien ya busca la marca o el modelo. Juntos cubren todo el recorrido del comprador.",
      "La conversión que predice la venta es la prueba de manejo: mide el costo por prueba agendada y por unidad vendida, y contesta el formulario por WhatsApp antes de cinco minutos.",
    ],
    imagen: { src: "/assets/blog/hero-publicidad-para-venta-de-autos.webp", alt: "Prueba de manejo de Changan en la vía pública de Ica, con interesados junto a la unidad", w: 1169, h: 731 },
    date: "2026-06-17",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "¿Qué mensaje mueve la decisión de comprar un auto?",
        parrafo:
          "Nadie compra un auto por un adjetivo. La publicidad para venta de autos que funciona no habla de “diseño imponente”: habla de condiciones. El comprador ya sabe qué modelo le gusta; lo que no sabe es si puede pagarlo este mes. Tu anuncio tiene que responder eso antes que nada.",
        bullets: [
          { titulo: "Financiamiento y cuota mensual", texto: "la cifra que el comprador compara con su sueldo. Casi nadie la pone." },
          { titulo: "Cuota inicial", texto: "un “inicial desde…” con la cifra al frente mueve más que un porcentaje de descuento: define si puede empezar hoy." },
          { titulo: "Bono o beneficio", texto: "SOAT, primer mantenimiento, accesorios. Te cuesta menos que rebajar el precio y convence igual." },
          { titulo: "Modelo del mes", texto: "una unidad, una oferta. Anunciar todo el catálogo diluye el mensaje y encarece cada lead." },
          { titulo: "Entrega inmediata", texto: "“stock disponible, te lo llevas esta semana” le gana a la espera." },
        ],
      },
      {
        h2: "Ideas de publicidad que funcionan",
        bullets: [
          { titulo: "El auto en movimiento", texto: "video corto mostrando manejo, diseño y detalles que enamoran." },
          { titulo: "La oferta clara y al frente", texto: "cuota, bono o beneficio visible en los primeros segundos." },
          { titulo: "Comparación de valor", texto: "por qué este modelo conviene frente a la alternativa." },
          { titulo: "Prueba social", texto: "clientes reales recibiendo su auto generan confianza." },
          { titulo: "Urgencia honesta", texto: "stock o promoción por tiempo limitado, si es verdad." },
        ],
      },
      {
        h2: "Cómo se ve un anuncio que trae compradores y no curiosos",
        foto: propia("/assets/servicios/pop-colgante-sala.webp", 750, 1000, "Colgante impreso del Renault Duster sobre los autos exhibidos en la sala de Pacífico Motors", "Colgante del Renault Duster en la sala de Pacífico Motors."),
        parrafo:
          "La diferencia está en el filtro. Un anuncio que le habla a todos junta clics baratos y quema al equipo comercial. Uno que filtra dice la cuota, nombra el modelo y pide una cita.",
        sub: [
          { h3: "Menciona la condición, aunque descarte gente", texto: "Si el financiamiento exige una inicial del 20 %, dilo. El que no califica te ahorra dos llamadas." },
          { h3: "Pide una cita, no un “me interesa”", texto: "“Agenda tu prueba” trae menos leads que “más información”, pero una parte real de ellos aparece." },
          { h3: "Muestra la unidad que sí tienes", texto: "El render de catálogo genera desconfianza cuando el comprador llega y ve otra cosa." },
        ],
      },
      {
        h2: "¿Se vende igual un liviano que un camión o una máquina de línea amarilla?",
        parrafo:
          "No, y confundirlos sale caro. Hemos atendido 19 marcas de vehículos —livianos, camiones y línea amarilla (maquinaria pesada de construcción y movimiento de tierra)— y el comprador no se parece en nada.",
        sub: [
          { h3: "Liviano: decisión personal y rápida", texto: "Semanas, a veces días. Decide una familia, pesa la cuota y la emoción cuenta." },
          { h3: "Camión y línea amarilla: decisión empresarial y larga", texto: "Meses, y no decide una sola persona. El argumento es el costo de operación, los repuestos, el respaldo del taller y el leasing (arrendamiento con opción de compra)." },
          { h3: "Cambia el canal, no solo el mensaje", texto: "Pesa más la búsqueda en Google y el contenido técnico que el video emocional. Pocos leads es lo normal: un cierre justifica meses de inversión." },
        ],
        enlaces: [{ label: "Cómo vender maquinaria pesada: del primer contacto a la demostración", href: "/blog/automotriz/como-vender-maquinaria-pesada" }],
      },
      {
        h2: "¿Dónde conviene pautar publicidad para venta de autos?",
        parrafo:
          "Meta Ads para generar deseo y captar interesados; Google Ads para capturar a quien ya busca tu marca o modelo. La combinación cubre todo el embudo: del que aún no decide al que ya está buscando. Súmale remarketing —volver a mostrar el anuncio a quien ya visitó tu web—, porque en automotriz el indeciso es la norma. Y no descuides el catálogo de usados: trae búsquedas de intención altísima y a veces al comprador de un cero kilómetros.",
      },
      {
        h2: "La prueba de manejo es la conversión que sí predice la venta",
        parrafo:
          "Entre el formulario y la firma hay un paso que casi nadie mide: la prueba de manejo. Es la conversión intermedia real, donde el interesado invierte su tiempo y se sube. De ahí en adelante cierra tu asesor, no la pauta. Por eso conviene diseñar la campaña para agendar pruebas. Si no puedes ofrecer prueba del modelo anunciado, el equivalente es una visita con hora y asesor asignado.",
      },
      {
        h2: "Qué hacer con el lead en los primeros minutos",
        parrafo:
          "El mejor anuncio sin seguimiento rinde la mitad. La ventana es corta: el interesado consulta a tres o cuatro concesionarios la misma tarde, y quien contesta primero se queda con la visita. Lo mínimo que tiene que estar resuelto antes de prender la pauta: alguien que conteste por WhatsApp antes de cinco minutos y un primer mensaje que proponga dos horarios concretos para la prueba de manejo. Cómo calificar sin espantar, cuántas veces insistir y por qué el seguimiento vale más que el volumen lo contamos en el artículo de leads para concesionarios.",
        enlaces: [{ label: "Leads para concesionarios que sí cierran", href: "/blog/automotriz/leads-para-concesionarios" }],
      },
      {
        h2: "Eventos y activaciones: la pauta que se cierra el mismo día",
        parrafo:
          "Un evento en el concesionario convierte la publicidad en una fecha, y una fecha le pone plazo al indeciso. La clave está en la convocatoria: si llenas el local de paseantes, gastaste en gaseosa. Con Autoniza, en Ica, trabajamos convocatoria segmentada previa, activación en el punto y cierre en piso: 8 autos vendidos en 2 eventos —3 el 22 de mayo y 5 el 25 de junio—, firmados el mismo día.",
        enlaces: [{ label: "El evento que sale con autos firmados, paso a paso", href: "/blog/automotriz/marketing-automotriz-ejemplos" }, { label: "Caso Autoniza: 8 autos vendidos en 2 eventos", href: "/casos/autoniza-eventos" }],
      },
      {
        h2: "Cómo medir si la publicidad para venta de autos funcionó",
        parrafo:
          "El costo por clic no te dice nada y el costo por lead te dice poco. La métrica que ordena la inversión de un concesionario es el costo por prueba de manejo, y detrás el costo por unidad vendida.",
        bullets: [
          { titulo: "Costo por prueba agendada", texto: "y cuántas de esas citas se presentaron. La asistencia delata la calidad del lead." },
          { titulo: "Costo por unidad vendida", texto: "la inversión del mes dividida entre los autos vendidos con origen en pauta." },
          { titulo: "Origen del lead registrado", texto: "si no anotas de dónde vino cada cierre, terminas apagando la campaña que sí vendía." },
          { titulo: "Ventana de medición realista", texto: "en camiones y maquinaria el cierre llega meses después. Evaluar a siete días te hace cancelar lo que funcionaba." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta hacer publicidad para venta de autos?",
        a: "No hay tarifa única, y quien te dé una cifra sin ver tu operación está adivinando. El presupuesto se calcula al revés: cuántas unidades quieres vender, cuántas pruebas de manejo necesitas para eso y cuánto te cuesta hoy cada prueba agendada.",
      },
      {
        q: "¿Conviene poner el precio o la cuota en el anuncio?",
        a: "En la mayoría de casos, sí. Ocultarlo trae más formularios, pero muchos se caen en la primera llamada al escuchar la cifra. Publicar la cuota o la inicial hace que cada lead te salga más caro, pero cada venta te sale mucho más barata.",
      },
      {
        q: "¿Cuántos leads necesito para vender un auto?",
        a: "Depende de tu tasa de cierre, y ese dato lo mides tú. Durante un mes anota cuántos leads llegaron, cuántos agendaron prueba, cuántos se presentaron y cuántos firmaron. Ahí ves en qué escalón se te cae la venta.",
      },
      {
        q: "¿Meta Ads o Google Ads para un concesionario?",
        a: "Los dos, en distinta proporción. Google captura a quien ya escribe el nombre del modelo; Meta genera interés en quien todavía no lo buscaba. Con presupuesto corto, empieza por Google en los modelos con demanda de búsqueda y suma Meta para lanzamientos y eventos.",
      },
      {
        q: "¿Sirve para vender camiones o maquinaria de línea amarilla?",
        a: "Sirve, con otras expectativas. El comprador es una empresa, el ciclo dura meses y llegan pocos leads: eso es normal. Aquí se mide la calidad de la oportunidad y las reuniones concretadas, no el volumen de formularios.",
      },
      {
        q: "¿En cuánto tiempo se ven resultados?",
        a: "En livianos, las primeras pruebas de manejo suelen aparecer en las primeras semanas; afinar audiencias y mensajes toma un par de meses. En camiones y maquinaria se piensa en trimestres. No prometemos plazos garantizados: mostramos el avance con los números de cada mes.",
      },
    ],
    cierre: "En Suggestion hemos atendido 19 marcas de vehículos, de livianos a línea amarilla. Armamos tu publicidad para venta de autos con una sola meta: pruebas de manejo agendadas y unidades saliendo del piso.",
    moneyPage: { label: "Ver marketing automotriz: servicios y casos", href: "/marketing-automotriz" },
    relacionados: ["marketing-automotriz-ejemplos", "leads-para-concesionarios"],
  },
  {
    slug: "como-vender-pisco-y-vino-por-internet",
    categoria: "sectores",
    title: "Cómo Vender Pisco y Vino por Internet | Suggestion",
    description:
      "Cómo vender pisco y vino por internet desde tu bodega: marca, tienda, campañas por ocasión y enoturismo, con las cifras de la denominación de origen.",
    h1: "Cómo vender pisco y vino por internet (sin perder la tradición)",
    excerpt:
      "Tu pisco gana medallas pero se vende casi solo en la puerta de la bodega. Internet puede llevarlo a todo el Perú si lo haces con marca y estrategia. Esto es lo que funciona.",
    enCorto: [
      "Primero la marca, después el carrito: tu valle, tu uva, tu proceso y tus premios son lo que te diferencia del pisco industrial barato.",
      "La denominación de origen no te distingue por sí sola: en Ica hay 235 productores autorizados, de 533 en todo el país (registro de la DO Pisco, julio de 2025).",
      "La venta se concentra en fechas como Fiestas Patrias, el Día del Pisco Sour y el regalo corporativo de fin de año, y esas campañas se preparan semanas antes. El enoturismo es tu otra tienda.",
    ],
    imagen: { src: "/assets/blog/hero-como-vender-pisco-y-vino-por-internet.webp", alt: "Botella de pisco y las fechas que concentran la venta: Día del Pisco Sour, Vendimia, Fiestas Patrias y regalo corporativo", w: 1200, h: 750 },
    date: "2026-06-20",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Primero la marca, después el carrito",
        parrafo:
          "Online compite todo el mundo, también el pisco industrial barato. Lo que te diferencia es tu historia: tu valle, tu uva, tu proceso, tus premios. Una marca y una etiqueta bien contadas hacen que tu botella se perciba —y se pague— como lo que es. Sin eso, terminas vendiendo por precio.",
      },
      {
        h2: "Lo que sí vende en línea",
        bullets: [
          { titulo: "Tienda clara y de confianza", texto: "fotos reales, descripción de cada producto y pago fácil. La botella entra por los ojos." },
          { titulo: "Campañas por ocasión", texto: "Día del Pisco Sour, Fiestas Patrias, Navidad, regalos corporativos: el motivo de compra cambia el mensaje." },
          { titulo: "Fotografía y video que dan deseo", texto: "el cóctel servido, la cata, el viñedo. Mostrar la experiencia, no solo el envase." },
          { titulo: "Reseñas y prueba social", texto: "premios, puntajes y clientes reales reducen la desconfianza del que compra por primera vez." },
        ],
      },
      {
        h2: "El enoturismo es tu otra tienda",
        parrafo:
          "En Ica, la visita a la bodega es un producto en sí: catas, recorridos y experiencias que dejan margen alto y fidelizan. Promociónalas con contenido y pauta, y monta un sistema de reservas para no depender solo de la temporada. La web vende la botella; la experiencia crea al cliente que vuelve.",
      },
      {
        h2: "Con quién compites",
        parrafo:
          "Antes de decidir el mensaje conviene mirar el tamaño del vecindario. La denominación de origen no es un club pequeño: hay cientos de productores autorizados, y más de cuatro de cada diez están en Ica. Eso significa que «pisco de Ica con DO» no te diferencia de nada —lo dice también el de al lado—. Lo que diferencia es todo lo que viene después: el valle concreto, la uva, el método, la familia, el premio verificable.",
        dato: {
          cifra: "235",
          texto: "productores de Ica autorizados a usar la denominación de origen Pisco, de 533 en todo el país: el 44 %. La región concentra además el 57% de los despachos de exportación.",
          fuente: "Registro de productores autorizados de la DO Pisco (julio de 2025)",
        },
      },
      {
        h2: "La tendencia que decide tu estrategia",
        parrafo:
          "Hay dos curvas que van en direcciones opuestas y que casi nadie cruza al planificar: las exportaciones de pisco vienen creciendo, mientras el consumo interno lleva tiempo bajando. Para una bodega, esto es una decisión estratégica. Si tu apuesta es el mercado nacional, estás peleando por una porción que se encoge y necesitas quitarle clientes a alguien: ahí manda la marca. Si tu apuesta es afuera, el terreno crece pero el juego es otro —etiqueta en inglés, certificaciones, capacidad de despacho y un comprador que evalúa proveedores, no una botella.",
        tabla: {
          cabeceras: ["", "Vender en Perú", "Vender al exterior"],
          filas: [
            ["Cómo va el mercado", "El consumo interno viene cayendo", "Las exportaciones vienen creciendo"],
            ["A quién le hablas", "Al consumidor final", "A un importador o distribuidor"],
            ["Qué decide la compra", "Marca, ocasión y recomendación", "Capacidad, consistencia y certificaciones"],
            ["Dónde ocurre", "Tienda online, redes, la propia bodega", "Ferias, rondas de negocio y tu web en inglés"],
            ["Qué necesitas primero", "Marca y contenido que den deseo", "Ficha técnica, volumen sostenido y respaldo formal"],
          ],
        },
      },
      {
        h2: "Las ocasiones que concentran la venta",
        parrafo:
          "El pisco y el vino no se compran de forma pareja durante el año: se concentran en fechas. Preparar esas fechas con antelación —producción, fotografía, campaña y stock— rinde mucho más que publicar de forma constante sin picos.",
        pasos: [
          { titulo: "Fiestas Patrias y Día Nacional del Pisco", texto: "el Día Nacional del Pisco es el cuarto domingo de julio, pegado a Fiestas Patrias: es el momento de mayor intención del año para el consumidor nacional. La campaña se prepara semanas antes, no esa misma semana. El Día del Pisco Sour es otra fecha, el primer sábado de febrero, y pide su propia campaña." },
          { titulo: "Regalo corporativo de fin de año", texto: "es venta de empresa a empresa (B2B), con montos altos y decisión temprana: las empresas cierran proveedores mucho antes de diciembre. Necesita catálogo, opciones de personalización y plazos claros." },
          { titulo: "Vendimia y temporada de visitas", texto: "aquí el producto no es la botella sino la experiencia. Reservas abiertas y contenido del viñedo con antelación." },
        ],
        nota: {
          titulo: "Antes de abrir la tienda online",
          texto: "Resuelve el envío de bebidas alcohólicas —embalaje, transportista y a qué provincias llegas— y déjalo escrito en la web. Es la primera duda de quien compra desde fuera de Ica, y no responderla en la página del producto cuesta más ventas que cualquier detalle de diseño.",
        },
      },
    ],
    faq: [
      {
        q: "¿Se puede vender pisco por internet en Perú?",
        a: "Sí, y las bodegas lo hacen. Lo que hay que resolver bien es la logística —embalaje para vidrio, transportista que acepte alcohol y cobertura real por provincia— y la verificación de mayoría de edad en el proceso de compra. Conviene dejar todo eso explícito en la web antes de invertir en atraer tráfico.",
      },
      {
        q: "¿Cómo diferencio mi pisco si todos son de Ica y con DO?",
        a: "Precisamente porque la denominación la comparten cientos de productores, no puede ser tu argumento principal. Lo que diferencia es lo específico: el valle, la variedad de uva, el método, la historia de la familia, los premios verificables y cómo se ve tu bodega por dentro.",
      },
      {
        q: "¿Conviene vender en marketplaces o en tienda propia?",
        a: "Los marketplaces dan volumen y visibilidad inmediata, pero se quedan comisión y no te dejan construir marca ni base de clientes. La tienda propia cuesta más al arrancar y es donde acumulas valor. Muchas bodegas empiezan en marketplace y van moviendo al comprador recurrente a su propia tienda.",
      },
      {
        q: "¿Vale la pena apostar por la exportación?",
        a: "Depende de tu capacidad, no de tu voluntad. El mercado externo crece, pero el importador compra un proveedor que pueda sostener volumen y consistencia campaña tras campaña. Si eso todavía no es tu caso, rinde más consolidar la marca en el mercado nacional y el enoturismo.",
      },
      {
        q: "¿Qué contenido funciona mejor para una bodega?",
        a: "El que muestra lo que no se puede copiar: el viñedo, la destilación, la cata, las manos que trabajan. En una categoría donde el producto se juzga por confianza y tradición, el detrás de escena vale más que cualquier foto de estudio de la botella.",
      },
    ],
    cierre: "En Suggestion trabajamos marca, tienda en línea y enoturismo para bodegas de pisco y vino de cualquier región con denominación de origen. Medimos en ventas cerradas, no en clics: lotes, autos, reservas y contratos, cada caso con su período.",
    moneyPage: { label: "Ver marketing para pisco y vino", href: "/marketing-pisco-vino" },
    relacionados: ["posicionamiento-de-marca", "marketing-para-restaurantes"],
  },
  {
    slug: "marketing-para-agroexportadoras",
    categoria: "sectores",
    title: "Marketing para Agroexportadoras: Abrir Mercados | Suggestion",
    description:
      "Marketing para agroexportadoras del Perú: web en inglés, certificaciones a la vista, material de feria y seguimiento. Con las cifras de Ica como ejemplo.",
    h1: "Marketing para agroexportadoras: cómo abrir mercados internacionales",
    excerpt:
      "En agroexportación, la calidad te mantiene; la confianza te abre puertas. El importador investiga antes de escribir, y lo que encuentra (o no encuentra) define si te considera. Esto es lo que pesa en esa decisión.",
    enCorto: [
      "El importador revisa tu web antes de escribirte: tiene que encontrarla en inglés y español, con certificaciones, fichas técnicas, capacidad y trazabilidad.",
      "Ica es la segunda región agroexportadora del país, detrás de La Libertad, y la uva pesa el 32.8 % de su valor agroexportado (referencia de 2024).",
      "Una oportunidad de exportación no se cierra en la feria, se abre ahí: entre el primer contacto y la primera orden pueden pasar meses, y el seguimiento es la mitad del trabajo.",
    ],
    imagen: { src: "/assets/blog/hero-marketing-para-agroexportadoras.webp", alt: "Peso de la uva, la palta, el arándano y el espárrago en el valor agroexportado de Ica, y lo que revisa un importador en la web", w: 1200, h: 750 },
    date: "2026-06-24",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "El importador te googlea antes de escribirte",
        parrafo:
          "Antes de una ronda o una feria, el comprador internacional revisa tu web. Si encuentra una página profesional —en inglés y español—, con tus certificaciones, fichas técnicas, capacidad y trazabilidad, avanzas. Si encuentra un Facebook desactualizado, no. La presencia digital ante otras empresas (B2B) es hoy parte de tu carta de presentación.",
      },
      {
        h2: "Lo que necesita tu marca para exportar",
        bullets: [
          { titulo: "Web e identidad B2B", texto: "en inglés y español, con certificaciones (Global G.A.P., HACCP, orgánico) y fichas a la vista." },
          { titulo: "Material para ferias", texto: "catálogo, presentación institucional y brochure listos para Expoalimentaria y Fruit Logistica." },
          { titulo: "Contenido que muestra tu estándar", texto: "video y fotografía de tu fundo, packing y proceso: la confianza entra por lo que se ve." },
          { titulo: "CRM para el seguimiento", texto: "una oportunidad internacional puede tomar meses; sin seguimiento ordenado, se pierde." },
        ],
      },
      {
        h2: "El producto ya está; falta contar la historia",
        parrafo:
          "Palta, uva, espárragos, arándanos: el Perú exporta productos que se venden en decenas de mercados, pero muchas empresas compiten solo por precio. Una marca que comunica su calidad, su gente y su responsabilidad se diferencia y negocia mejor. El marketing no reemplaza al producto; lo posiciona para que valga lo que cuesta.",
      },
      {
        h2: "La pregunta que define tu marketing: a dónde va tu producción",
        parrafo:
          "Hay una pregunta que ordena todas las decisiones de comunicación de una agroexportadora, y es a dónde va la producción. Cuando prácticamente todo se va afuera, tu público es un comprador profesional al otro lado del mundo que evalúa proveedores. Eso descarta de golpe media estrategia habitual —contenido de recetas, promociones, campañas de temporada local— y pone el foco en otra cosa: credibilidad verificable.",
      },
      {
        h2: "Un ejemplo regional: dónde está Ica hoy",
        parrafo:
          "Conviene tener el mapa claro, aunque no siempre halague. Ica es la segunda región agroexportadora del país —por detrás de La Libertad— y concentra alrededor de la quinta parte de las exportaciones agrícolas peruanas, con más de setecientas mil toneladas colocadas en unos setenta y cinco mercados. Ser el segundo en un país que lidera varias categorías a nivel mundial sigue siendo una posición muy fuerte, y es un argumento mucho más creíble frente a un importador que cualquier superlativo sin respaldo.",
        tabla: {
          cabeceras: ["Producto", "Peso en el valor agroexportado de Ica"],
          filas: [
            ["Uva", "32.8 %"],
            ["Palta", "12.5 %"],
            ["Arándano", "10.2 %"],
            ["Espárrago", "5.9 %"],
          ],
          nota: "Referencia de 2024. La concentración en uva explica por qué muchas empresas de la región compiten en la misma ventana y con el mismo argumento.",
        },
      },
      {
        h2: "Qué mira un importador antes de responderte",
        parrafo:
          "El comprador internacional hace un filtro antes de contestar un solo correo, y la hace con lo que encuentra online. No busca inspiración: busca motivos para descartarte rápido y quedarse con una lista corta. Esto es lo que revisa, más o menos en este orden.",
        pasos: [
          { titulo: "Que la empresa exista y sea seria", texto: "web propia con dominio corporativo, correos que no sean gratuitos, datos formales y presencia coherente. Un correo de Gmail y un Facebook desactualizado bastan para quedar fuera." },
          { titulo: "Certificaciones vigentes y a la vista", texto: "Global G.A.P., HACCP, BRC, orgánico, comercio justo. No en un PDF que hay que pedir: visibles en la web, con su fecha." },
          { titulo: "Capacidad real y campaña", texto: "hectáreas, variedades, volumen por semana y ventana de cosecha. Un importador planifica su temporada: si no puede estimar si le sirves, no pregunta." },
          { titulo: "Trazabilidad y proceso", texto: "cómo se cosecha, se procesa y se despacha. Fotos y video del fundo y del packing hacen aquí más trabajo que cualquier texto." },
          { titulo: "Con quién has trabajado antes", texto: "mercados a los que ya exportas y tipo de cliente. Reduce el riesgo percibido más que ningún adjetivo." },
        ],
      },
      {
        h2: "Por qué el seguimiento es la mitad del trabajo",
        parrafo:
          "Una oportunidad de exportación no se cierra en la feria: se abre ahí. Entre el primer contacto y la primera orden pueden pasar meses y varias campañas, con muestras, auditorías y negociaciones de por medio. La mayoría de las oportunidades no se pierden por precio ni por calidad, se pierden porque nadie volvió a escribir en el momento adecuado. Un registro ordenado de cada contacto —qué pidió, en qué quedó, cuándo toca retomar— es una ventaja competitiva barata en un sector donde casi nadie lo hace bien.",
        nota: {
          tipo: "aviso",
          titulo: "El error más caro tras una feria",
          texto: "Volver con tarjetas y no escribir en las 48 horas siguientes. El importador vio decenas de proveedores esa semana; pasado ese plazo ya no recuerda cuál eras. El correo de seguimiento se prepara antes de viajar.",
        },
      },
    ],
    faq: [
      {
        q: "¿Necesita una agroexportadora estar en redes sociales?",
        a: "Menos de lo que se cree, y con otro propósito. El importador no decide en Instagram, pero sí comprueba que la empresa exista y se vea activa. Para este sector rinde más una web sólida en inglés con certificaciones y capacidad a la vista, y usar LinkedIn para el contacto profesional, que publicar a diario en redes de consumo.",
      },
      {
        q: "¿La web tiene que estar en inglés?",
        a: "Sí, si el objetivo es exportar. Y no una traducción automática: la ficha técnica, las certificaciones y las condiciones comerciales tienen vocabulario propio, y un error ahí resta credibilidad justo donde más se juzga. Lo habitual es mantener las dos versiones, español para el entorno local e inglés para el comprador.",
      },
      {
        q: "¿Qué material hace falta para una feria internacional?",
        a: "Catálogo con fichas técnicas por producto, presentación institucional breve, y fotografía y video del fundo y el packing. Y algo que suele faltar: la secuencia de seguimiento escrita antes de viajar, para poder responder en las 48 horas siguientes a cada contacto.",
      },
      {
        q: "¿Cómo compito si vendo lo mismo que la empresa de al lado?",
        a: "Diferenciándote en lo que no es el fruto: consistencia campaña tras campaña, trazabilidad demostrable, prácticas laborales y ambientales, y capacidad de respuesta. Cuando el producto es comparable, el importador elige al proveedor que le da menos problemas, no al que tiene la mejor foto.",
      },
      {
        q: "¿Cuánto tarda en dar resultado el marketing B2B agro?",
        a: "Se mide en campañas, no en semanas. El ciclo va de la feria a la muestra, de la muestra a la auditoría y de ahí a la primera orden, y puede ocupar más de una temporada. Por eso el indicador útil es cuántas oportunidades avanzan de etapa.",
      },
    ],
    cierre: "En Suggestion armamos la presencia de la agroexportadora ante compradores de otros países —web, contenido y marca—, para que el importador pueda verificarte antes de contestar. Medimos en ventas cerradas, no en clics: lotes, autos, reservas y contratos, cada caso con su período.",
    moneyPage: { label: "Ver marketing para agroexportación", href: "/marketing-agroexportacion" },
    relacionados: ["como-vender-pisco-y-vino-por-internet", "posicionamiento-de-marca", "como-conseguir-clientes-para-exportar"],
  },
  {
    slug: "gigantografias-medidas-materiales-precios",
    categoria: "imprenta-btl",
    title: "Gigantografías: Medidas, Material y Precio por m² en Perú",
    description:
      "Medidas más pedidas, cómo se llama el material (lona o banner de 8 a 13 oz), cuál aguanta la calle y el precio por m² en Perú: desde S/18 (octubre 2026).",
    h1: "Gigantografías: qué material pedir, qué medidas y cuánto cuesta",
    excerpt:
      "La mitad de los problemas con una gigantografía se deciden antes de imprimir: en el material que elegiste y en una medida que desperdicia medio rollo sin que nadie te avise.",
    imagen: { src: "/assets/blog/hero-gigantografias-medidas-materiales-precios.webp", alt: "Banner de gran formato de una tienda Entel sostenido como cortatráfico en un cruce del centro de Nazca", w: 1200, h: 750 },
    date: "2026-10-04",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Medidas, material y precio: la respuesta corta",
        parrafo:
          "Una gigantografía no tiene una medida única: se imprime al tamaño que necesites y se cotiza por metro cuadrado. Esto es lo que conviene saber antes de pedir precio.",
        bullets: [
          { titulo: "Medidas más pedidas", texto: "1 × 2 m, 2 × 1 m, 3 × 1 m y 1 × 3 m. El rollo más común mide 3.20 m de ancho, y ajustar la pieza a ese ancho evita pagar recorte." },
          { titulo: "Material", texto: "se llama lona o banner: una lona de PVC que se mide en onzas. La de 8 onzas es para interior, la de 11 para exterior de campaña corta y la de 13 o frontlit para exterior permanente. En zonas con mucho viento, malla (mesh), que deja pasar el aire." },
          { titulo: "Precio", texto: "Suggestion no publica una lista de precios de gigantografías: cotiza cada pedido por WhatsApp con medidas, material, cantidad y fecha. Como referencia, los rangos publicados por otras imprentas del Perú van desde S/18 el m² en lona de interior hasta S/120 en acabados premium (consultados el 4 de octubre de 2026). El diseño y la instalación suelen ir aparte." },
        ],
      },
      {
        h2: "Gigantografía, banner y lona: la misma pieza con tres nombres",
        foto: foto("ahorra-o-nunca-despliegue", 1, "Gigantografía impresa instalada sobre la fachada de vidrio de un local comercial en Ica", "Una gigantografía de fachada, impresa en una sola pieza y montada sobre la estructura de vidrio. A ese tamaño el material importa más que la resolución: se mira de lejos y aguanta sol todo el día."),
        parrafo:
          "En Perú los tres términos se usan casi como sinónimos, y eso provoca malentendidos al cotizar. Gigantografía es la impresión de gran formato, sin importar sobre qué. Banner es el material más común para hacerla —una lona de PVC que se mide en onzas— y lona es el nombre genérico de ese material. Cuando pidas precio, lo que define el costo es el material, el gramaje y los metros cuadrados.",
      },
      {
        h2: "Los materiales, y cuál aguanta la calle",
        parrafo:
          "El error más caro es pedir material de interior para un uso de exterior. Ahorra poco y dura semanas en vez de meses. Esta es la equivalencia práctica entre lo que te ofrecen y dónde funciona cada cosa.",
        tabla: {
          cabeceras: ["Material", "Dónde funciona", "Qué esperar"],
          filas: [
            ["Lona 8 onzas", "Interior: ferias, stands, pasillos", "Liviana y barata. En la calle se vence y destiñe pronto"],
            ["Lona 11 onzas", "Exterior de campaña corta", "El estándar de promociones y eventos de pocas semanas"],
            ["Lona 13 onzas o frontlit", "Exterior permanente, fachadas", "Resiste sol y lluvia. Es lo que se usa en paneles"],
            ["Vinil adhesivo", "Vidrios, paredes lisas, vehículos", "Se pega a la superficie. Pide laminado si va a recibir sol"],
            ["Tela sublimada", "Interior de alta definición, retail", "El mejor acabado fotográfico. No es para intemperie"],
          ],
          nota: "Si la pieza va a estar colgada más de tres meses a la intemperie, el ahorro de bajar de 13 a 11 onzas se te va en reimprimir.",
        },
      },
      {
        h2: "Cuánto cuesta una gigantografía en Perú",
        parrafo:
          "El precio se cotiza por metro cuadrado y baja cuanto más metros pidas: imprimir dos metros sueltos sale bastante más caro por metro que imprimir treinta del mismo material. En Suggestion no hay una lista de precios publicada: cada pedido se cotiza por WhatsApp con medidas, material, cantidad y fecha de entrega. Estos son los rangos que publican otras imprentas del Perú, para que sepas en qué orden de cifras te mueves.",
        tabla: {
          cabeceras: ["Material", "Precio por m²"],
          filas: [
            ["Lona 8 onzas (interior)", "desde S/18"],
            ["Banner 11 onzas calidad media", "desde S/19.50"],
            ["Lona 13 onzas / frontlit", "de S/25 a S/50"],
            ["Vinil adhesivo", "de S/40 a S/70"],
            ["Tela sublimada", "de S/60 a S/100"],
            ["Acabado premium, cualquier material", "hasta S/120"],
          ],
          // FALTA DATO DEL DUEÑO: precio propio de gigantografías por m² (hoy se cotiza; no hay «desde» publicado).
          nota: "Rangos publicados por otras imprentas del Perú, consultados el 4 de octubre de 2026: el extremo bajo sale de fichas de producto con precio listado; el alto, de referencias publicadas por proveedores del rubro. Son referencias de mercado, no una cotización: el precio final depende del material, los metros y los acabados, y en Suggestion se cotiza por WhatsApp.",
        },
        // FALTA DATO DEL DUEÑO: cuánto suman el diseño y la instalación (había «S/100 a S/400» sin fuente; se quitó la cifra).
        nota: {
          tipo: "aviso",
          titulo: "El diseño y la instalación van aparte",
          texto: "Es la partida que más sorprende a quien solo pidió precio por metro cuadrado. Antes de comparar dos cotizaciones, pregunta si incluyen el diseño y la instalación.",
        },
      },
      {
        h2: "Tamaños y medidas de gigantografía que no te cobran de más",
        parrafo:
          "Aquí está el ahorro que nadie te ofrece. El material viene en rollos —el más común mide 3.20 metros de ancho— y el precio se calcula por metro cuadrado de pieza, pero el recorte que deja una medida mal elegida suele terminar en la cotización. Una pieza de 1.70 metros de alto obliga a partir el rollo de 3.20 y deja 1.50 metros de recorte que alguien paga, y ese alguien eres tú.",
        bullets: [
          { titulo: "Pregunta el ancho del rollo antes de definir la medida", texto: "y ajusta tu diseño para que entre en ese ancho con el menor recorte posible. Es una conversación de dos minutos que puede bajar el total." },
          { titulo: "Las medidas de banner más pedidas", texto: "1 × 2 m, 2 × 1 m, 3 × 1 m y 1 × 3 m. No es casualidad: aprovechan bien el rollo." },
          { titulo: "Suma el ruedo y los ojales", texto: "el dobladillo perimetral consume entre 3 y 5 cm por lado. Si tu medida es exacta por una restricción de la pared, avísalo al cotizar." },
          { titulo: "Para fachadas, mide dos veces", texto: "y toma la medida del espacio disponible, no la del muro completo. Las tuberías, los medidores y los avisos municipales están ahí y no se mueven." },
        ],
        tabla: {
          cabeceras: ["Medida", "En centímetros", "Área de la pieza"],
          filas: [
            ["1 × 2 m", "100 × 200 cm", "2 m²"],
            ["2 × 1 m", "200 × 100 cm", "2 m²"],
            ["3 × 1 m", "300 × 100 cm", "3 m²"],
            ["1 × 3 m", "100 × 300 cm", "3 m²"],
            ["3.20 × 2 m, el ancho completo del rollo", "320 × 200 cm", "6.40 m²"],
          ],
          nota: "El ruedo y los ojales suman entre 3 y 5 cm por lado: avísalo al cotizar si la medida es exacta.",
        },
      },
      {
        h2: "Cuatro errores que arruinan un tiraje",
        parrafo:
          "Todos se detectan antes de imprimir y ninguno tiene arreglo después. Son los que más veces hemos visto costar una reimpresión completa.",
        bullets: [
          { titulo: "Mandar un archivo de baja resolución", texto: "en gran formato se trabaja a escala: un arte a 1:10 necesita más resolución de la que parece. Una foto bajada de redes sociales se va a ver pixelada a dos metros." },
          { titulo: "Poner texto pegado al borde", texto: "lo que queda a menos de 5 cm del filo se lo come el ruedo o el marco. Deja margen de seguridad." },
          { titulo: "Enviar el arte en RGB", texto: "la impresión trabaja en CMYK, y los azules y naranjas intensos de pantalla no existen en tinta. Si el color de tu marca es crítico, pide una prueba antes del tiraje completo." },
          { titulo: "Olvidar cómo se va a instalar", texto: "ojales, bolsillo para tubo, bastidor o pegado directo son decisiones de fabricación, no de instalación. Decidirlo después significa volver a cortar." },
        ],
        nota: {
          titulo: "La prueba que casi nadie pide",
          texto: "Para un tiraje grande, pide un retazo impreso del arte a tamaño real —medio metro basta— antes de mandar todo. Cuesta poco y es la única forma de ver el color real sobre ese material.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto mide una gigantografía estándar?",
        a: "No hay una medida estándar: se imprime al tamaño que necesites. Las más pedidas son 1 × 2 m, 2 × 1 m, 3 × 1 m y 1 × 3 m, porque aprovechan bien el rollo, que suele medir 3.20 m de ancho.",
      },
      {
        q: "¿Banner y gigantografía son lo mismo?",
        a: "En el uso diario, sí: gigantografía, banner y lona nombran la misma pieza impresa en gran formato. Lo que cambia es el material y el acabado según dónde va a estar.",
      },
      {
        q: "¿Cómo se llama el material de las gigantografías?",
        a: "Casi siempre, lona o banner: una lona de PVC que se mide en onzas. La de 8 onzas es para interior, la de 11 para exterior de campaña corta y la de 13 o frontlit para exterior permanente. También se imprimen en vinil adhesivo (vidrios, paredes y vehículos), en malla o mesh (zonas con viento) y en tela sublimada (interior de alta definición).",
      },
      {
        q: "¿Qué material de gigantografía aguanta la calle?",
        a: "La lona de 13 onzas o frontlit: resiste sol y lluvia y es la que se usa en paneles y fachadas. Si hay mucho viento, malla (mesh), que deja pasar el aire. La lona de 8 onzas y la tela sublimada son de interior: en la calle se vencen pronto.",
      },
      {
        q: "¿Cuánto cuesta una gigantografía en Perú?",
        a: "Se cotiza por metro cuadrado. En octubre de 2026 los rangos publicados por otras imprentas del Perú iban desde unos S/18 por m² en lona de interior y S/19.50 en banner de 11 onzas, hasta S/120 por m² en acabados premium. El diseño y la instalación suelen ir aparte. El precio por metro baja cuanto más metros pidas. Suggestion cotiza cada pedido por WhatsApp con medidas, material, cantidad y fecha.",
      },
      {
        q: "¿Qué significan las onzas de una lona?",
        a: "Son el gramaje del material: a más onzas, más cuerpo y más resistencia. Ocho onzas es para interior, once para exterior de campaña corta y trece o más para intemperie permanente. Es el dato que más influye en cuánto te va a durar la pieza.",
      },
      {
        q: "¿Cuánto dura una gigantografía en la calle?",
        a: "Depende del material y de dónde esté. Una lona de 11 onzas bien instalada aguanta una campaña de algunas semanas; una de 13 onzas o frontlit está pensada para meses de sol y lluvia. El viento y los amarres mal hechos destruyen más piezas que el clima.",
      },
      {
        q: "¿Qué resolución necesita mi archivo?",
        a: "Depende de la distancia de lectura. Una pieza que se ve de cerca necesita bastante más definición que un panel que se mira desde la calle. La regla práctica es entregar el arte a escala con la mayor resolución que tengas y preguntarle al proveedor si le sirve, antes de mandar el tiraje.",
      },
      {
        q: "¿Puedo llevar mi propio diseño?",
        a: "Sí, y casi siempre sale más barato. Pide las especificaciones antes de diseñar: medida final, margen de seguridad, modo de color y formato de archivo. Diseñar primero y adaptar después es como se pierden las tardes.",
      },
      {
        q: "¿Cuánto está una gigantografía por metro?",
        a: "Se cobra por metro cuadrado: el precio de una gigantografía es su área, ancho por alto, por la tarifa del material. En octubre de 2026 el mercado peruano iba desde unos S/18 por m² en lona de interior hasta S/120 en acabados premium, según fichas de producto con precio listado y referencias publicadas por proveedores del rubro. Una de 3 × 1 m tiene 3 m². En Suggestion el precio sale de la cotización por WhatsApp.",
      },
      {
        q: "¿Cuáles son los tamaños de gigantografías más pedidos?",
        a: "Los tamaños de gigantografías más comunes son 1 × 2 m, 2 × 1 m, 3 × 1 m y 1 × 3 m, y 3.20 × 2 m cuando se usa el ancho completo del rollo, como en la tabla de medidas de esta guía. El ruedo y los ojales suman entre 3 y 5 cm por lado.",
      },
      {
        q: "¿Qué medida de gigantografía uso para un cumpleaños?",
        a: "La que entra en el espacio donde va: mide la pared o el soporte del fondo de fotos y elige la medida de la tabla que más se acerque. Si tiene que cubrir todo el ancho, el rollo da hasta 3.20 m sin uniones.",
      },
    ],
    cierre: "En Suggestion imprimimos gran formato y lo instalamos, con la pieza pensada para el sitio donde va a estar. Cotizamos por WhatsApp: dinos medidas, material, cantidad y para qué fecha la necesitas.",
    // La página comercial de gigantografías existe desde el 2026-11-14: este
    // artículo tiene 3,441 apariciones en top 10 y no tenía dónde cotizar.
    moneyPage: { label: "Gigantografías en Ica: cotiza la tuya", href: "/servicios/gigantografias" },
    relacionados: ["tarjetas-de-presentacion-medidas-y-errores", "letreros-para-negocio-cual-elegir"],
    // Cotizador tras la respuesta corta (22-nov-2026): 15 visitas en 28 días y
    // ningún contacto, frente a 3 de 5 en la página de servicio.
    cotizador: "gigantografias",
  },
  {
    slug: "tarjetas-de-presentacion-medidas-y-errores",
    categoria: "imprenta-btl",
    title: "Tarjetas de Presentación: Medidas y Precios | Suggestion",
    description:
      "Medidas estándar, gramajes, acabados y cuánto cuesta un millar en Perú: desde S/60. Y los errores de archivo que arruinan un tiraje entero.",
    h1: "Tarjetas de presentación: medidas, acabados y cuánto cuesta un millar",
    excerpt:
      "Es la pieza más barata que vas a mandar a imprimir y la que más veces se arruina por un detalle de dos milímetros. Esto es lo que hay que revisar antes.",
    enCorto: [
      "En Perú lo más pedido es 9 × 5 cm; el estándar internacional es 8.5 × 5.5 cm. Los dos entran en billeteras y tarjeteros; una medida inventada, no.",
      "El estándar profesional es couché de 350 g, y el acabado más elegido, el plastificado mate: no deja huellas y se puede escribir encima.",
      "En octubre de 2026, el millar a full color por ambas caras con plastificado mate iba desde unos S/60 (rangos publicados por otras imprentas del Perú). Medio millar no cuesta la mitad: casi todo el costo es preparar la máquina.",
      "Suggestion no publica una lista de precios de imprenta: cotiza cada pedido por WhatsApp con medida, papel, acabado, cantidad y fecha.",
    ],
    imagen: { src: "/assets/blog/hero-tarjetas-de-presentacion-medidas-y-errores.webp", alt: "Tarjetas de presentación de 9 × 5 cm y de 8.5 × 5.5 cm con sus medidas, en couché de 350 g con plastificado mate", w: 1200, h: 750 },
    date: "2026-10-04",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Las medidas estándar, y por qué conviene respetarlas",
        parrafo:
          "En Perú conviven dos formatos y los dos son correctos. Lo que no conviene es inventar una medida propia: las fundas, los tarjeteros y las billeteras están hechos para estas dimensiones, y una tarjeta que no entra en una billetera termina en la basura antes de llegar al escritorio de nadie.",
        tabla: {
          cabeceras: ["Formato", "Medida", "Dónde se usa"],
          filas: [
            ["Estándar peruano", "9 × 5 cm", "El más pedido en el mercado local"],
            ["Estándar internacional", "8.5 × 5.5 cm", "Habitual en empresas con trato en el extranjero"],
            ["Cuadrada", "5.5 × 5.5 cm", "Más memorable, pero no entra en todos los tarjeteros"],
            ["Con bordes redondeados", "9 × 5 cm con troquel", "Mismo tamaño, acabado distinto. Lleva recargo"],
          ],
          nota: "Sea cual sea la medida, el arte se entrega con unos milímetros de sangrado por lado: la guillotina corta con una tolerancia y sin ese margen aparecen filos blancos.",
        },
      },
      {
        h2: "Gramaje y acabado: lo que se nota al tocarla",
        parrafo:
          "El gramaje es el peso del papel, y es lo primero que comunica una tarjeta antes de que nadie la lea. Por debajo de 300 gramos se siente endeble; el estándar profesional en Perú es couché de 350 gramos. El acabado decide el resto.",
        bullets: [
          { titulo: "Plastificado mate", texto: "el más elegido. Se ve sobrio, no deja huellas y se puede escribir encima con bolígrafo." },
          { titulo: "Plastificado brillante", texto: "satura más los colores y aguanta mejor el manoseo, pero marca huellas y no admite escritura." },
          { titulo: "UV sectorizado", texto: "barniz brillante solo sobre una zona —el logo, normalmente— con el resto mate. Es el truco de acabado con mejor relación entre costo y efecto." },
          { titulo: "Stamping o letterpress", texto: "lámina metálica o relieve hundido. Se nota mucho y multiplica el precio. Tiene sentido en perfiles donde la tarjeta es parte del servicio." },
        ],
      },
      {
        h2: "Cuánto cuesta un millar en Perú",
        parrafo:
          "La unidad de venta es el millar, y ahí está la trampa de la imprenta: casi todo el costo es preparar la máquina, así que medio millar no cuesta la mitad. Si vas a necesitar más en seis meses, pedirlos juntos sale mucho mejor.",
        tabla: {
          cabeceras: ["Qué pides", "Precio por millar"],
          filas: [
            ["Couché 350 g, full color ambas caras, plastificado mate", "desde S/60"],
            ["Lo mismo con laminado y oferta de volumen", "desde S/89"],
            ["Couché 350 g con UV sectorizado", "desde S/120"],
            ["Bordes redondeados o troquel", "desde S/89, según el troquel"],
            ["Stamping metálico, letterpress o papeles especiales", "hasta S/450"],
          ],
          // FALTA DATO DEL DUEÑO: precio propio del millar de tarjetas (hoy se cotiza; no hay «desde» publicado).
          nota: "Rangos publicados por otras imprentas del Perú, consultados el 4 de octubre de 2026: el extremo bajo, de fichas de producto con precio listado; el alto, de referencias publicadas por proveedores del rubro. Son referencias de mercado, no una cotización: Suggestion cotiza cada pedido por WhatsApp con medida, papel, acabado, cantidad y fecha.",
        },
      },
      {
        h2: "Qué poner y qué quitar",
        parrafo:
          "Una tarjeta tiene espacio para unos pocos datos y la tentación es llenarla. El criterio es simple: si alguien no va a usar ese dato para contactarte, le está quitando sitio al que sí.",
        bullets: [
          { titulo: "Un solo canal preferente", texto: "el número por el que contestas, destacado. Tres teléfonos y dos correos obligan a elegir, y quien duda no llama." },
          { titulo: "Qué haces, en pocas palabras", texto: "si tu marca no dice sola a qué te dedicas, una línea bajo el nombre vale más que el logo grande." },
          { titulo: "El reverso no tiene que estar vacío ni lleno", texto: "funciona bien con una sola idea: la lista de servicios, un código QR a tu web o simplemente el logo sobre color plano." },
          { titulo: "Cuidado con el QR", texto: "si lo pones, que lleve a algo útil y que siga funcionando dentro de dos años. Un QR roto es peor que ninguno." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "El error que más tirajes arruina",
          texto: "Un número de teléfono equivocado. Antes de aprobar el arte, que dos personas distintas marquen el número impreso y escriban el correo. Mil tarjetas con un dígito cambiado son mil tarjetas a la basura, y pasa más de lo que parece.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta un millar de tarjetas de presentación en Perú?",
        a: "En octubre de 2026 el mercado iba desde unos S/60 el millar en couché de 350 gramos a full color por ambas caras con plastificado mate; con UV sectorizado (un barniz brillante solo en una parte de la tarjeta), desde S/120; y hasta unos S/450 con stamping metálico, letterpress o papeles especiales. El millar es la unidad de venta habitual. Suggestion cotiza cada pedido por WhatsApp.",
      },
      {
        q: "¿Cuál es la medida de una tarjeta de presentación?",
        a: "En Perú lo más pedido es 9 × 5 cm. El estándar internacional es 8.5 × 5.5 cm y también se fabrica sin problema. Cualquiera de los dos entra en billeteras y tarjeteros, que es lo que importa.",
      },
      {
        q: "¿Qué gramaje conviene?",
        a: "Couché de 350 gramos es el estándar profesional y es lo que la gente reconoce como una tarjeta seria. Por debajo de 300 se siente floja al tacto, y ese es justamente el detalle que una tarjeta comunica antes de que la lean.",
      },
      {
        q: "¿Puedo pedir menos de un millar?",
        a: "Se puede, pero rara vez conviene. El grueso del costo está en preparar la impresión, así que medio millar no cuesta la mitad. Si prevés necesitar más en los próximos meses, pedirlos de una vez es bastante más barato por unidad.",
      },
      {
        q: "¿En qué formato entrego mi diseño?",
        a: "En PDF con el modo de color en CMYK, con sangrado de unos milímetros por lado y las tipografías convertidas a curvas. Pide las especificaciones exactas a tu imprenta antes de diseñar: cada taller tiene sus tolerancias.",
      },
    ],
    cierre: "En Suggestion diseñamos e imprimimos la papelería de la marca, con el archivo revisado antes de que entre a máquina. Cotizamos por WhatsApp: dinos medida, papel, acabado, cantidad y para qué fecha las necesitas.",
    moneyPage: { label: "Ver el servicio de imprenta", href: "/servicios/imprenta" },
    relacionados: ["gigantografias-medidas-materiales-precios", "letreros-para-negocio-cual-elegir", "cuanto-cuesta-un-millar-de-volantes-en-peru"],
  },
  {
    slug: "letreros-para-negocio-cual-elegir",
    categoria: "imprenta-btl",
    title: "Letreros para Negocio: Tipos y Precios | Suggestion",
    description:
      "Letrero luminoso, letras corpóreas o panel simple: cuál conviene a tu local, precio de las letras iluminadas en Perú (desde S/1,200) y permisos municipales.",
    h1: "Letreros para negocio: cuál elegir y cuánto cuesta en Perú",
    excerpt:
      "Es la inversión publicitaria que más tiempo va a estar trabajando para ti, y la única que no puedes apagar. Conviene acertar a la primera.",
    enCorto: [
      "El tipo de letrero depende de tu local, no del presupuesto: desde dónde te ven, a qué velocidad pasa quien mira y si necesitas que te vean de noche.",
      "En octubre de 2026, las letras corpóreas iluminadas iban de unos S/1,200 a S/5,000 en formato pequeño o mediano y hasta S/15,000 en gran formato (rangos publicados por otros fabricantes del Perú). La instalación casi nunca viene en el primer precio.",
      "Pregunta en tu municipalidad antes de fabricar: la autorización la tramita el negocio y las medidas máximas cambian según el distrito y la vía.",
      "Suggestion no publica una lista de precios de letreros: cotiza por WhatsApp con el tipo de letrero, las medidas, el lugar y la fecha.",
    ],
    imagen: { src: "/assets/blog/hero-letreros-para-negocio-cual-elegir.webp", alt: "Fachada de un negocio de ejemplo con letras corpóreas iluminadas y letrero de bandera, junto a los tipos de letrero según el local", w: 1200, h: 750 },
    date: "2026-10-04",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué tipo de letrero necesita tu local",
        foto: foto("xcmg-linea-amarilla-ica", 4, "Fachada de un local comercial con letreros de marca sobre el ingreso y banderas a los lados", "Letreros de fachada sobre el ingreso de un local, de día. El letrero es lo primero que se lee desde la pista: por eso el tipo se elige según desde dónde te ven."),
        parrafo:
          "Lo decide la situación: desde dónde te van a ver, a qué velocidad pasa quien te mira y si necesitas que te vean de noche. Un local de avenida y uno de galería no tienen el mismo problema.",
        tabla: {
          cabeceras: ["Tipo", "Para qué local", "Qué resuelve"],
          filas: [
            ["Panel o aviso impreso", "Locales de calle con poco frente", "Lo básico: que sepan que existes. Lo más económico"],
            ["Letras corpóreas sin luz", "Fachadas con buena luz propia o ambiental", "Volumen y seriedad, a un costo contenido"],
            ["Letras corpóreas con LED", "Avenidas, horario nocturno, rubros de noche", "Visibilidad de día y de noche. El estándar comercial"],
            ["Letrero luminoso de caja", "Galerías, centros comerciales, pasillos", "Se lee de lado, que es como se circula en interiores"],
            ["Letrero de bandera o perpendicular", "Calles estrechas o veredas angostas", "Que te vean quienes caminan paralelos a la fachada, no de frente"],
          ],
          nota: "La pregunta que ordena todo: ¿desde qué punto exacto quieres que alguien te vea, y a qué hora? Párate ahí antes de decidir nada.",
        },
      },
      {
        h2: "Cuánto cuesta un letrero en Perú",
        parrafo:
          "El letrero es de las pocas piezas publicitarias donde la instalación puede ser una parte importante del total, y casi nunca viene en el primer precio que te dan. Pregunta siempre si está incluida.",
        tabla: {
          cabeceras: ["Concepto", "Rango"],
          filas: [
            ["Letras corpóreas iluminadas, formato pequeño o mediano", "de S/1,200 a S/5,000"],
            ["Letras corpóreas iluminadas, gran formato", "de S/3,000 a S/15,000"],
            ["Transporte e instalación", "de S/200 a S/1,000 o más"],
            ["Mantenimiento preventivo anual", "entre 8 % y 12 % del valor de instalación"],
          ],
          // FALTA DATO DEL DUEÑO: precio propio de letreros (hoy se cotiza; no hay «desde» publicado).
          nota: "Rangos publicados por otros fabricantes de letreros del Perú, consultados el 4 de octubre de 2026. Son referencias de mercado, no una cotización: el tamaño, el material y el tipo de iluminación mueven mucho el total, y en Suggestion se cotiza por WhatsApp.",
        },
        dato: {
          cifra: "40 % a 60 %",
          texto: "es lo que baja el costo con un letrero de menor tamaño en acrílico con LED básico frente a un proyecto de gran formato. Para un negocio de barrio con tránsito peatonal, suele ser la decisión correcta.",
        },
      },
      {
        h2: "Lo que se lee y lo que no",
        parrafo:
          "Un letrero no es una página web pegada a la pared. Quien pasa dispone de un par de segundos y, si va manejando, la mitad de ellos mirando la pista. En ese tiempo no se lee un párrafo: se reconoce un nombre y se retiene una idea.",
        bullets: [
          { titulo: "El nombre, grande; el rubro, debajo", texto: "si tu marca no dice sola a qué te dedicas, esa segunda línea es la que trae clientes nuevos." },
          { titulo: "Contraste antes que color de moda", texto: "lo que se lee de lejos es la diferencia de luminosidad entre letra y fondo, no el color. Gris sobre blanco desaparece a diez metros." },
          { titulo: "Fuera el teléfono, la web y las redes", texto: "nadie los anota desde la vereda. Ese espacio vale más vacío, y el dato de contacto va en la puerta o en la vitrina, donde sí se detienen." },
          { titulo: "Prueba el peor caso", texto: "mira el diseño al tamaño de una uña en tu celular. Si a ese tamaño no se lee el nombre, tampoco se va a leer desde la calle." },
        ],
      },
      {
        h2: "El trámite que a muchos se les olvida",
        parrafo:
          "La publicidad exterior está regulada por cada municipalidad y la autorización no va incluida en el letrero. Hay municipios que exigen el trámite antes de instalar, con medidas máximas según la vía, y los operativos de retiro existen: en Ica se han retirado paneles colocados sin autorización, con multas de por medio.",
        bullets: [
          { titulo: "Pregunta en tu municipalidad antes de fabricar", texto: "las medidas máximas y las restricciones por tipo de vía cambian de distrito a distrito, y fabricar primero es como se pierde el dinero." },
          { titulo: "Si alquilas el local, revisa el contrato", texto: "muchos arrendamientos regulan qué se puede instalar en fachada y quién se queda con la estructura al salir." },
          { titulo: "Pide la garantía por escrito", texto: "sobre todo de la parte eléctrica. Un LED que falla a los seis meses en una fachada alta cuesta más desmontar que reparar." },
          { titulo: "Guarda el archivo del diseño", texto: "el día que haya que reponer una letra o rehacer la pieza, tener el arte original te ahorra empezar de cero." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Antes de firmar nada",
          texto: "Pide ver dos letreros que el proveedor haya instalado hace más de un año, y ve a mirarlos. El acabado de un letrero recién hecho no dice nada; el de uno con un verano encima lo dice todo.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta un letrero luminoso para un negocio en Perú?",
        a: "En octubre de 2026 las letras corpóreas iluminadas en acrílico o metal con LED van desde unos S/1,200 en formato pequeño o mediano y llegan hasta S/15,000 en gran formato. El transporte y la instalación suman aparte, desde S/200 y hasta S/1,000 o más según la altura y la complejidad.",
      },
      {
        q: "¿Letras corpóreas o letrero de caja?",
        a: "Las corpóreas se ven mejor de frente y dan sensación de marca establecida; el letrero de caja se lee de costado, que es como circula la gente en galerías y pasillos. Lo decide el ángulo desde el que te van a mirar, no el presupuesto.",
      },
      {
        q: "¿Necesito permiso municipal para poner un letrero?",
        a: "En general sí, y la autorización la tramita el negocio, no el proveedor del letrero. Cada municipalidad tiene sus propias medidas máximas y restricciones por tipo de vía, así que conviene preguntar antes de mandar a fabricar. Instalar sin autorización expone a retiro y a multa.",
      },
      {
        q: "¿Cuánto dura un letrero con LED?",
        a: "La estructura aguanta años; lo que falla primero suele ser la fuente de alimentación o algún módulo LED. Por eso conviene pedir garantía escrita de la parte eléctrica y presupuestar un mantenimiento preventivo anual, que en el mercado se calcula entre el 8 % y el 12 % de lo que costó instalarlo.",
      },
      {
        q: "¿Puedo poner solo mi logo sin el rubro?",
        a: "Puedes, pero solo funciona si tu marca ya es conocida en la zona. Para un negocio que está empezando, la línea que dice a qué te dedicas suele traer más clientes nuevos que el logo más grande.",
      },
    ],
    cierre: "En Suggestion diseñamos, fabricamos e instalamos letreros y estructuras, pensados para el punto exacto desde el que te tienen que ver. Cotizamos por WhatsApp: dinos qué tipo de letrero, las medidas, dónde va y para qué fecha.",
    moneyPage: { label: "Ver el servicio de letreros luminosos", href: "/servicios/letreros-luminosos" },
    relacionados: ["gigantografias-medidas-materiales-precios", "panel-valla-bicivalla-o-vehiculo-rotulado"],
  },
  {
    slug: "polos-personalizados-para-empresa",
    categoria: "imprenta-btl",
    title: "Polos Personalizados para Empresa y Precios | Suggestion",
    description:
      "Bordado, serigrafía, DTF o sublimado: cuál conviene según tu cantidad. Precios del mercado peruano del marcado, desde S/8 por prenda, y las cantidades mínimas.",
    h1: "Polos personalizados para empresa: qué técnica pedir y cuánto cuesta",
    excerpt:
      "La técnica correcta es la que corresponde a tu cantidad. Pedir serigrafía para doce polos o bordado para quinientos son dos formas distintas de pagar de más.",
    enCorto: [
      "La técnica depende de la cantidad: DTF o vinil textil desde una unidad, bordado desde 12 y serigrafía cuando pasas de unas 50 prendas del mismo diseño.",
      "En octubre de 2026, el bordado en pecho iba desde unos S/8 por prenda a partir de 12 unidades, y el DTF (estampado que se imprime en una lámina y se transfiere a la tela con calor) bajaba de unos S/25 por una sola prenda a unos S/12 por prenda en 50. Son precios del marcado, sin la prenda (rangos publicados por otros talleres del Perú).",
      "Hay costos que se pagan una sola vez, como la digitalización del logo para bordado, de S/30 a S/80: pide que te entreguen ese archivo.",
      "Suggestion no publica una lista de precios de uniformes: cotiza por WhatsApp con la prenda, la técnica, la cantidad y la fecha.",
    ],
    imagen: { src: "/assets/blog/hero-polos-personalizados-para-empresa.webp", alt: "Polo con el logo en el pecho y las tres técnicas de personalización: bordado, DTF y serigrafía, con la cantidad mínima de cada una", w: 1200, h: 750 },
    date: "2026-10-04",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Las cuatro técnicas, y cuándo usar cada una",
        parrafo:
          "Casi todo el precio de un polo personalizado lo deciden dos cosas: cuántos pides y qué técnica usas para marcarlos. Y las dos están relacionadas, porque cada técnica tiene un costo de arranque distinto que se reparte entre las prendas del pedido.",
        tabla: {
          cabeceras: ["Técnica", "Rinde bien desde", "Qué consigue"],
          filas: [
            ["Bordado", "12 unidades", "El acabado más serio y duradero. Para logos pequeños en pecho"],
            ["DTF o vinil textil", "1 unidad", "Full color sin costo de arranque. Ideal para pedidos cortos"],
            ["Serigrafía", "50 unidades", "El más barato por unidad en volumen. Pocos colores planos"],
            ["Sublimado", "Depende del diseño", "Diseño que cubre toda la prenda. Solo sobre tela clara de poliéster"],
          ],
          nota: "La sublimación tiene una restricción que sorprende a mucha gente: no funciona sobre algodón ni sobre telas oscuras. Si tu uniforme es azul marino de algodón, esa técnica queda descartada de entrada.",
        },
      },
      {
        h2: "Cuánto cuesta en el mercado peruano",
        parrafo:
          "El precio por prenda baja fuerte con la cantidad, y conviene ver los dos extremos antes de decidir el tamaño del pedido.",
        tabla: {
          cabeceras: ["Qué pides", "Precio por prenda"],
          filas: [
            ["Bordado en pecho, desde 12 unidades", "desde S/8"],
            ["DTF en pecho, una sola unidad", "hasta S/25"],
            ["DTF en pecho, 50 prendas del mismo diseño", "desde S/12"],
            ["Digitalización del logo para bordado, pago único", "de S/30 a S/80"],
          ],
          // FALTA DATO DEL DUEÑO: precio propio de polos y uniformes (hoy se cotiza; no hay «desde» publicado).
          nota: "Rangos publicados por otro taller de estampados del Perú en su lista de precios por tramos, consultados el 4 de octubre de 2026. Son solo el marcado: el costo de la prenda va aparte si no la pones tú. Son referencias de mercado, no una cotización: Suggestion cotiza cada pedido por WhatsApp.",
        },
        dato: {
          cifra: "De S/25 a S/12",
          texto: "es lo que cae el precio por prenda del mismo estampado al pasar de una unidad a cincuenta. La cantidad es, de lejos, la variable que más mueve el total.",
        },
      },
      {
        h2: "El costo de arranque que no aparece en el precio",
        parrafo:
          "Hay partidas que se pagan una sola vez, da igual si pides doce polos o quinientos. En un pedido corto pueden pesar más que las prendas, y por eso un presupuesto de doce unidades parece caro por prenda sin que nadie te esté estafando.",
        bullets: [
          { titulo: "La digitalización del bordado", texto: "convertir tu logo al formato que entiende la máquina cuesta entre S/30 y S/80 la primera vez. Después ese archivo es tuyo y no se vuelve a pagar: pídelo." },
          { titulo: "Los marcos de serigrafía", texto: "se prepara uno por color del diseño. Un logo de cuatro colores cuesta cuatro veces más de arrancar que uno de un color." },
          { titulo: "La muestra física", texto: "pídela siempre en pedidos grandes. Ver el color real sobre la tela real evita el desastre de quinientas prendas con un tono que no era." },
          { titulo: "Las tallas", texto: "manda el cuadro de tallas con nombres si es para uniformar a un equipo. Repartir después lo que llegó sin asignar es el caos garantizado." },
        ],
      },
      {
        h2: "Elegir la prenda, no solo el marcado",
        parrafo:
          "Un polo que nadie se pone no hace publicidad. En clima costero y de trabajo, la tela decide si la prenda vive en el cuerpo del equipo o en el fondo de un cajón.",
        bullets: [
          { titulo: "Algodón para uso diario", texto: "más cómodo con calor y mejor percibido. Encoge algo al lavarse, así que conviene pedir una talla más." },
          { titulo: "Poliéster o mezcla para campo y deporte", texto: "seca rápido y aguanta mejor los lavados seguidos. Es la opción obvia para cuadrillas y activaciones." },
          { titulo: "Piqué para el polo con cuello", texto: "es lo que da aspecto de uniforme formal. El cuello se deforma con el uso: ahí el gramaje importa." },
          { titulo: "Cuidado con la talla única", texto: "no existe. Un pedido sin curva de tallas termina con prendas que no se pone nadie y con gente usando la de otro." },
        ],
        nota: {
          titulo: "Una prueba que vale la pena",
          texto: "Antes de un pedido grande, lava una muestra tres veces. El estampado que se cuartea y el color que se va aparecen ahí, no en la entrega.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta personalizar un polo en Perú?",
        a: "En octubre de 2026 el bordado en pecho iba desde unos S/8 por prenda a partir de 12 unidades, más la digitalización del logo, que se paga una vez y cuesta entre S/30 y S/80. El estampado DTF está en unos S/25 si pides una sola unidad y baja a unos S/12 por prenda a partir de 50. Esos montos son por el marcado; la prenda va aparte si no la pones tú.",
      },
      {
        q: "¿Cuál es la cantidad mínima?",
        a: "Depende de la técnica. Con DTF o vinil textil puedes pedir desde una unidad. El bordado suele arrancar en 12 y la serigrafía se vuelve rentable a partir de unas 50 prendas del mismo diseño. Si necesitas pocas unidades, pedir serigrafía es pagar de más.",
      },
      {
        q: "¿Bordado o estampado?",
        a: "El bordado se ve más formal, aguanta más lavados y es lo habitual en uniformes de cara al cliente, pero solo sirve para logos pequeños y de pocos detalles. El estampado permite diseños grandes y a todo color. Para un degradado o una foto, el bordado directamente no es una opción.",
      },
      {
        q: "¿Puedo llevar mis propios polos?",
        a: "Casi siempre sí, y baja bastante el precio final porque pagas solo el marcado. Consúltalo antes: algunos talleres no asumen responsabilidad si la prenda que llevas se daña en el proceso, y conviene saberlo de entrada.",
      },
      {
        q: "¿Cuánto tarda un pedido?",
        a: "Un pedido corto con DTF puede salir en días; bordado y serigrafía en volumen se miden en semanas, sobre todo si hay que conseguir la prenda en todas las tallas. Si tienes una fecha de evento, cuéntala hacia atrás e incluye tiempo para aprobar una muestra.",
      },
    ],
    cierre: "En Suggestion producimos uniformes y merchandising con la técnica que corresponde a tu cantidad. Cotizamos por WhatsApp: dinos qué prenda, cuántas, cómo va el logo y para qué fecha.",
    moneyPage: { label: "Ver el servicio de merchandising y uniformes", href: "/servicios/merchandising" },
    relacionados: ["merchandising-corporativo-que-regalar", "material-pop-punto-de-venta"],
  },
  {
    slug: "merchandising-corporativo-que-regalar",
    categoria: "imprenta-btl",
    title: "Merchandising Corporativo: Qué Regalar, Precios | Suggestion",
    description:
      "Qué artículos promocionales se quedan en el escritorio y cuáles acaban en un cajón. Precios del mercado peruano desde S/0.60 y cantidades mínimas.",
    h1: "Merchandising corporativo: qué regalar para que no acabe en un cajón",
    excerpt:
      "Un regalo corporativo cualquiera acaba en un cajón esa misma semana. Uno bueno sigue encima del escritorio seis meses después. Son dos cosas muy distintas.",
    enCorto: [
      "Un regalo corporativo funciona cuando se queda a la vista donde tu cliente trabaja o vive: un objeto de uso diario supera a uno espectacular que se guarda.",
      "La cantidad mínima decide si una pieza es viable para un negocio pequeño: la mayoría arranca en 50 unidades y los lapiceros suelen pedir 100.",
      "Cuanto más discreto el logo, más se usa el objeto. Y no pidas de más lo que caduca, como agendas y calendarios.",
      "Suggestion no publica una lista de precios de merchandising: cotiza por WhatsApp con el artículo, la cantidad, cómo va la marca y la fecha.",
    ],
    imagen: { src: "/assets/blog/hero-merchandising-corporativo-que-regalar.webp", alt: "Gorra azul bordada con los logos de Renault y Alpine", w: 1200, h: 750 },
    date: "2026-10-04",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "La única pregunta que importa",
        foto: foto("xcmg-linea-amarilla-ica", 9, "Entrega de réplicas a escala de una excavadora como obsequio corporativo en un lanzamiento de maquinaria", "Una réplica a escala del propio producto como obsequio. Funciona porque se queda en el escritorio de quien decide, que es exactamente donde un regalo corporativo tiene que durar."),
        parrafo:
          "No es qué regalar, es dónde va a terminar. Un artículo promocional funciona cuando se queda a la vista en el espacio donde tu cliente trabaja o vive, porque ahí es donde hace su trabajo: recordarte sin que tú estés. Todo lo demás —que sea original, que guste en el momento, que se vea caro— es secundario a eso.",
        bullets: [
          { titulo: "¿Se usa a diario?", texto: "un objeto que se toca todos los días supera a uno espectacular que se guarda. Esa es la regla por encima de todas." },
          { titulo: "¿Dónde vive?", texto: "escritorio, cocina, auto o mochila. Elige el espacio donde quieres estar presente y busca el objeto que vive ahí." },
          { titulo: "¿Lo usaría si no fuera gratis?", texto: "si la respuesta es no, ya sabes dónde va a acabar por muy bonito que sea tu logo encima." },
          { titulo: "¿Aguanta tu marca encima?", texto: "un objeto de mala calidad con tu logo comunica exactamente eso sobre tu empresa, todos los días." },
        ],
      },
      {
        h2: "Cuánto cuesta en el mercado peruano",
        parrafo:
          "El merchandising se cotiza por unidad pero se vende por lotes, y la cantidad mínima es el dato que decide si una pieza es viable para un negocio pequeño. Es justo el dato que menos aparece en la publicidad del proveedor.",
        tabla: {
          cabeceras: ["Artículo", "Precio por unidad", "Mínimo habitual"],
          filas: [
            ["Lapicero plástico personalizado", "desde S/0.60", "100 unidades"],
            ["Taza corporativa", "desde S/4.90", "50 unidades"],
            ["Llavero, línea estándar", "desde S/1.59", "50 unidades"],
            ["Llavero, línea premium", "hasta S/14.62", "50 unidades"],
            ["USB grabado con láser y caja de regalo", "según capacidad", "50 unidades"],
          ],
          // FALTA DATO DEL DUEÑO: precio propio de merchandising (hoy se cotiza; no hay «desde» publicado).
          nota: "Rangos publicados por otros proveedores de merchandising del Perú en fichas de producto con precio listado, consultados el 4 de octubre de 2026. Son referencias de mercado, no una cotización: Suggestion cotiza cada pedido por WhatsApp.",
        },
      },
      {
        h2: "Qué funciona según a quién le regalas",
        parrafo:
          "El mismo presupuesto rinde muy distinto según el destinatario. Repartir lo mismo a un cliente grande y a quien pasa por una feria es desperdiciar por los dos lados: de más en uno, de menos en el otro.",
        tabla: {
          cabeceras: ["A quién", "Qué funciona", "Criterio"],
          filas: [
            ["Cliente de cuenta grande", "Pocas unidades, calidad alta, entrega en persona", "Aquí el objeto es una excusa para la visita"],
            ["Equipo propio", "Uniforme y objeto de uso diario", "Lo que se pone a diario hace publicidad fuera de la oficina"],
            ["Feria o activación", "Volumen, barato y útil al instante", "Se busca alcance, no profundidad"],
            ["Proveedor o aliado", "Algo de consumo, compartible", "Mantiene la relación sin parecer un soborno"],
          ],
          nota: "El error típico es gastar un presupuesto entero en una sola categoría. Repartirlo en dos niveles —pocos buenos y muchos baratos— rinde bastante más.",
        },
      },
      {
        h2: "Los cuatro errores que se repiten",
        parrafo:
          "Se cometen en el momento de aprobar el pedido y se pagan durante meses, porque la caja con lo que sobró se queda en el almacén.",
        bullets: [
          { titulo: "Poner el logo demasiado grande", texto: "cuanto más discreta la marca, más se usa el objeto. Un logo que ocupa media taza convierte el regalo en un cartel que nadie quiere llevar." },
          { titulo: "Pedir mucho de algo que caduca", texto: "agendas y calendarios tienen fecha de vencimiento. Lo que sobra el 15 de enero no sirve para nada." },
          { titulo: "Comprar sin ver una muestra", texto: "la foto del catálogo y el objeto real pueden parecerse poco. En volumen, una muestra física es barata comparada con equivocarse." },
          { titulo: "No planear la entrega", texto: "quinientas unidades en una caja del almacén son solo inventario. Antes de comprar hay que saber quién las reparte, cuándo y a quién." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "El cálculo que conviene hacer antes",
          texto: "Divide el presupuesto entre las personas a las que vas a llegar, no entre las unidades que puedes comprar. Si el número por persona es ridículo, es mejor regalar menos cosas y mejores.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta el merchandising corporativo en Perú?",
        a: "En octubre de 2026 va desde unos S/0.60 por lapicero plástico personalizado y S/4.90 por taza corporativa, hasta unos S/14.62 en llaveros de línea premium. El precio por unidad baja con la cantidad y casi todos los artículos tienen un mínimo de 50 o 100 unidades.",
      },
      {
        q: "¿Cuál es la cantidad mínima para pedir artículos promocionales?",
        a: "La mayoría de productos arranca en 50 unidades, y los lapiceros suelen pedir 100. Tazas, llaveros y USB grabados se mueven en el mínimo de 50. Es el primer dato que conviene preguntar, porque descarta opciones antes de que te enamores de ellas.",
      },
      {
        q: "¿Qué regalo corporativo funciona mejor?",
        a: "El que se usa a diario en el espacio donde quieres estar presente. Una taza funciona porque vive en el escritorio y se ve todas las mañanas; un objeto decorativo original se guarda a la semana. Entre algo espectacular que se guarda y algo corriente que se usa, gana el segundo.",
      },
      {
        q: "¿Conviene poner el logo grande?",
        a: "No. Cuanto más discreta la marca, más se usa el objeto, y un objeto que se usa hace el trabajo que un logo enorme guardado en un cajón no hace. Un logo pequeño y bien colocado comunica más seguridad que uno que ocupa toda la pieza.",
      },
      {
        q: "¿Con cuánta anticipación hay que pedirlo?",
        a: "Para campañas de fin de año, con meses. Es la temporada en la que todos los proveedores están saturados, los plazos se estiran y el stock de los artículos más pedidos se agota. Pedir en noviembre para diciembre es como se termina regalando lo que quedaba.",
      },
    ],
    cierre: "En Suggestion producimos merchandising elegido según dónde va a terminar. Cotizamos por WhatsApp: dinos qué artículo, cuántas unidades, cómo va tu marca y para qué fecha.",
    moneyPage: { label: "Ver el servicio de merchandising", href: "/servicios/merchandising" },
    relacionados: ["regalos-corporativos-de-navidad", "polos-personalizados-para-empresa", "material-pop-punto-de-venta"],
  },
  {
    // Keyword research del 2026-11-14: «regalos corporativos de navidad» (CPC hasta
    // S/7.43, temporada nov-dic). No canibaliza a merchandising-corporativo-que-regalar:
    // aquella es todo el año y por artículo; esta es la temporada, el plazo y el reparto.
    // Los precios son los mismos de aquella (octubre 2026, con su fuente): no hay cifras nuevas.
    slug: "regalos-corporativos-de-navidad",
    categoria: "imprenta-btl",
    title: "Regalos Corporativos de Navidad para Clientes | Suggestion",
    description:
      "Qué regalar a clientes y a tu equipo en Navidad, cómo repartir el presupuesto en dos niveles y qué todavía llegas a personalizar si pides en noviembre.",
    h1: "Regalos corporativos de Navidad: qué regalar y cómo llegar a tiempo",
    excerpt:
      "En diciembre tu regalo no compite con nada del resto del año: compite con todos los demás regalos que tu cliente recibe esa misma semana. Gana el que llega antes, se usa y dice algo de quien lo manda.",
    enCorto: [
      "Reparte el presupuesto en dos niveles: pocos regalos buenos para los clientes que más pesan y uno útil y sencillo para el resto.",
      "A mediados de noviembre conviene elegir artículos que el proveedor ya tiene en stock y personalizarlos con grabado o impresión, no fabricar desde cero ni importar.",
      "Lo que más se recuerda es un objeto de uso diario con la marca discreta, una tarjeta escrita a mano y una entrega antes de la última semana del año.",
      "Suggestion no publica una lista de precios de regalos corporativos: cotiza por WhatsApp con el artículo, la cantidad y la fecha de entrega.",
    ],
    imagen: { src: "/assets/blog/hero-regalos-corporativos-de-navidad.webp", alt: "Entrega de obsequios corporativos en el lanzamiento de XCMG, en Ica", w: 1200, h: 750 },
    date: "2026-11-14",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Por qué diciembre es distinto",
        parrafo:
          "El resto del año un regalo corporativo sorprende. En diciembre se espera, y tu cliente recibe varios en la misma semana: el tuyo se compara con todos los demás. Por eso la Navidad premia otras cosas que el merchandising de todo el año.",
        bullets: [
          { titulo: "Llegar antes", texto: "lo que llega a inicios de diciembre se abre con calma y se usa. Lo que llega el 23 se apila con todo lo demás o encuentra la oficina cerrada." },
          { titulo: "Que se use después de enero", texto: "lo que se come o se bebe se termina en las fiestas. Lo que se usa a diario sigue recordándote en marzo." },
          { titulo: "Que se note quién lo manda", texto: "una tarjeta con dos líneas escritas a mano por alguien que el cliente conoce pesa más que subir de categoría el regalo." },
          { titulo: "Que no parezca un compromiso", texto: "un regalo demasiado caro incomoda, y en muchas empresas el personal no puede aceptarlo. Moderado y bien pensado funciona mejor." },
        ],
      },
      {
        h2: "Qué regalar según a quién",
        parrafo:
          "El error de diciembre es mandar lo mismo a todos. El mismo presupuesto rinde mucho más si cada grupo recibe lo que le corresponde.",
        tabla: {
          cabeceras: ["A quién", "Qué funciona", "Por qué"],
          filas: [
            ["Clientes que más pesan", "Pocos regalos de calidad alta, con tarjeta personal y entrega en mano", "La entrega es la excusa para una visita de cierre de año"],
            ["Resto de clientes", "Un objeto útil de escritorio o de uso diario: taza, tomatodo, libreta", "Llega a muchos con un costo por persona razonable"],
            ["Tu propio equipo", "Polo, casaca o mochila de buena calidad, o la canasta navideña", "Lo que tu equipo usa fuera de la oficina también es tu marca"],
            ["Proveedores y aliados", "Algo para compartir en su oficina", "Agradece la relación sin parecer un pago"],
          ],
          nota: "Un detalle de tu región —en Ica, por ejemplo, pisco, vino o tejas— junto al objeto con tu marca suele recordarse más que cualquier artículo de catálogo. Con el alcohol, mejor confirmar antes que la persona lo recibe sin problema.",
        },
      },
      {
        h2: "Si pides en noviembre: qué todavía llegas a hacer",
        parrafo:
          "En noviembre los proveedores están saturados y lo más pedido empieza a agotarse. Todavía se llega, pero cambiando el enfoque: se elige entre lo que hay en stock y se personaliza, en lugar de fabricar algo desde cero.",
        pasos: [
          { titulo: "Decide hoy la lista y el presupuesto", texto: "cuántas personas, en qué nivel va cada una y cuánto por persona. Sin esa lista nadie te puede cotizar en serio." },
          { titulo: "Elige de lo que hay en stock", texto: "pregunta qué artículos tiene el proveedor disponibles en la cantidad que necesitas. Lo importado a pedido y los empaques fabricados a medida ya no llegan." },
          { titulo: "Personaliza con técnicas rápidas", texto: "grabado láser, tampografía, sublimación o impresión sobre artículos existentes. Son las que permiten tener tu marca sin esperar fabricación." },
          { titulo: "Aprueba el arte y una muestra de inmediato", texto: "cada día que el arte espera aprobación es un día que se pierde en la producción. Una muestra física evita sorpresas en el lote." },
          { titulo: "Planifica la entrega antes de recibir las cajas", texto: "quién reparte, en qué orden y con qué direcciones. Revisa la lista: siempre hay contactos que cambiaron de empresa durante el año." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Para el próximo año",
          texto: "La Navidad sale mejor cuando se decide en septiembre: hay más opciones, se puede fabricar algo propio y los precios todavía no son de temporada alta. Anótalo ya en el calendario del próximo año.",
        },
      },
      {
        h2: "Cuánto presupuestar",
        parrafo:
          "No hay una cifra correcta: hay una forma correcta de calcularla. Divide el presupuesto entre las personas a las que vas a llegar, no entre las unidades que alcanzas a comprar. Si el número por persona sale ridículo, es mejor regalar a menos gente y mejor.",
        tabla: {
          cabeceras: ["Artículo", "Precio por unidad", "Mínimo habitual"],
          filas: [
            ["Lapicero plástico personalizado", "desde S/0.60", "100 unidades"],
            ["Taza corporativa", "desde S/4.90", "50 unidades"],
            ["Llavero, línea estándar", "desde S/1.59", "50 unidades"],
            ["Llavero, línea premium", "hasta S/14.62", "50 unidades"],
          ],
          // FALTA DATO DEL DUEÑO: precio propio de regalos corporativos (hoy se cotiza; no hay «desde» publicado).
          nota: "Rangos publicados por otros proveedores de merchandising del Perú en fichas de producto con precio listado, consultados el 4 de octubre de 2026. En temporada alta pueden subir. Son referencias de mercado, no una cotización: Suggestion cotiza cada pedido por WhatsApp.",
        },
      },
      {
        h2: "Lo que conviene preguntarle a tu contador",
        parrafo:
          "No todos los regalos se tratan igual en el Impuesto a la Renta, y la diferencia se decide al comprar, no al declarar.",
        bullets: [
          { titulo: "Regalos a clientes concretos", texto: "suelen tratarse como gastos de representación, que solo se deducen hasta el 0.5 % de los ingresos brutos del año, con un tope de 40 UIT. Hay que poder demostrar a quién se entregó cada uno." },
          { titulo: "Artículos con tu marca repartidos en volumen", texto: "pueden calificar como gasto de publicidad, que no tiene ese tope. La cantidad, el valor y a quién se reparte inclinan la balanza." },
          { titulo: "Canasta o agasajo para tu equipo", texto: "va por otra regla: los gastos recreativos del personal tienen su propio límite del 0.5 % de los ingresos netos, también con tope de 40 UIT." },
        ],
        nota: {
          tipo: "info",
          titulo: "Fuente",
          texto: "Ley del Impuesto a la Renta, artículo 37 (incisos q y ll), y su reglamento, artículo 21. Es una orientación general: cómo se aplica a tu empresa lo define tu contador.",
        },
      },
      {
        h2: "Los errores que se repiten cada diciembre",
        parrafo: "Ninguno es caro de evitar. Todos se pagan con un regalo que nadie recuerda.",
        bullets: [
          { titulo: "Pedir la última semana de noviembre", texto: "y terminar regalando lo que quedaba en el almacén del proveedor, no lo que elegiste." },
          { titulo: "Poner el logo enorme", texto: "en Navidad todavía más: un regalo que parece un volante no se usa. La marca discreta se queda en el escritorio." },
          { titulo: "Mandar sin tarjeta", texto: "un paquete sin nombre se confunde con los otros diez de la semana. Dos líneas personales cambian cómo se recibe." },
          { titulo: "Olvidar a tu propio equipo", texto: "regalar a clientes y no a quien los atiende manda un mensaje que se nota todo el año siguiente." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué regalar a los clientes en Navidad?",
        a: "Algo que se use a diario después de las fiestas, con la marca discreta y una tarjeta personal: una taza, un tomatodo o una libreta de buena calidad para la mayoría, y un regalo mejor, entregado en mano, para los clientes que más pesan. Lo que se come o se bebe gusta, pero se termina en diciembre.",
      },
      {
        q: "¿Todavía estoy a tiempo si pido en noviembre?",
        a: "Sí, si eliges entre lo que el proveedor ya tiene en stock y lo personalizas con grabado, tampografía, sublimación o impresión. Lo que ya no conviene es importar a pedido o fabricar empaques a medida. Decide la lista y el presupuesto de inmediato y aprueba el arte el mismo día que te lo envían.",
      },
      {
        q: "¿Cuánto gastar por regalo corporativo?",
        a: "Depende de a quién se lo das. Lo más eficiente es repartir el presupuesto en dos niveles: pocos regalos buenos para los clientes clave y uno sencillo y útil para el resto. Como referencia, en octubre de 2026 una taza corporativa partía de S/4.90 por unidad con un mínimo de 50, y un lapicero personalizado de S/0.60 con un mínimo de 100.",
      },
      {
        q: "¿Los regalos a clientes se pueden deducir del Impuesto a la Renta?",
        a: "En general sí, como gastos de representación, hasta el 0.5 % de los ingresos brutos del año y con un tope de 40 UIT, siempre que puedas demostrar a quién se entregaron. Los artículos con tu marca repartidos en volumen pueden calificar como publicidad. Confírmalo con tu contador antes de comprar.",
      },
      {
        q: "¿Conviene regalar canastas navideñas a los clientes?",
        a: "Son una tradición y se agradecen, sobre todo si se comparten en la oficina. Su límite es que se terminan en las fiestas. Si quieres que el regalo te recuerde el resto del año, acompaña la canasta con un objeto de uso diario con tu marca.",
      },
    ],
    cierre:
      "En Suggestion producimos regalos corporativos con tu marca para clientes y equipo. Cuéntanos cuántos necesitas y para cuándo, y confirmamos la fecha de entrega al cotizar.",
    moneyPage: { label: "Ver el servicio de merchandising y regalos corporativos", href: "/servicios/merchandising" },
    relacionados: ["merchandising-corporativo-que-regalar", "polos-personalizados-para-empresa"],
  },
  {
    slug: "material-pop-punto-de-venta",
    categoria: "imprenta-btl",
    title: "Material POP en Punto de Venta: Qué Es, Tipos y Precios",
    description:
      "Jalavistas, rompetráficos, exhibidores y tótems: qué hace cada pieza, cuál conviene a tu producto y cuánto cuesta en Perú desde S/0.60 por unidad.",
    h1: "Material POP: qué piezas funcionan en el punto de venta",
    excerpt:
      "La decisión de compra se toma frente al estante, en segundos y casi sin pensar. El material POP existe para ganar esos segundos, y la mayoría está diseñado como si hubiera minutos.",
    enCorto: [
      "El material POP son las piezas que trabajan dentro de la tienda: jalavistas, rompetráficos, stoppers, exhibidores de mostrador y tótems de piso. Su trabajo es ganar la comparación frente al estante.",
      "Una pieza se entiende en tres segundos o no funciona: una sola idea y, si hay promoción, el número grande.",
      "El fracaso más común es que la pieza nunca salga del almacén: acuerda el espacio con la tienda antes de fabricar y diseña algo que se arme sin instrucciones.",
      "Suggestion no publica una lista de precios de material POP: cotiza por WhatsApp con la pieza, la medida, el material, la cantidad y la fecha.",
    ],
    imagen: { src: "/assets/blog/hero-material-pop-punto-de-venta.webp", alt: "Stand en un centro comercial con banners de la campaña Conduce tu Rumbo de Pacífico Motors y su código QR", w: 1171, h: 732 },
    date: "2026-10-04",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Material POP en punto de venta: qué es y qué hace cada pieza",
        foto: foto("gira-conduce-tu-rumbo", 6, "Banner enrollable con código QR colocado en una estación de servicio durante una campaña", "Un banner enrollable con QR en el punto de venta. La pieza no vende sola: lo que hace es dar una razón para escanear, y ahí el que pasaba se vuelve un contacto."),
        parrafo:
          "POP viene del inglés «point of purchase», punto de compra: son las piezas que trabajan dentro de la tienda, donde el cliente ya está y tiene el producto al alcance. A diferencia de la publicidad que convence antes de salir de casa, esta solo tiene que ganar la comparación contra lo que está al lado.",
        tabla: {
          cabeceras: ["Pieza", "Qué hace", "Dónde va"],
          filas: [
            ["Jalavista", "Interrumpe la mirada que recorre el estante", "Sobresaliendo del lineal, perpendicular al pasillo"],
            ["Rompetráfico", "Detiene al que pasa de largo", "En medio del pasillo o a la entrada de la sección"],
            ["Stopper o cenefa", "Marca el precio o la promoción en el borde", "Pegado al filo de la góndola"],
            ["Exhibidor de mostrador", "Compra por impulso en la caja", "Junto al punto de pago"],
            ["Tótem o display de piso", "Da espacio propio fuera del lineal", "Cabecera de góndola o zona de entrada"],
          ],
          nota: "Si tu producto compite dentro de un estante lleno, empieza por el jalavista. Si lo que necesitas es sacarlo del estante, el tótem es otra conversación —y otro acuerdo con la tienda—.",
        },
      },
      {
        h2: "Cuánto cuesta en Perú",
        parrafo:
          "El material POP se fabrica por lotes y el precio por pieza depende sobre todo del material, del troquel y de la cantidad. Estos son los órdenes de magnitud del mercado peruano.",
        tabla: {
          cabeceras: ["Pieza", "Precio por unidad", "Mínimo habitual"],
          filas: [
            ["Stopper troquelado", "desde S/0.60", "según tiraje"],
            ["Display de mostrador en cartón", "desde S/8.50", "100 unidades"],
            ["Tótem o display de piso", "desde S/35", "50 unidades"],
          ],
          // FALTA DATO DEL DUEÑO: precio propio de material POP (hoy se cotiza) y confirmar el mínimo del stopper (la tabla dice «según tiraje» y la pregunta frecuente, 100 unidades).
          nota: "Rangos publicados por otra imprenta del Perú en sus precios por tramos, consultados el 4 de octubre de 2026. Son referencias de mercado, no una cotización: el troquel, el material y la cantidad mueven mucho el precio por pieza, y en Suggestion se cotiza por WhatsApp.",
        },
        dato: {
          cifra: "El troquel",
          texto: "es el costo de arranque que explica por qué un tiraje corto parece caro. Se paga una vez y sirve para las reposiciones siguientes: si prevés repetir la pieza, pide por escrito que el troquel queda a tu nombre y dónde se guarda.",
        },
      },
      {
        h2: "Piezas POP: las reglas de lo que se lee en tres segundos",
        parrafo:
          "La diferencia entre una pieza que vende y una decorativa está en cuánto se entiende sin detenerse. Quien camina por un pasillo de supermercado no está leyendo: está escaneando.",
        bullets: [
          { titulo: "Una sola idea por pieza", texto: "precio, beneficio o novedad. Las tres juntas se estorban." },
          { titulo: "El número grande, si hay número", texto: "en promoción, la cifra es el mensaje. Si hay que buscarla, la promoción no existe." },
          { titulo: "El producto reconocible", texto: "la pieza tiene que parecerse al empaque que el cliente va a buscar en el estante. Una creatividad preciosa que no se parece al producto obliga a traducir." },
          { titulo: "Pensada para su altura real", texto: "un jalavista se mira de lado y a la altura del hombro; un display de piso, desde arriba. Diseñar todo de frente es diseñar para un ángulo que nadie tiene." },
        ],
      },
      {
        h2: "Lo que decide si la pieza llega a estar puesta",
        parrafo:
          "Aquí está el fracaso más común y no tiene nada que ver con el diseño: cajas enteras de material POP que nunca salieron del almacén de la tienda. Producir es la parte fácil.",
        bullets: [
          { titulo: "Acuerda el espacio antes de fabricar", texto: "las cadenas tienen normas de qué se puede colgar, dónde y de qué tamaño. Fabricar primero y negociar después es como se pierde un tiraje completo." },
          { titulo: "Que se arme sin instrucciones", texto: "quien lo monta es el reponedor, de pie y con prisa. Si necesita herramientas o un manual, no se va a armar." },
          { titulo: "Manda piezas de repuesto", texto: "en punto de venta se rompen, se mojan y desaparecen. Un porcentaje extra desde el inicio sale más barato que un segundo tiraje urgente." },
          { titulo: "Ve a mirar", texto: "la única forma de saber si está puesto y bien puesto es ir a la tienda. Una foto pedida por teléfono siempre llega favorable." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Antes de aprobar el arte",
          texto: "Imprime la pieza en una hoja, pégala a la altura real en la que va a estar y mírala caminando, sin detenerte. Lo que no entendiste en ese paseo tampoco lo va a entender tu cliente.",
        },
      },
    ],
    faq: [
      {
        q: "¿Qué es el material POP en ventas?",
        a: "Son las piezas publicitarias que trabajan dentro del punto de venta: jalavistas, rompetráficos, stoppers, exhibidores de mostrador y tótems de piso. Su trabajo es ganar la comparación frente al estante, en los segundos en que el cliente decide.",
      },
      {
        q: "¿Cuánto cuesta el material POP en Perú?",
        a: "En octubre de 2026 va desde unos S/0.60 por stopper troquelado y S/8.50 por display de mostrador en cartón con mínimos de 100 unidades, hasta unos S/35 por tótem de piso con mínimo de 50. El troquel es un costo de arranque que se paga una vez.",
      },
      {
        q: "¿Qué pieza conviene para un producto nuevo?",
        a: "Si va a estar dentro del estante compitiendo con marcas conocidas, el jalavista es lo que interrumpe la mirada. Si tienes acuerdo con la tienda para un espacio propio, el display de piso saca el producto de la comparación directa, que es una ventaja mayor.",
      },
      {
        q: "¿Puedo poner material POP en cualquier tienda?",
        a: "En bodegas y tiendas de barrio suele bastar con acordarlo con el dueño. En cadenas y supermercados hay normas de espacio, medidas y tiempos, y el espacio muchas veces se negocia o se paga. Conviene cerrar eso antes de mandar a fabricar.",
      },
      {
        q: "¿De qué material se fabrica?",
        a: "Lo más común es cartón corrugado o caple para piezas de campaña, que son económicos y reciclables. Para exhibidores que van a durar meses se usa PVC, acrílico o metal, que cuestan más pero aguantan el trato diario de una tienda.",
      },
    ],
    cierre: "En Suggestion diseñamos y producimos material POP pensado para la altura y el ángulo desde el que lo van a ver. Cotizamos por WhatsApp: dinos qué pieza, la medida, el material, la cantidad y para qué fecha.",
    moneyPage: { label: "Ver el servicio de material POP", href: "/servicios/material-pop" },
    relacionados: ["merchandising-corporativo-que-regalar", "panel-valla-bicivalla-o-vehiculo-rotulado", "cuanto-cuesta-un-millar-de-volantes-en-peru"],
  },
  {
    slug: "panel-valla-bicivalla-o-vehiculo-rotulado",
    categoria: "imprenta-btl",
    title: "Panel, Valla, Bicivalla o Vehículo Rotulado: Cuál Elegir",
    description:
      "Panel fijo, bicivalla o vehículo rotulado: qué consigue cada formato, a quién llega y cuánto cuesta en Perú. Alquiler de valla desde S/2,000 al mes.",
    h1: "Panel, valla, bicivalla o vehículo rotulado: cuál te conviene",
    excerpt:
      "Los cuatro formatos ponen tu marca en la calle, pero no hacen el mismo trabajo ni le hablan a la misma persona. Elegir por precio es como se desperdicia una campaña de exterior.",
    enCorto: [
      "El panel o la valla dan notoriedad en una vía concreta a quien pasa en auto y se alquilan por mes; la bicivalla llega al peatón, por el recorrido que tú elijas, y se contrata por días.",
      "A la velocidad de una avenida solo se lee la marca y una idea: pocas palabras, muy grandes, y una sola cosa que hacer.",
      "Antes de firmar un alquiler, pregunta si incluye la impresión y el cambio de lona, si tiene iluminación y si el operador tiene autorización municipal.",
      "Suggestion no publica una lista de precios de publicidad exterior ni de bicivallas: cotiza por WhatsApp con el formato, la zona, los días y la fecha.",
    ],
    imagen: { src: "/assets/blog/hero-panel-valla-bicivalla-o-vehiculo-rotulado.webp", alt: "Bicivalla de Little Caesars con el mensaje «¡Hola Ica!» circulando entre mototaxis por una avenida de Ica", w: 1200, h: 750 },
    date: "2026-10-04",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué hace cada formato",
        foto: foto("xcmg-linea-amarilla-nazca", 3, "Banderolas de marca instaladas junto a maquinaria en una demostración al aire libre", "Banderolas en el perímetro de una demostración al aire libre. No están en la tabla de abajo, pero son un quinto formato: se montan y se retiran el mismo día."),
        parrafo:
          "La publicidad exterior se compra de dos maneras distintas: alquilando un espacio que ya existe o fabricando algo que se mueve. Cambia el precio y también el tipo de atención que consigues.",
        tabla: {
          cabeceras: ["Formato", "Cómo se contrata", "Qué consigue"],
          filas: [
            ["Panel o valla de gran formato", "Alquiler mensual del espacio", "Notoriedad en una vía concreta, a quien pasa en auto"],
            ["Bicivalla", "Por días, con recorrido elegido", "Llega al peatón, a velocidad de lectura, donde tú decidas"],
            ["Vehículo rotulado", "Inversión única sobre tu propia flota", "Trabaja todos los días sin alquiler, por donde ya circulas"],
            ["Letrero en fachada", "Fabricación e instalación", "Convierte tu propio local en el medio"],
          ],
          nota: "Una diferencia que casi nadie aprovecha: el panel de avenida lo ve alguien a 60 km/h y admite pocas palabras; la bicivalla circula a paso de peatón por calles comerciales y quien la ve puede leer bastante más y reaccionar en el momento.",
        },
      },
      {
        h2: "Cuánto cuesta la publicidad exterior en Perú",
        parrafo:
          "El alquiler de un panel se cotiza por mes y depende casi por completo de la ubicación. Dos paneles del mismo tamaño pueden costar muy distinto según la avenida en la que estén.",
        tabla: {
          cabeceras: ["Concepto", "Rango mensual"],
          filas: [
            ["Alquiler de valla en Perú, referencia general", "desde S/2,000, hasta más de S/10,000"],
            ["Lima, 20 a 24 m²", "de US$500 a US$2,000"],
            ["Lima, ubicaciones premium", "más de US$3,000"],
            ["Provincias, 24 m²", "de US$500 a US$1,200"],
          ],
          // FALTA DATO DEL DUEÑO: precio propio de bicivalla, vehículo rotulado y paneles (hoy se cotiza; el artículo solo trae alquiler de paneles de terceros).
          nota: "Rangos publicados por otros operadores de paneles del Perú, consultados el 4 de octubre de 2026. La impresión de la lona y la instalación suelen ir aparte. Son referencias de mercado, no una cotización: la bicivalla y el vehículo rotulado se cotizan por WhatsApp según la zona y los días.",
        },
        dato: {
          cifra: "Trimestral o semestral",
          texto: "es como se contrata más barato: los acuerdos por varios meses suelen incluir descuento, mientras que el mes suelto se paga al precio más alto de la lista.",
        },
      },
      {
        h2: "Lo que se lee a 60 km/h",
        parrafo:
          "Es la regla de oficio que más presupuesto salva en publicidad exterior y la que más se ignora. Quien pasa en auto dispone de un par de segundos, y la mitad de ellos mirando la pista. En ese tiempo no se lee un párrafo: se reconoce una marca y se retiene una idea.",
        bullets: [
          { titulo: "Pocas palabras, muy grandes", texto: "el mensaje tiene que entenderse sin detenerse. Si hay que leerlo dos veces, ya se pasó de largo." },
          { titulo: "Una sola cosa que hacer", texto: "un panel con teléfono, dirección, web, redes y tres servicios no se llega a leer." },
          { titulo: "Contraste alto", texto: "lo que se lee de lejos es la diferencia de luminosidad entre texto y fondo, no el color de moda." },
          { titulo: "El ángulo cambia cuánto texto admite", texto: "un panel de frente a la marcha se ve durante más tiempo que uno paralelo a la vía, y eso permite algo más de mensaje." },
        ],
      },
      {
        h2: "Antes de firmar un alquiler",
        parrafo:
          "El espacio es solo una parte de lo que vas a pagar, y hay preguntas que conviene hacer antes de comprometer meses.",
        bullets: [
          { titulo: "¿Está incluida la impresión y el cambio de lona?", texto: "muchas veces no, y es una partida que se suma cada vez que cambias la campaña." },
          { titulo: "¿Tiene iluminación y hasta qué hora?", texto: "un panel sin luz desaparece la mitad de las horas en las que hay gente en la calle." },
          { titulo: "¿Qué autorización municipal tiene?", texto: "la estructura debe estar en regla. Los operativos de retiro de paneles sin autorización existen y en Ica se han hecho." },
          { titulo: "¿Desde dónde se ve?", texto: "ve al punto y mira. Un panel tapado por un árbol o por un puente se ve perfecto en la foto del catálogo y en ninguna otra parte." },
        ],
        nota: {
          titulo: "La alternativa que casi nadie evalúa",
          texto: "Si tu negocio ya tiene vehículos circulando, rotularlos es una inversión única que trabaja todos los días sin pagar alquiler. Para muchos negocios locales rinde más por sol invertido que un mes de panel.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta alquilar un panel publicitario en Perú?",
        a: "En octubre de 2026 la referencia general va desde unos S/2,000 hasta más de S/10,000 al mes según la ubicación. En Lima, un panel de 20 a 24 m² se mueve entre US$500 y US$2,000 mensuales, y las ubicaciones premium superan los US$3,000. En provincias, un panel de 24 m² va desde US$500 hasta US$1,200. La impresión de la lona suele ir aparte.",
      },
      {
        q: "¿Panel o bicivalla?",
        a: "El panel da notoriedad en una vía concreta a quien pasa en auto; la bicivalla lleva el mensaje hasta donde está tu público, circula a velocidad de peatón y se contrata por días en lugar de por meses. Si tu cliente camina por calles comerciales, la bicivalla suele rendir más por sol invertido.",
      },
      {
        q: "¿Cuántas palabras puede tener un panel?",
        a: "Las menos posibles. La referencia práctica es que se entienda de un vistazo a la velocidad de la vía: en avenida, poco más que la marca y una idea. Cuanto más rápido se circula, menos texto admite.",
      },
      {
        q: "¿Necesito permiso para un panel publicitario?",
        a: "La estructura necesita autorización municipal, y conviene verificar que el operador la tenga antes de alquilar. Los municipios hacen operativos de retiro de paneles instalados sin autorización, con multas de por medio, y quien pierde la campaña es el anunciante.",
      },
      {
        q: "¿Sirve la publicidad exterior si vendo por internet?",
        a: "Sirve para que te reconozcan, no para que te compren en ese momento. Funciona bien combinada con pauta digital: la gente que vio tu marca en la calle responde mejor al anuncio que le aparece después. Medirla sola y esperar ventas directas es pedirle algo que no hace.",
      },
    ],
    cierre: "En Suggestion producimos publicidad exterior y la elegimos según a quién tienes que llegar. Cotizamos por WhatsApp: dinos qué formato, en qué zona, cuántos días y para qué fecha.",
    moneyPage: { label: "Ver el servicio de estructuras y publicidad exterior", href: "/servicios/estructuras-publicitarias" },
    relacionados: ["letreros-para-negocio-cual-elegir", "gigantografias-medidas-materiales-precios"],
  },
  {
    slug: "cuanto-cuesta-una-pagina-web-en-peru",
    categoria: "conversion",
    title: "Cuánto Cuesta una Página Web en Perú 2027 | Suggestion",
    description:
      "En Suggestion: landing page S/1,500, web corporativa S/4,000 y tienda en línea S/8,000, más IGV. Los rangos del mercado y lo que se paga aparte.",
    h1: "Cuánto cuesta una página web en Perú",
    excerpt:
      "«Depende» es cierto, pero no sirve de nada. Estos son los precios de Suggestion, los rangos del mercado peruano, qué entra en cada uno y qué se paga aparte aunque nadie te lo diga al cotizar.",
    enCorto: [
      "En Suggestion una landing page cuesta S/1,500, una web corporativa S/4,000 y una tienda en línea S/8,000, por proyecto y más IGV.",
      "En el mercado peruano, en octubre de 2026, una landing de una sola página iba desde unos S/300 y una web informativa desde S/800; una corporativa llegaba a S/10,000 y una tienda virtual a S/15,000 (rangos publicados por otras agencias).",
      "Lo que mueve el precio son las integraciones (pagos, CRM, reservas) y quién hace los textos y las fotos.",
      "Construir no es lo mismo que tener: el dominio y el hosting se pagan cada año, y tienen que quedar a nombre de tu empresa.",
    ],
    imagen: { src: "/assets/blog/hero-cuanto-cuesta-una-pagina-web-en-peru.webp", alt: "Precios de una página web en Perú: landing desde S/300, web informativa desde S/800, corporativa desde S/2,000 y tienda virtual desde S/2,500", w: 1200, h: 750 },
    date: "2026-10-05",
    actualizado: "2026-12-28",
    whatsappEnCorto: {
      label: "¿Quieres saber cuánto costaría tu web? Escríbenos por WhatsApp",
      mensaje: "Hola Suggestion, leí cuánto cuesta una página web. Quiero saber cuánto costaría la mía. Rubro: … Qué tiene que hacer la web: …",
    },
    secciones: [
      {
        h2: "Lo que cobra Suggestion por una página web",
        parrafo:
          "Son tres planes por proyecto, con precio publicado. El precio final depende del alcance y lo confirmamos antes de empezar.",
        tabla: {
          cabeceras: ["Plan", "Precio por proyecto", "Qué incluye"],
          filas: [
            ["Landing page", "S/1,500", "Diseño adaptado al celular, formulario de contacto, SEO básico y una revisión"],
            ["Web corporativa", "S/4,000", "Diseño personalizado, gestor de contenidos, SEO técnico, formularios y capacitación"],
            ["Tienda en línea", "S/8,000", "Catálogo, pasarela de pagos, gestión de inventario, SEO avanzado y 3 meses de soporte"],
          ],
          nota: "Precios de Suggestion, más IGV. El dominio y el hosting se pagan cada año, como se explica más abajo.",
        },
        enlaces: [{ label: "Planes y precios de desarrollo web", href: "/servicios/desarrollo-web" }],
      },
      {
        h2: "Los rangos del mercado peruano",
        parrafo:
          "El precio depende de lo que la web tiene que hacer. Una página que solo informa y una que vende y cobra son dos proyectos distintos aunque las dos se llamen «página web». Estos son los rangos que publican otras agencias y estudios del Perú.",
        tabla: {
          cabeceras: ["Tipo de web", "Precio referencial", "Para qué sirve"],
          filas: [
            ["Landing de una sola página", "de S/300 a S/1,500", "Una campaña concreta con un solo objetivo"],
            ["Web informativa de 5 a 10 páginas", "de S/800 a S/5,000", "Presencia y credibilidad: quién eres y qué haces"],
            ["Web corporativa", "de S/2,000 a S/10,000", "Canal de venta serio, con medición y formularios que funcionan"],
            ["Tienda virtual", "de S/2,500 a S/15,000", "Vender en línea, con pagos, stock y envíos"],
            ["Portal o plataforma a medida", "de S/8,000 a S/50,000", "Sistema con usuarios, procesos o integraciones propias"],
          ],
          nota: "Rangos publicados por otras agencias y estudios web del Perú, consultados el 4 de octubre de 2026. Son referencias de mercado, no una cotización.",
        },
        enlaces: [{ label: "Cuánto cuesta una tienda virtual en Perú", href: "/blog/conversion/cuanto-cuesta-una-tienda-virtual-en-peru" }],
      },
      {
        h2: "Lo que mueve el precio no es lo que crees",
        parrafo:
          "Casi todo el mundo pregunta «¿cuánto por cinco páginas?», y esa es justo la variable que menos pesa. Añadir una página más a un sitio ya construido cuesta poco. Lo que cuesta es todo lo demás.",
        bullets: [
          { titulo: "Las integraciones", texto: "conectar la web con tu pasarela de pago, tu CRM, tu facturación o tu sistema de reservas es donde se va el tiempo. Una web aislada y una conectada no se parecen en nada." },
          { titulo: "El contenido", texto: "los textos y las fotos son trabajo, y alguien los hace. Si no los pones tú, van en el presupuesto; si los pones tú y nunca llegan, el proyecto se queda parado meses." },
          { titulo: "La velocidad y lo técnico", texto: "que cargue rápido en un celular con señal regular no sale solo. Es trabajo específico, y es una de las cosas que Google mira para decidir a quién muestra primero." },
          { titulo: "Si está pensada para convertir", texto: "una plantilla bonita y una página diseñada para que el visitante haga algo cuestan distinto porque son oficios distintos." },
        ],
      },
      {
        h2: "Lo que se paga aparte aunque no te lo digan",
        parrafo:
          "Aquí está la sorpresa más común: el precio de construir no es el precio de tener. Hay costos que se repiten todos los años y conviene conocerlos antes de firmar.",
        tabla: {
          cabeceras: ["Concepto", "Cuándo se paga", "Qué pasa si no lo pagas"],
          filas: [
            ["Dominio", "Cada año", "La web deja de ser accesible por tu nombre"],
            ["Hosting", "Mensual o anual", "La web se cae"],
            ["Certificado de seguridad", "Normalmente incluido en el hosting", "El navegador avisa que tu sitio no es seguro"],
            ["Correos con tu dominio", "Mensual o anual", "Sigues escribiendo desde una cuenta gratuita"],
            ["Mantenimiento y actualizaciones", "Mensual o por bolsa de horas", "Se acumulan fallos y agujeros de seguridad"],
          ],
          nota: "No son letra pequeña ni trampa: son el costo real de tener un sitio en línea. Lo que sí es señal de mal proveedor es que no aparezcan en la conversación hasta después de firmar.",
        },
      },
      {
        h2: "Cómo comparar dos presupuestos que no se parecen",
        parrafo:
          "Cuando pides tres cotizaciones para lo mismo y vuelven con S/900, S/3,500 y S/9,000, la reacción natural es desconfiar de los tres. Estas cinco preguntas ordenan la comparación en diez minutos.",
        pasos: [
          { titulo: "¿La web queda a mi nombre?", texto: "el dominio, el hosting y los accesos tienen que estar a nombre de tu empresa. Si están a nombre del proveedor, no tienes una web: tienes un alquiler." },
          { titulo: "¿Quién escribe los textos y consigue las fotos?", texto: "es la pregunta que más diferencias explica entre dos presupuestos que parecen iguales." },
          { titulo: "¿Qué pasa cuando quiera cambiar algo?", texto: "pregunta si puedes editar tú, cuánto cuesta un cambio y con qué plazo. Una web que depende del proveedor para cada coma se vuelve cara con el tiempo." },
          { titulo: "¿Está incluida la medición?", texto: "sin analítica instalada no vas a saber si la web funciona, y entonces la discusión del precio era la discusión equivocada." },
          { titulo: "¿Cuánto cuesta mantenerla al año?", texto: "pide ese número por escrito junto con el de construcción. Es el que permite comparar dos propuestas." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Cuándo conviene gastar menos",
          texto: "Si todavía estás validando qué vendes y a quién, una landing simple y bien medida es mejor inversión que una web completa. Lo caro no es empezar pequeño: lo caro es construir grande sobre una idea que todavía no está probada.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta una página web en Perú?",
        a: "En octubre de 2026 el mercado iba desde unos S/300 por una landing de una sola página y desde S/800 por una web informativa, hasta S/10,000 en una corporativa y S/15,000 en una tienda virtual. Los portales a medida pueden llegar a S/50,000. El rango es amplio por las integraciones y el contenido. En Suggestion, la landing page cuesta S/1,500, la web corporativa S/4,000 y la tienda en línea S/8,000, por proyecto y más IGV.",
      },
      {
        q: "¿El precio incluye el dominio y el hosting?",
        a: "A veces el primer año sí, y después se renuevan aparte todos los años. Es la pregunta que hay que hacer antes de firmar, junto con a nombre de quién quedan registrados: si están a nombre del proveedor y un día cambias, recuperarlos puede ser un problema serio.",
      },
      {
        q: "¿Cuánto tarda en estar lista?",
        a: "Una landing puede salir en días y una web corporativa en semanas. Lo que más alarga los plazos no es el desarrollo: son los textos y las fotos que el cliente tiene que entregar. Si llegas con el contenido listo, el proyecto se acorta solo.",
      },
      {
        q: "¿Conviene una web barata?",
        a: "Conviene si lo que necesitas es estar presente y poco más. Deja de convenir cuando la web tiene que traer clientes: ahí la diferencia entre una plantilla y un sitio pensado para convertir se nota en el resultado, y rehacerlo después cuesta más que haberlo hecho bien.",
      },
      {
        q: "¿Puedo hacerla yo con un constructor?",
        a: "Sí, y para validar una idea o un negocio muy simple es una opción razonable. El límite aparece cuando necesitas velocidad, control técnico o integraciones: ahí los constructores se quedan cortos y migrar significa rehacer, con el riesgo de perder el posicionamiento que ya tenías.",
      },
    ],
    cierre: "En Suggestion la landing page cuesta S/1,500, la web corporativa S/4,000 y la tienda en línea S/8,000, por proyecto y más IGV. En la página del servicio está lo que incluye cada plan; por WhatsApp te decimos cuál corresponde a lo que necesitas.",
    moneyPage: { label: "Ver planes y precios de desarrollo web", href: "/servicios/desarrollo-web" },
    relacionados: ["crear-pagina-web-wix-vs-profesional", "como-crear-una-pagina-web", "posicionamiento-web-como-aparecer-en-google"],
  },
  {
    slug: "cuanto-cobra-una-agencia-de-marketing-digital-en-peru",
    categoria: "performance",
    title: "Cuánto Cobra una Agencia de Marketing en Perú | Suggestion",
    description:
      "Suggestion cobra S/1,500, S/2,500 o S/4,500 al mes más IGV por marketing digital. Los modelos de cobro, los rangos del mercado y por qué la pauta va aparte.",
    h1: "Cuánto cobra una agencia de marketing digital en Perú",
    excerpt:
      "Hay una confusión que arruina más relaciones entre cliente y agencia que ninguna otra, y aparece en la primera reunión: creer que el honorario que le pagas a la agencia es lo que se va a invertir en publicidad.",
    enCorto: [
      "Los planes de marketing digital de Suggestion cuestan S/1,500, S/2,500 y S/4,500 al mes más IGV, con el alcance escrito; la inversión en anuncios va aparte.",
      "En octubre de 2026, el mercado formal peruano iba de unos S/1,500 al mes por un community manager júnior con una red a S/60,000 en un servicio integral amplio de agencia, antes de IGV.",
      "Cuando la agencia cobra un porcentaje de la inversión en pauta, la comisión habitual va de 12 % a 18 %, según el monto invertido.",
      "El honorario de la agencia no incluye la publicidad: pide el honorario y la inversión en anuncios en líneas separadas, y el alcance mensual por escrito para comparar propuestas.",
    ],
    whatsappEnCorto: {
      label: "¿Quieres saber qué plan corresponde a tu negocio? Escríbenos por WhatsApp",
      mensaje: "Hola Suggestion, leí cuánto cobra una agencia de marketing digital. Quiero saber qué plan corresponde a mi negocio. Rubro: … Qué necesito: …",
    },
    imagen: { src: "/assets/blog/hero-cuanto-cobra-una-agencia-de-marketing-digital-en-peru.webp", alt: "Lo que cobra al mes un community manager o una agencia de marketing en Perú, de S/1,500 a S/60,000, y la comisión de 12 a 18 % sobre la pauta", w: 1200, h: 750 },
    date: "2026-10-05",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Lo que cobra Suggestion",
        parrafo:
          "Suggestion cobra un monto fijo al mes por un alcance escrito: cuántas redes, cuántas publicaciones y cuántas campañas. La inversión en anuncios va aparte y se le paga a la plataforma.",
        tabla: {
          cabeceras: ["Plan de marketing digital", "Precio al mes", "Alcance"],
          filas: [
            ["Inicial", "S/1,500", "2 redes sociales, 8 publicaciones al mes y reporte mensual"],
            ["Profesional", "S/2,500", "4 redes sociales, 15 publicaciones al mes, una campaña publicitaria y reporte quincenal"],
            ["Empresa", "S/4,500", "Varias campañas, SEO avanzado y reunión semanal"],
          ],
          nota: "Precios de Suggestion, más IGV, sin la inversión en anuncios. Son planes de alcance cerrado, no un equipo completo a disposición: por eso cuestan menos que el servicio integral de agencia que aparece más abajo en la tabla del mercado.",
        },
        enlaces: [{ label: "Planes y precios de marketing digital", href: "/servicios/marketing-digital" }],
      },
      {
        h2: "Los tres modelos de cobro",
        parrafo:
          "Antes del precio conviene entender cómo se cobra, porque el mismo trabajo cuesta muy distinto según el modelo y cada uno alinea los incentivos de otra forma.",
        tabla: {
          cabeceras: ["Modelo", "Cómo funciona", "A quién le conviene"],
          filas: [
            ["Honorario mensual fijo", "Un monto acordado por un alcance definido", "Quien quiere previsibilidad y un equipo disponible"],
            ["Porcentaje sobre la inversión", "La agencia cobra un porcentaje de lo que se gasta en pauta", "Cuentas con inversión alta y estable"],
            ["Por proyecto", "Un monto cerrado por un entregable concreto", "Trabajos acotados: una web, una campaña, un plan"],
          ],
          nota: "El porcentaje sobre inversión tiene un problema que conviene mirar de frente: premia que gastes más, no que vendas más. Si eliges ese modelo, acuerda también qué resultado se espera.",
        },
        enlaces: [{ label: "Cuánto cobra un community manager en Perú", href: "/blog/marca/cuanto-cobra-un-community-manager-en-peru" }],
      },
      {
        h2: "Los rangos del mercado peruano",
        parrafo:
          "Las cifras de abajo son del mercado formal peruano y van antes de IGV. Varían mucho porque «agencia» abarca desde una persona llevando dos redes hasta un equipo completo con estrategia, pauta, contenido y medición.",
        tabla: {
          cabeceras: ["Servicio", "Mensual"],
          filas: [
            ["Community manager júnior, una red", "de S/1,500 a S/2,500"],
            ["Community manager sénior, varias redes y pauta básica", "de S/2,500 a S/4,500"],
            ["Community manager líder con equipo", "de S/4,500 a S/8,000"],
            ["Agencia de servicio integral, contrato mensual mínimo", "de S/8,000 a S/15,000"],
            ["Agencia de servicio integral, servicio estándar", "de S/15,000 a S/25,000"],
            ["Agencia de servicio integral, servicio amplio", "de S/25,000 a S/60,000"],
          ],
          nota: "Rangos del mercado formal peruano publicados por otra agencia del Perú en su tarifario de 2026, consultados el 4 de octubre de 2026, antes de IGV. Son referencias de mercado, no una cotización.",
        },
        dato: {
          cifra: "12 % a 18 %",
          texto: "es la comisión habitual cuando se cobra sobre la inversión en pauta: entre 15 % y 18 % por debajo de S/30,000 mensuales de medios, y entre 12 % y 15 % cuando la inversión está entre S/30,000 y S/80,000.",
        },
      },
      {
        h2: "El honorario no incluye la pauta",
        parrafo:
          "Es la confusión más cara del rubro y conviene desmontarla antes de firmar nada. Lo que le pagas a la agencia es por el trabajo: estrategia, creatividades, configuración, optimización y reportes. Lo que se gasta en Meta o en Google es dinero que va directo a la plataforma y que no entra en el bolsillo de nadie más. Son dos partidas distintas y las dos salen de tu presupuesto.",
        bullets: [
          { titulo: "Pregúntalo literalmente", texto: "«¿este monto incluye lo que se va a invertir en anuncios?». Si la respuesta no es un sí o un no claro, ya sabes algo importante del proveedor." },
          { titulo: "Pide las dos cifras separadas", texto: "honorario y medios, en líneas distintas de la propuesta. Un presupuesto que las junta es un presupuesto que no vas a poder auditar." },
          { titulo: "La cuenta publicitaria debe ser tuya", texto: "tú pagas la pauta, tú ves el gasto. Invertir desde la cuenta de la agencia es como se pierde la trazabilidad y la cuenta el día que cambias de proveedor." },
          { titulo: "Cuidado con el honorario que se come la pauta", texto: "si pagas S/2,000 de gestión y quedan S/500 para anuncios, no vas a tener campaña: vas a tener un informe mensual sobre casi nada." },
        ],
      },
      {
        h2: "Qué pedir antes de firmar",
        parrafo:
          "El precio es lo último que hay que mirar, y casi siempre es lo primero que se pregunta. Estas cuatro cosas separan una agencia de un proveedor de publicaciones.",
        bullets: [
          { titulo: "Qué se entrega cada mes, por escrito", texto: "cantidad de piezas, campañas, reuniones y reportes. Un alcance difuso termina en una discusión a los tres meses." },
          { titulo: "Con qué se va a medir el resultado", texto: "si la respuesta son alcance y seguidores, estás comprando presencia, no ventas. Que lo diga el contrato." },
          { titulo: "Quién va a estar en tu cuenta", texto: "quién vende y quién ejecuta rara vez son la misma persona. Pregunta por el perfil de quien va a trabajar día a día." },
          { titulo: "Qué pasa el día que te vayas", texto: "accesos, cuentas, píxel, creatividades y datos tienen que quedarse contigo. Se acuerda al empezar, nunca al terminar." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Una cuenta que ordena la decisión",
          texto: "Divide el honorario mensual entre lo que vale un cliente nuevo para ti. Si la agencia necesita traerte quince clientes al mes solo para pagarse, y tu negocio nunca ha cerrado quince al mes, ese nivel de servicio todavía no te corresponde.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cobra una agencia de marketing digital en Perú?",
        a: "En octubre de 2026, el mercado formal iba desde unos S/1,500 mensuales por un community manager júnior llevando una red, hasta S/60,000 en un servicio integral amplio de agencia. El rango habitual de un servicio integral de agencia para mediana empresa arrancaba entre S/8,000 y S/15,000 mensuales, antes de IGV y sin contar la inversión en pauta. Los planes de marketing digital de Suggestion, de alcance cerrado, cuestan S/1,500, S/2,500 y S/4,500 al mes más IGV.",
      },
      {
        q: "¿El honorario de la agencia incluye el presupuesto de publicidad?",
        a: "Normalmente no, y es la confusión más cara del rubro. El honorario paga el trabajo de la agencia; la inversión en anuncios va directo a Meta o a Google y sale aparte de tu bolsillo. Pide siempre las dos cifras en líneas separadas de la propuesta.",
      },
      {
        q: "¿Es mejor una agencia o un freelance?",
        a: "Depende del alcance, no del precio. Un freelance funciona bien cuando el trabajo es acotado y hay alguien en tu empresa coordinando. Una agencia tiene sentido cuando necesitas varias especialidades a la vez —estrategia, pauta, contenido, medición— y nadie internamente puede dirigirlas.",
      },
      {
        q: "¿Por qué dos agencias cotizan tan distinto por lo mismo?",
        a: "Porque casi nunca es lo mismo. Pide a cada una el alcance mensual por escrito —piezas, campañas, reuniones, reportes— y compáralos lado a lado. La mayoría de las diferencias de precio desaparecen o se explican en cuanto pones los dos alcances en la misma tabla.",
      },
      {
        q: "¿Cuánto tiempo hay que darle a una agencia antes de juzgarla?",
        a: "Lo suficiente para que haya datos: en pauta, unas semanas para salir del aprendizaje de la plataforma y un par de meses para optimizar con fundamento. Lo que sí se puede exigir desde el primer mes es orden: medición instalada, campañas bien nombradas y un reporte que diga qué se cambia el mes siguiente.",
      },
    ],
    cierre: "En Suggestion el honorario va siempre separado de la inversión en anuncios, y el reporte mensual termina en qué se cambia. Los planes de marketing digital cuestan S/1,500, S/2,500 y S/4,500 al mes más IGV. En la página del servicio está el alcance de cada uno; por WhatsApp te decimos cuál corresponde a tu caso.",
    moneyPage: { label: "Ver planes y precios de marketing digital", href: "/servicios/marketing-digital" },
    relacionados: ["cuanto-invertir-en-ads-peru", "que-es-el-marketing-digital", "cpl-vs-roas"],
  },
  {
    slug: "cuanto-cuesta-un-logotipo-en-peru",
    categoria: "marca",
    title: "Cuánto Cuesta un Logotipo en Perú 2027 | Suggestion",
    description:
      "En Suggestion, el logo con paleta, tipografías y manual básico cuesta S/1,800 más IGV. Los rangos del mercado, de S/800 a S/25,000, y qué archivos exigir.",
    h1: "Cuánto cuesta un logotipo en Perú",
    excerpt:
      "Entre una cotización de S/800 y una de S/25,000 no hay un estafador y un honesto: hay dos trabajos completamente distintos que se llaman igual.",
    enCorto: [
      "En Suggestion el logotipo va dentro del plan Inicial de branding: S/1,800, pago único más IGV, con concepto de marca, paleta de colores, tipografías y manual básico.",
      "En noviembre de 2026, un logo en Perú iba de S/800 a S/2,500 con un freelance o estudio pequeño, y de S/3,500 a S/9,000 en un estudio o agencia pequeña con investigación y manual básico (rangos publicados por otras agencias).",
      "La diferencia de precio no está en el dibujo: está en la investigación previa y en el sistema con el que vas a aplicar el logo. Un logo suelto no es una identidad de marca.",
      "En cualquier rango tienes que recibir el vectorial editable y las versiones horizontal, vertical, a un color y en negativo, con los derechos a tu nombre por escrito.",
    ],
    imagen: { src: "/assets/blog/hero-cuanto-cuesta-un-logotipo-en-peru.webp", alt: "Precios de un logo en Perú: de S/800 a S/2,500 con un freelance, de S/3,500 a S/9,000 con un estudio y de S/10,000 a S/25,000 con una agencia", w: 1200, h: 750 },
    date: "2026-10-05",
    actualizado: "2026-12-28",
    whatsappEnCorto: {
      label: "¿Quieres saber qué plan corresponde a tu marca? Escríbenos por WhatsApp",
      mensaje: "Hola Suggestion, leí cuánto cuesta un logotipo. Quiero saber qué plan de branding corresponde a mi marca. Rubro: … ¿Ya tengo logo?: …",
    },
    secciones: [
      {
        h2: "Lo que cobra Suggestion por un logo y una marca",
        parrafo:
          "Suggestion no vende el logo suelto: lo entrega con lo mínimo que necesita para usarse igual en todas partes. Son tres planes de pago único.",
        tabla: {
          cabeceras: ["Plan de branding", "Precio, pago único", "Qué incluye"],
          filas: [
            ["Inicial", "S/1,800", "Diagnóstico de la marca actual, propuesta de valor, concepto, logotipo principal, paleta de colores, tipografías y manual básico"],
            ["Negocio", "S/3,500", "Lo del plan Inicial, más nombre si hace falta, identidad y personalidad de marca, sistema visual completo, aplicaciones para redes y papelería, y manual intermedio"],
            ["Empresa", "S/6,500", "Lo del plan Negocio, más estrategia de marca completa, tono y voz, arquitectura de marca, aplicaciones para campañas y manual de marca profesional"],
          ],
          nota: "Precios de Suggestion, más IGV.",
        },
        enlaces: [{ label: "Planes y precios de branding", href: "/servicios/branding" }],
      },
      {
        h2: "Tres rangos, y qué entra en cada uno",
        parrafo:
          "El precio de un logo en Perú no se explica por el dibujo, que es la parte visible y la más rápida. Se explica por lo que viene antes —investigación y criterio— y por lo que viene después —el sistema con el que vas a aplicarlo—.",
        tabla: {
          cabeceras: ["Rango", "Quién lo hace", "Qué incluye"],
          filas: [
            ["de S/800 a S/2,500", "Freelance o estudio pequeño", "Una o dos rondas de cambios y los archivos editables. Sin estudio de competencia ni manual"],
            ["de S/3,500 a S/9,000", "Estudio de diseño o agencia pequeña", "Investigación inicial, dos o tres propuestas, tres rondas de ajuste y un manual básico"],
            ["de S/10,000 a S/25,000", "Agencia con equipo estratégico", "Diagnóstico de marca, definición del ADN, varias rutas conceptuales, manual completo y sistema visual extendido"],
          ],
          nota: "Rangos publicados por otra agencia del Perú en su guía de precios de logos de 2026, consultada el 21 de noviembre de 2026. Otras fuentes ponen el piso del freelance más abajo, de S/200 a S/500 por un logo básico. Son referencias de mercado, no una cotización.",
        },
      },
      {
        h2: "Un logo no es una identidad de marca",
        foto: propia("/assets/blog/logo-aura-andina.webp", 1080, 1080, "Logo de Aura Andina: una cordillera dibujada con líneas sobre el nombre de la marca", "El logo de Aura Andina. Un logo suelto se entrega con sus archivos editables."),
        parrafo:
          "Se piden como si fueran lo mismo y son cosas distintas, y de ahí vienen la mitad de las sorpresas al cotizar. El logo es una pieza; la identidad es el sistema que hace que todo lo demás se vea como tú.",
        tabla: {
          // FALTA DATO DEL DUEÑO: esta tabla tenía una columna «Desde» (S/800, S/3,500, S/6,500 y S/12,000) sin fuente; se quitó. Falta saber si el rebranding tiene precio propio.
          cabeceras: ["Qué pides", "Qué recibes"],
          filas: [
            ["Logotipo suelto", "La marca gráfica y sus archivos"],
            ["Identidad visual completa", "Logo, colores, tipografías y aplicaciones básicas"],
            ["Branding integral con manual", "Lo anterior más el criterio escrito de cómo usarlo"],
            ["Rebranding de empresa", "Rehacer una marca que ya existe, con su transición"],
          ],
          nota: "Si solo tienes el logo, cada pieza nueva —un volante, un polo, una publicación— es una decisión improvisada. El manual existe para que esas decisiones ya estén tomadas y la marca se vea igual la haga quien la haga.",
        },
      },
      {
        h2: "Por qué hay tanta diferencia de precio",
        parrafo:
          "Cuando pides tres cotizaciones vuelven montos que no se parecen, y es tentador pensar que el caro te está viendo la cara. Esto es lo que separa un presupuesto de otro.",
        bullets: [
          { titulo: "Cuánto se investiga antes de dibujar", texto: "mirar a la competencia, entender a quién le hablas y decidir qué quieres parecer es trabajo que no se ve en el resultado pero lo determina." },
          { titulo: "Cuántas rutas distintas te muestran", texto: "una propuesta única es una apuesta; tres rutas conceptuales son un proceso. Cuestan distinto porque son horas distintas." },
          { titulo: "Cuántas rondas de cambios entran", texto: "es la cláusula que más discusiones provoca. Que esté por escrito y que diga qué pasa con la ronda número cuatro." },
          { titulo: "Si te entregan el sistema o solo la pieza", texto: "colores, tipografías, versiones y reglas de uso son lo que hace que tu marca aguante fuera de la pantalla donde la aprobaste." },
        ],
      },
      {
        h2: "Qué tienes que recibir sí o sí",
        parrafo:
          "Da igual el rango que elijas: hay cuatro cosas que tienen que quedar en tu poder. Si no están, no compraste una marca, compraste una imagen.",
        bullets: [
          { titulo: "El archivo vectorial", texto: "en formato editable, no solo un PNG o un JPG. Sin el vector, cada vez que necesites el logo en grande habrá que redibujarlo." },
          { titulo: "Las versiones que vas a necesitar", texto: "horizontal, vertical, en un solo color y en negativo para fondos oscuros. Son las que se usan en la práctica." },
          { titulo: "Los derechos por escrito", texto: "que la marca es tuya y puedes usarla donde quieras, incluso para registrarla. Parece obvio y no siempre está en el acuerdo." },
          { titulo: "Las tipografías y sus licencias", texto: "si tu logo usa una fuente de pago, necesitas saber cuál es y si tienes derecho a usarla. Es un problema que aparece un año después, cuando otro diseñador toma el relevo." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "El logo barato que sale caro",
          texto: "Un logo que se parece al de otra empresa de tu rubro puede impedirte registrarlo, y entonces hay que rehacerlo con todo lo impreso ya repartido. Antes de aprobar un diseño, vale la pena verificar que no choque con una marca ya registrada.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta un logotipo en Perú?",
        a: "En noviembre de 2026 el mercado iba desde unos S/800 con un freelance o estudio pequeño, pasaba por un rango de S/3,500 a S/9,000 en estudios y agencias pequeñas con investigación y manual básico, y llegaba hasta S/25,000 en agencias con equipo estratégico. Entre un extremo y otro cambia cuánto criterio y cuánto sistema vienen con el dibujo. En Suggestion el logotipo va dentro del plan Inicial de branding: S/1,800, pago único más IGV.",
      },
      {
        q: "¿Cuál es la diferencia entre un logo y una identidad de marca?",
        a: "El logo es una pieza; la identidad es el sistema completo: colores, tipografías, aplicaciones y las reglas de cómo usarlo todo. Con solo el logo, cada volante y cada publicación nueva es una decisión improvisada, y la marca termina viéndose distinta en cada sitio.",
      },
      {
        q: "¿Conviene un logo hecho con inteligencia artificial?",
        a: "Sirve para explorar ideas rápido y es un buen acelerador al inicio. No resuelve lo que decide un buen logo: qué quieres parecer frente a tu competencia y si la marca es registrable. Para eso hace falta criterio y una verificación.",
      },
      {
        q: "¿Qué archivos me tienen que entregar?",
        a: "El vectorial editable como mínimo, más las versiones horizontal, vertical, en un solo color y en negativo. Pide también por escrito que los derechos son tuyos y cuáles son las tipografías usadas con su licencia. Sin el vector, cualquier aplicación grande obliga a redibujar.",
      },
      {
        q: "¿Cada cuánto conviene cambiar el logo?",
        a: "Casi nunca por aburrimiento. Un rebranding tiene sentido cuando el negocio cambió —otro público, otra oferta, una fusión— o cuando la marca arrastra un problema real. Cambiarlo cada pocos años destruye el reconocimiento que tanto cuesta construir.",
      },
    ],
    cierre: "En Suggestion trabajamos la marca como sistema, no como un dibujo: lo que te llevas es el criterio para aplicarla en todo lo demás. Los planes de branding cuestan S/1,800, S/3,500 y S/6,500, pago único más IGV. En la página del servicio está lo que incluye cada uno; por WhatsApp te decimos cuál corresponde a tu marca.",
    moneyPage: { label: "Ver planes y precios de branding", href: "/servicios/branding" },
    relacionados: ["como-crear-un-logo", "cuanto-cuesta-registrar-una-marca-en-indecopi", "posicionamiento-de-marca"],
  },
  {
    slug: "cuanto-cuesta-un-millar-de-volantes-en-peru",
    categoria: "imprenta-btl",
    title: "Cuánto Cuesta un Millar de Volantes en Perú | Suggestion",
    description:
      "Precios del mercado desde S/100 el millar en A5 couché full color, por qué el IGV explica buena parte de las diferencias y el costo de repartirlos.",
    h1: "Cuánto cuesta un millar de volantes en Perú",
    excerpt:
      "Pides tres cotizaciones por lo mismo y vuelven S/100, S/145 y S/260. La mayor parte de esa diferencia se explica con dos datos que casi nunca están en el precio que te mandan.",
    enCorto: [
      "En octubre de 2026, un millar de volantes A5 a full color por ambas caras iba desde unos S/100 en couché de 115 g y desde unos S/140 en couché de 150 g (rangos publicados por otras imprentas del Perú).",
      "Suggestion no publica una lista de precios de volantes: cotiza por WhatsApp con formato, papel, cantidad y fecha, y también hace el volanteo.",
      "Antes de comparar cotizaciones, pregunta si el precio incluye IGV: la diferencia es de 18 % y explica buena parte de los presupuestos que parecen distintos.",
      "Imprimir es lo barato; repartirlos bien es lo que decide si la campaña sirve. Un volante funciona con una sola oferta y un motivo para guardarlo.",
    ],
    imagen: { src: "/assets/blog/hero-cuanto-cuesta-un-millar-de-volantes-en-peru.webp", alt: "Volante A5 de ejemplo y el precio por millar: desde S/100 en couché de 115 g y desde S/140 en couché de 150 g", w: 1200, h: 750 },
    date: "2026-10-05",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Cuánto cuesta el millar",
        parrafo:
          "El volante se vende por millar y el formato más pedido en Perú es A5 —media hoja A4— impreso a full color por ambas caras. Estos son los rangos del mercado.",
        tabla: {
          cabeceras: ["Qué pides", "Precio por millar"],
          filas: [
            ["A5, couché 115 g, full color ambas caras", "desde S/100"],
            ["A5, couché 150 g, full color ambas caras", "desde S/140"],
            ["A5 o medio oficio, según acabado y gramaje", "de S/145 a S/260"],
          ],
          // FALTA DATO DEL DUEÑO: precio propio del millar de volantes (hoy se cotiza; no hay «desde» publicado).
          nota: "Rangos publicados por otras imprentas del Perú en fichas de producto y referencias, consultados el 4 de octubre de 2026. Algunas fuentes publican con IGV y otras sin IGV, y eso explica buena parte de la diferencia. Son referencias de mercado, no una cotización: Suggestion cotiza cada pedido por WhatsApp.",
        },
        dato: {
          cifra: "2 a 3 días",
          texto: "es el plazo habitual de entrega de un millar estándar. Si te prometen el mismo día, pregunta sobre qué papel van a imprimir: probablemente no sea el que pediste.",
        },
      },
      {
        h2: "El IGV, que explica la mitad de las diferencias",
        parrafo:
          "Es el detalle más aburrido de esta página y el que más plata ordena. En Perú conviven imprentas que publican precio con IGV incluido e imprentas que lo publican sin IGV, y la diferencia entre ambos es de un 18 %. Dos presupuestos que parecen distintos muchas veces son el mismo precio contado de dos maneras.",
        bullets: [
          { titulo: "Pregunta siempre «¿con IGV o sin IGV?»", texto: "antes de comparar nada. Es una pregunta de cinco segundos que corrige casi todas las comparaciones mal hechas." },
          { titulo: "Pide factura si tu negocio la necesita", texto: "no todas las imprentas pequeñas la emiten, y descubrirlo al recoger el trabajo es tarde." },
          { titulo: "Pregunta si el diseño está incluido", texto: "es la otra mitad de la diferencia. Un precio con arte incluido y otro solo de impresión no son comparables." },
          { titulo: "Confirma el gramaje", texto: "115 y 150 gramos no se sienten igual en la mano, y la diferencia de precio entre ambos es real." },
        ],
      },
      {
        h2: "El costo que nadie suma: repartirlos",
        foto: propia("/assets/blog/volanteo-en-calle.webp", 825, 1100, "Promotor entregando un volante a una transeúnte en una vereda de Ica", "Volanteo en una calle de Ica. Al costo de impresión hay que sumarle el de repartir."),
        parrafo:
          "Aquí está el error de presupuesto más común con los volantes. Imprimir mil cuesta poco; repartirlos bien cuesta más, y es lo que decide si la campaña sirve de algo. Mil volantes en una caja debajo del mostrador no han hecho publicidad: han hecho inventario.",
        bullets: [
          { titulo: "Decide antes dónde y quién", texto: "volanteo en calle, reparto puerta a puerta, insertos en bolsas o entrega en mano en el local son cuatro campañas distintas con cuatro costos distintos." },
          { titulo: "Mil volantes bien repartidos superan a cinco mil tirados", texto: "en la zona correcta y a la hora correcta. El volumen sin criterio es la forma más rápida de desperdiciar un tiraje." },
          { titulo: "Pon algo que se pueda medir", texto: "un código, una promoción exclusiva del volante o un número distinto. Sin eso nunca vas a saber si funcionó, y el año que viene vas a estar discutiendo lo mismo." },
          { titulo: "Revisa la normativa de tu municipio", texto: "algunos distritos regulan el volanteo en vía pública y las multas las paga el negocio, no quien reparte." },
        ],
      },
      {
        h2: "Qué hace que un volante funcione",
        parrafo:
          "El volante compite con la basura: quien lo recibe decide en un segundo si se lo queda o lo suelta. Todo lo que diseñes tiene que ganar ese segundo.",
        bullets: [
          { titulo: "Una sola oferta", texto: "un volante con ocho servicios no comunica ocho cosas. Si necesitas comunicar todo tu catálogo, eso es un folleto, no un volante." },
          { titulo: "Un motivo para guardarlo", texto: "un descuento con fecha, un cupón recortable o algo útil al reverso. Lo que no da motivo se suelta." },
          { titulo: "Dirección y referencia, no solo la calle", texto: "en una ciudad peruana la referencia vale más que el número: «frente al mercado», «a media cuadra de la plaza»." },
          { titulo: "Fecha de vencimiento visible", texto: "crea urgencia y además te sirve para medir: quien llegue con el volante antes de esa fecha, sabes que vino por él." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Antes de mandar el millar",
          texto: "Imprime uno en una hoja normal y dáselo a alguien que no sepa de qué va tu negocio. Si en cinco segundos no te puede decir qué ofreces y dónde estás, el problema no se arregla imprimiendo más.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta un millar de volantes en Perú?",
        a: "En octubre de 2026 un millar de volantes A5 a full color por ambas caras va desde unos S/100 en couché de 115 gramos y desde unos S/140 en couché de 150 gramos, llegando hasta unos S/260 según acabado. Parte de la diferencia entre cotizaciones es simplemente que unas incluyen IGV y otras no.",
      },
      {
        q: "¿Qué medida y qué papel conviene?",
        a: "A5 es el formato más pedido y el que mejor relación da entre costo y espacio. En papel, couché de 115 gramos es suficiente para un volanteo de calle; 150 gramos se siente mejor en la mano y tiene sentido cuando el volante se entrega en el local o acompaña un producto.",
      },
      {
        q: "¿Puedo pedir menos de mil?",
        a: "Se puede, pero rara vez conviene: casi todo el costo está en preparar la impresión, así que quinientos no cuestan la mitad. Si vas a hacer varias campañas, conviene más imprimir un millar con un diseño sin fechas y guardarlo, que imprimir de a pocos.",
      },
      {
        q: "¿Cuánto tarda la impresión?",
        a: "Dos o tres días para un tiraje estándar. Si necesitas algo para mañana, se puede resolver con otra técnica de impresión, pero el papel y el acabado probablemente no serán los mismos: pregunta qué cambia antes de aceptar la urgencia.",
      },
      {
        q: "¿Sirven todavía los volantes?",
        a: "Funcionan donde hay tránsito peatonal y una oferta clara y local: un restaurante, una promoción de apertura, un servicio de barrio. Dejan de funcionar cuando se reparten sin criterio o cuando el mensaje intenta explicar todo el negocio. Lo que decide es la medición.",
      },
    ],
    cierre: "En Suggestion imprimimos volantes y además ayudamos a decidir dónde repartirlos, que es la parte donde se gana o se pierde la campaña. Cotizamos por WhatsApp: dinos formato, papel, cantidad y para qué fecha.",
    moneyPage: { label: "Ver el servicio de imprenta", href: "/servicios/imprenta" },
    relacionados: ["gigantografias-medidas-materiales-precios", "tarjetas-de-presentacion-medidas-y-errores", "material-pop-punto-de-venta"],
  },
  {
    slug: "cuanto-cuesta-registrar-una-marca-en-indecopi",
    categoria: "marca",
    title: "Cuánto Cuesta Registrar una Marca en Indecopi | Suggestion",
    description:
      "La tasa publicada de Indecopi es S/534.90 por la primera clase y S/401.20 para MYPE que califican. La búsqueda previa y por qué no se devuelve si te la niegan.",
    h1: "Cuánto cuesta registrar una marca en Indecopi",
    excerpt:
      "La tasa no se devuelve aunque te rechacen la solicitud. Por eso, lo que más pesa en el costo de registrar tu marca es lo que hagas antes de pagar la tasa.",
    enCorto: [
      "La tasa publicada de Indecopi es S/534.90 por la primera clase, S/533.30 por cada clase adicional y S/401.20 para las MYPE que califican (fuentes consultadas en octubre de 2026).",
      "Se paga por clase: registra solo las clases en las que vendes o vas a vender pronto. Registrar «por si acaso» multiplica el costo sin darte más protección.",
      "La tasa no se devuelve si te deniegan la solicitud. La búsqueda previa cuesta unas decenas de soles por clase y es lo que te protege de pagar por un rechazo.",
    ],
    imagen: { src: "/assets/blog/hero-cuanto-cuesta-registrar-una-marca-en-indecopi.webp", alt: "Tasas de Indecopi para registrar una marca: S/534.90 la primera clase, S/533.30 cada clase adicional y S/401.20 para MYPE", w: 1200, h: 750 },
    date: "2026-10-05",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Las tasas publicadas",
        parrafo:
          "El registro de marca en Perú se tramita ante Indecopi y tiene una tasa oficial por clase. Estos son los montos vigentes según las fuentes consultadas, con el código de arancel al lado para que puedas verificarlos.",
        tabla: {
          cabeceras: ["Concepto", "Monto"],
          filas: [
            ["Solicitud de registro, primera clase (arancel 20100562)", "S/534.90"],
            ["Cada clase adicional", "S/533.30"],
            ["Tarifa reducida para MYPE que califican", "S/401.20"],
            ["Búsqueda fonética previa, opcional", "S/30.66 por clase"],
            ["Búsqueda figurativa previa, opcional", "S/38.46 por clase"],
            ["Oposición presentada por un tercero", "S/378.70"],
          ],
          // FALTA DATO DEL DUEÑO: confirmar a mano en Indecopi la tasa vigente. Las fuentes del artículo dan S/534.90 y S/401.20; El Peruano (7-nov-2024) publicó S/534.99 y S/401.24.
          nota: "Montos recogidos el 4 de octubre de 2026 de seis guías peruanas de trámites y estudios legales que coinciden entre sí y en el código de arancel. El diario oficial El Peruano publicó en noviembre de 2024 S/534.99 por la tasa regular y S/401.24 para las MYPE: la diferencia es de céntimos, pero confirma el monto vigente en el canal oficial de Indecopi antes de pagar, porque las tasas se actualizan por decreto.",
        },
        nota: {
          tipo: "aviso",
          titulo: "La tasa no se devuelve",
          texto: "Si la solicitud se deniega —porque ya existe una marca parecida, por ejemplo—, el dinero no vuelve. Ese detalle es el que convierte la búsqueda previa, que cuesta unas decenas de soles, en la mejor inversión de todo el trámite.",
        },
      },
      {
        h2: "Se paga por clase, y esa es la parte que sorprende",
        parrafo:
          "Las marcas no se registran «para todo»: se registran para categorías concretas de productos o servicios, agrupadas en 45 clases de la Clasificación de Niza. Registrar tu nombre para la clase de restaurantes no te protege si alguien lo usa para ropa. Y cada clase adicional se paga casi completa.",
        bullets: [
          { titulo: "Elige las clases que usas", texto: "no las que te gustaría usar algún día. Registrar cinco clases por si acaso multiplica el costo por cinco y no te da más protección donde sí vendes." },
          { titulo: "Piensa en los dos o tres años siguientes", texto: "si el plan real es abrir una línea nueva pronto, puede tener sentido incluir esa clase ahora. Si es una idea vaga, no." },
          { titulo: "La clasificación se actualiza", texto: "la 13.ª edición de la Clasificación de Niza entró en vigor en enero de 2026, así que conviene confirmar en qué clase cae tu actividad hoy, no según lo que te dijeron hace años." },
          { titulo: "El nombre comercial y la marca no son lo mismo", texto: "tener el nombre inscrito en Sunarp o en tu licencia municipal no equivale a tener la marca registrada. Son trámites y protecciones distintas." },
        ],
      },
      {
        h2: "La búsqueda previa: lo más barato del trámite",
        parrafo:
          "Antes de pagar la tasa completa se puede consultar si ya existe una marca igual o parecida en la misma clase. Cuesta unas decenas de soles y es lo único que te protege de pagar S/534.90 por un rechazo.",
        pasos: [
          { titulo: "Búsqueda fonética", texto: "revisa nombres que suenan parecido, no solo los idénticos. Es la que atrapa los conflictos más comunes, porque la ley protege contra la confusión, no solo contra la copia literal." },
          { titulo: "Búsqueda figurativa", texto: "revisa logos y elementos gráficos semejantes. Vale la pena cuando tu marca se apoya mucho en un símbolo." },
          { titulo: "Lee el resultado con criterio", texto: "que exista algo parecido no siempre impide registrar; que no exista nada no garantiza que te concedan. La búsqueda reduce el riesgo, no lo elimina." },
          { titulo: "Ajusta el nombre si hace falta", texto: "es mucho más barato cambiar una letra antes de registrar que descubrir el problema con la fachada rotulada y los volantes repartidos." },
        ],
      },
      {
        h2: "Lo que la tasa no cubre",
        parrafo:
          "El monto oficial es solo la tasa del Estado. Hay otras partidas que pueden aparecer y conviene tenerlas en el presupuesto desde el principio.",
        bullets: [
          { titulo: "El honorario de quien lo tramita", texto: "puedes presentarlo tú mismo o encargarlo a un estudio o gestor. Ese honorario va aparte y varía mucho." },
          { titulo: "Las oposiciones", texto: "si un tercero se opone a tu solicitud, el procedimiento se alarga y puede requerir defensa legal." },
          { titulo: "La renovación", texto: "el registro no es para siempre: vence y hay que renovarlo. Anótalo el día que te lo concedan, porque nadie te lo va a recordar." },
          { titulo: "El rediseño, si sale mal", texto: "es el costo oculto más caro. Una marca que no se puede registrar y ya está en la fachada, los uniformes y la papelería se rehace entera." },
        ],
        nota: {
          titulo: "El orden que ahorra dinero",
          texto: "Verifica la disponibilidad antes de mandar a hacer el logo. Diseñar una marca que después no se puede registrar es la secuencia que obliga a tirar todo lo impreso, y pasa más de lo que parece.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta patentar una marca en Perú?",
        a: "En Perú las marcas no se patentan, se registran: la patente es para invenciones. Registrar una marca en Indecopi cuesta S/534.90 por la primera clase según la tasa publicada, S/533.30 por cada clase adicional y S/401.20 para las MYPE que califican. Verifica el monto vigente en Indecopi antes de pagar.",
      },
      {
        q: "¿Cuánto cuesta registrar una marca en Indecopi?",
        a: "Según las fuentes consultadas en octubre de 2026, la tasa de la primera clase es de S/534.90 y cada clase adicional cuesta S/533.30. Las MYPE que califican acceden a una tarifa reducida de S/401.20. Conviene confirmar el monto vigente en el canal oficial de Indecopi antes de pagar, porque las tasas se actualizan por decreto.",
      },
      {
        q: "¿Qué pasa si me deniegan la solicitud?",
        a: "La tasa no se devuelve. Ese es el motivo por el que conviene hacer la búsqueda previa, que cuesta unas decenas de soles por clase: es mucho más barato descubrir el conflicto antes de pagar el trámite completo que después.",
      },
      {
        q: "¿Tengo que registrar mi marca en varias clases?",
        a: "Solo en las que realmente vendes o vas a vender pronto. Cada clase adicional cuesta casi lo mismo que la primera, así que registrar «por si acaso» multiplica el gasto sin darte más protección donde sí operas.",
      },
      {
        q: "¿Si tengo la empresa inscrita, la marca ya es mía?",
        a: "No. Inscribir la razón social o tener la licencia municipal no equivale a tener la marca registrada: son trámites distintos y protegen cosas distintas. Alguien puede registrar como marca el nombre con el que tú operas desde hace años.",
      },
      {
        q: "¿Necesito un abogado?",
        a: "No es obligatorio y se puede presentar por cuenta propia. Encargarlo a un estudio o gestor tiene sentido sobre todo si la búsqueda previa arroja marcas parecidas o si aparece una oposición, que es cuando el trámite deja de ser un formulario y pasa a ser un procedimiento.",
      },
    ],
    cierre: "En Suggestion diseñamos marcas pensando desde el primer boceto en que se puedan registrar, que es el detalle que evita rehacerlo todo después. Los planes de branding cuestan S/1,800, S/3,500 y S/6,500, pago único más IGV.",
    moneyPage: { label: "Ver planes y precios de branding", href: "/servicios/branding" },
    relacionados: ["cuanto-cuesta-un-logotipo-en-peru", "como-crear-un-logo", "que-es-rebranding"],
  },
  {
    slug: "cuanto-cuesta-un-plan-de-marketing-en-peru",
    categoria: "performance",
    title: "Cuánto Cuesta un Plan de Marketing en Perú | Suggestion",
    description:
      "En Suggestion: Diagnóstico S/1,500 y Plan completo S/3,500, más IGV. En el mercado, de S/300 a S/15,000. Qué compras en cada rango y cómo saber si lo vale.",
    h1: "Cuánto cuesta un plan de marketing en Perú",
    excerpt:
      "Un plan de marketing puede costar S/300 o S/15,000, y los dos pueden ser precios justos. La diferencia está en quién lo ejecuta después.",
    enCorto: [
      "En Suggestion la consultoría tiene tres planes, más IGV: Diagnóstico, S/1,500 pago único; Plan completo, S/3,500 por proyecto; y Acompañamiento mensual, S/2,000 al mes.",
      "«Plan de marketing» se usa para cuatro cosas distintas: sesión estratégica, diagnóstico, plan como proyecto y acompañamiento mensual. Por eso las cotizaciones no se parecen.",
      "En octubre de 2026, una sesión estratégica de unas dos horas iba desde unos S/300 y un plan estratégico completo, entre S/5,000 y S/15,000 (rangos publicados por otras agencias y consultores del Perú).",
      "Vale lo que cuesta si trae un objetivo en número y con fecha, a quién le hablas y quién ejecuta cada cosa. La mayoría de planes fracasa porque nadie los ejecutó.",
    ],
    imagen: { src: "/assets/blog/hero-cuanto-cuesta-un-plan-de-marketing-en-peru.webp", alt: "Cuatro formas de comprar un plan de marketing y su precio: sesión estratégica, diagnóstico, plan estratégico y acompañamiento mensual", w: 1200, h: 750 },
    date: "2026-10-05",
    actualizado: "2026-12-28",
    whatsappEnCorto: {
      label: "¿Quieres saber qué plan corresponde a tu caso? Escríbenos por WhatsApp",
      mensaje: "Hola Suggestion, leí cuánto cuesta un plan de marketing. Quiero saber qué plan de consultoría corresponde a mi caso. Rubro: … Qué quiero resolver: …",
    },
    secciones: [
      {
        h2: "Lo que cobra Suggestion por un plan de marketing",
        parrafo:
          "La consultoría de Suggestion tiene tres planes con precio publicado. Antes de cualquiera de ellos está la consultoría cero: una reunión de 30 minutos, gratis, en la que cuentas tu caso y te llevas qué conviene hacer, en qué orden y con qué servicios.",
        tabla: {
          cabeceras: ["Plan de consultoría", "Precio", "Qué incluye"],
          filas: [
            ["Diagnóstico", "S/1,500, pago único", "Análisis completo, informe de diagnóstico, recomendaciones y una sesión de presentación"],
            ["Plan completo", "S/3,500 por proyecto", "Lo del Diagnóstico, más el plan de marketing, 2 meses de seguimiento y sesiones quincenales"],
            ["Acompañamiento mensual", "S/2,000 al mes", "Consultor dedicado, reuniones semanales y ajustes continuos"],
          ],
          nota: "Precios de Suggestion, más IGV.",
        },
        enlaces: [
          { label: "Planes y precios de consultoría", href: "/servicios/consultoria" },
          { label: "Consultoría cero: 30 minutos, gratis", href: "/consultoria-cero" },
        ],
      },
      {
        h2: "Primero: qué estás comprando exactamente",
        parrafo:
          "«Plan de marketing» se usa para cuatro cosas distintas, y por eso las cotizaciones no se parecen. Antes de comparar precios conviene saber en cuál de las cuatro estás.",
        tabla: {
          cabeceras: ["Qué compras", "Qué recibes", "Cuándo tiene sentido"],
          filas: [
            ["Sesión estratégica", "Un par de horas de conversación con conclusiones", "Tienes una duda concreta y necesitas criterio, no un documento"],
            ["Diagnóstico", "Análisis de tu situación con entregables", "Sabes que algo no funciona y no sabes qué"],
            ["Plan estratégico", "El documento completo: objetivos, público, canales, presupuesto y calendario", "Vas a invertir en serio y necesitas una hoja de ruta"],
            ["Acompañamiento mensual", "Alguien que dirige y corrige sobre la marcha", "Tienes equipo o proveedores, pero nadie que los ordene"],
          ],
          nota: "La diferencia más importante es de responsabilidad: en los tres primeros te entregan algo y se van; en el cuarto se quedan a responder por el resultado.",
        },
      },
      {
        h2: "Los rangos del mercado peruano",
        parrafo:
          "Las cifras varían mucho porque dependen de la experiencia de quien lo hace y de si hay o no acompañamiento después.",
        tabla: {
          cabeceras: ["Modalidad", "Rango"],
          filas: [
            ["Sesión estratégica de unas dos horas", "desde S/300"],
            ["Diagnóstico con entregables completos", "hasta S/2,500"],
            ["Plan estratégico como proyecto", "de S/5,000 a S/15,000"],
            ["Acompañamiento mensual de consultor", "de S/1,200 a S/4,000 al mes"],
            ["Dirección estratégica externa continuada", "de S/8,000 a S/15,000 al mes"],
          ],
          nota: "Rangos publicados por otras agencias y consultores del Perú, consultados el 4 de octubre de 2026. Son referencias de mercado, no una cotización.",
        },
      },
      {
        h2: "Qué tiene que traer para que valga lo que cuesta",
        foto: propia("/assets/blog/taller-plan-de-negocios.webp", 1100, 825, "Presentación del plan de negocios 2025 de Pacífico Motors ante su equipo, en una sala de reuniones", "Presentación del plan de negocios 2025 de Pacífico Motors a su equipo."),
        parrafo:
          "Un plan de marketing es un conjunto de decisiones tomadas. Al terminar de leerlo tienes que saber qué hacer el lunes.",
        bullets: [
          { titulo: "Un objetivo en número y con fecha", texto: "«crecer en redes» no es un objetivo. «Treinta citas al mes para diciembre» sí, porque se puede cumplir o no cumplir." },
          { titulo: "A quién le vas a hablar, con nombre y apellido", texto: "no «hombres y mujeres de 25 a 55 años», que no excluye a nadie. Un público que no excluye a nadie no sirve para decidir nada." },
          { titulo: "El presupuesto repartido", texto: "cuánto a medios, cuánto a producción, cuánto a gestión. Un plan sin cifras es una lista de buenas intenciones." },
          { titulo: "Qué se mide y dónde se mira", texto: "si el plan no dice con qué herramienta vas a ver si funciona, no vas a poder saberlo." },
          { titulo: "Qué NO se va a hacer", texto: "es la parte que distingue un plan de un catálogo. Decidir implica descartar, y un plan que lo incluye todo no decidió nada." },
        ],
      },
      {
        h2: "La señal de que no valió la pena",
        parrafo:
          "Casi todos los planes de marketing que hemos visto fracasar no fracasaron por estar mal pensados. Fracasaron porque nadie los ejecutó, y eso se puede anticipar desde antes de encargarlo.",
        bullets: [
          { titulo: "Nadie quedó como responsable", texto: "si el plan no dice quién hace cada cosa dentro de tu empresa, no va a pasar nada el lunes." },
          { titulo: "Pide más capacidad de la que tienes", texto: "un plan que supone un equipo de cinco personas cuando tienes dos es un documento de ficción, por bien escrito que esté." },
          { titulo: "No hay fecha de revisión", texto: "un plan anual que nadie vuelve a abrir hasta diciembre es un gasto. Los que funcionan se revisan cada mes o cada trimestre." },
          { titulo: "Lo entregaron y se fueron", texto: "el documento es la parte fácil. Si no hay nadie que ajuste cuando la realidad no coincida con el plan —y nunca coincide—, la inversión se pierde casi entera." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Una alternativa honesta si el presupuesto es corto",
          texto: "Si tienes que elegir entre un plan completo y tres meses de ejecución medida, elige la ejecución. Vas a aprender más de tu mercado con una campaña real y bien medida que con cualquier documento, y ese aprendizaje sí es tuyo.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta un plan de marketing en Perú?",
        a: "En octubre de 2026 va desde unos S/300 por una sesión estratégica de un par de horas y hasta unos S/2,500 por un diagnóstico con entregables. Un plan estratégico completo como proyecto se mueve entre S/5,000 y S/15,000, y el acompañamiento mensual de un consultor va desde S/1,200 hasta S/4,000 al mes, subiendo a entre S/8,000 y S/15,000 cuando se trata de dirección estratégica continuada.",
      },
      {
        q: "¿Qué debe incluir un plan de marketing?",
        a: "Un objetivo en número y con fecha, a quién le vas a hablar de forma específica, los canales elegidos con su presupuesto repartido, un calendario, qué se mide y dónde se mira, y qué decidiste no hacer. Si falta lo último, probablemente no hubo decisiones: hubo una lista.",
      },
      {
        q: "¿Vale la pena si soy un negocio pequeño?",
        a: "Un plan completo rara vez es lo primero que necesita un negocio pequeño. Una sesión estratégica para ordenar la oferta y elegir un canal suele rendir mucho más, y cuesta una fracción. El plan grande tiene sentido cuando ya hay inversión y varios frentes que coordinar.",
      },
      {
        q: "¿Cuánto tiempo toma hacerlo?",
        a: "Un diagnóstico puede estar en una o dos semanas; un plan estratégico completo toma varias, porque buena parte del trabajo es reunir información tuya: ventas, costos, histórico de campañas y qué pasó con los clientes que no compraron.",
      },
      {
        q: "¿Y si el plan no funciona?",
        a: "Ningún plan sobrevive intacto al contacto con el mercado; por eso se revisa. Lo que sí es un fracaso es descubrirlo en diciembre. Un plan serio incluye desde el inicio cuándo se revisa y qué señales obligan a cambiar de rumbo.",
      },
    ],
    cierre: "En Suggestion el plan no termina en un documento: incluye quién ejecuta, qué se mide y cuándo se corrige. El Diagnóstico cuesta S/1,500 y el Plan completo S/3,500, más IGV. Si primero quieres saber qué conviene, la consultoría cero es una reunión de 30 minutos, gratis.",
    moneyPage: { label: "Ver planes y precios de consultoría", href: "/servicios/consultoria" },
    relacionados: ["cuanto-cobra-una-agencia-de-marketing-digital-en-peru", "que-es-el-marketing-digital", "cuanto-invertir-en-ads-peru"],
  },
  {
    slug: "como-elegir-una-agencia-de-marketing-digital",
    categoria: "performance",
    title: "Cómo Elegir una Agencia de Marketing Digital | Suggestion",
    description:
      "Las preguntas que separan una agencia que trabaja de una que presenta: qué pedir en la primera reunión, cómo leer una propuesta y las señales de alarma.",
    h1: "Cómo elegir una agencia de marketing digital",
    excerpt:
      "La reunión de venta la prepara su mejor gente y está diseñada para impresionarte. Estas son las preguntas que la desarman, y ninguna necesita que sepas de marketing.",
    enCorto: [
      "No evalúes la presentación: pide un caso con inversión, período y resultado comercial, pregunta por una campaña que salió mal y habla con un cliente actual.",
      "Desconfía de quien garantiza posiciones o ventas concretas, o de quien no quiere que la cuenta publicitaria esté a tu nombre.",
      "Antes de firmar, acuerda por escrito que las cuentas, el píxel, la analítica y el dominio quedan a nombre de tu empresa, y qué se entrega cada mes, con cantidades.",
    ],
    imagen: { src: "/assets/blog/hero-como-elegir-una-agencia-de-marketing-digital.webp", alt: "Lista de lo que hay que pedir a una agencia de marketing antes de firmar y señales para desconfiar", w: 1200, h: 750 },
    date: "2026-10-06",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Lo que se evalúa no es la presentación",
        parrafo:
          "Casi todas las agencias llegan con un portafolio bonito y casos de clientes conocidos. Eso solo dice que alguien les pagó. Lo que hay que mirar es si pueden explicar cómo midieron un resultado y qué hicieron cuando algo no funcionó.",
        bullets: [
          { titulo: "Pide un caso con números y con fecha", texto: "cuánto se invirtió, qué período, qué resultado comercial. Si la respuesta son impresiones y alcance, están midiendo lo que se ve bonito, no lo que vende." },
          { titulo: "Pregunta por una campaña que salió mal", texto: "es la pregunta más reveladora de todas. Quien trabaja bien tiene una y la cuenta sin problema; quien no, cambia de tema." },
          { titulo: "Pide hablar con un cliente actual", texto: "no con una referencia elegida de hace tres años. Un cliente de hoy te va a contar cómo es trabajar con ellos el martes por la tarde." },
          { titulo: "Mira si te preguntan de tu negocio", texto: "si en la primera reunión hablaron más de ellos que de ti, la propuesta que te van a mandar es la misma que le mandaron al anterior." },
        ],
      },
      {
        h2: "Cómo leer una propuesta",
        parrafo:
          "Las propuestas están escritas para que compares mal. Esta tabla ordena lo que hay que buscar, y la columna de la derecha es la que te dice si vas a poder exigir algo dentro de tres meses.",
        tabla: {
          cabeceras: ["Lo que suele decir", "Lo que tienes que pedir"],
          filas: [
            ["«Gestión de redes sociales»", "Cuántas piezas al mes, de qué tipo y quién responde los mensajes"],
            ["«Campañas de publicidad»", "Cuántas campañas, con qué objetivo y si la inversión va aparte"],
            ["«Reportes mensuales»", "Un ejemplo del reporte real de otro cliente, aunque sea con el nombre tapado"],
            ["«Estrategia personalizada»", "Qué preguntas te van a hacer para personalizarla, y cuándo"],
            ["«Optimización continua»", "Cada cuánto se revisa y qué pasa si un mes no hay mejora"],
          ],
          nota: "Si dos propuestas cuestan muy distinto, pon los dos alcances en una tabla como esta antes de mirar el precio. La mayoría de las diferencias se explican solas, y las que no se explican son la conversación que hay que tener.",
        },
      },
      {
        h2: "Las señales de alarma",
        parrafo:
          "Ninguna de estas descalifica sola, pero dos o tres juntas son suficientes para seguir buscando. Son las que más caro han salido a los clientes que llegan después de haber trabajado con alguien más.",
        bullets: [
          { titulo: "Garantiza posiciones o resultados concretos", texto: "nadie controla Google ni el mercado. Una garantía de primer puesto o de X ventas es una promesa que no se puede cumplir, y quien la hace lo sabe." },
          { titulo: "No quiere que la cuenta publicitaria sea tuya", texto: "es la señal más seria de todas. Si la inversión pasa por su cuenta, no vas a ver el gasto real y el día que te vayas no te llevas ni los datos ni el público." },
          { titulo: "Habla de seguidores como resultado", texto: "los seguidores no pagan planilla. Si el objetivo que proponen se mide en comunidad y no en contactos o ventas, estás comprando presencia." },
          { titulo: "Propone empezar sin medir nada", texto: "si nadie instala analítica antes de gastar, en tres meses la discusión va a ser de opiniones." },
          { titulo: "Presiona con descuentos que vencen", texto: "una decisión de proveedor que se toma con prisa se lamenta durante un año de contrato." },
        ],
      },
      {
        h2: "Lo que tienes que acordar antes de firmar",
        parrafo:
          "Esto se conversa al empezar, cuando todo el mundo está contento. Dejarlo para el final es como se pierden cuentas, públicos y creatividades.",
        pasos: [
          { titulo: "A nombre de quién quedan las cuentas", texto: "cuenta publicitaria, perfil de empresa, píxel, analítica y dominio tienen que estar a nombre de tu empresa, con tu correo como administrador." },
          { titulo: "Qué se entrega y con qué frecuencia", texto: "por escrito, con cantidades. «Contenido suficiente» no es una cantidad." },
          { titulo: "Con qué se declara el éxito", texto: "un indicador comercial, no de plataforma. Y cada cuánto se revisa." },
          { titulo: "Cómo se termina", texto: "plazo de preaviso y qué te llevas: archivos editables, accesos, públicos y el histórico de datos." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "La pregunta que casi nadie hace",
          texto: "«¿Quién va a trabajar en mi cuenta día a día, y cuántas cuentas lleva esa persona?». Quien te vende rara vez es quien ejecuta, y una persona llevando doce cuentas no puede dedicarle a la tuya lo que la propuesta promete.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cómo sé si una agencia de marketing es buena?",
        a: "Por cómo responde a lo incómodo, no por su portafolio. Pide un caso con inversión, período y resultado comercial; pregunta por una campaña que salió mal; pide hablar con un cliente actual. Una agencia seria contesta esas tres cosas sin incomodarse.",
      },
      {
        q: "¿Qué debo pedir en la primera reunión?",
        a: "Que te pregunten de tu negocio antes de proponerte nada. Si salen de la reunión sin saber cuánto vale un cliente para ti, de dónde vienen hoy tus ventas y qué pasó con tus campañas anteriores, la propuesta que te manden será genérica por obligación.",
      },
      {
        q: "¿Conviene la agencia más barata?",
        a: "Conviene la que puedas exigir. Un precio bajo con un alcance difuso termina costando más que uno alto con un alcance claro, porque pasas meses discutiendo qué estaba incluido. Compara alcances antes que montos.",
      },
      {
        q: "¿Debo firmar permanencia?",
        a: "Un plazo mínimo es razonable porque el trabajo tarda en dar fruto, sobre todo en posicionamiento. Lo que no es razonable es una permanencia sin compromisos de entrega del otro lado: si tú te amarras por meses, el alcance mensual tiene que estar igual de amarrado por escrito.",
      },
      {
        q: "¿Qué pasa con mis cuentas si cambio de agencia?",
        a: "Si están a nombre de tu empresa, no pasa nada: quitas un acceso y sigues. Si están a nombre de la agencia, puedes perder el histórico, los públicos y hasta el perfil de tu negocio. Por eso se acuerda al empezar y no al terminar.",
      },
    ],
    cierre: "En Suggestion las cuentas quedan siempre a tu nombre y el reporte mensual termina en qué se cambia. Hay casos publicados con su inversión, su período y su resultado, y los planes tienen el precio a la vista: marketing digital desde S/1,500 al mes más IGV.",
    moneyPage: { label: "Ver planes y precios de marketing digital", href: "/servicios/marketing-digital" },
    relacionados: ["cuanto-cobra-una-agencia-de-marketing-digital-en-peru", "cuanto-cuesta-un-plan-de-marketing-en-peru", "que-es-el-marketing-digital"],
  },
  {
    slug: "como-aparecer-primero-en-google-maps",
    categoria: "conversion",
    title: "Cómo Aparecer Primero en Google Maps | Suggestion",
    description:
      "Los tres factores que Google documenta para los resultados locales —relevancia, distancia y prominencia— y qué puedes mover de cada uno. Sin trucos.",
    h1: "Cómo aparecer primero en Google Maps",
    excerpt:
      "Google publica los tres factores que deciden el orden de los resultados locales. Uno de ellos no lo controla nadie, y entender eso cambia por completo en qué vale la pena invertir esfuerzo.",
    enCorto: [
      "Google ordena los resultados locales por relevancia, distancia y prominencia. La distancia no se puede mover; las otras dos, sí.",
      "La relevancia se trabaja completando el perfil con precisión, empezando por la categoría principal, que es el campo que más pesa.",
      "La prominencia se construye con reseñas recientes y respondidas, pedidas de forma sistemática. Y antes que nada, confirma que el perfil está verificado.",
    ],
    imagen: { src: "/assets/blog/hero-como-aparecer-primero-en-google-maps.webp", alt: "Mapa con un negocio de ejemplo destacado y los tres factores con que Google ordena el mapa: relevancia, distancia y prominencia", w: 1200, h: 750 },
    date: "2026-10-06",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Los tres factores, y cuál puedes mover",
        parrafo:
          "Esto no es especulación: Google documenta en su propia ayuda que los resultados locales se basan sobre todo en relevancia, distancia y prominencia. Lo útil es saber cuánto control tienes sobre cada uno, porque dos de los tres se trabajan y el otro no.",
        tabla: {
          cabeceras: ["Factor", "Qué significa", "Cuánto lo controlas"],
          filas: [
            ["Relevancia", "Qué tanto coincide tu perfil con lo que la persona buscó", "Mucho: depende de lo completo y preciso que esté tu perfil"],
            ["Distancia", "Qué tan lejos estás de quien busca, o de la zona que buscó", "Nada: no se puede mover un local desde una pantalla"],
            ["Prominencia", "Qué tan conocido es tu negocio dentro y fuera de internet", "Bastante: reseñas, menciones y enlaces hacia tu sitio"],
          ],
          nota: "La distancia es la que explica por qué tu competidor aparece primero desde una esquina y tú desde otra. No hay nada que arreglar ahí: el trabajo está en relevancia y prominencia, que son las que deciden cuando la distancia es parecida.",
        },
      },
      {
        h2: "Relevancia: completar lo que casi nadie completa",
        parrafo:
          "La mayoría de perfiles tienen el nombre, la dirección y poco más. Cada campo vacío es una búsqueda en la que no vas a aparecer, porque Google no puede relacionarte con algo que no le dijiste.",
        bullets: [
          { titulo: "La categoría principal, bien elegida", texto: "es el campo que más pesa en relevancia. Elige la que describe lo que haces, no la más grande ni la que suena mejor." },
          { titulo: "Las categorías secundarias", texto: "si atiendes varias cosas distintas, añádelas. Es la forma de aparecer en búsquedas que la categoría principal no cubre." },
          { titulo: "Los servicios y productos, uno por uno", texto: "cada servicio listado es una posibilidad más de coincidir con lo que alguien escribió." },
          { titulo: "Horario real, incluido el de feriados", texto: "un horario incorrecto no solo te quita visitas: genera reseñas malas de gente que llegó y encontró cerrado." },
          { titulo: "Fotos tuyas, actuales", texto: "fachada, interior, equipo y trabajos. Es lo que mira la persona antes de decidir entre tú y el de al lado." },
        ],
      },
      {
        h2: "Prominencia: las reseñas y lo demás",
        parrafo:
          "Prominencia es lo conocido que eres, y se construye dentro y fuera de Google. Las reseñas pesan, pero no son lo único, y conviene saber qué más cuenta antes de obsesionarse con una sola cosa.",
        bullets: [
          { titulo: "Reseñas: cantidad, frecuencia y respuesta", texto: "una docena de reseñas recientes dice más que cincuenta de hace tres años. Y responderlas todas, también las malas, es parte del trabajo." },
          { titulo: "Pídelas de forma sistemática", texto: "la mayoría de clientes contentos no deja reseña salvo que se lo pidas. Un mensaje al terminar el servicio, con el enlace directo, cambia el ritmo por completo." },
          { titulo: "Menciones en otros sitios", texto: "directorios, cámaras de comercio, medios locales y proveedores que te listan. Cuentan aunque no enlacen." },
          { titulo: "Que tu nombre, dirección y teléfono sean idénticos en todas partes", texto: "si en un directorio figura un teléfono viejo y en otro una dirección distinta, estás repartiendo tu propia señal." },
          { titulo: "Tu web también cuenta", texto: "un sitio que carga rápido y menciona tu ciudad y tus servicios refuerza el perfil. Los dos trabajan juntos." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Lo que no funciona y puede costarte el perfil",
          texto: "Comprar reseñas, meter palabras clave en el nombre del negocio o registrar direcciones donde no operas son prácticas que Google detecta y sanciona, y la sanción puede ser la suspensión del perfil. El nombre del perfil tiene que ser el nombre real del negocio.",
        },
      },
      {
        h2: "Qué revisar este mes",
        parrafo:
          "Si tienes poco tiempo, este es el orden. Los dos primeros puntos explican la mayoría de los casos en los que un negocio no aparece.",
        pasos: [
          { titulo: "Confirma que el perfil está verificado", texto: "un perfil sin verificar no compite y los cambios que hagas pueden no publicarse. Es lo primero, antes que cualquier otra cosa." },
          { titulo: "Revisa la categoría principal", texto: "entra a ver con qué categoría estás clasificado. Es frecuente encontrar una categoría heredada que no corresponde a lo que haces hoy." },
          { titulo: "Completa servicios, horario y fotos", texto: "una tarde de trabajo que suele dar más resultado que meses de publicaciones." },
          { titulo: "Monta la rutina de reseñas", texto: "decide quién la pide, cuándo y con qué mensaje. Sin rutina no hay reseñas; con rutina llegan solas." },
          { titulo: "Mira desde dónde te buscan", texto: "pide a alguien en otra zona de la ciudad que busque tu rubro y mira en qué posición sales. La distancia cambia el resultado y conviene saber cuál es tu radio real." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Cómo aparezco primero en Google Maps?",
        a: "Trabajando los dos factores que puedes controlar. Google documenta tres —relevancia, distancia y prominencia— y la distancia no se mueve. La relevancia se trabaja completando el perfil con precisión, sobre todo la categoría; la prominencia, con reseñas constantes, menciones en otros sitios y datos de contacto idénticos en todas partes.",
      },
      {
        q: "¿Por qué mi competidor aparece primero si yo tengo mejores reseñas?",
        a: "Casi siempre por distancia. Los resultados locales cambian según desde dónde busca la persona, así que no existe «el primer puesto» en Maps: existe el primer puesto desde cada punto. Comprueba buscando desde zonas distintas antes de concluir que tienes un problema.",
      },
      {
        q: "¿Cuántas reseñas necesito?",
        a: "No hay un número mágico, y la constancia pesa más que el total. Un negocio con reseñas recientes y respondidas transmite actividad; uno con muchas reseñas antiguas y ninguna respuesta, lo contrario. Lo importante es tener una rutina para pedirlas, no una meta.",
      },
      {
        q: "¿Puedo poner palabras clave en el nombre de mi negocio?",
        a: "No conviene. El nombre del perfil tiene que ser el nombre real con el que operas; añadirle palabras clave va contra las normas de Google y puede terminar en la suspensión del perfil. Las palabras clave van en la categoría, los servicios y la descripción.",
      },
      {
        q: "¿Sirve de algo si no tengo local físico?",
        a: "Sí, pero con otra configuración: existen los perfiles de área de servicio, para negocios que atienden a domicilio sin que el cliente vaya a una dirección. Se declara la zona que cubres y la dirección no se muestra públicamente.",
      },
    ],
    cierre: "En Suggestion trabajamos el perfil de empresa junto con la web, porque el posicionamiento local se gana en los dos a la vez. Los planes de SEO cuestan S/1,200, S/2,500 y S/5,000 al mes más IGV. Para empezar sin costo, la auditoría gratis en 48 horas revisa lo público de tu negocio —web, redes y anuncios visibles— y te entrega 3 mejoras.",
    moneyPage: { label: "Ver planes y precios de SEO", href: "/servicios/seo" },
    relacionados: ["ficha-de-empresa-en-google-crear-y-verificar", "posicionamiento-web-como-aparecer-en-google", "como-crear-una-pagina-web"],
  },
  {
    slug: "ficha-de-empresa-en-google-crear-y-verificar",
    categoria: "conversion",
    title: "Ficha de Empresa en Google: Crear y Verificar | Suggestion",
    description:
      "Cómo crear el perfil de empresa en Google, los cinco métodos de verificación y qué hacer si alguien ya reclamó tu negocio o si te suspenden la ficha.",
    h1: "Ficha de empresa en Google: cómo crearla y verificarla",
    excerpt:
      "Sin verificar, la ficha no aparece en el mapa y los cambios que hagas pueden no publicarse nunca.",
    enCorto: [
      "La ficha de empresa en Google es gratis y es la que te pone en el mapa. Hay que verificarla para que aparezca.",
      "Busca primero si tu negocio ya existe: Google crea fichas solo, a partir de información pública. Si existe, se reclama; si no, se crea.",
      "Google decide qué métodos de verificación te ofrece, como teléfono, correo, video o postal. Ya verificada, completa primero la categoría principal y el nombre, la dirección y el teléfono escritos igual que en tu web.",
    ],
    imagen: { src: "/assets/blog/hero-ficha-de-empresa-en-google-crear-y-verificar.webp", alt: "Ficha de empresa verificada de un negocio de ejemplo y los métodos de verificación de Google con su tiempo", w: 1200, h: 750 },
    date: "2026-10-06",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué es y por qué no es opcional",
        parrafo:
          "El perfil de empresa en Google —lo que mucha gente sigue llamando Google My Business— es la ficha que aparece destacada cuando alguien busca tu negocio y la que te pone en el mapa. Para un negocio con local, suele traer más contactos que la propia web, porque llega a la persona en el momento exacto en que está decidiendo a dónde ir.",
        bullets: [
          { titulo: "Es gratis", texto: "crear y mantener el perfil no cuesta nada. Si alguien te cobra por «aparecer en Google Maps», te está cobrando por el trabajo, no por el espacio." },
          { titulo: "Ya puede existir sin que lo hayas creado tú", texto: "Google genera fichas automáticamente a partir de información pública. Es habitual descubrir que tu negocio ya está ahí, con datos incompletos o equivocados." },
          { titulo: "Cualquiera puede sugerir cambios", texto: "incluidos tus competidores y clientes. Un perfil que nadie administra es un perfil que alguien más puede editar." },
          { titulo: "Hay que verificarla", texto: "sin verificación, la ficha no aparece en el mapa." },
        ],
      },
      {
        h2: "Los cinco métodos de verificación",
        parrafo:
          "Google decide automáticamente qué métodos te ofrece según el tipo de negocio, la información pública disponible, la región y el horario. No se pueden elegir: te aparecen los que te aparecen.",
        tabla: {
          cabeceras: ["Método", "Cómo funciona", "Cuánto tarda"],
          filas: [
            ["Teléfono o SMS", "Recibes un código en el número del negocio", "Minutos"],
            ["Correo electrónico", "Código a un correo corporativo ligado a tu web", "Minutos"],
            ["Grabación de video", "Grabas un recorrido con calle, letrero e interior", "Hasta 5 días hábiles de revisión"],
            ["Videollamada", "Un agente te pide mostrar fachada, letreros y zonas internas", "En tu horario comercial"],
            ["Correo postal", "Google envía una postal con el código a la dirección", "La mayoría llega en un máximo de 14 días"],
          ],
          nota: "Si te ofrecen videollamada, suele ser la vía más rápida y la que menos se atasca. Un sistema de respuesta automática en el teléfono impide recibir el código por voz: ten a alguien que conteste.",
        },
        nota: {
          tipo: "aviso",
          titulo: "Prepara la grabación antes de empezar",
          texto: "Para el video necesitas mostrar la calle con algo que identifique la ubicación, el letrero del negocio y el interior con el equipo de trabajo, todo en una sola toma continua. Si lo cortas o te falta el letrero, suelen rechazarlo y hay que repetir.",
        },
      },
      {
        h2: "Qué completar, en orden de impacto",
        parrafo:
          "Una vez verificado, no todos los campos valen lo mismo. Este es el orden en que conviene llenarlos si vas a hacerlo en una sola sesión.",
        pasos: [
          { titulo: "Categoría principal", texto: "el campo que más decide en qué búsquedas apareces. Elige la que describe exactamente lo que haces." },
          { titulo: "Nombre, dirección y teléfono", texto: "escritos exactamente igual que en tu web y en cualquier directorio donde figures. Las variaciones dividen tu señal." },
          { titulo: "Horario, incluidos los feriados", texto: "y actualízalo. Un cliente que llega y encuentra cerrado deja una reseña de una estrella." },
          { titulo: "Servicios y productos", texto: "listados uno por uno, con su descripción. Cada uno abre una puerta de entrada distinta." },
          { titulo: "Fotos reales y recientes", texto: "fachada, interior, equipo y trabajos terminados. Las de banco de imágenes se notan y restan." },
        ],
      },
      {
        h2: "Los cuatro problemas más comunes",
        parrafo:
          "Casi todo lo que sale mal con un perfil cae en uno de estos cuatro casos, y los cuatro tienen solución aunque ninguna sea inmediata.",
        bullets: [
          { titulo: "Alguien más reclamó tu negocio", texto: "pasa cuando una agencia anterior o un exempleado verificó el perfil con su correo. Google tiene un proceso para solicitar el acceso: se pide desde el propio perfil y el administrador actual tiene un plazo para responder. Si no responde, puedes quedarte con el control." },
          { titulo: "Te suspendieron el perfil", texto: "suele deberse a palabras clave en el nombre, una dirección donde no se atiende al público o cambios bruscos de datos. Se corrige lo que lo causó y se solicita el restablecimiento; conviene no hacer más ediciones mientras se revisa." },
          { titulo: "Hay fichas duplicadas", texto: "dos perfiles del mismo negocio compiten entre sí y reparten las reseñas. Se reportan para que se fusionen." },
          { titulo: "Los datos cambian solos", texto: "Google aplica sugerencias de usuarios. Si cambiaste de teléfono o de horario, revisa el perfil unas semanas después para confirmar que sigue como lo dejaste." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Cómo creo la ficha de mi negocio en Google?",
        a: "Desde el perfil de empresa de Google, buscando primero si tu negocio ya existe: es muy común que Google haya creado la ficha automáticamente. Si existe, se reclama; si no, se crea. En los dos casos el siguiente paso es la verificación, sin la cual el perfil no compite.",
      },
      {
        q: "¿Cuánto tarda la verificación?",
        a: "Depende del método que Google te ofrezca. Por teléfono, SMS o correo electrónico es cuestión de minutos; la grabación de video se revisa en hasta cinco días hábiles; la postal es la más lenta, y la mayoría de códigos llega en un plazo de hasta catorce días.",
      },
      {
        q: "¿Puedo elegir cómo verificar mi negocio?",
        a: "No. Google determina automáticamente qué métodos están disponibles según el tipo de empresa, la información pública, la región y el horario de atención. Te aparecen los que te aparecen, y no se pueden cambiar.",
      },
      {
        q: "¿Qué hago si alguien más administra mi perfil?",
        a: "Se solicita el acceso desde el propio perfil. Google avisa al administrador actual, que tiene un plazo para responder; si no responde, puedes obtener el control. Es la situación típica cuando una agencia anterior verificó la ficha con su correo, y es el motivo por el que conviene que el perfil esté siempre a nombre del negocio.",
      },
      {
        q: "¿Cuesta algo tener la ficha?",
        a: "No. El perfil es gratuito y también lo es mantenerlo. Lo que sí tiene costo es el trabajo de configurarlo bien, conseguir reseñas de forma constante y mantenerlo actualizado, que es donde está la diferencia entre tener ficha y aparecer en el mapa.",
      },
    ],
    cierre: "En Suggestion configuramos y verificamos el perfil de empresa, y lo dejamos a nombre de tu negocio, nunca a nombre nuestro. Los planes de SEO cuestan S/1,200, S/2,500 y S/5,000 al mes más IGV.",
    moneyPage: { label: "Ver planes y precios de SEO", href: "/servicios/seo" },
    relacionados: ["como-aparecer-primero-en-google-maps", "posicionamiento-web-como-aparecer-en-google", "como-crear-una-pagina-web"],
  },
  {
    slug: "que-es-un-embudo-de-ventas",
    categoria: "conversion",
    title: "Qué Es un Embudo de Ventas (Funnel): Etapas y Ejemplo",
    description:
      "Qué es un embudo de ventas o funnel, sus etapas, en qué se diferencia del embudo de marketing y del de conversión, y cómo armar el tuyo paso a paso.",
    h1: "Qué es un embudo de ventas y cómo armar el tuyo",
    excerpt:
      "Un embudo de ventas cuenta cuántas personas pasan de cada etapa a la siguiente, desde que te descubren hasta que te compran. Bien armado, muestra en qué escalón se te cae la gente, que casi nunca es donde crees.",
    // 10-dic-2026: lleva a CierraLead (caja a media lectura, «En corto» y cierre).
    cierralead: {
      texto:
        "El embudo suele romperse en el primer paso: el lead que nadie llamó a tiempo. CierraLead le avisa al asesor en segundos cuando entra un lead de Meta o TikTok y le muestra al gerente cuántos se atendieron a tiempo.",
    },
    imagen: { src: "/assets/blog/hero-que-es-un-embudo-de-ventas.webp", alt: "Embudo de ventas con cinco etapas: leads, contactados, interesados, cita o visita y venta", w: 1200, h: 750 },
    date: "2026-10-06",
    enCorto: [
      "Un embudo de ventas, o funnel de ventas, es el recorrido de una persona desde que descubre tu negocio hasta que te compra, dividido en etapas que puedes contar.",
      "En cada etapa quedan menos personas. Lo que importa es el porcentaje que pasa de un escalón al siguiente, porque ahí se ve dónde se pierde la gente.",
      "El modelo clásico tiene tres partes: atraer, interesar y cerrar. Para medir, conviene usar las etapas de tu propia venta, con un número para cada una.",
    ],
    // 13-dic-2026: reescrito para «qué es un embudo», «embudo de ventas»,
    // «funnel de ventas» y «embudo de conversión» (Search Console y Planificador).
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué es un embudo de ventas y para qué sirve",
        parrafo:
          "Un embudo de ventas, también llamado funnel de ventas, es el recorrido que hace una persona desde que descubre que existes hasta que te compra, dividido en etapas que puedes contar. Se llama embudo porque en cada paso quedan menos personas, y eso es normal. Sirve para saber en cuál de los pasos se va la gente: sin ese dato se invierte a ciegas en el escalón equivocado.",
        bullets: [
          { titulo: "Es un conteo", texto: "cada etapa tiene su número de personas, del mismo período." },
          { titulo: "Se lee de arriba hacia abajo", texto: "la métrica que importa es qué porcentaje pasa de cada escalón al siguiente." },
          { titulo: "Sirve para decidir dónde gastar", texto: "si la caída está en la respuesta a los mensajes, invertir más en publicidad solo compra más gente a la que no vas a contestar." },
        ],
      },
      {
        h2: "Ejemplo de embudo de ventas, con sus caídas",
        parrafo:
          "Este ejemplo usa números inventados, con la forma que suelen tener los embudos reales. La tasa de cada escalón se calcula dividiendo las personas que llegaron a esa etapa entre las de la etapa anterior: 260 ÷ 400 = 65 %. Lo que hay que buscar es el escalón que más se encoge y, entre los que se encogen, el que sale más barato arreglar.",
        tabla: {
          cabeceras: ["Etapa", "Personas", "Llegó desde la etapa anterior"],
          filas: [
            ["Vieron el anuncio", "20,000", "—"],
            ["Escribieron o dejaron su dato", "400", "2 %"],
            ["Recibieron respuesta efectiva", "260", "65 %"],
            ["Mostraron interés real", "90", "35 %"],
            ["Agendaron una cita", "35", "39 %"],
            ["Compraron", "12", "34 %"],
          ],
          nota: "Cifras de ejemplo. Los escalones que más se encogen son el paso a interés real (35 %) y la compra (34 %), pero el más barato de arreglar es el segundo: de 400 personas que escribieron, 140 no recibieron una respuesta efectiva, y eso se corrige contestando a tiempo. Recuperar la mitad de ellas suma unas 3 ventas con la misma inversión; conseguir esas 3 ventas comprando más publicidad exigiría subir el presupuesto en alrededor de un 25 %.",
        },
      },
      {
        h2: "Las etapas de un embudo de ventas",
        parrafo:
          "El modelo clásico divide el embudo en tres partes, que en marketing se conocen por sus siglas en inglés: TOFU, MOFU y BOFU (parte alta, media y baja del embudo).",
        sub: [
          { h3: "Parte alta (TOFU): atraer", texto: "la persona descubre que existes: ve un anuncio, encuentra un artículo, pasa frente a tu local. Aquí se miden alcance y visitas, y todavía no hay nadie identificado." },
          { h3: "Parte media (MOFU): interesar", texto: "la persona compara y pregunta: escribe por WhatsApp, deja su dato en un formulario, pide precios. Desde aquí ya es un lead, alguien con nombre y teléfono." },
          { h3: "Parte baja (BOFU): cerrar", texto: "la persona está por decidir: agenda una cita, visita el proyecto o el local, recibe la cotización, negocia y compra." },
          { h3: "Después de la venta: fidelizar", texto: "muchos modelos suman una etapa final para que el cliente vuelva a comprar o te recomiende. En compras únicas, como un lote o un auto, lo que se busca es la recomendación." },
        ],
        nota: {
          tipo: "info",
          titulo: "Para medir, usa las etapas de tu negocio",
          texto: "El modelo clásico sirve para entender la idea. Para contar, hacen falta las etapas que ocurren en tu venta, con el nombre que usa tu equipo: una inmobiliaria cuenta leads, contactados, visitas al proyecto, separaciones y ventas; un consultorio cuenta mensajes, citas agendadas, pacientes que asistieron y tratamientos.",
        },
        enlaces: [{ label: "Qué es un lead y cómo se mide", href: "/blog/conversion/que-es-un-lead" }],
      },
      {
        h2: "Embudo de ventas, de marketing y de conversión: en qué se diferencian",
        parrafo: "Son nombres que se cruzan mucho. Esta es la forma más común de usarlos:",
        tabla: {
          cabeceras: ["Término", "Qué abarca"],
          filas: [
            ["Embudo de marketing", "La parte alta: desde que alguien te descubre hasta que deja su dato. Lo trabaja el área de marketing."],
            ["Embudo de ventas", "El recorrido completo hasta la compra o, en algunas empresas, solo el tramo que atiende el equipo comercial."],
            ["Embudo o funnel de conversión", "Los pasos para completar una acción concreta en la web o la app, como comprar en una tienda virtual o llenar un formulario."],
            ["Pipeline de ventas", "Las oportunidades concretas que hay hoy en cada etapa, con su responsable y su próxima acción."],
          ],
          nota: "Separar marketing y ventas ayuda a repartir responsabilidades, pero conviene mirar el embudo completo: si cada área mira solo su mitad, nadie ve dónde se corta la cadena.",
        },
        enlaces: [{ label: "Pipeline de ventas: qué es, etapas y ejemplos por rubro", href: "/blog/conversion/pipeline-de-ventas" }],
      },
      {
        h2: "Cómo armar el tuyo en una tarde",
        parrafo:
          "Para empezar no hace falta software. Hace falta decidir las etapas y conseguir un número para cada una, aunque el primer mes sea aproximado.",
        pasos: [
          { titulo: "Escribe las etapas de tu venta real", texto: "las que ocurren en tu negocio, con el nombre que usa tu equipo. Entre cuatro y seis suelen bastar." },
          { titulo: "Define cuándo alguien pasa de una a otra", texto: "es la parte que más discusiones evita. ¿«Interesado» es que respondió o que preguntó el precio? Que esté escrito." },
          { titulo: "Consigue el número de cada etapa", texto: "del último mes. Si no lo tienes, cuenta a mano una semana: es suficiente para ver la forma." },
          { titulo: "Calcula el paso entre escalones", texto: "en porcentaje. Ahí aparece solo el escalón que está estrangulando todo lo demás." },
          { titulo: "Arregla uno solo", texto: "el peor. Y vuelve a medir el mes siguiente antes de tocar nada más, o no vas a saber qué funcionó." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "El escalón que casi siempre es el culpable",
          texto: "En la mayoría de negocios pequeños que hemos medido, la caída más grande está entre el mensaje que entra y la respuesta: gente que escribió y nadie contestó a tiempo. Es el arreglo más barato y el que más rápido se nota.",
        },
        enlaces: [{ label: "Gestión de leads: cómo organizarla paso a paso", href: "/blog/conversion/gestion-de-leads" }],
      },
      {
        h2: "Los errores que lo vuelven inútil",
        parrafo:
          "Un embudo mal armado es peor que no tenerlo, porque te hace tomar decisiones con confianza sobre datos que no significan lo que crees.",
        bullets: [
          { titulo: "Contar impresiones como primera etapa", texto: "las impresiones no son personas: la misma persona puede ver el anuncio quince veces. Empieza a contar desde donde hay alguien identificable." },
          { titulo: "Mezclar períodos", texto: "si cuentas las ventas de este mes contra los contactos de este mes, estás comparando gente distinta. En ventas que tardan semanas, hay que seguir a la misma cohorte." },
          { titulo: "No registrar de dónde vino cada quien", texto: "sin el origen anotado al entrar, en tres meses no vas a poder decir qué campaña trajo qué venta." },
          { titulo: "Medir solo lo que sale bien", texto: "el valor del embudo está en las caídas. Un reporte con solo el total de ventas no muestra dónde se pierde gente." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué es un embudo de ventas?",
        a: "Es el recorrido que hace una persona desde que te descubre hasta que te compra, dividido en etapas que puedes contar. Sirve para ver en qué escalón estás perdiendo gente y arreglar ese en lugar de gastar más arriba.",
      },
      {
        q: "¿Qué es un funnel de ventas?",
        a: "Es el mismo embudo de ventas con su nombre en inglés: funnel significa embudo. Se usa más en agencias y cursos de marketing digital.",
      },
      {
        q: "¿Cuáles son las etapas de un embudo de ventas?",
        a: "El modelo clásico tiene tres: atraer (parte alta), interesar (parte media) y cerrar (parte baja), y muchos suman una cuarta para fidelizar. Para medir conviene usar las etapas reales de tu venta, por ejemplo: lead, contactado, cita, propuesta y venta.",
      },
      {
        q: "¿Cuántas etapas debe tener?",
        a: "Entre cuatro y seis suele ser suficiente para un negocio pequeño o mediano. Más etapas no dan más precisión: dan más campos que nadie llena. Lo importante es que esté escrito cuándo alguien pasa de una a la siguiente.",
      },
      {
        q: "¿Necesito un software para tener un embudo?",
        a: "Para empezar, no. Una hoja de cálculo con las etapas y un conteo semanal te muestra la forma del embudo y dónde está la caída. El software se vuelve necesario cuando el volumen hace imposible contar a mano o cuando varias personas trabajan sobre los mismos contactos.",
      },
      {
        q: "¿Qué porcentaje de conversión es bueno?",
        a: "Depende tanto del rubro y del ticket que compararte con un promedio ajeno sirve de poco. El punto de referencia útil es tu propio mes anterior: si el paso entre dos etapas mejora, lo que hiciste funcionó.",
      },
    ],
    cierre: "En Suggestion montamos el embudo con las etapas de tu operación y dejamos el seguimiento automatizado, para que la caída se vea sola. La implementación de CRM y automatización cuesta S/1,800, S/3,500 o S/6,500, pago único más IGV.",
    moneyPage: { label: "Ver planes y precios de CRM y automatización", href: "/servicios/crm-automatizacion" },
    relacionados: ["pipeline-de-ventas", "gestion-de-leads", "que-es-un-lead"],
  },
  {
    slug: "que-es-un-crm",
    categoria: "ia-automatizacion",
    title: "Qué es un CRM: Para Qué Sirve, Tipos y Ejemplos | Suggestion",
    description:
      "Qué es un CRM y para qué sirve en ventas y marketing: cómo funciona, tipos, ejemplos conocidos y cuándo deja de alcanzar el Excel en tu negocio.",
    h1: "Qué es un CRM, para qué sirve y cuándo lo necesitas",
    excerpt:
      "Un CRM guarda la historia de cada cliente potencial: de dónde vino, qué se le dijo y qué toca hacer después. Aquí va cómo funciona, qué tipos hay, ejemplos conocidos y cómo saber si tu negocio ya lo necesita.",
    enCorto: [
      "Un CRM (Customer Relationship Management, «gestión de la relación con el cliente») es el sistema donde queda escrito quién te contactó, de dónde vino, qué se habló y en qué etapa está la venta.",
      "Sirve para que ningún contacto se pierda por olvido, para que cada uno tenga un responsable y una próxima acción, y para saber qué campaña trajo cada venta.",
      "Una hoja de cálculo alcanza mientras una sola persona lleve el seguimiento. El CRM hace falta cuando varias personas atienden los mismos contactos, se pierden seguimientos o nadie sabe de dónde vino un cliente.",
    ],
    // 10-dic-2026: lleva a CierraLead (caja a media lectura, «En corto» y cierre).
    cierralead: {
      texto:
        "Si tu equipo recibe leads de formularios de Meta o TikTok, CierraLead, el CRM que hicimos en Suggestion, los hace sonar en el celular del asesor en segundos y alerta al supervisor si en 15 minutos nadie los contactó.",
    },
    imagen: { src: "/assets/blog/hero-que-es-un-crm.webp", alt: "Ficha de cliente en un CRM con origen, responsable, etapa, próxima acción e historial de contactos, junto a las etapas de la venta", w: 1200, h: 750 },
    date: "2026-10-06",
    // 13-dic-2026: reescrito para «crm», «qué es un crm», «sistema crm» y
    // «gestión de crm» (Search Console: «crm» en posición 52).
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué es un CRM",
        parrafo:
          "Un CRM es el sistema donde queda escrito quién te contactó, cuándo, de dónde vino, qué se habló con esa persona y en qué etapa está hoy. La sigla viene del inglés Customer Relationship Management, «gestión de la relación con el cliente», y también se le dice sistema CRM o software CRM. En la práctica funciona como la memoria del área comercial: lo que antes estaba en la cabeza o en el celular de cada vendedor queda en un solo lugar, a nombre de la empresa.",
        bullets: [
          { titulo: "CRM y agenda de contactos", texto: "la agenda guarda nombres y teléfonos. El CRM guarda además el estado de cada conversación y qué toca hacer después." },
          { titulo: "CRM y software de facturación", texto: "se confunden a menudo. El CRM trabaja las oportunidades antes de la venta; la facturación, los documentos después." },
        ],
      },
      {
        h2: "Cómo funciona un CRM, paso a paso",
        parrafo:
          "Cambie la marca o el rubro, todos los CRM siguen el mismo recorrido. Así avanza un contacto desde que llega hasta que compra o se descarta:",
        pasos: [
          { titulo: "Entra el contacto", texto: "desde un formulario de Facebook o TikTok, un mensaje de WhatsApp, una llamada o la web. Se registra con su origen y su fecha, de preferencia sin que nadie los escriba a mano." },
          { titulo: "Se asigna a un responsable", texto: "una persona con nombre, por turnos o por zona. Desde ese momento hay alguien a quien preguntarle qué pasó con ese cliente." },
          { titulo: "Se le contacta y se anota", texto: "cada llamada, mensaje o visita queda en la ficha, con lo que se habló. Así cualquiera del equipo puede retomar la conversación." },
          { titulo: "Avanza por etapas", texto: "nuevo, contactado, interesado, cita, propuesta, venta. El tablero con esas columnas se llama pipeline de ventas." },
          { titulo: "Se programa la próxima acción", texto: "con fecha. El CRM la recuerda y avisa si se venció, y ahí se recuperan las ventas que se perdían por olvido." },
          { titulo: "Se mide", texto: "cuántos contactos entran por canal, cuántos se atienden a tiempo, cuántos llegan a cita y cuántos compran. Con eso se decide dónde poner el presupuesto." },
        ],
        enlaces: [
          { label: "Pipeline de ventas: qué es, etapas y ejemplos", href: "/blog/conversion/pipeline-de-ventas" },
          { label: "Gestión de leads: cómo organizarla paso a paso", href: "/blog/conversion/gestion-de-leads" },
        ],
      },
      {
        h2: "Para qué sirve un CRM en ventas y marketing",
        parrafo: "La misma ficha responde preguntas distintas según quién la mire.",
        bullets: [
          { titulo: "Para el vendedor", texto: "a quién le toca llamar hoy, qué le dijo la última vez y qué le prometió." },
          { titulo: "Para marketing", texto: "qué campaña, anuncio o canal trajo a cada cliente, y cuál trae contactos que de verdad compran." },
          { titulo: "Para el gerente", texto: "cuántos contactos atendió cada asesor, en cuánto tiempo y cuántos convirtió en venta." },
          { titulo: "Para la empresa", texto: "la continuidad: si un vendedor se va, sus clientes y todo lo que sabía de ellos se quedan en el sistema." },
        ],
      },
      {
        h2: "Tipos de CRM",
        parrafo:
          "La clasificación clásica distingue tres tipos según para qué se usa la información. Casi todos los programas actuales mezclan los tres, y en una empresa pequeña el que rinde primero es el operativo.",
        sub: [
          { h3: "CRM operativo", texto: "ordena el día a día comercial: registrar contactos, asignarlos, programar seguimientos y mover cada oportunidad por etapas. Es lo que la mayoría tiene en mente cuando dice «CRM»." },
          { h3: "CRM analítico", texto: "cruza los datos para responder qué canal trae mejores clientes, en qué etapa se pierden y cuánto tarda una venta en cerrarse. Depende de que el operativo esté bien llenado." },
          { h3: "CRM colaborativo", texto: "comparte la historia del cliente entre áreas: ventas, atención al cliente, cobranza. Sirve cuando un mismo cliente habla con varias personas de la empresa." },
          { h3: "CRM por canal o por rubro", texto: "además de los tres clásicos, hay CRM pensados para un canal, como los que trabajan dentro de WhatsApp, y otros para un rubro, como el inmobiliario o el automotriz, que traen sus etapas y reportes ya armados." },
        ],
        enlaces: [
          { label: "CRM para WhatsApp: qué debe tener y cómo elegirlo", href: "/blog/ia-automatizacion/crm-para-whatsapp" },
          { label: "CRM inmobiliario: qué debe tener", href: "/blog/inmobiliario/crm-inmobiliario" },
        ],
      },
      {
        h2: "Ejemplos de CRM conocidos",
        parrafo:
          "Estos son algunos de los más usados. Ninguno es el mejor para todos: conviene elegir por cómo te llegan los clientes y por lo que se te cae hoy.",
        tabla: {
          cabeceras: ["CRM", "Enfoque", "Encaja si…"],
          filas: [
            ["Salesforce", "CRM muy configurable para empresas grandes", "tienes varios equipos comerciales y presupuesto para implementarlo con especialistas"],
            ["HubSpot", "CRM con herramientas de marketing", "quieres CRM, correos y páginas de captura juntos; tiene un plan gratuito para empezar"],
            ["Zoho CRM", "CRM general muy configurable", "necesitas adaptar campos, procesos y reportes a tu operación"],
            ["Pipedrive", "Pipeline de ventas visual", "tu equipo trabaja oportunidades de venta consultiva, una por una"],
            ["Kommo", "CRM centrado en los chats de WhatsApp, Instagram y Facebook", "casi todas tus ventas se conversan por mensajes"],
            ["CierraLead (de Suggestion)", "Leads de formularios de Meta y TikTok, con aviso al celular del asesor", "pautas con formularios y tus asesores están en campo, como en una inmobiliaria o un concesionario"],
          ],
          nota: "CierraLead es el CRM que desarrollamos en Suggestion. Está en la lista porque resuelve un caso puntual: los leads de formularios que se enfrían si nadie los llama a tiempo.",
        },
        enlaces: [{ label: "Kommo CRM: precios en Perú y alternativas", href: "/blog/ia-automatizacion/kommo-crm-precios" }],
      },
      {
        h2: "Cuándo deja de alcanzar el Excel",
        parrafo:
          "Una hoja de cálculo bien llevada funciona como CRM durante más tiempo del que se cree. Estas son las señales de que ya se quedó corta:",
        tabla: {
          cabeceras: ["Señal", "Qué está pasando"],
          filas: [
            ["Dos personas editan y se pisan los cambios", "Necesitas registros con dueño, no celdas compartidas"],
            ["Se pierden seguimientos por olvido", "Necesitas recordatorios automáticos, no disciplina heroica"],
            ["Nadie sabe de dónde vino un cliente", "Necesitas que el origen se escriba solo al entrar el contacto"],
            ["El reporte mensual se arma a mano y tarda un día", "Necesitas que los datos ya estén estructurados"],
            ["Los mensajes de WhatsApp viven en el celular de alguien", "Necesitas que la conversación sea de la empresa, no de la persona"],
          ],
          nota: "Si ninguna de estas te pasa todavía, un CRM te va a dar más trabajo administrativo antes que más ventas. Conviene que llegue cuando el problema ya existe.",
        },
        enlaces: [{ label: "Seguimiento de clientes: la planilla en Excel, paso a paso", href: "/blog/conversion/seguimiento-de-clientes" }],
      },
      {
        h2: "Los cuatro campos que deciden si va a servir",
        parrafo:
          "La gestión de un CRM falla casi siempre por la misma razón: se configuraron treinta campos y el equipo no llena ninguno. Estos cuatro, bien puestos y obligatorios, valen más que el resto juntos.",
        pasos: [
          { titulo: "Origen", texto: "de dónde vino la persona, escrito al crear el registro y no después. Sin este campo no hay forma de saber qué campaña funcionó." },
          { titulo: "Fecha de entrada", texto: "porque una venta que cierra hoy con un contacto de hace dos meses no la pagó la campaña de este mes. Sin la fecha, los números se inflan solos." },
          { titulo: "Etapa", texto: "con una lista corta y cerrada. Si cada vendedor escribe la etapa a su manera, no se puede medir el embudo." },
          { titulo: "Responsable", texto: "una persona con nombre. Un contacto sin dueño es un contacto que nadie va a llamar." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "La regla que salva implementaciones",
          texto: "Cuatro campos obligatorios y bien llenados valen más que treinta opcionales a medias. Si registrar un contacto toma más de treinta segundos, el equipo deja de hacerlo y los reportes salen con huecos que nadie ve.",
        },
      },
      {
        h2: "Qué mirar al elegir uno",
        parrafo:
          "Todos los CRM del mercado hacen lo básico, así que comparar listas de funciones ayuda poco. Lo que decide es si tu equipo lo va a usar.",
        bullets: [
          { titulo: "Que se conecte con WhatsApp", texto: "en Perú la mayoría de conversaciones comerciales pasa por ahí. Un CRM al que hay que copiar los mensajes a mano no se va a usar." },
          { titulo: "Que funcione bien en celular", texto: "si tu equipo vende en calle o en sala, la app importa más que el panel de escritorio." },
          { titulo: "Que puedas sacar tus datos", texto: "pregunta cómo se exporta todo antes de entrar. Es la pregunta que nadie hace y la que duele cuando quieres cambiar." },
          { titulo: "Que empiece simple", texto: "es preferible arrancar con lo mínimo y crecer, que configurar un sistema completo que el equipo abandona la segunda semana." },
        ],
        enlaces: [{ label: "CRM para WhatsApp: qué debe tener y cómo elegirlo", href: "/blog/ia-automatizacion/crm-para-whatsapp" }, { label: "CRM y automatización con Suggestion, para equipos de venta de cualquier rubro", href: "/servicios/crm-automatizacion" }, { label: "CRM para inmobiliarias", href: "/servicios/crm-para-inmobiliarias" }, { label: "CRM para concesionarios", href: "/servicios/crm-para-concesionarios" }],
      },
    ],
    faq: [
      {
        q: "¿Qué es un CRM y para qué sirve?",
        a: "Es el sistema donde queda registrado quién te contactó, de dónde vino, qué se conversó y en qué etapa está. Sirve para que ningún contacto se pierda por olvido, para saber qué campaña trajo qué venta y para que la información del área comercial sea de la empresa y no de la memoria de cada vendedor.",
      },
      {
        q: "¿Qué significa CRM?",
        a: "Son las siglas de Customer Relationship Management: gestión de la relación con los clientes. «Sistema CRM», «software CRM» y «plataforma CRM» se usan como sinónimos para el programa donde se lleva esa gestión.",
      },
      {
        q: "¿Cuál es la diferencia entre un CRM y un ERP?",
        a: "El CRM gestiona lo que pasa antes de la venta: contactos, oportunidades y seguimiento. El ERP gestiona la operación interna: inventario, compras, producción, contabilidad. Son sistemas distintos con públicos distintos, aunque muchas empresas terminan conectándolos.",
      },
      {
        q: "¿Necesito un CRM si tengo un negocio pequeño?",
        a: "No necesariamente. Mientras una persona pueda llevar el seguimiento sin perder nada, una hoja de cálculo ordenada funciona. El CRM se vuelve necesario cuando hay varias personas trabajando los mismos contactos, cuando se pierden seguimientos por olvido o cuando no puedes decir de dónde vino cada cliente.",
      },
      {
        q: "¿Hay CRM gratis?",
        a: "Sí. HubSpot tiene un plan gratuito y otros, como Zoho CRM, ofrecen versiones gratis con funciones básicas y pocos usuarios. Sirven para empezar; los límites aparecen al sumar usuarios, automatizaciones o la conexión con WhatsApp.",
      },
      {
        q: "¿Cuánto cuesta un CRM?",
        a: "Los planes pagados se cobran casi siempre por usuario al mes. Kommo, por ejemplo, cuesta entre 20 y 45 dólares por usuario al mes en Latinoamérica, con pago semestral. El software rara vez es el gasto más grande: lo que más cuesta es configurarlo bien y lograr que el equipo lo use todos los días.",
      },
      {
        q: "¿Un CRM sirve para WhatsApp?",
        a: "Sí, si se conecta por la API oficial de WhatsApp Business: los mensajes entran al CRM, quedan en la ficha del cliente y cualquier asesor puede continuar la conversación. Sin esa conexión, los chats se quedan en el celular de cada vendedor.",
      },
      {
        q: "¿Cuánto tarda en implementarse?",
        a: "Una configuración básica con los campos esenciales y un pipeline simple puede estar lista en semanas. Lo que toma meses es acordar las etapas, decidir qué se registra y conseguir que el equipo lo haga todos los días.",
      },
    ],
    cierre: "En Suggestion implementamos el CRM con los campos mínimos que el equipo sí llena, y conectado a WhatsApp y a tus formularios. La implementación de CRM y automatización cuesta S/1,800, S/3,500 o S/6,500, pago único más IGV.",
    moneyPage: { label: "Ver planes y precios de CRM y automatización", href: "/servicios/crm-automatizacion" },
    relacionados: ["crm-para-whatsapp", "gestion-de-leads", "kommo-crm-precios"],
  },
  {
    slug: "que-es-el-remarketing",
    categoria: "performance",
    title: "Qué es el Remarketing y Cómo Usarlo Bien | Suggestion",
    description:
      "Qué es el remarketing, cómo se arma una audiencia, por qué suele ser lo más rentable de una cuenta y los errores que lo convierten en acoso publicitario.",
    h1: "Qué es el remarketing y cómo usarlo sin cansar a nadie",
    excerpt:
      "Es, casi siempre, lo más rentable de una cuenta publicitaria: le hablas a gente que ya te conoce. Y es también lo que más rápido se arruina, porque la línea entre recordar y perseguir es más fina de lo que parece.",
    enCorto: [
      "El remarketing muestra anuncios a quien ya tuvo contacto contigo: visitó tu web, vio un video, te escribió o ya es cliente. Por eso suele tener el costo por venta más bajo de la cuenta.",
      "No crea demanda ni funciona hacia atrás: solo alcanza a quien llegó después de instalar la medición, así que conviene instalarla desde hoy aunque todavía no pautes.",
      "Para no cansar a nadie, pon tope de frecuencia, fecha de caducidad a la audiencia y un mensaje distinto según lo que hizo cada persona.",
    ],
    imagen: { src: "/assets/blog/hero-que-es-el-remarketing.webp", alt: "Remarketing: cinco audiencias según lo que hizo cada persona y el anuncio que le corresponde a cada una", w: 1200, h: 750 },
    date: "2026-10-06",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué es y por qué rinde tanto",
        parrafo:
          "El remarketing —también llamado retargeting— consiste en mostrar anuncios a personas que ya tuvieron contacto contigo: visitaron tu web, vieron un video, escribieron por mensaje o están en tu lista de clientes. Aquí pagas por volver a aparecer frente a alguien que ya sabe quién eres.",
        bullets: [
          { titulo: "El público es pequeño y caliente", texto: "son menos personas, pero cada una vale mucho más. Por eso el costo por venta suele ser el más bajo de la cuenta." },
          { titulo: "Resuelve el problema real de la mayoría de webs", texto: "casi nadie compra en la primera visita. El remarketing existe para las otras visitas." },
          { titulo: "No crea demanda", texto: "y esto es importante: solo trabaja con la gente que ya atrajiste. Si nadie llega a tu web, no hay a quién recordarle nada." },
          { titulo: "Se nota rápido", texto: "al ser un público reducido y con intención, los resultados aparecen antes que en campañas de captación." },
        ],
      },
      {
        h2: "Con qué se arma una audiencia",
        parrafo:
          "Una audiencia de remarketing se construye con una señal: algo que la persona hizo. Cuanto más cerca de la compra esté esa señal, más valiosa es la audiencia y más concreto debe ser el mensaje.",
        tabla: {
          cabeceras: ["Audiencia", "Qué hizo esa persona", "Qué mensaje corresponde"],
          filas: [
            ["Visitó la web", "Entró, sin más", "Recordar quién eres y qué resuelves"],
            ["Vio una página de producto o servicio", "Mostró interés en algo concreto", "Hablar de eso, no del catálogo entero"],
            ["Empezó un formulario y no lo terminó", "Estuvo a un paso", "Quitar la fricción: resolver la duda que lo frenó"],
            ["Vio buena parte de un video", "Te dedicó atención", "Dar el siguiente paso, no repetir el video"],
            ["Ya es cliente", "Te compró", "Venta cruzada o recompra, nunca la oferta de captación"],
          ],
          nota: "El error más común es tratar a las cinco audiencias con el mismo anuncio. Mostrarle la oferta de bienvenida a alguien que ya compró es la forma más rápida de parecer una empresa que no sabe con quién habla.",
        },
      },
      {
        h2: "Lo que hay que tener instalado antes",
        parrafo:
          "El remarketing no funciona retroactivamente: solo puede alcanzar a gente registrada desde que la medición está puesta. Instalarla el día que decides hacer remarketing significa esperar semanas para tener público.",
        bullets: [
          { titulo: "La etiqueta de medición en todo el sitio", texto: "el píxel o equivalente, en todas las páginas, desde hoy aunque todavía no vayas a pautar. Está juntando público mientras tanto." },
          { titulo: "Los eventos importantes marcados", texto: "contacto, formulario enviado, compra. Sin eventos solo puedes segmentar por visita, que es la señal más pobre." },
          { titulo: "El aviso de cookies y la política de privacidad", texto: "no es opcional. En Perú rige la ley de protección de datos personales y el sitio tiene que informar qué se recoge." },
          { titulo: "Tu lista de clientes, si la tienes", texto: "se puede cargar para crear audiencias, y también para excluir. Lo segundo es tan útil como lo primero." },
        ],
      },
      {
        h2: "Los errores que lo convierten en acoso",
        parrafo:
          "Todo el mundo ha tenido la experiencia de ver el mismo anuncio durante tres semanas después de una visita. Eso pasa cuando nadie le pone límites a la campaña.",
        bullets: [
          { titulo: "No poner tope de frecuencia", texto: "si la misma persona ve tu anuncio diez veces al día, no la estás convenciendo: la estás agotando, y además pagas por cada impresión." },
          { titulo: "No poner fecha de caducidad a la audiencia", texto: "alguien que visitó hace seis meses ya no está decidiendo. Ventanas de días o pocas semanas suelen rendir mucho mejor que una de un año." },
          { titulo: "No excluir a quien ya compró", texto: "es el error que más molesta a los clientes y el que más presupuesto desperdicia. Quien compró sale de la campaña de captación el mismo día." },
          { titulo: "Repetir el mismo anuncio", texto: "si la persona no reaccionó al primero, repetirle el mismo anuncio tampoco va a funcionar. Cambia el ángulo, no la frecuencia." },
          { titulo: "Hacer remarketing sin tráfico", texto: "con cien visitas al mes no hay audiencia que armar. Primero hay que llenar la parte de arriba." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Una regla simple de higiene",
          texto: "Antes de lanzar, pregúntate cuántas veces te gustaría ver tu propio anuncio si fueras el cliente. Pon ese tope, excluye a quien ya compró y dale a la audiencia una ventana corta. Con esas tres cosas, el remarketing deja de ser molesto y sigue siendo rentable.",
        },
      },
    ],
    faq: [
      {
        q: "¿Qué es el remarketing?",
        a: "Es mostrar anuncios a personas que ya tuvieron contacto contigo: visitaron tu web, vieron un video, te escribieron o ya son clientes. Como el público ya te conoce, el costo por venta suele ser el más bajo de toda la cuenta publicitaria.",
      },
      {
        q: "¿Cuál es la diferencia entre remarketing y retargeting?",
        a: "En la práctica se usan como sinónimos. Históricamente «remarketing» era el término de Google y «retargeting» el del resto del mercado, y a veces se distingue que remarketing incluye también el correo a clientes. Para decidir una campaña, la distinción no cambia nada.",
      },
      {
        q: "¿Qué necesito para empezar a hacer remarketing?",
        a: "La etiqueta de medición instalada en todo tu sitio, los eventos importantes marcados y suficiente tráfico para formar una audiencia. Conviene instalarla cuanto antes aunque todavía no vayas a pautar, porque solo alcanza a quien pasó después de instalarla: no funciona hacia atrás.",
      },
      {
        q: "¿Es legal perseguir a la gente con anuncios?",
        a: "La publicidad segmentada es legal, pero hay obligaciones: informar en tu sitio qué datos se recogen y para qué, y respetar la ley de protección de datos personales. Lo que sí conviene evitar, más allá de lo legal, es la frecuencia excesiva: molesta al cliente y además te cuesta dinero.",
      },
      {
        q: "¿Por qué sigo viendo anuncios de algo que ya compré?",
        a: "Porque esa cuenta no está excluyendo a sus compradores de la campaña de captación. Es un error de configuración muy común, y en tu propia cuenta se arregla en minutos: se carga la lista de clientes como exclusión y se separa la campaña de recompra.",
      },
    ],
    cierre: "En Suggestion el remarketing se arma por audiencia y con tope de frecuencia, para que recuerde sin perseguir. La gestión de anuncios cuesta S/800, S/1,500 o S/3,000 al mes más IGV, aparte de la inversión en anuncios.",
    moneyPage: { label: "Ver planes y precios de publicidad digital", href: "/servicios/publicidad-digital" },
    relacionados: ["cuanto-invertir-en-ads-peru", "cpl-vs-roas", "que-es-un-lead"],
  },
  {
    slug: "marketing-para-clinicas-dentales",
    categoria: "sectores",
    title: "Marketing para Clínicas Dentales en Perú | Suggestion",
    description:
      "Cómo capta pacientes una clínica dental: qué tratamiento se busca, cómo llega cada paciente y por qué la ficha de Google decide más que la campaña.",
    h1: "Marketing para clínicas dentales: cómo llenar la silla",
    excerpt:
      "En casi ninguna clínica dental el problema es que falten pacientes. Es que llegan, preguntan el precio y desaparecen. Eso no se arregla con más publicidad.",
    enCorto: [
      "El paciente dental busca el tratamiento, no al dentista, y escribe a varios consultorios el mismo día: gana el que responde antes y explica mejor lo que cobra.",
      "Esconder el precio no sube la conversión, la baja. Un precio de referencia o la cuota mensual ayuda, sobre todo en tratamientos de monto alto.",
      "El dinero suele estar en la silla vacía: citas que no se cumplen, presupuestos sin seguimiento y pacientes que no regresan. Un recordatorio la víspera y el mismo día tapa la primera fuga.",
    ],
    imagen: { src: "/assets/blog/hero-marketing-para-clinicas-dentales.webp", alt: "Línea de tiempo de recordatorios y seguimientos de una clínica dental y las tres fugas que dejan la silla vacía", w: 1200, h: 750 },
    date: "2026-10-06",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "El paciente dental no se capta como cualquier otro",
        parrafo:
          "En odontología, la persona casi nunca busca «dentista»: busca el tratamiento que necesita, y llega con un precio en la cabeza antes de escribirte. Eso cambia todo el planteamiento. No estás compitiendo por atención como una marca de consumo: estás compitiendo por confianza contra tres consultorios que ya le dieron un número por WhatsApp. Quien gana no suele ser el más barato, sino el que responde antes y explica mejor en qué se diferencia lo que cobra.",
        bullets: [
          { titulo: "Busca por tratamiento, no por profesional", texto: "«cuánto cuesta una ortodoncia», «implante dental precio», «muela del juicio». La campaña se arma por tratamiento o no aparece en ninguna de esas búsquedas." },
          { titulo: "Compara en paralelo", texto: "escribe a varios el mismo día. El tiempo de respuesta decide quién se queda con el paciente." },
          { titulo: "El precio es la primera pregunta, no la última", texto: "esconderlo no sube la conversión, la baja: el que pregunta y no recibe respuesta se va con el que sí la dio." },
          { titulo: "La decisión es a plazos", texto: "en tratamientos de monto alto, la facilidad de pago decide más que el descuento. Es información que debería estar visible antes de que pregunten." },
        ],
      },
      {
        h2: "Qué tratamiento traer, y cómo llega cada uno",
        parrafo:
          "No todos los tratamientos se captan igual ni valen lo mismo para la clínica. Esta es la lógica para decidir en cuál se invierte primero, porque poner todo el presupuesto en el más buscado suele ser el peor negocio.",
        tabla: {
          cabeceras: ["Tratamiento", "Cómo llega", "Qué lo decide"],
          filas: [
            ["Urgencia y dolor", "Busca ya, por cercanía, y llama", "Que aparezcas en el mapa y que alguien conteste"],
            ["Limpieza y profilaxis", "Volumen alto, ticket bajo", "El precio visible y la facilidad de agendar"],
            ["Ortodoncia", "Investiga semanas y compara", "La cuota mensual, el plazo y ver casos reales"],
            ["Implantes y rehabilitación", "Ticket alto, decisión lenta", "La confianza en el profesional y la explicación del procedimiento"],
            ["Estética dental", "Decisión emocional, muy visual", "Resultados reales, el lugar y la percepción de calidad"],
          ],
          nota: "La estrategia que mejor funciona en clínicas pequeñas es captar por lo que trae volumen —urgencia y limpieza— y convertir dentro de la consulta hacia el tratamiento de mayor valor. Captar directo el implante sale caro y tarda; captar la limpieza y diagnosticar bien, no.",
        },
      },
      {
        h2: "La ficha de Google decide más que la campaña",
        parrafo:
          "Es la parte que más clínicas descuidan y la que más pacientes trae. Cuando alguien tiene dolor o quiere una consulta cerca, no abre Instagram: abre el mapa. Y ahí el orden lo deciden factores que Google documenta —relevancia, distancia y prominencia— y que se trabajan sin pagar un sol de publicidad.",
        bullets: [
          { titulo: "Categoría correcta y servicios listados uno por uno", texto: "si no está «ortodoncista» o «implantes dentales» entre tus servicios, no apareces cuando alguien lo busca." },
          { titulo: "Reseñas pedidas con rutina", texto: "al terminar la consulta, con el enlace directo y de parte de quien atendió. Un paciente contento rara vez reseña solo." },
          { titulo: "Fotos del consultorio real", texto: "la sala, el personal y los equipos. En salud, ver el lugar baja la ansiedad de la primera visita más que cualquier texto." },
          { titulo: "Horario exacto, incluidos feriados", texto: "el paciente con dolor que llega y encuentra cerrado deja una reseña de una estrella que cuesta meses compensar." },
          { titulo: "Responder todas las reseñas", texto: "sobre todo las malas, y sin entrar en detalles clínicos. Lo que el siguiente paciente evalúa es cómo tratas un problema." },
        ],
      },
      {
        h2: "El problema real es la silla vacía",
        parrafo:
          "Lo habitual es pedir más pacientes cuando el dinero está en otro lado: citas que se agendan y no se cumplen, presupuestos entregados que nadie volvió a tocar, pacientes antiguos que no regresan y mensajes que se quedan sin responder. Esas fugas se arreglan sin gastar un sol más en publicidad, y ninguna necesita una campaña.",
        tabla: {
          cabeceras: ["Fuga", "Qué la causa", "Cómo se tapa"],
          filas: [
            ["La cita que no se cumple", "Se agendó hace dos semanas y nadie confirmó", "Recordatorio automático la víspera y el mismo día"],
            ["El presupuesto que no vuelve", "Se entregó y quedó esperando que el paciente llame", "Seguimiento programado a los 3, 10 y 30 días"],
            ["El paciente que no regresa", "Nadie le avisó que tocaba control", "Recordatorio de control a los 6 meses, automático"],
            ["El mensaje sin responder", "Llegó fuera de horario y se perdió en la bandeja", "Respuesta automática fuera de hora y revisión al abrir"],
          ],
          nota: "Es la cuenta que conviene hacer antes de aumentar el presupuesto: si de cada diez citas agendadas se presentan seis, llenar la agenda con más campaña significa pagar por cuatro ausencias más.",
        },
        dato: {
          cifra: "La hora vacía",
          texto: "es lo que más cuesta en una clínica: el alquiler, el equipo y el personal se pagan igual. Cada hueco en la agenda es costo fijo sin ingreso, y por eso recuperar citas perdidas rinde más que captar pacientes nuevos.",
        },
      },
      {
        h2: "Lo que no se debe prometer, aunque convierta",
        parrafo:
          "En salud la línea entre captar y prometer se cruza rápido, y cruzarla sale caro en reputación y en la relación con un paciente que llegó esperando otra cosa. Estos criterios no son opcionales por mucho que un anuncio funcione mejor sin ellos.",
        bullets: [
          { titulo: "Ningún resultado garantizado", texto: "ningún tratamiento asegura un desenlace. Una pieza que lo insinúa crea una expectativa que alguien va a tener que sostener en consulta." },
          { titulo: "Antes y después solo con consentimiento escrito y específico", texto: "que diga dónde se va a publicar y para qué. Un permiso verbal no es un permiso." },
          { titulo: "Los datos del paciente no son material de marketing", texto: "nombres, diagnósticos y fotos identificables quedan fuera. La información de salud tiene una categoría propia en la protección de datos personales en Perú." },
          { titulo: "Sin cuentas regresivas en decisiones clínicas", texto: "una oferta que presiona a decidir un procedimiento destruye en una semana la confianza que costó años." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Lo que sí funciona en su lugar",
          texto: "Explicar el procedimiento con claridad, enseñar el consultorio y al equipo, responder las dudas frecuentes y dar un precio de referencia honesto. Convierte mejor porque llega gente que ya entendió a qué viene, y esa gente no regatea igual.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cómo conseguir más pacientes para una clínica dental?",
        a: "Primero ordenando lo que ya tienes: ficha de Google verificada y completa, reseñas pedidas con rutina y respuesta rápida a los mensajes. Después, campañas por tratamiento concreto y no genéricas. Y antes de aumentar el presupuesto, revisa cuántas citas agendadas se cumplen: si se presentan seis de cada diez, más publicidad solo compra más ausencias.",
      },
      {
        q: "¿Debo poner los precios en la publicidad dental?",
        a: "Un precio de referencia o la cuota mensual sí, sobre todo en tratamientos de monto alto. Esconderlo no sube la conversión: la baja, porque el paciente escribe a tres consultorios y se queda con el que respondió con un número. No conviene competir solo por precio: explica qué incluye el tuyo.",
      },
      {
        q: "¿Qué funciona mejor para una clínica dental, Google o redes sociales?",
        a: "Depende de la etapa. La búsqueda y el mapa captan a quien ya tiene el problema y busca solución ahora, que es lo más rentable. Las redes construyen confianza y funcionan para tratamientos de decisión lenta como ortodoncia y estética. Si hay que elegir uno para empezar, el mapa.",
      },
      {
        q: "¿Puedo publicar fotos de antes y después?",
        a: "Con consentimiento escrito y específico del paciente, que diga dónde se va a usar la imagen y para qué. Y sin presentarlo como un resultado garantizado: es un caso, no una promesa. Un permiso verbal o genérico no cubre una publicación.",
      },
      {
        q: "¿Cuánto tarda en notarse el marketing en una clínica dental?",
        a: "Lo que depende de la ficha de Google y del tiempo de respuesta se nota en semanas, porque son arreglos operativos. Las campañas por tratamiento dan señales en semanas y se estabilizan en un par de meses. Lo que más tarda es la reputación local, que se construye reseña a reseña durante meses.",
      },
      {
        q: "¿Sirve tener Instagram para un consultorio dental?",
        a: "Sirve para confianza y para tratamientos que se deciden despacio, no para captar urgencias. Si el consultorio no tiene quien lo mantenga con constancia, es mejor invertir ese esfuerzo en la ficha de Google y en responder los mensajes a tiempo, que traen más pacientes por hora de trabajo.",
      },
    ],
    cierre: "En Suggestion la captación dental empieza por la ficha y la agenda, y recién después por la campaña. Para empezar sin costo, la auditoría gratis en 48 horas revisa lo público de tu negocio —web, redes y anuncios visibles— y te entrega 3 mejoras.",
    moneyPage: { label: "Ver marketing para salud", href: "/marketing-salud" },
    relacionados: ["como-conseguir-mas-pacientes", "como-aparecer-primero-en-google-maps", "ficha-de-empresa-en-google-crear-y-verificar"],
  },
  {
    slug: "como-conseguir-clientes-para-vender-terrenos",
    categoria: "inmobiliario",
    title: "Cómo Conseguir Clientes para Vender Terrenos | Suggestion",
    description:
      "De dónde salen los compradores de terrenos y lotes, cómo filtrar curiosos antes de la visita y por qué el seguimiento decide más ventas que la publicidad.",
    h1: "Cómo conseguir clientes para vender terrenos",
    excerpt:
      "Conseguir interesados en un terreno es fácil y barato. Conseguir interesados que puedan comprarlo es otro oficio, y es el que separa una agenda llena de una semana de ventas.",
    enCorto: [
      "Antes de anunciar, elige a qué comprador le hablas: quien va a construir su casa teme que la zona no se desarrolle; quien invierte para revender, que el terreno no suba.",
      "Pon en el anuncio el rango de precio, la inicial y la ubicación real: recibes menos contactos y más visitas de gente que puede pagar.",
      "En lotes la venta ocurre en la visita: confírmala la víspera y el mismo día, y mide cuántos contactos llegan a visitar, que es lo que mejor anticipa las ventas del mes siguiente.",
    ],
    imagen: { src: "/assets/blog/hero-como-conseguir-clientes-para-vender-terrenos.webp", alt: "Tres compradores de terrenos, qué busca cada uno y qué le da miedo", w: 1200, h: 750 },
    date: "2026-10-06",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Primero: quién compra un terreno",
        parrafo:
          "Un lote no se le vende a «todo el mundo con dinero». Hay tres compradores distintos, cada uno con un miedo distinto, y el anuncio que convence a uno espanta a los otros dos. Elegir a cuál le hablas es la decisión que más condiciona el costo de captación.",
        tabla: {
          cabeceras: ["Comprador", "Qué busca", "Qué le da miedo"],
          filas: [
            ["Quien va a construir su casa", "Ubicación, servicios y vecindario", "Comprar en una zona que no se desarrolle"],
            ["Quien invierte para revender", "Plusvalía y precio por metro", "Que el terreno no suba o no se pueda revender"],
            ["Quien compra para su familia a futuro", "Seguridad jurídica y facilidades de pago", "Perder el dinero en un papel mal hecho"],
          ],
          nota: "El miedo que comparten los tres es el mismo y rara vez se aborda en la publicidad: que el terreno tenga un problema legal. La campaña que lo aborda de frente —partida registral en orden, independización, propietario identificado— convierte mejor que la que solo muestra el precio.",
        },
      },
      {
        h2: "De dónde salen los compradores",
        foto: propia("/assets/blog/fondo-de-marca-inmobiliaria-evento.webp", 825, 1100, "Fondo fotográfico de la urbanización La Reserva en un concurso de caballos de paso", "El fondo de marca de La Reserva en un concurso de caballos de paso, donde se reúne el público del proyecto."),
        parrafo:
          "Casi todos los proyectos de lotes gastan en un solo canal y culpan al canal cuando no vende. Estos son los cinco que funcionan en Perú, con lo que cada uno hace bien y lo que no.",
        tabla: {
          cabeceras: ["Canal", "Qué trae", "Qué cuidar"],
          filas: [
            ["Pauta en redes por zona e interés", "Volumen de contactos, rápido y barato", "Filtra poco: hay que calificar antes de la visita"],
            ["Búsqueda en Google", "Menos contactos pero con intención alta", "Requiere página de proyecto y paciencia"],
            ["Portales inmobiliarios", "Compradores que ya están buscando", "Compites de frente por precio con los de al lado"],
            ["Referidos y base de clientes anterior", "La mejor tasa de cierre de todas", "Hay que pedirlos: no llegan solos"],
            ["Activación en el terreno o feria", "Gente que ya fue hasta el lugar", "Caro por contacto, pero el que llega va en serio"],
          ],
          nota: "El error más caro es medir los cinco con la misma vara. Un contacto de redes y uno de un portal no valen lo mismo y no deberían costar lo mismo: lo que hay que comparar no es el costo por lead sino el costo por visita que llega a la sala.",
        },
      },
      {
        // Sección añadida el 2026-11-14 (keyword research: «publicidad para vender lotes»).
        // Caso Ceinys con sus salvaguardas de docs-fuente/21.
        h2: "Publicidad para vender lotes: cómo armar la campaña",
        parrafo:
          "En lotes, la publicidad que funciona es la que llena la agenda de visitas con personas que pueden pagar. Eso se decide en cuatro piezas de la campaña.",
        pasos: [
          { titulo: "Un anuncio que muestre el lugar", texto: "video recorriendo el terreno, el plano de la lotización y lo que hay alrededor. El precio de partida y la inicial, escritos en la pieza." },
          { titulo: "Un formulario que califique", texto: "dos o tres preguntas antes de enviar: para cuándo lo necesita, si paga al contado o en cuotas, desde qué ciudad escribe. Llegan menos contactos y mejores." },
          { titulo: "Un público por zona", texto: "personas que viven o trabajan cerca del proyecto, y ciudades de donde suelen venir los compradores. El interés por «bienes raíces» filtra mucho menos que la ubicación." },
          { titulo: "Una respuesta en minutos", texto: "el lead que escribe un sábado por la noche también está mirando otros proyectos. Quien contesta primero suele quedarse con la visita." },
        ],
        tabla: {
          cabeceras: ["Grupo Inmobiliario Ceinys", "26 ago – 29 sep 2026"],
          filas: [
            ["Invertido en Meta Ads", "S/4,149.21 en 35 días"],
            ["Lotes cerrados por leads que entraron durante el período de pauta", "18"],
            ["Publicidad por lote vendido", "S/230.51"],
          ],
          nota: "Resultado medido al 29 de septiembre de 2026, publicado con autorización del cliente. En el período se cerraron 25 lotes en total; 7 los cerró cartera anterior a la campaña y por eso no entran en esta cuenta.",
        },
      },
      {
        h2: "Filtrar antes de la visita, no después",
        parrafo:
          "Una agenda llena de visitas que no compran es peor que una agenda vacía: consume el tiempo del asesor, el combustible y la energía del equipo. El filtro no se hace con preguntas incómodas, se hace con información puesta en el anuncio.",
        bullets: [
          { titulo: "Pon el rango de precio y la inicial", texto: "es el filtro más potente y el que más gente omite por miedo a perder contactos. Pierdes contactos, sí: los que no podían comprar." },
          { titulo: "Di la ubicación real", texto: "«a 20 minutos de la ciudad» no es una ubicación. El que llega engañado no compra y además lo cuenta." },
          { titulo: "Explica la forma de pago desde la pieza", texto: "cuotas, plazo y si hay financiamiento directo. Es la primera pregunta de cada conversación: respóndela antes de que la hagan." },
          { titulo: "Pregunta dos cosas al primer contacto", texto: "para cuándo lo necesita y si lo va a pagar al contado o en cuotas. Con eso ya sabes a quién llamar primero." },
          { titulo: "Separa interesado de calificado en el registro", texto: "si todos entran como «lead», en un mes nadie sabe cuántos valían la pena." },
        ],
      },
      {
        h2: "La visita es la venta",
        parrafo:
          "En lotes, el cierre casi nunca ocurre por teléfono. Ocurre cuando la persona pisa el terreno, ve la zona y se imagina ahí. Por eso todo el embudo existe para una sola cosa: conseguir visitas de gente que puede comprar, y que la visita no se desperdicie.",
        pasos: [
          { titulo: "Confirma la víspera y el mismo día", texto: "la ausencia a la visita es la fuga más grande y la más barata de tapar. Un mensaje la noche anterior recupera buena parte." },
          { titulo: "Lleva el expediente, no solo el discurso", texto: "partida registral, planos y el detalle de la forma de pago impresos. La seguridad jurídica es lo que más pesa y se demuestra con papeles." },
          { titulo: "Enseña el entorno, no solo el lote", texto: "colegios, vías, obras en marcha y vecinos que ya construyeron. El comprador no compra tierra: compra el lugar donde va a estar." },
          { titulo: "Cierra la siguiente acción antes de despedirte", texto: "una fecha, un documento que va a revisar, una llamada acordada. Dejar la visita sin siguiente paso es perderla." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Dónde se pierde la mayoría de las ventas",
          texto: "No en la visita: en los días siguientes. El interesado se va a pensarlo, nadie lo vuelve a llamar con un motivo concreto y a las tres semanas ya compró en otro proyecto. El seguimiento con fecha y responsable por escrito es lo que recupera esas ventas, y no cuesta un sol de publicidad.",
        },
      },
      {
        h2: "Qué medir para saber si funciona",
        parrafo:
          "En un negocio donde la venta tarda semanas, medir solo los contactos del mes engaña. Estas cuatro cifras cuentan la historia completa y se pueden llevar en una hoja.",
        bullets: [
          { titulo: "Contactos que quedaron registrados", texto: "no los que escribieron: los que alguien anotó con su origen. La diferencia entre ambos suele ser la primera sorpresa." },
          { titulo: "Cuántos llegaron a visita", texto: "es el indicador que mejor predice las ventas del mes siguiente." },
          { titulo: "Cuántas visitas cerraron", texto: "si este número es bajo con visitas abundantes, el problema es el producto o el precio, no la publicidad." },
          { titulo: "De qué campaña venía cada venta", texto: "escrito al crear el contacto y no reconstruido después. Sin eso, al tercer mes nadie puede decir qué funcionó." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Cómo conseguir clientes para vender terrenos?",
        a: "Combinando pauta segmentada por zona con una página de proyecto que responda precio, ubicación y forma de pago, y un registro donde quede escrito de dónde vino cada contacto. Pero el mayor volumen de ventas perdidas no está en la captación: está en las visitas que no se confirman y en los interesados a los que nadie vuelve a llamar.",
      },
      {
        q: "¿Conviene poner el precio en el anuncio de un terreno?",
        a: "Sí, al menos un rango y la inicial. Vas a recibir menos contactos y más visitas reales. Ocultarlo llena la agenda de gente que no puede comprar y consume el tiempo del equipo comercial, que es el recurso más caro del proyecto.",
      },
      {
        q: "¿Qué canal funciona mejor para vender lotes en Perú?",
        a: "Las redes traen volumen rápido y barato pero filtran poco; la búsqueda trae menos contactos con más intención; los portales traen compradores activos pero te ponen a competir por precio. Lo que mejor cierra, en casi todos los proyectos, son los referidos, y casi nadie los pide de forma sistemática.",
      },
      {
        q: "¿Cuántos leads hacen falta para vender un lote?",
        a: "Depende tanto del precio, la zona y el equipo que un promedio ajeno no sirve. Lo útil es medir tu propia escalera: cuántos contactos llegan a visita y cuántas visitas cierran. Esas dos tasas te dicen cuántos contactos necesitas, y mejorar cualquiera de las dos es más barato que comprar más contactos.",
      },
      {
        q: "¿Por qué la gente visita el terreno y no compra?",
        a: "Por tres motivos, en este orden: llegó mal informada y el lugar no era lo que esperaba, no puede pagarlo en las condiciones ofrecidas, o se fue a pensarlo y nadie la volvió a buscar. Los tres se corrigen antes y después de la visita, no durante.",
      },
    ],
    cierre: "En Suggestion montamos la captación de lotes con el origen de cada contacto escrito desde el primer mensaje, que es lo que después permite saber qué funcionó. En la página de marketing inmobiliario están los servicios y los casos medidos.",
    moneyPage: { label: "Ver marketing inmobiliario: servicios y casos", href: "/marketing-inmobiliario" },
    relacionados: ["marketing-inmobiliario-ejemplos", "vender-proyecto-en-preventa", "publicidad-inmobiliaria-en-redes"],
  },
  {
    slug: "como-vender-un-terreno-rapido-en-peru",
    categoria: "inmobiliario",
    title: "Cómo Vender un Terreno Rápido en Perú | Suggestion",
    description:
      "Los papeles que frenan la venta, cómo fijar un precio que no espante, dónde publicar y qué decide entre vender por tu cuenta o con corredor.",
    h1: "Cómo vender un terreno rápido en Perú",
    excerpt:
      "La mayoría de terrenos que llevan meses sin venderse no tienen un problema de publicidad: tienen un problema de papeles o de precio. Y los dos se arreglan antes de publicar nada.",
    enCorto: [
      "Lo que suele frenar la venta de un terreno son los papeles o el precio: partida registral clara, propietarios de acuerdo, cargas declaradas y linderos que coincidan.",
      "Ten listo el expediente antes de publicar: partida registral actualizada, documento del propietario, planos con área y linderos, y tributos municipales al día.",
      "El precio lo fija lo que se vende hoy en la zona, comparado por metro cuadrado. Tres semanas sin consultas serias con un buen anuncio indican que está fuera de mercado.",
    ],
    imagen: { src: "/assets/blog/hero-como-vender-un-terreno-rapido-en-peru.webp", alt: "Vista de dron del avance de obra de La Reserva: áreas verdes ya sembradas y maquinaria abriendo vías en el arenal", w: 992, h: 620 },
    date: "2026-10-06",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Lo que frena una venta",
        parrafo:
          "Cuando un terreno lleva meses publicado y no se vende, la reacción habitual es cambiar la foto o bajar el precio. Antes de eso conviene revisar lo que un comprador serio va a mirar en los primeros diez minutos, porque si algo de eso falla el interesado desaparece sin decirte por qué.",
        bullets: [
          { titulo: "El terreno no está inscrito o la partida no está clara", texto: "es el freno más común entre los papeles. Si el comprador o su abogado no pueden verificar quién es el dueño, la conversación se acaba ahí." },
          { titulo: "Hay más de un propietario y no todos están de acuerdo", texto: "herencias sin repartir y copropiedades paralizan ventas durante años. Se resuelve antes de publicar, no cuando aparece el comprador." },
          { titulo: "Hay cargas o gravámenes", texto: "una hipoteca o una anotación pendiente no impide vender, pero hay que saberlo y decirlo. Que lo descubra el comprador es perder la venta." },
          { titulo: "Los linderos no coinciden con la realidad", texto: "el plano dice una cosa y el cerco está en otra. Es el problema que más negociaciones rompe en la recta final." },
          { titulo: "Hay deudas de impuesto predial o arbitrios", texto: "se regularizan antes. Aparecer con deudas en plena negociación quita fuerza para sostener el precio." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Esto no es asesoría legal",
          texto: "Cada caso tiene sus particularidades y la documentación exacta depende de la situación del predio y del municipio. Antes de publicar, confirma tu situación con una notaría o un abogado: una tarde de consulta puede ahorrarte meses de terreno publicado sin cerrar.",
        },
      },
      {
        h2: "El expediente que el comprador va a pedir",
        parrafo:
          "Tener esto listo antes de publicar acorta la venta de forma notable, porque el comprador serio puede verificar en días lo que de otro modo le toma semanas. Y mientras verifica, sigue mirando otros terrenos.",
        tabla: {
          cabeceras: ["Documento", "Para qué lo pide", "Dónde se consigue"],
          filas: [
            ["Partida registral actualizada", "Confirmar quién es el dueño y si hay cargas", "Registros Públicos (Sunarp)"],
            ["Documento de identidad del propietario", "Que coincida con quien figura inscrito", "El propietario"],
            ["Planos y memoria descriptiva", "Verificar área, linderos y medidas", "El propietario o un ingeniero"],
            ["Impuesto predial y arbitrios al día", "Que no se arrastren deudas a la transferencia", "La municipalidad"],
            ["Certificado de parámetros o zonificación", "Saber qué se puede construir ahí", "La municipalidad"],
          ],
          nota: "Si algo de esta lista no está en orden, el momento de arreglarlo es antes de publicar. Un comprador que descubre un problema a mitad de la negociación no solo baja la oferta: muchas veces se retira.",
        },
      },
      {
        h2: "El precio: el motivo número uno por el que no se vende",
        parrafo:
          "Casi todo propietario cree que su terreno vale más de lo que el mercado paga, y es comprensible: conoce su historia y lo que le costó. Pero el precio no lo fija lo que invertiste ni lo que necesitas: lo fija lo que se está vendiendo alrededor, hoy.",
        pasos: [
          { titulo: "Busca lo que se vende cerca, no lo que se vendió hace años", texto: "en portales y carteles de la zona, con metraje parecido. Ese es tu mercado real." },
          { titulo: "Compara por metro cuadrado, no por total", texto: "es la única forma de comparar lotes de tamaños distintos sin engañarte." },
          { titulo: "Descuenta lo que te falta", texto: "si los comparables tienen agua, luz o están independizados y el tuyo no, el precio no puede ser el mismo." },
          { titulo: "Fija un precio y un piso", texto: "el publicado y el mínimo que aceptarías, decidido en frío. Negociar sin un piso definido de antemano es como se regala dinero." },
        ],
        dato: {
          cifra: "Tres semanas sin consultas",
          texto: "es la señal más clara de que el precio está fuera de mercado. Si el anuncio está bien hecho y en tres semanas no entró ninguna consulta seria, el problema no es la foto.",
        },
      },
      {
        h2: "Dónde publicarlo y cómo se ve un anuncio que funciona",
        foto: propia("/assets/blog/lotizacion-desierto-dron.webp", 1100, 619, "Vista aérea de una lotización trazada en terreno desértico", "Una lotización vista desde el dron: se ve dónde está cada terreno y cómo se llega."),
        parrafo:
          "Publicar en diez sitios con un anuncio malo rinde menos que publicar en tres con uno bueno. Esto es lo que mira quien está comparando terrenos, en el orden en que lo mira.",
        bullets: [
          { titulo: "Fotos con luz de día y del terreno completo", texto: "incluida la calle de acceso y el entorno. Un terreno fotografiado solo de cerca parece algo que se esconde." },
          { titulo: "La ubicación exacta", texto: "distrito, referencia reconocible y, si puedes, el punto en el mapa. «Zona en crecimiento» no es una dirección." },
          { titulo: "El área exacta y los linderos", texto: "en metros cuadrados, con el frente y el fondo. Es el primer dato que busca quien va a construir." },
          { titulo: "Di que los papeles están en orden", texto: "si es cierto, es tu mejor argumento de venta y casi nadie lo pone. «Partida registral en regla» filtra y tranquiliza a la vez." },
          { titulo: "Un número que alguien conteste", texto: "la mayoría de ventas se pierden en mensajes sin responder. Si no puedes atender, pon a alguien que lo haga." },
        ],
      },
      {
        h2: "¿Por tu cuenta o con corredor?",
        parrafo:
          "No hay una respuesta única y depende de cuánto vale tu tiempo y qué tan complicado está el caso. Esta es la comparación honesta.",
        tabla: {
          cabeceras: ["", "Por tu cuenta", "Con corredor"],
          filas: [
            ["Costo", "Solo la publicidad", "Una comisión sobre el precio de venta"],
            ["Tiempo que te consume", "Atender consultas, coordinar y acompañar visitas", "Mucho menor"],
            ["Alcance", "El de tus anuncios", "Su cartera y su red de contactos"],
            ["Si los papeles están enredados", "Te toca resolverlo solo", "Suele saber cómo destrabarlo"],
            ["Precio final", "Puedes ceder más por no saber negociar", "Negocia a diario, pero quiere cerrar rápido"],
          ],
          nota: "Si decides ir con corredor, acuerda por escrito la comisión, si el encargo es exclusivo y por cuánto tiempo, y qué pasa si el comprador lo traes tú. Son las tres cosas que después generan discusiones.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cómo vender un terreno rápido en Perú?",
        a: "Con los papeles en orden antes de publicar, un precio alineado con lo que se vende hoy en la zona y un anuncio que diga ubicación real, área exacta y que la documentación está al día. En la práctica, los dos motivos por los que un terreno no se vende son casi siempre el precio y la documentación.",
      },
      {
        q: "¿Qué documentos necesito para vender un terreno?",
        a: "Como mínimo, la partida registral actualizada, tu documento de identidad, que debe coincidir con quien figura inscrito, los planos con el área y los linderos, y los tributos municipales al día. Según el caso puede pedirse más, así que conviene confirmarlo con una notaría antes de publicar.",
      },
      {
        q: "¿Puedo vender un terreno que no está inscrito?",
        a: "Es mucho más difícil y reduce de forma drástica el número de compradores, porque quien compra no puede verificar la titularidad ni acceder a financiamiento. Si ese es tu caso, el primer paso es consultar cómo regularizar la situación registral.",
      },
      {
        q: "¿Cómo sé cuánto vale mi terreno?",
        a: "Comparando el precio por metro cuadrado de lo que se está vendiendo hoy en la misma zona y con metraje parecido, y descontando lo que al tuyo le falta frente a esos comparables. Lo que no sirve como referencia es lo que te costó, lo que invertiste o lo que necesitas recibir.",
      },
      {
        q: "¿Conviene bajar el precio si no se vende?",
        a: "Solo después de descartar lo demás. Si el anuncio es bueno, la documentación está en orden y en tres semanas no hubo ninguna consulta seria, entonces sí es el precio. Pero bajar primero y revisar después suele significar vender más barato un terreno que tenía otro problema.",
      },
      {
        q: "¿Cuánto cobra un corredor inmobiliario en Perú?",
        a: "Se trabaja con una comisión sobre el precio de venta que se acuerda caso por caso. Además del porcentaje, deja por escrito si el encargo es exclusivo, por cuánto tiempo y qué pasa si el comprador lo consigues tú. Esos tres puntos son los que generan discusiones después.",
      },
    ],
    cierre: "En Suggestion trabajamos con proyectos e inmobiliarias que venden lotes, no con propietarios de un solo terreno: si ese es tu caso, esta guía es lo que podemos darte. Si vendes un proyecto, en la página de marketing inmobiliario están los servicios y los casos medidos.",
    moneyPage: { label: "Ver marketing inmobiliario: servicios y casos", href: "/marketing-inmobiliario" },
    relacionados: ["como-conseguir-clientes-para-vender-terrenos", "publicidad-inmobiliaria-en-redes", "marketing-inmobiliario-ejemplos"],
  },
  {
    slug: "como-promocionar-un-hotel",
    categoria: "sectores",
    title: "Cómo Promocionar un Hotel y Depender Menos de Booking",
    description:
      "Cuánto te cuesta cada canal, por qué Booking no es el enemigo sino un escaparate caro, y cómo pasar reservas a canal directo sin romper la paridad de precios.",
    h1: "Cómo promocionar un hotel sin regalar el margen",
    excerpt:
      "Un hotel lleno a través de Booking y un hotel rentable no son lo mismo. La diferencia está en una cuenta que casi nadie hace: cuánto te queda de cada reserva según de dónde vino.",
    enCorto: [
      "Antes de invertir, calcula cuánto te queda de cada reserva según el canal: Booking.com cobra una comisión en torno al 15 %, que sube al 17-22 % en su programa Preferred Partner.",
      "Usa las plataformas para captar a quien no te conoce, y deja de pagarles comisión por el que repite o busca tu nombre en Google.",
      "Compite por la reserva directa con valor, no con descuento: late checkout, desayuno o upgrade, y un motor de reservas que funcione en el celular.",
    ],
    imagen: { src: "/assets/blog/hero-como-promocionar-un-hotel.webp", alt: "Terraza de un beach club frente al mar, al atardecer", w: 1200, h: 750 },
    date: "2026-10-06",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "La cuenta que decide todo lo demás",
        parrafo:
          "Antes de decidir dónde invertir, hay que saber qué te queda de cada reserva según el canal por el que entró. Es una cuenta de diez minutos que cambia por completo la conversación sobre el presupuesto de marketing, porque de pronto el gasto en captación directa deja de ser un costo y pasa a ser un ahorro de comisión.",
        tabla: {
          cabeceras: ["Canal", "Qué se lleva", "Qué te deja además"],
          filas: [
            ["Booking.com", "En torno al 15 % estándar; sube al 17-22 % en su programa Preferred Partner, y el rango publicado va del 10 % al 25 %", "Volumen y visibilidad que tú solo no alcanzas"],
            ["Expedia", "Entre el 15 % y el 25 %, según el modelo de contrato y la visibilidad contratada", "Acceso a mercados y paquetes"],
            ["Canal directo", "Solo lo que gastes en captar", "El dato del huésped, para que vuelva"],
            ["Teléfono y recomendación", "Nada", "La mejor tasa de conversión de todas"],
          ],
          nota: "Comisiones que publican Chekin y Mews, proveedores de software hotelero, consultadas el 21 de noviembre de 2026. La comisión exacta figura en tu propio contrato y los programas de visibilidad la suben.",
        },
      },
      {
        h2: "Booking es un escaparate caro",
        parrafo:
          "El error de muchos hoteles pequeños es plantearlo como una guerra. Las agencias en línea hacen algo que tú no puedes hacer solo: ponerte delante de alguien en Lima, en Santiago o en Madrid que no sabe que existes. Lo que no tiene sentido es pagar esa comisión por el huésped que ya te conocía y que habría reservado igual.",
        bullets: [
          { titulo: "Úsalas para captar al que no te conoce", texto: "es exactamente lo que estás comprando con la comisión: descubrimiento." },
          { titulo: "Deja de pagarles comisión por el que ya te conoce", texto: "el que repite, el referido y el que buscó tu nombre en Google no deberían entrar por ahí." },
          { titulo: "Cuida tu ficha como si fuera tu web", texto: "fotos reales, descripción completa, política clara. Una ficha a medias desperdicia una comisión que igual vas a pagar." },
          { titulo: "Mira qué programas tienes activados", texto: "las opciones de mayor visibilidad suben la comisión. Vale la pena revisar si lo que ganas en volumen compensa lo que pierdes en margen." },
        ],
      },
      {
        h2: "Cómo pasar reservas al canal directo",
        parrafo:
          "La paridad de precios que exigen las plataformas limita bajar la tarifa en tu web, pero no impide competir. Se compite con lo que la plataforma no puede ofrecer, y casi todo eso no cuesta dinero.",
        pasos: [
          { titulo: "Dale valor a reservar directo, no descuento", texto: "late checkout, desayuno incluido, upgrade según disponibilidad, traslado o una botella de pisco de la zona. Es valor percibido alto y costo real bajo." },
          { titulo: "Pon un motor de reservas que funcione en celular", texto: "si el huésped tiene que escribir para consultar disponibilidad, va a volver a Booking, donde reserva en dos toques." },
          { titulo: "Gana tu propio nombre en Google", texto: "mucha gente busca el hotel por su nombre después de verlo en una plataforma. Si ahí arriba aparece la plataforma de reservas y no tú, estás pagando comisión por tu propia marca." },
          { titulo: "Captura el correo del huésped", texto: "en el check-in, con permiso. Es el activo que la plataforma no te da y el que hace que el segundo viaje sea directo." },
          { titulo: "Pídele la reserva directa al que ya se fue contento", texto: "un mensaje con un código para la próxima estadía, enviado días después de la salida, convierte mejor que cualquier anuncio." },
        ],
        dato: {
          cifra: "60 %",
          texto: "de las reservas en una sola plataforma es el punto a partir del cual esa plataforma dicta tus condiciones de paridad, cancelación y posición. Cada reserva que pasas a directo es comisión que se queda en el hotel, sin llenar una habitación más.",
          fuente: "Chekin, guía de canales de distribución hotelera (consultada el 21 de noviembre de 2026)",
        },
        enlaces: [{ label: "Caso Hoteles Señor de Luren: 75 reservas en una sola campaña", href: "/casos/hoteles-senor-de-luren" }],
      },
      {
        h2: "Las reseñas y la ficha deciden más que la campaña",
        foto: propia("/assets/blog/salon-beach-club-noche.webp", 1100, 825, "Salón de un beach club de noche, con techo de caña, sillones y mesas junto a los ventanales", "Salón de un beach club, de noche."),
        parrafo:
          "Quien está eligiendo entre tu hotel y el de al lado abre las reseñas antes que tu web. En hotelería, la reputación en línea es parte del producto y se gestiona todos los días.",
        bullets: [
          { titulo: "La frecuencia pesa más que el total", texto: "veinte reseñas de los últimos meses transmiten un hotel vivo; doscientas de hace tres años, uno que fue bueno alguna vez." },
          { titulo: "Responde todas, sobre todo las malas", texto: "una respuesta serena y concreta a una queja convence al siguiente huésped más que diez elogios." },
          { titulo: "Las fotos de huéspedes mandan", texto: "se perciben como reales. Que el hotel se vea bien en una foto de celular es trabajo de operación, no de retoque." },
          { titulo: "Tu ficha de Google es la puerta de la última búsqueda", texto: "la que hace el huésped justo antes de decidir. Horario, fotos, teléfono y enlace a reservar tienen que estar impecables." },
        ],
      },
      {
        h2: "Temporada alta y baja no se anuncian igual",
        parrafo:
          "Es el error de calendario más caro del rubro: usar el mismo mensaje todo el año. En temporada alta tu competencia es el hotel de al lado; en baja, tu competencia es que la persona no viaje.",
        tabla: {
          cabeceras: ["", "Temporada alta", "Temporada baja"],
          filas: [
            ["A quién le hablas", "A quien ya decidió viajar", "A quien todavía no pensaba viajar"],
            ["Qué comunicas", "Por qué tu hotel y no otro", "Un motivo para venir: un evento, una ruta, un plan"],
            ["Con cuánta anticipación", "Semanas antes del pico", "Meses, porque hay que crear la ocasión"],
            ["Qué ofreces", "Disponibilidad y ventajas de reservar ya", "Paquetes, experiencias y público local o regional"],
          ],
          nota: "En baja, el público que mejor responde suele ser el de la propia región, que puede decidir un fin de semana con pocos días de margen. Es el segmento que más se olvida y el más barato de alcanzar.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cobra Booking.com a un hotel?",
        a: "Booking.com aplica una comisión estándar en torno al 15 %, que sube al 17-22 % en su programa Preferred Partner; las guías del sector dan un rango del 10 % al 25 %. Expedia se mueve entre el 15 % y el 25 % según el modelo de contrato. El porcentaje exacto está en tu contrato. Datos publicados por Chekin y Mews, consultados el 21 de noviembre de 2026.",
      },
      {
        q: "¿Conviene salir de Booking?",
        a: "Para la mayoría de hoteles pequeños, no. Las plataformas hacen algo que tú no puedes hacer solo: ponerte delante de gente que no sabe que existes. Lo que sí conviene es dejar de pagar comisión por el huésped que ya te conocía, y eso se consigue fortaleciendo el canal directo, no cerrando el otro.",
      },
      {
        q: "¿Puedo poner precios más baratos en mi web que en Booking?",
        a: "Los contratos suelen incluir cláusulas de paridad que lo limitan, así que conviene revisar el tuyo. Lo que sí puedes hacer es competir con valor en lugar de precio: desayuno, late checkout, upgrade, traslado o un detalle local. Es más efectivo que una diferencia de tarifa y no entra en conflicto.",
      },
      {
        q: "¿Qué porcentaje de reservas directas debería tener?",
        a: "No hay una cifra única que valga para todos los hoteles. Lo que sí señalan las guías del sector es el riesgo del otro extremo: cuando una sola plataforma concentra más del 60 % de las reservas, es ella la que dicta la paridad, las cancelaciones y tu posición. Cada punto que pasas a directo es comisión que se queda en el hotel sin necesidad de llenar una habitación más.",
      },
      {
        q: "¿Cómo consigo más reseñas para mi hotel?",
        a: "Pidiéndolas con rutina, no por suerte: al momento de la salida, con el enlace directo y de parte de la persona que atendió. Un huésped contento rara vez reseña solo. Y responde todas, porque lo que el siguiente evalúa es cómo tratas un problema cuando aparece.",
      },
      {
        q: "¿Qué hago en temporada baja?",
        a: "Cambiar de público y de mensaje. En alta le hablas a quien ya decidió viajar; en baja tienes que crear el motivo del viaje, con anticipación de meses y mirando al público regional, que puede decidir una escapada con pocos días de margen. Repetir el mensaje de temporada alta en baja es gastar sin resultado.",
      },
    ],
    cierre: "En Suggestion trabajamos el canal directo del hotel junto con la ficha y las reseñas, que es donde se recupera el margen que se va en comisiones. En una sola campaña, un hotel generó 75 reservas.",
    moneyPage: { label: "Ver marketing para turismo: servicios y casos", href: "/marketing-turismo" },
    relacionados: ["marketing-para-restaurantes", "como-aparecer-primero-en-google-maps", "ficha-de-empresa-en-google-crear-y-verificar"],
  },
  {
    slug: "como-vender-por-whatsapp-paso-a-paso",
    categoria: "ia-automatizacion",
    title: "Cómo Vender por WhatsApp Paso a Paso | Suggestion",
    description:
      "Qué versión de WhatsApp usar, el montaje mínimo que sí sirve, la estructura de conversación que cierra y los errores que terminan con la cuenta bloqueada.",
    h1: "Cómo vender por WhatsApp paso a paso",
    excerpt:
      "En Perú casi toda la venta pasa por WhatsApp, y casi nadie lo tiene montado. La diferencia entre un negocio que vende ahí y uno que solo conversa son unas pocas configuraciones de la propia app, y ninguna es un bot.",
    enCorto: [
      "Para vender, usa WhatsApp Business y no el personal: perfil completo, catálogo con precios, respuestas rápidas y etiquetas que funcionen como embudo.",
      "La venta suele morir cuando el cliente pregunta el precio y recibe solo la cifra: responde la cifra, qué incluye y una pregunta de vuelta.",
      "El tiempo de respuesta decide casi todo: define por escrito quién contesta y en qué horario. Y no escribas a listas compradas: es la vía rápida a que te restrinjan la cuenta.",
    ],
    imagen: { src: "/assets/blog/hero-como-vender-por-whatsapp-paso-a-paso.webp", alt: "Conversación de venta por WhatsApp Business con precio, qué incluye y una pregunta de vuelta, junto a etiquetas y respuestas rápidas", w: 1200, h: 750 },
    date: "2026-10-06",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Primero: qué versión necesitas",
        parrafo:
          "Hay tres WhatsApp distintos y elegir mal cuesta meses. La mayoría de negocios pequeños están usando el personal para vender, que es el peor de los tres para eso, y saltan directo a querer un bot, que casi nunca es lo que hace falta.",
        tabla: {
          cabeceras: ["Versión", "Para quién", "Qué te da y qué no"],
          filas: [
            ["WhatsApp personal", "Nadie que venda en serio", "No tiene catálogo, ni etiquetas, ni horario, y la conversación es del dueño del celular"],
            ["WhatsApp Business (app)", "Negocios de una a tres personas", "Catálogo, respuestas rápidas, etiquetas y mensaje de ausencia. Un solo dispositivo principal"],
            ["WhatsApp Business API", "Equipos que atienden en paralelo", "Varios agentes sobre el mismo número, integración con CRM y métricas. Requiere un proveedor"],
          ],
          nota: "El salto de la app a la API se justifica cuando hay varias personas atendiendo o cuando necesitas que la conversación quede registrada fuera del celular. Si atiende una sola persona, la app alcanza y es gratis.",
        },
        nota: {
          tipo: "aviso",
          titulo: "El riesgo que nadie menciona",
          texto: "Si el número de la empresa está en el celular personal de un trabajador, el día que esa persona se va, se va con la cartera de clientes y con el historial. El número y las conversaciones tienen que ser de la empresa desde el primer día.",
        },
      },
      {
        h2: "El montaje mínimo, en una tarde",
        parrafo:
          "No hace falta un sistema complejo para vender mejor por este canal. Estas cinco configuraciones están en la propia app y casi ningún negocio las tiene puestas.",
        pasos: [
          { titulo: "El perfil completo", texto: "nombre del negocio, rubro, dirección, horario, web y descripción. Es lo primero que mira alguien que no te conoce antes de escribirte." },
          { titulo: "El catálogo cargado", texto: "con foto, nombre, precio y descripción. Mandar un PDF o una foto de la lista es perder la venta de quien quería ver algo rápido." },
          { titulo: "Respuestas rápidas para lo de siempre", texto: "precio, ubicación, horario, formas de pago y envío. Si contestas eso veinte veces al día a mano, estás perdiendo horas." },
          { titulo: "Mensaje de ausencia con compromiso", texto: "no «te responderemos pronto», sino cuándo. «Mañana antes de las 10» retiene; «pronto» no retiene a nadie." },
          { titulo: "Etiquetas que signifiquen algo", texto: "nuevo, cotizado, esperando, cerrado, perdido. Son tu embudo sin pagar un CRM, y permiten saber a quién toca volver a escribir." },
        ],
      },
      {
        h2: "La conversación que vende",
        parrafo:
          "La mayoría de conversaciones de venta por WhatsApp mueren en el mismo punto: el cliente pregunta el precio, recibe el número y desaparece. No es porque el precio sea alto: es porque la conversación terminó ahí y nadie la continuó.",
        tabla: {
          cabeceras: ["Momento", "Lo que hace casi todo el mundo", "Lo que convierte"],
          filas: [
            ["Primer mensaje", "«Hola, ¿en qué podemos ayudarte?»", "Saludar por el nombre y responder lo que preguntó, sin rodeos"],
            ["Pregunta el precio", "Mandar solo la cifra", "La cifra, qué incluye y una pregunta de vuelta"],
            ["Dice «lo voy a pensar»", "«Claro, cualquier cosa avísame»", "Acordar cuándo vuelves a escribir, con fecha"],
            ["No responde", "Esperar", "Un mensaje a las 48 horas con información nueva, no con un «¿sigues interesado?»"],
            ["Compró", "Fin", "Confirmación, fecha de entrega y pedir la reseña al terminar"],
          ],
          nota: "La regla que más cambia los resultados es terminar cada mensaje con una pregunta o un siguiente paso. Una conversación sin siguiente paso se enfría en horas, y recuperarla cuesta más que haberla mantenido.",
        },
      },
      {
        h2: "El tiempo de respuesta lo decide casi todo",
        parrafo:
          "En un canal donde la persona escribe a tres proveedores a la vez, el primero que contesta con algo útil tiene una ventaja que no se compensa con mejor precio. Y la mayoría de negocios pierde ventas no por no responder, sino por responder tarde.",
        bullets: [
          { titulo: "Define quién contesta y en qué horario", texto: "por escrito. «Todos» significa nadie, y es el motivo más común de mensajes sin responder." },
          { titulo: "Mide cuántos mensajes se quedan sin respuesta", texto: "una semana contando a mano basta para llevarse la sorpresa. Suele ser el agujero más grande del negocio." },
          { titulo: "Separa atender de vender", texto: "si la misma persona atiende el mostrador y el WhatsApp en hora punta, el WhatsApp pierde siempre." },
          { titulo: "Los fines de semana existen", texto: "en muchos rubros es cuando más se escribe. Un mensaje de ausencia honesto es mejor que el silencio." },
        ],
      },
      {
        h2: "Lo que puede costarte la cuenta",
        parrafo:
          "WhatsApp restringe cuentas que se comportan como spam, y perder el número con el que vendes es un golpe del que cuesta recuperarse. Estas son las prácticas que más bloqueos provocan.",
        bullets: [
          { titulo: "Escribir primero a quien no te dio su número", texto: "listas compradas y números sacados de otro lado. Es la vía rápida al bloqueo y además no vende." },
          { titulo: "Difusiones masivas a gente que no te tiene agendado", texto: "la lista de difusión solo llega a quien te tiene guardado. A los demás no les llega, y si te reportan, tu número queda marcado." },
          { titulo: "Muchos mensajes iguales en poco tiempo", texto: "el patrón de envío importa tanto como el contenido." },
          { titulo: "Ignorar los bloqueos de los usuarios", texto: "si mucha gente te bloquea o te reporta, la cuenta se restringe. Es la señal de que lo que mandas no se pidió." },
        ],
        nota: {
          titulo: "La alternativa correcta",
          texto: "Si necesitas mandar mensajes masivos de forma legítima, eso se hace con la API y con plantillas aprobadas, sobre contactos que aceptaron recibirlos. Es más trabajo al inicio y es la única forma que no termina con el número restringido.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cómo vender por WhatsApp paso a paso?",
        a: "Pasa a WhatsApp Business, completa el perfil, carga el catálogo con precios, configura respuestas rápidas para las preguntas de siempre y pon etiquetas que funcionen como embudo. Después, define quién contesta y en qué horario, y termina cada conversación con un siguiente paso acordado. El montaje se hace en una tarde; lo que cuesta es el hábito.",
      },
      {
        q: "¿Cuál es la diferencia entre WhatsApp Business y la API?",
        a: "La app es gratuita, funciona en un dispositivo principal y sirve para negocios de una a tres personas. La API permite que varios agentes atiendan el mismo número, se integra con un CRM y da métricas, pero requiere contratar un proveedor. El salto se justifica cuando hay equipo atendiendo en paralelo.",
      },
      {
        q: "¿Puedo mandar mensajes masivos por WhatsApp?",
        a: "Con la lista de difusión solo llegan a quienes te tienen agendado, y escribir a listas compradas es la vía rápida a que te restrinjan la cuenta. Para envíos masivos legítimos existe la API con plantillas aprobadas y contactos que aceptaron recibirlos. Perder el número con el que vendes es un golpe serio.",
      },
      {
        q: "¿Necesito un chatbot para vender por WhatsApp?",
        a: "Casi nunca es lo primero. Un bot ayuda a filtrar y a responder fuera de horario, pero no arregla el problema real de la mayoría de negocios, que es que nadie contesta a tiempo dentro del horario. Ordena primero quién responde y con qué rapidez; el bot después.",
      },
      {
        q: "¿Debo poner los precios en el catálogo?",
        a: "Sí. En WhatsApp la gente pregunta el precio en el primer mensaje, y hacerla esperar solo le da tiempo de escribirle a otro. Un catálogo con precios filtra y acelera: los que escriben después de verlos ya aceptaron el rango.",
      },
      {
        q: "¿Cómo recupero a alguien que dejó de responder?",
        a: "Con información nueva, no con un «¿sigues interesado?». Un mensaje a las 48 horas que aporte algo —disponibilidad, una opción distinta, una facilidad de pago— reabre conversaciones. El recordatorio vacío suele conseguir el efecto contrario.",
      },
    ],
    cierre: "En Suggestion conectamos WhatsApp con el CRM para que la conversación quede registrada en la empresa y cada mensaje tenga un responsable. Si atiende una sola persona, la app gratuita alcanza; el CRM rinde cuando son varios. La implementación de CRM y automatización cuesta S/1,800, S/3,500 o S/6,500, pago único más IGV.",
    moneyPage: { label: "Ver planes y precios de CRM y automatización", href: "/servicios/crm-automatizacion" },
    relacionados: ["como-automatizar-whatsapp", "que-es-un-crm", "que-es-un-embudo-de-ventas"],
  },
  {
    slug: "como-conseguir-clientes-para-exportar",
    categoria: "sectores",
    title: "Cómo Conseguir Clientes para Exportar | Suggestion",
    description:
      "Cómo encuentra un importador a su proveedor, las tres vías principales desde Perú (ferias, Promperú y prospección directa) y qué te pedirán primero.",
    h1: "Cómo conseguir clientes para exportar",
    excerpt:
      "El importador no busca proveedores como un consumidor busca un producto. Y por eso la mayoría de agroexportadoras pequeñas invierte en marketing que a su cliente real no le llega nunca.",
    enCorto: [
      "El importador no te busca en redes: llega por una feria, una institución que lo conecta o una búsqueda muy específica, y evalúa si puedes cumplir volumen, ventana y calidad.",
      "Las tres vías principales desde Perú son las ferias internacionales, los programas de Promperú, como la Ruta Exportadora, y la prospección propia.",
      "Ten lista la documentación antes de la primera feria, con la ficha técnica en inglés y las certificaciones vigentes, y escribe a cada contacto en 48 horas con algo concreto.",
    ],
    imagen: { src: "/assets/blog/hero-como-conseguir-clientes-para-exportar.webp", alt: "Las tres vías para conseguir clientes de exportación desde Perú y los documentos que pide el importador", w: 1200, h: 750 },
    date: "2026-10-06",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Tu cliente no te busca como un consumidor",
        parrafo:
          "Esta es la confusión que más presupuesto desperdicia en el rubro. Un importador europeo o asiático no entra a Instagram a descubrir proveedores de uva. Llega a ti por tres vías —una feria, una institución que lo conecta o una búsqueda muy específica— y en las tres evalúa lo mismo: si puedes cumplir, con qué volumen y con qué respaldo. Todo el marketing debería servir a esa evaluación.",
        bullets: [
          { titulo: "Compra contra una ventana y un volumen", texto: "necesita tantas toneladas, en tales semanas, con tal calibre. Si no puedes cumplirlo, el resto de la conversación no existe." },
          { titulo: "Evalúa el riesgo antes que el precio", texto: "lo que más teme es un embarque que no llega o que llega fuera de especificación. El precio se negocia después de descartar ese miedo." },
          { titulo: "Necesita verificar que existes", texto: "web, certificaciones, trazabilidad y referencias. Una empresa sin presencia verificable es un riesgo que no va a tomar." },
          { titulo: "Decide en equipo y con lentitud", texto: "el ciclo es de meses y pasa por varias personas. Por eso el seguimiento vale más que el primer impacto." },
        ],
      },
      {
        h2: "Las tres vías principales desde Perú, y un complemento",
        parrafo:
          "Las tres primeras filas de la tabla son las vías que traen clientes; la cuarta, las plataformas y directorios, es un complemento que te hace visible. No son excluyentes y conviene trabajarlas en este orden, porque cada una alimenta a la siguiente: lo que consigues en una feria se sostiene con la prospección, y lo que te abre una institución se cierra con tu propio material.",
        tabla: {
          cabeceras: ["Vía", "Qué consigue", "Qué exige de ti"],
          filas: [
            ["Ferias internacionales", "Contacto directo con compradores reales, en pocos días", "Preparación previa, material en inglés y seguimiento posterior"],
            ["Promperú y la Ruta Exportadora", "Asesoría, estudios de mercado, ruedas de negocio y pabellón oficial", "Cumplir requisitos y sostener el proceso"],
            ["Prospección directa", "Control total sobre a quién le hablas", "Investigación, contenido técnico y constancia durante meses"],
            ["Plataformas B2B y directorios", "Visibilidad frente a quien ya busca proveedor", "Ficha impecable y respuesta rápida en inglés"],
          ],
          nota: "Promperú articula la Ruta Exportadora con asesorías, capacitaciones, estudios de mercado, participación en ruedas de negocio y acompañamiento para certificaciones, además de plataformas como Perú Marketplace y exportemos.pe. Para una empresa pequeña, es la vía con mejor relación entre costo y acceso.",
        },
        dato: {
          cifra: "2,600 expositores",
          texto: "de 90 países reunió Fruit Logistica en Berlín en su edición de 2026, el encuentro de referencia del comercio de frutas y hortalizas. En Expoalimentaria 2026, en Lima, las empresas peruanas registraron 646 contactos comerciales y más de 7.3 millones de dólares en expectativas de negocio.",
        },
      },
      {
        h2: "Lo que te van a pedir antes de hablar de precio",
        parrafo:
          "Una conversación con un importador serio se cae casi siempre en el mismo punto: cuando pide documentación y la empresa tarda dos semanas en reunirla. Tener esto listo antes de la primera feria es lo que separa a quien consigue clientes de quien consigue tarjetas.",
        tabla: {
          cabeceras: ["Qué pide", "Por qué", "Cómo debe estar"],
          filas: [
            ["Ficha técnica del producto", "Para verificar que cumple su especificación", "En inglés, con calibres, presentación y vida útil"],
            ["Certificaciones vigentes", "Es requisito de su propio cliente, no capricho", "Con fecha de vigencia visible y descargables"],
            ["Volúmenes y ventanas de campaña", "Para saber si encajas en su calendario", "Por semana o por mes, con honestidad"],
            ["Capacidad de planta y proceso", "Para evaluar el riesgo de incumplimiento", "Fotos reales, no renders ni fotos de archivo"],
            ["Referencias de otros destinos", "Para confiar en que ya exportaste", "Mercados y años, sin romper confidencialidad"],
          ],
          nota: "La mejor respuesta a «¿pueden cumplir?» es mandar el expediente completo el mismo día. La velocidad de respuesta documenta seriedad mejor que cualquier presentación.",
        },
      },
      {
        h2: "La web y el material que se usan",
        parrafo:
          "La web de una agroexportadora no se parece a la de un negocio de consumo, porque su trabajo es otro: permitir que el comprador verifique. Un comprador la abre después de conocerte y antes de responderte, y lo que busca es confirmar que eres quien dijiste ser.",
        bullets: [
          { titulo: "En inglés, completa, no traducida a medias", texto: "una web mitad en español es una señal de que la operación de exportación también está a medias." },
          { titulo: "Fichas de producto descargables", texto: "una por producto, con especificaciones. Es lo que el comprador reenvía dentro de su empresa, y esa es la pieza que decide." },
          { titulo: "Certificaciones visibles y con vigencia", texto: "no en una imagen pequeña en el pie de página: en una sección propia y verificable." },
          { titulo: "Fotos reales del fundo y la planta", texto: "el video de dron del campo y de la línea de proceso vale más que cualquier texto. Lo que no se puede ver, se duda." },
          { titulo: "Un contacto que responda en horario de su huso", texto: "si el importador escribe en su mañana y recibe respuesta al día siguiente, se enfría. Es un detalle operativo que cuesta clientes." },
        ],
      },
      {
        h2: "El seguimiento posferia, donde se cae todo",
        parrafo:
          "Aquí se pierde la mayor parte de la inversión del rubro. Una empresa gasta en pasajes, stand y material, vuelve con sesenta tarjetas y escribe a todas la misma semana con un «fue un gusto conocerlos». Dos meses después no hay una sola negociación abierta, y la conclusión equivocada es que la feria no sirvió.",
        pasos: [
          { titulo: "Clasifica los contactos el mismo día", texto: "en caliente, tibio y descarte, con una nota de qué se habló. Al tercer día ya nadie recuerda quién era quién." },
          { titulo: "Escribe en 48 horas y con algo concreto", texto: "la ficha del producto que le interesó y una propuesta de siguiente paso. El correo genérico no se responde." },
          { titulo: "Acuerda una fecha, no una intención", texto: "una videollamada, el envío de una muestra, una cotización con fecha de validez. Sin fecha no hay proceso." },
          { titulo: "Sostén el contacto durante meses", texto: "con información útil: inicio de campaña, resultados de calidad, una certificación nueva. El ciclo es largo y gana quien sigue presente cuando el comprador necesita cambiar de proveedor." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "La cuenta que conviene hacer",
          texto: "Divide todo lo que te costó la feria entre el número de contactos que siguen abiertos tres meses después. Si ese número es cero, el problema no fue la feria: fue que nadie se hizo cargo del seguimiento, y eso es mucho más barato de arreglar que dejar de ir.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cómo conseguir clientes para exportar desde Perú?",
        a: "Por tres vías que se complementan: ferias internacionales del rubro, los programas de Promperú —la Ruta Exportadora ofrece asesoría, estudios de mercado, ruedas de negocio y pabellón oficial— y prospección directa a importadores. Las tres exigen lo mismo de fondo: material técnico en inglés y capacidad de responder rápido cuando pidan documentación.",
      },
      {
        q: "¿Vale la pena ir a una feria internacional?",
        a: "Vale si vas preparado y si hay alguien encargado del seguimiento al volver. El gasto en pasajes y stand se justifica por los contactos que siguen abiertos tres meses después, no por las tarjetas recogidas. La mayoría de empresas que concluye que la feria no sirvió en realidad no hizo seguimiento.",
      },
      {
        q: "¿Qué es la Ruta Exportadora de Promperú?",
        a: "Es el programa con el que Promperú acompaña a empresas peruanas a exportar: asesorías personalizadas, capacitaciones, diagnóstico de capacidades, estudios de mercado, participación en ruedas de negocio y ferias internacionales, acompañamiento para certificaciones y acceso a plataformas como Perú Marketplace y exportemos.pe.",
      },
      {
        q: "¿Necesito la web en inglés?",
        a: "Sí, y completa. Una web traducida a medias transmite que la operación de exportación también está a medias. Lo más importante son las fichas técnicas descargables por producto: es la pieza que el comprador reenvía dentro de su propia empresa, y ahí se decide.",
      },
      {
        q: "¿Sirven las redes sociales para una agroexportadora?",
        a: "Sirven para credibilidad y para reclutar talento, no para captar importadores. Un comprador puede mirar tu perfil para verificar que la empresa está activa, pero no va a encontrarte ahí. El esfuerzo rinde mucho más en la web técnica, las certificaciones visibles y el seguimiento comercial.",
      },
      {
        q: "¿Cuánto tarda cerrar un cliente de exportación?",
        a: "Meses, y conviene planificarlo así desde el inicio. La decisión pasa por varias personas y suele atarse al calendario de campaña del comprador. Por eso el seguimiento constante vale más que el primer impacto: ganas cuando sigues presente en el momento en que necesita cambiar de proveedor.",
      },
    ],
    cierre: "En Suggestion armamos la web técnica, el material de feria y el seguimiento comercial de agroexportadoras que necesitan que el importador pueda verificarlas.",
    moneyPage: { label: "Ver marketing para agroexportación", href: "/marketing-agroexportacion" },
    relacionados: ["marketing-para-agroexportadoras", "que-es-un-crm", "cuanto-cuesta-una-pagina-web-en-peru"],
  },
  // ------------------------------------------------------------------
  // Keyword research del 2026-11-14 (lote 2). Reglas de siempre: rangos de
  // mercado con fecha y fuente, nunca tarifas de Suggestion en el cuerpo; la
  // derivación va en `cierre` y `moneyPage`. Los rangos que ya estaban
  // publicados (octubre 2026) se reutilizan tal cual para no contradecirnos.
  // ------------------------------------------------------------------
  {
    // «crm inmobiliario» (100–1K) y «mejor crm inmobiliario» (CPC S/20.86).
    slug: "crm-inmobiliario",
    categoria: "inmobiliario",
    title: "CRM Inmobiliario: Qué Debe Tener y Cómo Elegirlo",
    description:
      "Qué debe tener un CRM para inmobiliarias: leads que entran solos, inventario de lotes, etapas hasta la separación y el origen de cada venta. Cómo elegirlo.",
    h1: "CRM inmobiliario: qué debe tener para que no se pierda ningún lead",
    excerpt:
      "Una inmobiliaria no pierde ventas por falta de interesados. Las pierde en el WhatsApp personal de un asesor, en un cuaderno o en un lead que entró un sábado a las once de la noche y nadie vio hasta el lunes.",
    enCorto: [
      "Un CRM inmobiliario tiene que hacer seis cosas: recibir los leads solo, repartirlos a los asesores, registrar cada contacto, saber qué lotes quedan, mostrar en qué etapa está cada uno y decir de qué campaña vino cada venta.",
      "Las etapas mínimas son: lead, contactado, visita agendada, visita realizada, separación y venta. Sin ellas no hay embudo, hay una lista de nombres.",
      "Antes de elegir, pregunta si se conecta solo con tus formularios de Meta y con WhatsApp, si tu asesor lo usa desde el celular y si los datos se pueden exportar.",
    ],
    // 10-dic-2026: lleva a CierraLead (caja a media lectura, «En corto» y cierre).
    // Solo botones y enlaces: «actualizado» no cambia.
    cierralead: {
      texto:
        "CierraLead, el CRM que hicimos en Suggestion para equipos de venta, hace sonar cada lead de Meta o TikTok en el celular del asesor en segundos, aunque esté en el proyecto, y avisa al supervisor si en 15 minutos nadie lo llamó.",
    },
    imagen: { src: "/assets/servicios/crm-cierralead-aviso-celular.webp", alt: "Celular con el aviso de CierraLead «Nuevo lead · Meta» de una persona que pide el precio de un lote de 120 m²", w: 1200, h: 750 },
    date: "2026-11-14",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Por qué un CRM genérico se queda corto en inmobiliaria",
        parrafo:
          "Un CRM de ventas genérico sirve para ordenar contactos. La venta inmobiliaria tiene cuatro cosas que lo complican: vendes unidades que se agotan, los contactos llegan a cualquier hora, hay varios asesores y la decisión tarda semanas.",
        bullets: [
          { titulo: "El inventario manda", texto: "el lote 14 de la manzana B no se puede ofrecer dos veces. El CRM tiene que saber qué está disponible, qué está separado y qué ya se vendió." },
          { titulo: "Los leads llegan a cualquier hora", texto: "los formularios de Meta y los mensajes de WhatsApp entran de noche y en fin de semana. Si nadie los ve hasta el lunes, ya los atendió otro proyecto." },
          { titulo: "Hay varios asesores", texto: "sin un reparto claro, unos se quedan con los mejores contactos y otros con ninguno, y los leads se pisan." },
          { titulo: "La venta tarda", texto: "entre el primer mensaje y la separación pasan semanas. Si el seguimiento depende de la memoria del asesor, la mitad se enfría." },
        ],
      },
      {
        h2: "Lo que debe tener",
        parrafo:
          "No hace falta un sistema enorme. Hace falta que estas funciones existan y que el equipo las use todos los días.",
        tabla: {
          cabeceras: ["Función", "Para qué sirve", "Si no la tiene"],
          filas: [
            ["Captura automática de leads", "Los formularios de Meta, la web y WhatsApp entran solos, con su campaña de origen", "Alguien copia a mano y se pierden contactos y orígenes"],
            ["Reparto entre asesores", "Cada lead tiene un responsable desde el primer minuto, con aviso", "Leads que nadie atiende o que atienden dos"],
            ["Historial y próxima acción", "Cada llamada, mensaje y visita queda anotada, con la siguiente tarea y su fecha", "El seguimiento depende de la memoria"],
            ["Inventario por proyecto", "Estado de cada lote o departamento: disponible, separado, vendido", "Se ofrece lo que ya no está"],
            ["Etapas del embudo", "Saber cuántos contactos hay en cada paso y dónde se caen", "Una lista de nombres sin diagnóstico"],
            ["Origen de cada venta", "La campaña queda guardada en el lead y llega hasta la venta", "Nadie puede decir qué publicidad funcionó"],
          ],
          nota: "Si solo pudieras exigir una, exige la última. Es la que permite decidir dónde poner la plata del mes siguiente.",
        },
      },
      {
        h2: "Las etapas que conviene usar",
        parrafo:
          "Las etapas tienen que describir lo que pasa en una venta inmobiliaria, no lo que trae el sistema por defecto. Estas seis alcanzan para casi cualquier proyecto de lotes o departamentos.",
        pasos: [
          { titulo: "Lead", texto: "dejó sus datos o escribió. Todavía nadie habló con él." },
          { titulo: "Contactado", texto: "un asesor habló con la persona y sabe para cuándo lo necesita y cómo piensa pagar." },
          { titulo: "Visita agendada", texto: "hay fecha y hora para ir al proyecto o a la sala de ventas." },
          { titulo: "Visita realizada", texto: "la persona fue. Es el número que mejor anticipa las ventas del mes siguiente." },
          { titulo: "Separación", texto: "dejó un monto para reservar una unidad concreta, que pasa a figurar como separada en el inventario." },
          { titulo: "Venta", texto: "se firmó. Aquí se cierra el ciclo con la campaña que trajo el lead." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Separa lo nuevo de lo antiguo",
          texto: "Un lead de hace tres meses que cierra hoy no es una venta de la publicidad de este mes. Si el CRM guarda la fecha de entrada de cada contacto, puedes separar lo que trajo la campaña de lo que cerró la cartera anterior, y tus números dejan de engordar solos.",
        },
      },
      {
        h2: "Cómo elegir el tuyo",
        parrafo:
          "Hay CRM generales muy conocidos, como HubSpot, Zoho o Pipedrive, y sistemas pensados solo para inmobiliarias. El nombre importa menos que las respuestas a estas cinco preguntas.",
        bullets: [
          { titulo: "¿Se conecta solo con tus formularios y con WhatsApp?", texto: "si cada lead hay que pasarlo a mano, en un mes el equipo deja de hacerlo." },
          { titulo: "¿Maneja inventario por proyecto?", texto: "si no, vas a tener el stock en una hoja aparte y las dos versiones nunca van a coincidir." },
          { titulo: "¿Tu asesor lo usa desde el celular?", texto: "el asesor está en el proyecto, no frente a una computadora. Registrar tiene que tomarle menos tiempo que no registrar." },
          { titulo: "¿Los datos son tuyos?", texto: "pregunta cómo se exportan los contactos y el historial. Tu base de clientes es lo más valioso que tienes." },
          { titulo: "¿Cuánto cuesta cuando crece el equipo?", texto: "muchos se cobran por usuario al mes. Haz la cuenta con el equipo que vas a tener, no con el de hoy." },
        ],
        enlaces: [{ label: "CierraLead, el CRM de Suggestion para inmobiliarias", href: "/servicios/crm-para-inmobiliarias" }],
      },
      {
        h2: "Los errores que hacen fracasar un CRM",
        parrafo: "Casi ningún CRM falla por el software. Falla por cómo se implementa.",
        bullets: [
          { titulo: "Instalarlo sin definir las etapas", texto: "si cada asesor entiende «interesado» a su manera, los reportes no significan nada." },
          { titulo: "Dejar que los leads entren al celular del asesor", texto: "cuando el asesor renuncia, se lleva la cartera. El número de WhatsApp tiene que ser de la empresa." },
          { titulo: "No medir el tiempo de primera respuesta", texto: "en lotes y departamentos, quien contesta primero suele quedarse con la visita." },
          { titulo: "Revisarlo solo a fin de mes", texto: "un CRM sirve si el jefe de ventas lo mira cada día: quién no tiene próxima acción, qué visita no se confirmó." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué es un CRM inmobiliario?",
        a: "Es el sistema donde una inmobiliaria registra a cada interesado desde que deja sus datos hasta que compra: quién lo atiende, qué conversaciones tuvo, si visitó el proyecto, qué unidad separó y de qué campaña vino. Se diferencia de un CRM genérico en que maneja inventario de lotes o departamentos y etapas pensadas para la venta inmobiliaria.",
      },
      {
        q: "¿Cuál es el mejor CRM inmobiliario?",
        a: "El que tu equipo use todos los días y que reciba solos los leads de tus formularios y de WhatsApp. Antes que la marca, revisa cinco cosas: conexión automática con tus canales, inventario por proyecto, uso desde el celular, exportación de datos y costo por usuario cuando el equipo crezca.",
      },
      {
        q: "¿Puedo empezar con una hoja de cálculo?",
        a: "Para un proyecto pequeño con uno o dos asesores, sí, si tiene columnas de origen, fecha de entrada, etapa y próxima acción. El límite llega cuando los leads entran solos de varias campañas y hay que repartirlos al instante: ahí la hoja ya no alcanza.",
      },
      {
        q: "¿Qué etapas debe tener el embudo inmobiliario?",
        a: "Seis alcanzan para casi cualquier proyecto: lead, contactado, visita agendada, visita realizada, separación y venta. La más importante para anticipar ventas es la visita realizada.",
      },
      {
        q: "¿El CRM sirve para medir la publicidad?",
        a: "Es lo único que permite medirla hasta la venta. Si la campaña queda guardada en el lead desde el primer contacto, al final del mes puedes dividir lo invertido entre las ventas que trajo cada campaña, en lugar de mirar solo cuántos formularios llegaron.",
      },
    ],
    cierre:
      "En Suggestion configuramos el CRM de inmobiliarias con el origen de cada lead guardado desde el primer contacto, para que al cerrar el mes sepas de qué campaña vino cada venta. Así se midió un caso de lotes: 18 lotes cerrados por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote (resultado medido al 29 de septiembre de 2026).",
    moneyPage: { label: "Ver el servicio de CRM para inmobiliarias de Suggestion", href: "/servicios/crm-para-inmobiliarias" },
    relacionados: ["chatbot-whatsapp-inmobiliaria", "que-es-un-crm", "como-conseguir-clientes-para-vender-terrenos"],
  },
  {
    // «paquetes de community manager» (CPC S/6.21). Los rangos de agencia son los
    // de cuanto-cobra-una-agencia (octubre 2026); el cálculo de planilla es aritmética
    // sobre un sueldo de ejemplo con las reglas del régimen general.
    slug: "cuanto-cobra-un-community-manager-en-peru",
    categoria: "marca",
    title: "Cuánto Cobra un Community Manager en Perú 2027 | Suggestion",
    description:
      "En Suggestion la gestión de redes cuesta S/800, S/1,500 o S/2,800 al mes más IGV. Los rangos del mercado por nivel y lo que cuesta tenerlo en planilla.",
    h1: "Cuánto cobra un community manager en Perú",
    excerpt:
      "Hay avisos que piden planificar, diseñar, grabar y editar video por S/600 al mes, y hay equipos que cobran diez veces más. Las dos cosas se llaman community manager, y no son el mismo trabajo.",
    enCorto: [
      "En Suggestion la gestión de redes cuesta S/800 al mes con 2 redes y 12 publicaciones, S/1,500 con 3 redes, 24 publicaciones y 4 reels, y S/2,800 con 4 redes o más y publicaciones diarias. Precios más IGV.",
      "En el mercado formal peruano, en octubre de 2026, un community manager júnior para una red cobraba de S/1,500 a S/2,500 al mes, y uno sénior con varias redes y pauta básica de S/2,500 a S/4,500, antes de IGV.",
      "En planilla, en el régimen general, un sueldo de S/2,000 le cuesta a la empresa unos S/2,738 al mes, casi 37 % más, por gratificaciones, CTS y EsSalud.",
      "La inversión en anuncios no va incluida en el pago mensual: se paga aparte, directo a la plataforma.",
    ],
    whatsappEnCorto: {
      label: "¿Quieres saber qué plan corresponde a tus redes? Escríbenos por WhatsApp",
      mensaje: "Hola Suggestion, leí cuánto cobra un community manager. Quiero saber qué plan de redes corresponde a mi negocio. Rubro: … Redes que uso: …",
    },
    imagen: { src: "/assets/blog/hero-cuanto-cobra-un-community-manager-en-peru.webp", alt: "Lo que cobra un community manager en Perú, de S/1,500 a S/8,000 al mes, y el costo en planilla de un sueldo de S/2,000: S/2,738 para la empresa", w: 1200, h: 750 },
    date: "2026-11-14",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Lo que cobra Suggestion por gestionar tus redes",
        parrafo:
          "Son tres planes mensuales con el alcance escrito: cuántas redes, cuántas publicaciones y cuántos videos. Así se sabe qué se paga antes de empezar.",
        tabla: {
          cabeceras: ["Plan de redes sociales", "Precio al mes", "Alcance"],
          filas: [
            ["Inicial", "S/800", "2 redes sociales y 12 publicaciones al mes"],
            ["Negocio", "S/1,500", "3 redes sociales, 24 publicaciones y 4 reels al mes"],
            ["Premium", "S/2,800", "4 redes o más y publicaciones diarias"],
          ],
          nota: "Precios de Suggestion, más IGV. La inversión en anuncios va aparte.",
        },
        enlaces: [{ label: "Planes y precios de gestión de redes sociales", href: "/servicios/redes-sociales" }],
      },
      {
        h2: "Los rangos del mercado peruano",
        parrafo:
          "El precio depende de cuánto trabajo hay detrás. No es lo mismo publicar en una red con piezas que tú mandas que llevar tres redes, producir video, responder mensajes y manejar la pauta.",
        tabla: {
          cabeceras: ["Nivel", "Mensual"],
          filas: [
            ["Community manager júnior, una red", "de S/1,500 a S/2,500"],
            ["Community manager sénior, varias redes y pauta básica", "de S/2,500 a S/4,500"],
            ["Community manager líder con equipo", "de S/4,500 a S/8,000"],
          ],
          nota: "Rangos del mercado formal peruano publicados por otra agencia del Perú en su tarifario de 2026, consultados el 4 de octubre de 2026, antes de IGV. Son referencias de mercado, no una cotización.",
        },
        nota: {
          tipo: "aviso",
          titulo: "Cuando el precio es demasiado bajo",
          texto: "En mayo de 2026 un aviso freelance en Lima ofrecía S/600 al mes por planificar contenidos, grabar y editar video y diseñar piezas. A ese precio alguien está haciendo cuatro trabajos a medias, o ninguno con el tiempo que necesita. Un precio bajo solo se sostiene cuando el alcance es corto y está escrito: cuántas redes, cuántas publicaciones y quién produce el video.",
        },
      },
      {
        h2: "Lo que cuesta tenerlo en planilla",
        parrafo:
          "Contratar a alguien en planilla parece más barato porque se compara el sueldo con el pago mensual a una agencia. Pero el sueldo no es el costo. En el régimen laboral general, la empresa paga además dos gratificaciones al año, la CTS y el aporte a EsSalud. Así queda con un sueldo de ejemplo de S/2,000.",
        tabla: {
          cabeceras: ["Concepto", "Al año"],
          filas: [
            ["12 sueldos, incluido el mes de vacaciones", "S/24,000"],
            ["2 gratificaciones, julio y diciembre", "S/4,000"],
            ["Bonificación extraordinaria del 9 % sobre las gratificaciones", "S/360"],
            ["EsSalud, 9 % de los sueldos", "S/2,160"],
            ["CTS, un sueldo más un sexto de la gratificación", "S/2,333"],
            ["Total para la empresa", "S/32,853, unos S/2,738 al mes"],
          ],
          nota: "Cálculo propio sobre un sueldo de ejemplo, con las reglas del régimen general: gratificaciones (Ley 27735), bonificación extraordinaria (Ley 30334), CTS (D. S. 001-97-TR) y EsSalud (Ley 26790). No incluye asignación familiar, seguro de vida ley, equipo ni software. En los regímenes de micro y pequeña empresa las cargas son menores: tu contador te dice cuál te corresponde.",
        },
      },
      {
        h2: "Qué debe incluir un plan",
        parrafo:
          "Dos propuestas con el mismo precio pueden traer cosas muy distintas. Pide que el plan diga esto por escrito antes de comparar.",
        bullets: [
          { titulo: "Cuántas publicaciones y de qué tipo", texto: "no es lo mismo una imagen fija que un video corto grabado y editado. El video es lo que más trabajo lleva y lo que más alcance consigue." },
          { titulo: "Quién produce las fotos y los videos", texto: "si el plan solo diseña con lo que tú mandas, alguien en tu empresa va a tener que grabar todas las semanas." },
          { titulo: "Si responde mensajes y comentarios, y en qué horario", texto: "en muchas empresas por ahí entran los clientes. Si nadie contesta, la publicación no sirvió de nada." },
          { titulo: "Si maneja la pauta", texto: "publicar sin invertir llega a pocas personas. Pregunta si el plan incluye configurar y optimizar anuncios, y recuerda que la inversión va aparte." },
          { titulo: "Qué reporte vas a recibir", texto: "pide que muestre mensajes, contactos o ventas, no solo «me gusta» y seguidores." },
        ],
      },
      {
        h2: "Freelance, planilla o agencia",
        parrafo: "Las tres funcionan. Lo que cambia es quién cubre lo que una sola persona no alcanza a hacer.",
        tabla: {
          cabeceras: ["Opción", "Le conviene a", "Qué cuidar"],
          filas: [
            ["Freelance", "Un negocio con una o dos redes y contenido sencillo", "Que no dependa todo de una persona que puede irse o enfermarse"],
            ["En planilla", "Empresas con mucho volumen de contenido y de mensajes diarios", "El costo real y quién lo supervisa"],
            ["Agencia", "Quien necesita estrategia, diseño, video y pauta juntos", "Que el pago mensual no se coma lo que queda para anuncios"],
          ],
          nota: "Compara cuánto te cuesta cada cliente que llega por redes con cada opción.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cobra un community manager en Perú?",
        a: "En octubre de 2026, en el mercado formal, un community manager júnior para una red cobraba de S/1,500 a S/2,500 al mes; uno sénior con varias redes y pauta básica, de S/2,500 a S/4,500; y un líder con equipo, de S/4,500 a S/8,000. Son montos antes de IGV y sin la inversión en anuncios. En Suggestion la gestión de redes cuesta S/800, S/1,500 o S/2,800 al mes más IGV, según el número de redes y de publicaciones.",
      },
      {
        q: "¿El precio incluye la publicidad pagada?",
        a: "No. El pago mensual cubre el trabajo: planificar, diseñar, publicar, responder y optimizar. Lo que se invierte en anuncios se le paga directo a la plataforma y conviene que salga de una cuenta publicitaria a nombre de tu empresa.",
      },
      {
        q: "¿Es más barato contratar un community manager en planilla?",
        a: "No siempre. En el régimen general, un sueldo de S/2,000 le cuesta a la empresa unos S/2,738 al mes por gratificaciones, CTS y EsSalud, sin contar equipo, software ni supervisión. En los regímenes de micro y pequeña empresa las cargas son menores.",
      },
      {
        q: "¿Cuántas publicaciones debe hacer al mes?",
        a: "No hay un número correcto: depende de tu rubro y de lo que tengas para mostrar. Son mejores pocas publicaciones constantes y buenas que muchas de relleno. Lo que sí conviene fijar por escrito es la cantidad, los formatos y quién produce las fotos y los videos.",
      },
      {
        q: "¿Qué diferencia hay entre un community manager y una agencia?",
        a: "Un community manager es una persona que gestiona tus redes. Una agencia suma estrategia, diseño, producción de video y manejo de pauta con un equipo. Para una o dos redes con contenido sencillo puede bastar una persona; cuando las redes tienen que traer clientes medibles, suele hacer falta más.",
      },
    ],
    cierre:
      "En Suggestion la gestión de redes se mide en clientes y no en seguidores. Cuesta S/800, S/1,500 o S/2,800 al mes más IGV, según el número de redes y de publicaciones; la inversión en anuncios va aparte. En la página del servicio está el alcance de cada plan; por WhatsApp te decimos cuál corresponde a tus redes.",
    moneyPage: { label: "Ver planes y precios de redes sociales", href: "/servicios/redes-sociales" },
    relacionados: ["cuanto-cobra-una-agencia-de-marketing-digital-en-peru", "cuanto-cuesta-publicidad-en-facebook-e-instagram-en-peru"],
  },
  {
    // «publicidad en facebook precios», «facebook ads precios». Los costos de medios son
    // los mismos de cuanto-invertir-en-ads-peru (octubre 2026). El presupuesto mínimo
    // sale de la regla de Meta de ~50 resultados por semana. Caso Ceinys con sus
    // salvaguardas de docs-fuente/21: el 18 con su definición y fecha de corte, el 25 con el 7.
    slug: "cuanto-cuesta-publicidad-en-facebook-e-instagram-en-peru",
    categoria: "performance",
    title: "Publicidad en Facebook e Instagram: Precios en Perú",
    description:
      "Cuánto cuesta anunciar en Facebook e Instagram en Perú: costos de referencia por mil impresiones, clic y lead, el presupuesto mínimo que funciona y el IGV.",
    h1: "Cuánto cuesta la publicidad en Facebook e Instagram en Perú",
    excerpt:
      "Meta no tiene una lista de precios. Tú decides cuánto gastar y una subasta decide cuánto te cuesta cada resultado. Por eso conviene preguntar cuánto necesitas invertir para que funcione.",
    enCorto: [
      "Son dos pagos distintos: la inversión en anuncios, que se le paga a Meta, y la gestión. En Suggestion la gestión de Meta Ads cuesta S/800, S/1,500 o S/3,000 al mes más IGV, según las plataformas; la inversión en anuncios va aparte.",
      "Los anuncios no tienen tarifa fija: cada uno entra en una subasta. En octubre de 2026 el costo de referencia en Perú iba de S/8 a S/25 por mil impresiones y de S/3 a S/40 por lead, según el rubro.",
      "El presupuesto mínimo útil sale de multiplicar tu costo por resultado por 50, que son los resultados semanales que Meta necesita para aprender: con un lead de S/10, unos S/500 por semana.",
      "Aparte de los anuncios y la gestión se pagan la producción de las piezas y el IGV.",
    ],
    // 4-dic-2026: el 83 % de sus visitas llega desde ChatGPT y Gemini, lee el
    // «En corto» y se va (0 contactos en 28 días). Salida corta por WhatsApp.
    whatsappEnCorto: {
      label: "¿Quieres saber cuánto invertir en tu caso? Escríbenos por WhatsApp",
      mensaje: "Hola Suggestion, leí cuánto cuesta la publicidad en Facebook e Instagram. ¿Cuánto tendría que invertir para mi negocio? Rubro: … Ciudad: …",
    },
    imagen: { src: "/assets/blog/hero-cuanto-cuesta-publicidad-en-facebook-e-instagram-en-peru.webp", alt: "Costo de la publicidad en Facebook e Instagram en Perú: CPM de S/8 a S/25, lead de S/3 a S/40, y el presupuesto mínimo de S/500 por semana con un lead de S/10", w: 1200, h: 750 },
    date: "2026-11-14",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Los dos pagos: los anuncios y la gestión",
        parrafo:
          "Anunciar en Facebook e Instagram tiene dos costos que conviene no mezclar. La inversión en anuncios se le paga a Meta y la decides tú. La gestión es el trabajo de armar, medir y corregir las campañas. Esto es lo que cobra Suggestion por la gestión; la inversión en anuncios va aparte.",
        tabla: {
          cabeceras: ["Plan de gestión", "Precio al mes", "Plataformas"],
          filas: [
            ["Inicial", "S/800", "Una plataforma"],
            ["Negocio", "S/1,500", "Dos plataformas"],
            ["Empresa", "S/3,000", "Todas las plataformas"],
          ],
          nota: "Precios de Suggestion, más IGV. No incluyen la inversión en anuncios, que se paga directamente a la plataforma. El detalle de cada plan está en la página del servicio.",
        },
        enlaces: [{ label: "Planes y precios de gestión de Meta Ads", href: "/servicios/meta-ads" }],
      },
      {
        h2: "No hay tarifa: hay subasta",
        parrafo:
          "Cada vez que alguien abre Facebook o Instagram, Meta decide qué anuncio mostrarle entre todos los que compiten por esa persona. Tú no pagas un precio de lista: pones un presupuesto y la subasta define cuánto te cuesta cada impresión, clic o contacto.",
        bullets: [
          { titulo: "La competencia por tu público", texto: "si muchos anunciantes quieren a las mismas personas, el costo sube. Por eso educación o seguros pagan más que un restaurante." },
          { titulo: "La calidad del anuncio", texto: "Meta favorece los anuncios que la gente mira y con los que interactúa. Un mal anuncio cuesta más por resultado, no solo vende menos." },
          { titulo: "El objetivo que eliges", texto: "pagar por que te vean es barato; pagar por que te dejen sus datos cuesta más, porque es un resultado más difícil." },
          { titulo: "La época del año", texto: "cuando todos anuncian a la vez, como en campañas de fin de año, la subasta se encarece." },
        ],
      },
      {
        h2: "Los costos de referencia en Perú",
        parrafo: "Estos son los costos de medios —lo que se le paga a la plataforma— que publican otras agencias del Perú. Sirven para hacer números antes de empezar, no como promesa de lo que te va a costar a ti.",
        tabla: {
          cabeceras: ["Métrica", "Rango en Perú", "Qué significa"],
          filas: [
            ["CPM, costo por mil impresiones (rango habitual)", "de S/8 a S/25", "Lo que cuesta que tu anuncio se vea mil veces"],
            ["CPC en campañas de tráfico", "de S/0.20 a S/0.70", "Lo que cuesta cada clic hacia tu web"],
            ["Costo por lead", "de S/3 a S/40", "Lo que cuesta un contacto registrado (un lead)"],
            ["CPM en rubros competidos (educación, seguros)", "de S/15 a S/25", "Precio alto y mucha competencia por el mismo público"],
            ["CPM en consumo masivo (restaurantes, ropa)", "de S/5 a S/12", "Público amplio y menos pujas por el mismo espacio: por eso puede quedar por debajo del rango habitual"],
          ],
          nota: "Rangos publicados por otras agencias del Perú, consultados el 4 de octubre de 2026. Son costos de medios: lo que se le paga a la plataforma, sin la gestión.",
        },
      },
      {
        h2: "El presupuesto mínimo que funciona",
        parrafo:
          "Con muy poco se puede encender una campaña, pero no aprender. Meta necesita unos 50 resultados por semana en cada conjunto de anuncios para salir de la fase de aprendizaje y estabilizar el costo. De ahí sale la cuenta: tu costo por resultado por 50 es el presupuesto semanal mínimo de cada conjunto.",
        tabla: {
          cabeceras: ["Costo por lead", "Por semana", "Por día"],
          filas: [
            ["S/3", "S/150", "S/21"],
            ["S/10", "S/500", "S/71"],
            ["S/20", "S/1,000", "S/143"],
            ["S/40", "S/2,000", "S/286"],
          ],
          nota: "Cálculo propio: costo por lead multiplicado por 50 resultados semanales; el monto por día está redondeado. Si tu presupuesto no llega, es mejor optimizar por un resultado más frecuente, como iniciar una conversación por WhatsApp, que dividir poco dinero en muchos conjuntos.",
        },
      },
      {
        h2: "Lo que se paga además de los anuncios",
        parrafo: "El presupuesto de anuncios es la parte más visible, pero no la única. Conviene tener las cuatro cifras antes de decidir.",
        bullets: [
          { titulo: "La gestión", texto: "si la lleva una agencia, se cobra aparte: un monto fijo al mes o un porcentaje de la inversión, que en el mercado peruano suele ir del 12 % al 18 %. En Suggestion es un monto fijo: S/800, S/1,500 o S/3,000 al mes más IGV, según las plataformas." },
          { titulo: "Las piezas", texto: "fotos, videos y diseños. Un buen video corto suele rendir más que subir el presupuesto." },
          { titulo: "El IGV", texto: "si compras con RUC, el IGV de un servicio que te presta una empresa extranjera lo declaras y pagas tú, y normalmente lo usas como crédito fiscal. Sin RUC, revisa tu factura de Meta: desde el 1 de diciembre de 2024 los servicios digitales que empresas extranjeras prestan a personas en el Perú pagan IGV." },
          { titulo: "El tipo de cambio", texto: "si la cuenta publicitaria está en dólares, tu banco convierte cada cobro. Una cuenta en soles evita esa diferencia." },
        ],
        nota: {
          tipo: "info",
          titulo: "Fuente del IGV",
          texto: "Ley del IGV (utilización de servicios prestados por no domiciliados), Decreto Legislativo 1623, publicado en agosto de 2024, y Decreto Legislativo 1644, de septiembre de 2024, que fijó el inicio del cobro el 1 de diciembre de 2024. Es una orientación general: cómo se aplica a tu caso lo confirma tu contador.",
        },
        enlaces: [{ label: "Cuánto cobra un community manager en Perú", href: "/blog/marca/cuanto-cobra-un-community-manager-en-peru" }],
      },
      {
        h2: "El costo que importa: cuánto cuesta cada venta",
        parrafo:
          "El costo por lead que muestra Meta es una cifra intermedia. La que decide si la publicidad funciona es cuánto se invirtió por cada venta, y solo se puede calcular si cada contacto queda registrado con la campaña que lo trajo. Este es un resultado real, medido así: Grupo Inmobiliario Ceinys, venta de lotes, del 26 de agosto al 29 de septiembre de 2026.",
        tabla: {
          cabeceras: ["Grupo Inmobiliario Ceinys", "26 ago – 29 sep 2026"],
          filas: [
            ["Invertido en Meta Ads", "S/4,149.21 en 35 días"],
            ["Lotes cerrados por leads que entraron durante el período de pauta", "18"],
            ["Publicidad por lote vendido", "S/230.51"],
          ],
          nota: "Resultado medido al 29 de septiembre de 2026, publicado con autorización del cliente. En el período se cerraron 25 lotes en total; 7 los cerró cartera anterior a la campaña y por eso no entran en esta cuenta. La misma cuenta se hace en cualquier rubro: una marca de consumo cerró 15 contratos con S/2,500 de pauta, S/167 por contrato.",
        },
        enlaces: [
          { label: "Caso Ceinys: 18 lotes cerrados a S/230.51 de publicidad por lote", href: "/casos/ceinys-septiembre-2026" },
          { label: "Caso Granjas Bonanza: 15 contratos con S/2,500 de pauta", href: "/casos/granjas-bonanza" },
        ],
      },
      {
        h2: "Los errores que encarecen la publicidad",
        parrafo: "La mayoría de campañas caras lo son por cómo se armaron.",
        bullets: [
          { titulo: "Usar el botón «Promocionar»", texto: "suele optimizar para interacciones, no para contactos. Es la forma más rápida de pagar por «me gusta»." },
          { titulo: "Dividir poco dinero en muchos conjuntos", texto: "ninguno llega a los resultados que necesita para aprender y todos se quedan caros." },
          { titulo: "Apagar a los tres días", texto: "los primeros días son de aprendizaje y el costo es inestable. Evaluar ahí es apagar lo que iba a funcionar." },
          { titulo: "Medir solo el costo por lead", texto: "un lead barato que no contesta el teléfono es caro. Lo que hay que comparar es el costo por venta." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta un anuncio en Facebook en Perú?",
        a: "No tiene un precio fijo: tú defines el presupuesto y una subasta decide cuánto te cuesta cada resultado. En octubre de 2026 el costo de referencia en Perú iba de S/8 a S/25 por mil impresiones, de S/0.20 a S/0.70 por clic en campañas de tráfico y de S/3 a S/40 por lead, según el rubro.",
      },
      {
        q: "¿Cuál es el presupuesto mínimo para anunciar en Facebook e Instagram?",
        a: "Para encender una campaña alcanza con poco, pero para que Meta aprenda necesita unos 50 resultados por semana en cada conjunto de anuncios. Multiplica tu costo por resultado por 50: con un lead de S/10 son unos S/500 por semana. Si no llegas, optimiza por un resultado más frecuente, como iniciar una conversación.",
      },
      {
        q: "¿Instagram cuesta distinto que Facebook?",
        a: "Se compran en la misma subasta y desde la misma cuenta publicitaria. El costo cambia según la ubicación del anuncio y el público. Con las ubicaciones automáticas, Meta reparte el presupuesto donde consigue resultados más baratos.",
      },
      {
        q: "¿La publicidad en Facebook paga IGV?",
        a: "Sí. Si compras con RUC, el IGV de un servicio prestado por una empresa extranjera lo declaras y pagas tú, y normalmente lo puedes usar como crédito fiscal. Sin RUC, desde el 1 de diciembre de 2024 los servicios digitales que empresas extranjeras prestan a personas en el Perú pagan IGV. Confírmalo con tu contador.",
      },
      {
        q: "¿Conviene usar el botón «Promocionar publicación»?",
        a: "Para que más gente vea una publicación, puede servir. Para conseguir clientes, no es lo ideal: suele optimizar para interacciones. Una campaña creada desde el Administrador de anuncios, con objetivo de clientes potenciales o mensajes, mide y optimiza lo que te interesa.",
      },
    ],
    cierre:
      "En Suggestion armamos campañas de Meta Ads medidas hasta la venta, con la campaña de origen guardada en cada lead desde el primer contacto. La gestión parte de S/800 al mes más IGV, aparte de la inversión en anuncios. En la página del servicio está lo que incluye cada plan; por WhatsApp te decimos cuánto invertir según tu rubro.",
    moneyPage: { label: "Ver planes y precios de Meta Ads", href: "/servicios/meta-ads" },
    relacionados: ["cuanto-invertir-en-ads-peru", "cpl-vs-roas", "cuanto-cobra-una-agencia-de-marketing-digital-en-peru"],
  },
  {
    // «tienda virtual precio». El rango de construcción es el de
    // cuanto-cuesta-una-pagina-web-en-peru (octubre 2026). Shopify y pasarelas: rangos
    // publicados en 2026 por guías y comparativas, sin nombrar tarifas de cada pasarela.
    slug: "cuanto-cuesta-una-tienda-virtual-en-peru",
    categoria: "conversion",
    title: "Cuánto Cuesta una Tienda Virtual en Perú 2027 | Suggestion",
    description:
      "Cuánto cuesta hacer una tienda virtual en Perú y cuánto mantenerla: construcción, plataforma, comisiones por venta, facturación electrónica y lo que se olvida.",
    h1: "Cuánto cuesta una tienda virtual en Perú",
    excerpt:
      "El precio de construir una tienda virtual es la mitad de la cuenta. La otra mitad se paga cada mes y con cada venta, y casi nunca aparece en la primera cotización.",
    enCorto: [
      "En Suggestion la tienda en línea cuesta S/8,000 por proyecto más IGV, con catálogo, pasarela de pagos, inventario y 3 meses de soporte. Si vendes pocos productos, una landing page de S/1,500 más IGV puede bastar.",
      "En octubre de 2026 construir una tienda virtual en Perú iba desde S/2,500 hasta S/15,000, según productos, integraciones y diseño (rangos publicados por otras agencias).",
      "Cada venta paga una comisión a la pasarela de pago: en Perú las guías publicadas en 2026 la ubican entre 2.99 % y 5.50 % más IGV, según proveedor y volumen.",
      "Si usas una plataforma de suscripción como Shopify, suma su cuota mensual y, con una pasarela externa, su propia comisión por venta.",
    ],
    imagen: { src: "/assets/blog/hero-cuanto-cuesta-una-tienda-virtual-en-peru.webp", alt: "Tienda virtual de ejemplo y lo que cuesta: construirla de S/2,500 a S/15,000, la pasarela de 2.99 a 5.50 % por venta y Shopify Basic a US$39 al mes", w: 1200, h: 750 },
    date: "2026-11-14",
    actualizado: "2026-12-28",
    whatsappEnCorto: {
      label: "¿Quieres saber cuánto costaría tu tienda? Escríbenos por WhatsApp",
      mensaje: "Hola Suggestion, leí cuánto cuesta una tienda virtual. Quiero saber cuánto costaría la mía. Qué vendo: … Cuántos productos: …",
    },
    secciones: [
      {
        h2: "Lo que cobra Suggestion por una tienda virtual",
        parrafo:
          "El plan Tienda en línea de Suggestion cuesta S/8,000 por proyecto, más IGV. Incluye catálogo, pasarela de pagos, gestión de inventario, SEO avanzado y 3 meses de soporte. Las integraciones especiales se cotizan aparte. Si vendes uno o pocos productos, o cierras conversando por WhatsApp, una landing page de S/1,500 más IGV suele bastar para empezar.",
        enlaces: [{ label: "Tienda virtual: qué incluye el plan y su precio", href: "/servicios/tienda-virtual" }],
      },
      {
        h2: "Lo que cuesta construirla",
        parrafo:
          "La diferencia entre una tienda de S/2,500 y una de S/15,000 casi nunca es el diseño. Es cuántos productos y variantes maneja, con qué sistemas se conecta y cuánto trabajo hay en fotos y textos.",
        tabla: {
          cabeceras: ["Tipo de web", "Precio referencial", "Para qué sirve"],
          filas: [
            ["Landing de una sola página", "de S/300 a S/1,500", "Vender un producto o captar pedidos por WhatsApp"],
            ["Tienda virtual", "de S/2,500 a S/15,000", "Vender en línea, con pagos, stock y envíos"],
            ["Plataforma a medida", "de S/8,000 a S/50,000", "Procesos propios, usuarios o integraciones complejas"],
          ],
          nota: "Rangos publicados por otras agencias y estudios web del Perú, consultados el 4 de octubre de 2026. Son referencias de mercado, no una cotización.",
        },
      },
      {
        h2: "Lo que cuesta tenerla funcionando",
        parrafo: "Una vez en línea, la tienda tiene costos que se repiten. Estos son los que conviene sumar antes de decidir.",
        tabla: {
          cabeceras: ["Concepto", "Cómo se paga", "Referencia"],
          filas: [
            ["Pasarela de pago", "Comisión por cada venta con tarjeta", "De 2.99 % a 5.50 % más IGV, según proveedor y volumen"],
            ["Plataforma de suscripción", "Cuota mensual en dólares", "Shopify Basic: US$39 al mes, o US$29 con pago anual"],
            ["Comisión de la plataforma", "Por venta, si no usas su pasarela propia", "Shopify Basic: 2 % por venta"],
            ["Dominio y hosting", "Cada año", "En plataformas de suscripción el hosting va incluido"],
            ["Envíos", "Por pedido", "Depende del courier, el peso y el destino"],
            ["Mantenimiento", "Mensual o por bolsa de horas", "Actualizaciones, cambios y soporte"],
          ],
          nota: "Comisiones de pasarelas según guías del mercado peruano publicadas en 2026; precios de Shopify según comparativas publicadas entre marzo y abril de 2026. Confírmalos con cada proveedor antes de decidir: cambian y se negocian por volumen.",
        },
        dato: {
          cifra: "S/6.71",
          texto: "pagaría en comisiones una venta de S/100 en Shopify Basic con una pasarela externa que cobre 3.99 % más IGV: S/4.71 de la pasarela y S/2 de Shopify. Es un ejemplo con una tarifa dentro del rango publicado.",
          fuente: "Cálculo propio con los rangos de la tabla.",
        },
      },
      {
        h2: "Plataforma de suscripción, WordPress o a medida",
        parrafo: "Las tres sirven para vender. Cambian en cuánto pagas al inicio, cuánto pagas cada mes y cuánto control tienes.",
        tabla: {
          cabeceras: ["Opción", "Le conviene a", "Qué cuidar"],
          filas: [
            ["Plataforma de suscripción (Shopify y similares)", "Quien quiere empezar rápido sin preocuparse del servidor", "La cuota es en dólares y lo que pagas en comisiones crece con tus ventas"],
            ["WordPress con WooCommerce", "Quien quiere control y no pagar cuota de plataforma", "Hosting, seguridad y actualizaciones corren por tu cuenta"],
            ["A medida", "Negocios con procesos que ninguna plataforma resuelve", "Cuesta más al inicio y depende de quien la programó"],
          ],
          nota: "Para la mayoría de negocios que recién empiezan a vender en línea, una plataforma estándar bien configurada es mejor inversión que un desarrollo a medida.",
        },
      },
      {
        h2: "Lo que casi nadie presupuesta",
        parrafo: "Estos costos no aparecen en la cotización de la web, pero deciden si la tienda vende o se queda vacía.",
        bullets: [
          { titulo: "Las fotos de producto", texto: "una tienda con fotos de celular vende menos que la misma tienda con fotos buenas. Alguien tiene que hacerlas, una por producto y por variante." },
          { titulo: "La carga del catálogo", texto: "subir cien productos con descripción, precio, medidas y stock es trabajo de días. Si no lo haces tú, va en el presupuesto." },
          { titulo: "La facturación electrónica", texto: "cada venta necesita su boleta o factura electrónica. Conectar la tienda con tu sistema de facturación ahorra horas cada semana." },
          { titulo: "La publicidad", texto: "una tienda nueva no recibe visitas sola. Sin un presupuesto para traer tráfico, la tienda existe pero nadie la ve." },
          { titulo: "La atención por WhatsApp", texto: "muchos clientes preguntan antes de comprar. Si nadie contesta rápido, el carrito se abandona." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Antes de construir",
          texto: "Si todavía no sabes qué productos se venden más, empieza con un catálogo en WhatsApp o una landing y mide. Construir una tienda completa sobre productos que no rotan es la forma más cara de averiguarlo.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta una tienda virtual en Perú?",
        a: "En octubre de 2026 construirla iba desde S/2,500 hasta S/15,000 según productos, integraciones y diseño, y una plataforma a medida podía llegar a S/50,000. A eso se suman costos que se repiten: la comisión de la pasarela por cada venta, la cuota de la plataforma si es de suscripción, el dominio, el hosting y el mantenimiento.",
      },
      {
        q: "¿Cuánto cobra una pasarela de pago por venta en Perú?",
        a: "Las guías del mercado peruano publicadas en 2026 ubican la comisión entre 2.99 % y 5.50 % más IGV por venta con tarjeta, según el proveedor y el volumen. Algunas cobran además un monto fijo por transacción. Pide la tarifa por escrito: con volumen se negocia.",
      },
      {
        q: "¿Cuánto cuesta Shopify al mes?",
        a: "Según comparativas publicadas en 2026, el plan Basic cuesta US$39 al mes, o US$29 al mes con pago anual. Si cobras con una pasarela externa en lugar de Shopify Payments, Shopify suma una comisión del 2 % por venta en ese plan. Confírmalo en su página de precios, porque cambian.",
      },
      {
        q: "¿Qué es mejor, Shopify o WooCommerce?",
        a: "Shopify es más rápido de poner en marcha y no te preocupas del servidor, pero cobra cuota mensual en dólares y comisión por venta si usas otra pasarela. WooCommerce no tiene cuota de plataforma, pero el hosting, la seguridad y las actualizaciones corren por tu cuenta. Depende de cuánto quieras controlar y de quién la va a mantener.",
      },
      {
        q: "¿Necesito facturación electrónica para vender en línea?",
        a: "Si vendes como empresa, cada venta necesita su comprobante electrónico, boleta o factura. Conviene que la tienda se conecte con tu sistema de facturación para que el comprobante salga solo con cada pedido.",
      },
    ],
    cierre:
      "En Suggestion la tienda en línea cuesta S/8,000 por proyecto más IGV, con pagos, catálogo y medición configurados, y te decimos qué costos vas a tener cada mes antes de empezar. Por WhatsApp te decimos si te conviene una tienda completa o una landing page.",
    moneyPage: { label: "Ver el plan y el precio de tienda virtual", href: "/servicios/tienda-virtual" },
    relacionados: ["cuanto-cuesta-una-pagina-web-en-peru", "crear-pagina-web-wix-vs-profesional", "como-vender-por-whatsapp-paso-a-paso"],
  },
  {
    // «como vender maquinaria pesada». Lo propio que se puede decir está publicado:
    // 19 marcas de vehículos con línea amarilla e XCMG (sectores.ts) y el lanzamiento
    // XCMG · Dercomaq en Ica (portafolio). Sin cifras de ventas de ningún cliente.
    slug: "como-vender-maquinaria-pesada",
    categoria: "automotriz",
    title: "Cómo Vender Maquinaria Pesada en Perú | Suggestion",
    description:
      "Cómo vender maquinaria pesada: quién decide la compra, qué canales traen compradores reales, qué contenido piden y cómo hacer que la demostración cierre.",
    h1: "Cómo vender maquinaria pesada: del primer contacto a la demostración",
    excerpt:
      "Quien compra una excavadora no compra un vehículo: compra horas de trabajo, repuestos disponibles y un servicio técnico que conteste. El marketing que vende maquinaria habla de eso, no de la pintura.",
    enCorto: [
      "La compra de maquinaria pesada la decide una empresa, casi siempre en comité, y toma meses. El marketing tiene que acompañar todo ese tiempo.",
      "Los compradores buscan ficha técnica, consumo, repuestos, servicio técnico y financiamiento. El contenido que responde eso vende más que la foto de la máquina.",
      "La demostración o el evento con la máquina presente es donde se decide la compra: todo lo anterior existe para llevar ahí a quien puede comprar.",
    ],
    imagen: { src: "/assets/blog/hero-como-vender-maquinaria-pesada.webp", alt: "Línea de maquinaria XCMG exhibida en el patio del local, en Ica", w: 1200, h: 750 },
    date: "2026-11-14",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Quién compra y cómo decide",
        parrafo:
          "El comprador de línea amarilla no se parece al de un auto. Es una empresa constructora, minera, agrícola o municipal, y la decisión pasa por varias personas que miran cosas distintas.",
        tabla: {
          cabeceras: ["Quién", "Qué le importa", "Qué necesita ver"],
          filas: [
            ["El dueño o gerente", "Retorno de la inversión y financiamiento", "Costo por hora de trabajo y opciones de pago"],
            ["El jefe de operaciones", "Rendimiento en su tipo de obra", "Ficha técnica y la máquina trabajando"],
            ["El jefe de mantenimiento", "Repuestos y servicio técnico", "Taller, stock de repuestos y tiempos de atención"],
            ["Compras o finanzas", "Precio, garantía y condiciones", "Una cotización clara y comparable"],
          ],
          nota: "Si tu marketing solo le habla a uno, los otros tres frenan la compra. Una buena campaña tiene una pieza para cada uno.",
        },
      },
      {
        h2: "Cómo vender maquinaria: los canales que traen compradores reales",
        parrafo:
          "Hay pocos compradores y cada uno vale mucho. Por eso importa menos llegar a mucha gente y más llegar a las empresas correctas en el momento en que están evaluando.",
        bullets: [
          { titulo: "Búsqueda en Google", texto: "quien busca «excavadora 20 toneladas precio» o «retroexcavadora en venta» ya está evaluando. Es el contacto más caliente que existe en este rubro." },
          { titulo: "Redes por zona y actividad", texto: "sirven para que las empresas de tu región te conozcan antes de necesitarte, y para volver a mostrarte a quien ya visitó tu web." },
          { titulo: "Ferias y eventos del sector", texto: "ahí está el comprador que vino a comparar. Una máquina bien exhibida y un equipo que sabe de números valen más que cualquier volante." },
          { titulo: "Visita directa a obra", texto: "para cuentas grandes, el vendedor que llega con la propuesta y la demostración agendada sigue siendo insustituible." },
          { titulo: "Tu base de clientes", texto: "quien ya te compró una máquina es el candidato más probable para la siguiente, y para recomendarte." },
        ],
      },
      {
        h2: "El contenido que el comprador busca",
        parrafo:
          "En este rubro la gente no quiere que la convenzan: quiere comparar. El contenido que gana es el que le da los datos que necesita para defender la compra frente a su comité.",
        bullets: [
          { titulo: "Ficha técnica completa", texto: "potencia, peso operativo, capacidad, consumo. Escrita, descargable y sin tener que pedirla por formulario." },
          { titulo: "Video de la máquina trabajando", texto: "en una obra real y en condiciones parecidas a las del comprador. Vale más que cualquier foto de catálogo." },
          { titulo: "Repuestos y servicio técnico", texto: "dónde está el taller, qué repuestos hay en stock y cómo se pide atención. Es lo que decide al jefe de mantenimiento." },
          { titulo: "Financiamiento", texto: "leasing, crédito directo o con bancos. Es la primera pregunta del gerente: respóndela antes de que la haga." },
          { titulo: "Testimonios de empresas parecidas", texto: "una constructora de tu zona contando cómo le fue convence más que cualquier anuncio." },
        ],
      },
      {
        h2: "La demostración es donde se vende",
        foto: foto("xcmg-linea-amarilla-ica", 7, "Maquinaria XCMG exhibida con su ficha técnica al pie durante el lanzamiento de línea amarilla en Ica", "Lanzamiento de la línea amarilla XCMG en Ica: cada máquina con su ficha técnica a la vista. Quien viene a comparar números tiene que encontrarlos delante, no pedirlos."),
        parrafo:
          "La maquinaria se decide cuando el comprador la ve, la escucha y, si se puede, la opera. Por eso todo el embudo existe para llevar a la demostración a las personas que pueden comprar.",
        pasos: [
          { titulo: "Convoca a quien decide, no a cualquiera", texto: "una lista corta de empresas que tienen obra y presupuesto rinde más que un evento lleno de curiosos." },
          { titulo: "Pon los números en el centro", texto: "ficha técnica visible junto a cada máquina, y alguien que sepa responder de consumo, rendimiento y repuestos." },
          { titulo: "Resuelve la logística antes", texto: "mover y posicionar maquinaria de ese porte condiciona el acceso, el piso y la hora de montaje. Se planifica antes del evento o no se resuelve." },
          { titulo: "Registra a cada asistente", texto: "nombre, empresa, qué máquina le interesó y para cuándo. Sin ese registro, el evento fue una fiesta y no una venta." },
          { titulo: "Haz seguimiento en los días siguientes", texto: "una cotización concreta y una llamada con fecha. El interés del evento se enfría rápido si nadie lo retoma." },
        ],
      },
      {
        h2: "Cómo medir si funciona",
        parrafo:
          "Con ciclos de meses, medir las ventas del mes engaña. Lo que conviene seguir son las señales que anticipan la venta.",
        bullets: [
          { titulo: "Contactos calificados", texto: "empresas con obra, presupuesto y fecha, no cualquier formulario." },
          { titulo: "Demostraciones y visitas realizadas", texto: "es el número que mejor predice las ventas del trimestre siguiente." },
          { titulo: "Cotizaciones enviadas y en evaluación", texto: "cuántas hay abiertas y hace cuánto. Una cotización sin seguimiento es una venta que se está perdiendo." },
          { titulo: "Origen de cada venta", texto: "anotado desde el primer contacto. Meses después nadie recuerda si vino de la feria, de Google o de un referido." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Dale tiempo a la medición",
          texto: "En camiones y maquinaria el cierre llega meses después del primer contacto. Evaluar una campaña a los siete días es apagar lo que estaba funcionando.",
        },
      },
    ],
    faq: [
      {
        q: "¿Cómo vender maquinaria pesada?",
        a: "Llegando a las empresas que tienen obra y presupuesto, dándoles los datos que necesitan para comparar —ficha técnica, consumo, repuestos, servicio técnico y financiamiento— y llevándolas a una demostración con la máquina presente. Después, seguimiento con cotización concreta y fecha.",
      },
      {
        q: "¿Sirve la publicidad digital para vender maquinaria?",
        a: "Sí, sobre todo la búsqueda en Google, porque quien busca un modelo o un tipo de máquina ya está evaluando. Las redes sirven para que las empresas de tu zona te conozcan y para volver a mostrarte a quien visitó tu web. Lo digital trae al comprador; la demostración cierra.",
      },
      {
        q: "¿Cuánto tarda en venderse una máquina?",
        a: "En maquinaria pesada el cierre suele llegar meses después del primer contacto, porque decide una empresa, a menudo en comité, y muchas veces hay financiamiento de por medio. Por eso conviene medir contactos calificados, demostraciones y cotizaciones, no solo ventas del mes.",
      },
      {
        q: "¿Qué debe tener una ficha de maquinaria en la web?",
        a: "Potencia, peso operativo, capacidad, consumo, fotos y video trabajando, garantía, disponibilidad de repuestos, ubicación del servicio técnico y opciones de financiamiento. Mejor si se puede descargar sin dejar datos: el comprador la va a reenviar a su comité.",
      },
      {
        q: "¿Conviene hacer un evento de lanzamiento?",
        a: "Si tienes una línea nueva o llegas a una región nueva, sí: es la forma más directa de que los compradores vean la máquina. Funciona si la convocatoria es dirigida, la ficha técnica está en el centro y cada asistente queda registrado para el seguimiento.",
      },
    ],
    cierre:
      "En Suggestion hemos atendido 19 marcas de vehículos entre livianos, camiones y línea amarilla (maquinaria pesada de construcción y movimiento de tierra), incluido el lanzamiento de XCMG en Ica y su demostración de tres días en Nazca: campañas, eventos con la máquina presente y el seguimiento que los convierte en ventas.",
    moneyPage: { label: "Ver marketing automotriz: servicios y casos", href: "/marketing-automotriz" },
    relacionados: ["leads-para-concesionarios", "publicidad-para-venta-de-autos", "marketing-automotriz-ejemplos"],
  },
  // ------------------------------------------------------------------
  // 2026-11-16: WhatsApp con IA y CRM. Demanda comprobada con el
  // autocompletado de Google (gl=pe): «chatbot para inmobiliarias», «chatbot
  // whatsapp inmobiliaria», «agente ia para inmobiliarias», «crm para whatsapp»
  // (+ business, gratis, api, con ia, precios). «chatbot para concesionarios»
  // no devuelve sugerencias: va como pregunta frecuente, no como página.
  // Sin tarifas ni cifras: las reglas de WhatsApp citadas son las de Meta
  // (precio por mensaje desde el 1-jul-2025; asistentes de uso general fuera
  // de la API desde el 15-ene-2026).
  // ------------------------------------------------------------------
  {
    slug: "chatbot-whatsapp-inmobiliaria",
    categoria: "inmobiliario",
    title: "Chatbot de WhatsApp para Inmobiliarias con IA | Suggestion",
    description:
      "Qué debe preguntar un agente de IA en el WhatsApp de una inmobiliaria, cuándo pasarle el lead al asesor y qué nunca debe prometer por su cuenta.",
    h1: "Chatbot de WhatsApp para inmobiliarias: qué debe hacer un agente de IA",
    excerpt:
      "Los interesados en un lote o un departamento escriben de noche y en fin de semana, justo cuando no hay asesores. Un agente de IA puede atenderlos al instante, pero solo sirve si sabe qué preguntar y cuándo pasarle la conversación a una persona.",
    enCorto: [
      "Un agente de IA en el WhatsApp de una inmobiliaria responde al instante y a cualquier hora, con la información del proyecto que tú apruebas.",
      "Su trabajo es calificar —qué busca, para cuándo y cómo piensa pagar— y agendar la visita. El cierre lo hace el asesor.",
      "Nunca debe dar descuentos, separar una unidad ni prometer plazos o financiamiento por su cuenta.",
      "Cada conversación tiene que quedar en el CRM con la campaña de origen; si no, no sabrás qué anuncio trajo la venta.",
    ],
    imagen: { src: "/assets/blog/hero-chatbot-whatsapp-inmobiliaria.webp", alt: "Agente de IA en WhatsApp que califica a un interesado en un lote y agenda la visita, con la ficha del lead calificado", w: 1200, h: 750 },
    date: "2026-11-16",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Por qué una inmobiliaria pierde leads en WhatsApp",
        parrafo:
          "Los anuncios de un proyecto generan mensajes a cualquier hora, y quien busca lote o departamento suele escribirle a varios proyectos la misma noche. El que contesta primero, y con información útil, se queda con la visita. El que contesta el lunes a media mañana le escribe a alguien que ya agendó en otro lado.",
        bullets: [
          { titulo: "Escriben fuera de horario", texto: "los anuncios corren de noche y en fin de semana; el equipo, no." },
          { titulo: "Preguntan lo mismo", texto: "ubicación, medidas, precio, servicios y forma de pago. Son respuestas que no necesitan a un asesor." },
          { titulo: "Se atiende por orden de llegada", texto: "el asesor responde de arriba abajo, no según quién está más cerca de comprar." },
          { titulo: "Se pierde el origen", texto: "si el chat entra al celular de un asesor, nadie sabe después qué anuncio lo trajo." },
        ],
      },
      {
        h2: "Qué hace el agente y qué hace el asesor",
        parrafo:
          "El error más común es pedirle al agente que venda. Su trabajo es otro: responder lo que ya está decidido, ordenar al interesado y dejarle al asesor una conversación lista para avanzar.",
        tabla: {
          cabeceras: ["Tarea", "Lo hace el agente", "Lo hace el asesor"],
          filas: [
            ["Dudas del proyecto", "Ubicación, medidas, servicios, documentos y formas de pago, con la información aprobada", "Lo que no está en esa información"],
            ["Calificar", "Pregunta qué busca, para cuándo, cómo piensa pagar y si ya conoce el proyecto", "Profundiza con quien está listo para avanzar"],
            ["Agendar la visita", "Ofrece los horarios disponibles y confirma la cita", "Recibe al cliente en el proyecto o en la sala de ventas"],
            ["Precios y descuentos", "Solo los precios que la empresa decidió publicar", "Cualquier descuento, campaña especial o negociación"],
            ["Separar una unidad", "Nunca", "Siempre, con el inventario al día"],
            ["Financiamiento", "Explica las opciones generales que ofrece la empresa", "Evalúa cada caso y confirma las condiciones"],
          ],
          nota: "La regla práctica: el agente informa y ordena; todo lo que compromete a la empresa lo confirma una persona.",
        },
      },
      {
        h2: "Las preguntas de calificación para lotes y departamentos",
        parrafo:
          "Cinco preguntas alcanzan para saber si el interesado está para visitar este mes o para recibir información y volver a escribirle más adelante. El agente las hace en conversación, no como un formulario.",
        pasos: [
          { titulo: "Qué busca", texto: "lote, departamento o casa; para vivir o para invertir. Cambia por completo lo que conviene contarle." },
          { titulo: "Dónde y de qué tamaño", texto: "confirma que el proyecto le sirve antes de seguir. Si busca otra zona, mejor decírselo pronto." },
          { titulo: "Para cuándo", texto: "comprar este mes y «el próximo año» son dos clientes distintos, con seguimientos distintos." },
          { titulo: "Cómo piensa pagar", texto: "al contado, con financiamiento directo o con crédito bancario. Define qué información necesita después." },
          { titulo: "Cuándo puede visitar", texto: "la visita es el paso que más acerca a la venta. Si hay interés, el agente propone horarios ahí mismo." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "No lo conviertas en un interrogatorio",
          texto: "Si el agente dispara cinco preguntas seguidas, la persona deja de responder. Primero contesta lo que le preguntaron y después hace una pregunta a la vez.",
        },
      },
      {
        h2: "Cuándo pasarle la conversación a una persona",
        parrafo:
          "El traspaso es el momento más delicado. Tiene que llegarle al asesor con un resumen —qué busca, para cuándo, cómo paga, qué preguntó— para que no vuelva a empezar desde cero. Conviene que el agente se presente como asistente desde el primer mensaje: nadie se molesta por hablar con un asistente, sí por descubrirlo tarde.",
        bullets: [
          { titulo: "Pide hablar con alguien", texto: "se respeta al instante, sin insistir con más preguntas." },
          { titulo: "Quiere visitar o separar", texto: "es la señal de compra: el asesor tiene que tomarla en minutos, no en horas." },
          { titulo: "Pregunta algo fuera de la información aprobada", texto: "mejor «te lo confirma un asesor» que una respuesta inventada." },
          { titulo: "Negocia o reclama", texto: "descuentos, quejas o problemas con un pago siempre van a una persona." },
          { titulo: "Escribe fuera de horario", texto: "el agente lo dice con honestidad, deja agendada la llamada o la visita, y el asesor encuentra el resumen al empezar el día." },
        ],
      },
      {
        h2: "Lo que pide WhatsApp para usar un agente de IA",
        parrafo:
          "Un agente de IA no funciona sobre el WhatsApp personal de un asesor. Necesita la plataforma de WhatsApp Business (la API), conectada al número de la empresa. Tres reglas que conviene conocer antes de empezar:",
        bullets: [
          { titulo: "El número es de la empresa", texto: "cuando un asesor se va, las conversaciones y los clientes se quedan." },
          { titulo: "La ventana de 24 horas", texto: "durante las 24 horas siguientes al último mensaje del cliente puedes responder con texto libre sin costo. Pasado ese plazo, solo puedes escribirle con plantillas aprobadas por Meta, que se cobran por mensaje." },
          { titulo: "Un agente de tu negocio, no un asistente general", texto: "desde el 15 de enero de 2026, las condiciones de la API no permiten ofrecer asistentes de IA de uso general. Un agente que atiende sobre tu proyecto sí está permitido." },
        ],
      },
      {
        h2: "Cómo saber si está funcionando",
        parrafo:
          "La cantidad de mensajes respondidos no dice nada. Lo que importa es si más interesados llegan a la visita y si esas visitas terminan en ventas. Compara contra las semanas anteriores al agente, con el mismo presupuesto de publicidad.",
        bullets: [
          { titulo: "Tiempo de primera respuesta", texto: "mídelo también de noche y en fin de semana, que es donde el agente cambia las cosas." },
          { titulo: "Conversaciones calificadas", texto: "cuántas terminan con las cinco respuestas y cuántas se cortan, y en qué pregunta." },
          { titulo: "Visitas agendadas y realizadas", texto: "las que agendó el agente, separadas de las que agendó el equipo." },
          { titulo: "Ventas por campaña", texto: "solo se pueden contar si el CRM guarda el origen de cada conversación desde el primer mensaje." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué es un chatbot para inmobiliarias?",
        a: "Es un asistente que responde en el WhatsApp de la inmobiliaria, a cualquier hora, las dudas frecuentes sobre un proyecto, hace preguntas para saber qué busca cada interesado y agenda visitas. Los de botones siguen un menú fijo; un agente de IA entiende lo que la persona escribe con sus palabras y responde con la información que la empresa aprobó.",
      },
      {
        q: "¿Un chatbot puede reemplazar al asesor inmobiliario?",
        a: "No, y no debería intentarlo. La compra de un lote o un departamento se decide con confianza y casi siempre después de una visita. El agente se encarga de que ningún interesado espere y de que el asesor reciba la conversación ordenada; la negociación y el cierre siguen siendo del asesor.",
      },
      {
        q: "¿Necesito WhatsApp Business?",
        a: "Para un agente de IA, sí: se conecta a la API de WhatsApp Business con el número de la empresa. La aplicación gratuita de WhatsApp Business trae mensajes de bienvenida, de ausencia y respuestas rápidas, que ayudan, pero no califican ni agendan.",
      },
      {
        q: "¿Qué pasa con los leads que escriben de noche?",
        a: "El agente responde en el momento, contesta las dudas del proyecto, hace las preguntas de calificación y propone horarios de visita. Al empezar el día, el asesor encuentra el resumen de cada conversación y sabe a quién llamar primero.",
      },
      {
        q: "¿Sirve también para concesionarios?",
        a: "Sí, con la misma lógica y otras preguntas: qué modelo y versión le interesa, si paga al contado o con crédito vehicular, si deja un auto en parte de pago y cuándo puede venir a una prueba de manejo. Igual que en inmobiliaria, el precio final y la negociación quedan en manos del asesor.",
      },
      {
        q: "¿Cuánto cuesta un agente de IA para una inmobiliaria?",
        a: "Depende del volumen de conversaciones, de las integraciones —CRM, calendario, formularios— y del costo de los mensajes de plantilla que cobra Meta. Al comparar propuestas, pide que te separen la implementación, la mensualidad y el costo de los mensajes.",
      },
    ],
    cierre:
      // FALTA DATO DEL DUEÑO: confirmar si hoy un agente de IA atiende la línea de Suggestion (se quitó «con uno atendemos nuestra propia línea las 24 horas») y si el agente de IA tiene precio propio.
      "En Suggestion configuramos agentes de IA para WhatsApp y los conectamos al CRM para que cada visita quede ligada a la campaña que la trajo.",
    moneyPage: { label: "Ver el servicio de agente de IA para WhatsApp", href: "/servicios/chatbot-whatsapp" },
    relacionados: ["crm-inmobiliario", "como-automatizar-whatsapp", "como-conseguir-clientes-para-vender-terrenos"],
  },
  {
    slug: "crm-para-whatsapp",
    categoria: "ia-automatizacion",
    title: "CRM para WhatsApp: Qué Es y Cómo Elegirlo | Suggestion",
    description:
      "Qué es un CRM para WhatsApp y qué funciones importan —bandeja compartida, reparto de chats, etapas y el anuncio de origen— antes de pagar por uno.",
    h1: "CRM para WhatsApp: qué es, qué debe tener y cómo elegirlo",
    excerpt:
      "Si tu negocio vende por WhatsApp, tu cartera de clientes vive en un chat. Un CRM para WhatsApp la saca del celular de cada vendedor y la convierte en una lista que se puede repartir, seguir y medir.",
    enCorto: [
      "Un CRM para WhatsApp junta las conversaciones de la empresa en una sola bandeja, las reparte entre vendedores y registra en qué etapa está cada cliente.",
      "Lo que más importa: que el número sea de la empresa, que cada chat tenga responsable y etapa, y que guarde de qué anuncio vino.",
      "Casi todos se conectan a la API de WhatsApp Business: además de la licencia del CRM, Meta cobra por los mensajes de plantilla.",
      "Los planes gratuitos sirven para empezar; el límite aparece cuando hay varios vendedores o necesitas medir la publicidad.",
    ],
    // 10-dic-2026: lleva a CierraLead (caja a media lectura, «En corto» y cierre).
    // Solo botones y enlaces: «actualizado» no cambia.
    cierralead: {
      texto:
        "¿Tus clientes llenan un formulario de Meta o TikTok antes de hablar por WhatsApp? CierraLead le avisa al asesor en segundos, le abre la ficha con el botón de WhatsApp y el mensaje de presentación ya escrito, y alerta al supervisor si nadie lo contactó en 15 minutos.",
    },
    imagen: { src: "/assets/blog/hero-crm-para-whatsapp.webp", alt: "Bandeja compartida de un CRM para WhatsApp con chats asignados a cada asesor y su etapa, y una conversación abierta con el origen del cliente", w: 1200, h: 750 },
    date: "2026-11-16",
    actualizado: "2026-12-28",
    secciones: [
      {
        h2: "Qué es un CRM para WhatsApp",
        parrafo:
          "Es un sistema de gestión de clientes cuya puerta de entrada es WhatsApp. Cada conversación se convierte en una ficha con nombre, responsable, etapa, historial y próxima acción. La aplicación de WhatsApp Business ya trae etiquetas, respuestas rápidas y catálogo, y para un negocio que atiende una sola persona puede alcanzar. Lo que no hace es repartir chats entre un equipo, avisar cuando alguien lleva horas sin respuesta ni decirte cuántas conversaciones terminaron en venta.",
      },
      {
        h2: "Cuándo lo necesitas",
        parrafo: "No lo necesitas solo por tener muchos mensajes. Hace falta cuando empiezan a pasar estas cosas:",
        bullets: [
          { titulo: "Más de una persona responde", texto: "dos vendedores le contestan al mismo cliente, o ninguno porque cada uno creyó que lo hacía el otro." },
          { titulo: "Los clientes viven en celulares personales", texto: "cuando un vendedor se va, se lleva sus conversaciones." },
          { titulo: "No sabes cuántos compraron", texto: "a fin de mes hay muchos chats y ningún número de ventas por canal." },
          { titulo: "Pagas anuncios que abren WhatsApp", texto: "pero no puedes decir cuál de ellos trajo a los clientes que compraron." },
          { titulo: "Los que dejaron de responder", texto: "nadie le vuelve a escribir a quien preguntó precio y dejó de responder. Suele ser la venta más fácil de recuperar." },
        ],
        enlaces: [{ label: "CRM y automatización con Suggestion, para equipos de venta de cualquier rubro", href: "/servicios/crm-automatizacion" }, { label: "CRM para inmobiliarias que reciben leads de Meta y TikTok", href: "/servicios/crm-para-inmobiliarias" }, { label: "CRM para concesionarios", href: "/servicios/crm-para-concesionarios" }],
      },
      {
        h2: "Las funciones que importan",
        parrafo:
          "Todos los proveedores muestran listas largas de funciones. Estas son las que deciden si el sistema sirve, con la pregunta que conviene hacer antes de pagar.",
        tabla: {
          cabeceras: ["Función", "Para qué sirve", "Pregunta antes de contratar"],
          filas: [
            ["Bandeja compartida", "Varias personas atienden el mismo número desde su computadora o su celular", "¿Cuántos usuarios incluye y cuánto cuesta cada uno adicional?"],
            ["Reparto de chats", "Cada conversación tiene un responsable; nadie responde dos veces ni se queda sin respuesta", "¿Reparte de forma automática? ¿Avisa cuando un chat lleva tiempo sin atender?"],
            ["Etapas del embudo", "Ver cuántos clientes hay en cada paso: nuevo, cotizado, en negociación, vendido", "¿Puedo definir mis propias etapas?"],
            ["Origen del contacto", "Saber de qué anuncio o campaña llegó cada chat", "¿Guarda los datos del anuncio cuando el cliente escribe desde Meta?"],
            ["Plantillas y seguimiento", "Volver a escribir a quien dejó de responder, con mensajes aprobados por Meta", "¿El costo de los mensajes de Meta va incluido o aparte?"],
            ["Respuestas automáticas o agente de IA", "Atender fuera de horario y calificar antes de pasar al vendedor", "¿Puedo revisar y corregir lo que responde?"],
            ["Exportación", "Llevarte contactos e historial si mañana cambias de sistema", "¿En qué formato se exportan y quién puede hacerlo?"],
          ],
          nota: "La función que más se subestima es el origen del contacto: sin ella, el CRM ordena conversaciones pero no te ayuda a decidir dónde invertir.",
        },
      },
      {
        h2: "El dato que casi nadie guarda: de qué anuncio vino",
        parrafo:
          "Cuando alguien escribe desde un anuncio de Facebook o Instagram que abre WhatsApp, el primer mensaje llega con los datos de ese anuncio, siempre que el número esté conectado por la API. Si el CRM los guarda en la ficha del cliente, al cerrar el mes puedes dividir lo invertido en cada campaña entre las ventas que trajo. Si el chat cae en el celular de un vendedor, ese dato se pierde y la publicidad vuelve a medirse por intuición.",
        nota: {
          tipo: "info",
          titulo: "Guarda también la fecha de entrada",
          texto: "Un cliente que escribió hace tres meses y compra hoy no es una venta de la campaña de este mes. Con la fecha de entrada en cada ficha puedes separar lo que trajo la publicidad reciente de lo que cerró la cartera antigua.",
        },
      },
      {
        h2: "Gratis, por usuario o a medida: cómo se cobra",
        parrafo:
          "Los precios cambian según el proveedor y el plan, pero la estructura casi siempre es la misma. Para comparar bien, separa estas cuatro partes:",
        bullets: [
          { titulo: "Planes gratuitos o de inicio", texto: "sirven para un número y pocos usuarios. Suelen limitar contactos, automatizaciones o reportes." },
          { titulo: "Licencia por usuario al mes", texto: "el modelo más común. Haz la cuenta con el equipo que vas a tener en un año, no con el de hoy." },
          { titulo: "Mensajes de Meta", texto: "van aparte de la licencia. Responder con texto libre dentro de las 24 horas desde el último mensaje del cliente no tiene costo; las plantillas se cobran por mensaje, según su tipo." },
          { titulo: "Implementación", texto: "conectar el número, definir las etapas, enlazar formularios y anuncios, y capacitar al equipo. Pregunta si está incluida o se cobra aparte." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Nunca sobre el número personal de un vendedor",
          texto: "El CRM tiene que conectarse a un número de la empresa. Es la única forma de que los clientes sigan siendo tuyos cuando alguien del equipo cambia de trabajo.",
        },
      },
      {
        h2: "Cómo implementarlo sin que el equipo lo abandone",
        parrafo: "Casi ningún CRM fracasa por el software. Fracasa porque el equipo deja de usarlo a las tres semanas.",
        pasos: [
          { titulo: "Define las etapas antes de elegir el sistema", texto: "si cada vendedor entiende «interesado» a su manera, los reportes no van a significar nada." },
          { titulo: "Conecta el número de la empresa y los anuncios", texto: "para que cada chat entre solo, con su origen, sin que nadie copie datos a mano." },
          { titulo: "Reparte con reglas claras", texto: "por turnos, por producto o por zona. Lo importante es que cada chat tenga dueño desde el primer minuto." },
          { titulo: "Mide el tiempo de primera respuesta", texto: "desde el primer día. Es el número que más rápido muestra si el sistema está mejorando la atención." },
          { titulo: "Revísalo cada semana", texto: "quién tiene chats sin próxima acción, qué cotizaciones nadie siguió y en qué etapa se caen más clientes." },
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué es un CRM para WhatsApp?",
        a: "Es un sistema que reúne las conversaciones de WhatsApp de la empresa en una sola bandeja y convierte cada una en la ficha de un cliente, con responsable, etapa de venta, historial y próxima acción. Sirve para que varias personas atiendan el mismo número sin pisarse y para medir cuántos chats terminan en venta.",
      },
      {
        q: "¿Hay CRM para WhatsApp gratis?",
        a: "Sí, varios proveedores tienen planes gratuitos o de inicio, con límites de usuarios, contactos o automatizaciones. Ten en cuenta que los mensajes de plantilla los cobra Meta, aparte del CRM, aunque el plan sea gratuito.",
      },
      {
        q: "¿Necesito la API de WhatsApp Business?",
        a: "Para una bandeja compartida con varios usuarios, reparto automático y guardar el anuncio de origen, en la práctica sí. La mayoría de CRM se conecta por la API, directamente o a través de un proveedor autorizado por Meta.",
      },
      {
        q: "¿Puedo usar mi número actual?",
        a: "Normalmente sí, pero el proceso depende del proveedor. Antes de conectarlo, pregunta qué pasa con el historial de chats y si podrás seguir usando la aplicación en ese número.",
      },
      {
        q: "¿Qué diferencia hay entre un CRM para WhatsApp y un chatbot?",
        a: "El chatbot o agente de IA responde los mensajes; el CRM ordena a los clientes y mide qué pasa con ellos. Se complementan: el agente atiende y califica a cualquier hora, y el CRM guarda el resultado de cada conversación con su responsable y su etapa.",
      },
      {
        q: "¿Sirve para medir la publicidad?",
        a: "Es la forma más directa de medirla hasta la venta, siempre que guarde el anuncio de origen de cada chat. Con ese dato, al final del mes sabes cuánto costó cada venta por campaña, en lugar de contar solo cuántos mensajes llegaron.",
      },
    ],
    cierre:
      "En Suggestion conectamos tu WhatsApp a un CRM con etapas, reparto entre vendedores y el anuncio de origen guardado en cada chat, para que la publicidad se mida en ventas y no en mensajes. La implementación de CRM y automatización cuesta S/1,800, S/3,500 o S/6,500, pago único más IGV.",
    moneyPage: { label: "Ver planes y precios de CRM y automatización", href: "/servicios/crm-automatizacion" },
    relacionados: ["que-es-un-crm", "como-vender-por-whatsapp-paso-a-paso", "como-automatizar-whatsapp"],
  },
  // CRM, gestión de leads, seguimiento, pipeline y Kommo → CierraLead (10-dic-2026).
  ...POSTS_CRM,
];

export const getCategoria = (slug: string): BlogCategoria | undefined =>
  BLOG_CATEGORIAS.find((c) => c.slug === slug);

export const getPost = (categoria: string, slug: string): BlogPost | undefined =>
  BLOG_POSTS.find((p) => p.slug === slug && p.categoria === categoria);

export const getPostsByCategoria = (categoria: string): BlogPost[] =>
  BLOG_POSTS.filter((p) => p.categoria === categoria).sort((a, b) => b.date.localeCompare(a.date));

export const allPostsSorted = (): BlogPost[] =>
  [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));

export const allCategoriaSlugs = (): string[] => BLOG_CATEGORIAS.map((c) => c.slug);
