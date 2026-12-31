/**
 * Datos de las 5 categorías hub + 16 servicios de suggestion.pe (los otros 8
 * viven en servicios-nuevos.ts: en total son 24).
 * Copy literal de docs-fuente 06 (top 5), 07 (11 restantes) y 09 (categorías).
 * Slugs idénticos a content/navegacion.ts. Una keyword principal por página.
 *
 * 28-dic-2026 (copia de prueba): cada servicio lleva su propia barra de prueba
 * (`proof`) con la prueba de SU servicio, tomada de casos.ts o portafolio.ts.
 * Donde no hay caso ni pieza propia va PRUEBA_GENERAL. Las páginas de
 * producción enlazan piezas del portafolio (/portafolio#slug), no el caso de
 * los autos vendidos en eventos.
 */

import type { Servicio, Seccion, Faq } from "./types";
import { SERVICIOS_NUEVOS, PRUEBA_GENERAL, PRUEBA_PORTAFOLIO } from "./servicios-nuevos";
import { cierraleadHref } from "@/lib/cta";

/** Pilar /servicios (doc 09 §A0). Página propia, no [slug]. */
export const SERVICIOS_PILAR = {
  // Intención de catálogo, no de keyword raíz: deja de duplicar el patrón de la
  // portada y cede "marketing digital en Ica" a /servicios/marketing-digital.
  metaTitle: "Servicios de Marketing y Publicidad | Suggestion",
  metaDescription:
    "Todos nuestros servicios de marketing, de performance a BTL e imprenta. Todo tu marketing bajo un mismo método: de la estrategia al cierre. Agenda hoy.",
  h1: "Servicios de marketing que convierten en ventas",
  intro:
    "Uno te hace los anuncios, otro la web y otro el letrero. Si no vendes, cada uno culpa al otro y el costo lo pagas tú. Nosotros llevamos todo el proceso, de la estrategia al cierre, en un solo equipo.",
  cta: "Agenda tu consultoría cero",
} as const;

/**
 * Cuerpo del pilar /servicios. Ojo con el reparto: esta página NO explica cada
 * servicio —eso lo hace su propia página— sino que ayuda a ELEGIR. Si aquí se
 * desarrolla el contenido de las hijas, compiten entre sí y Google acaba
 * mostrando peor a las dos.
 */
export const SERVICIOS_PILAR_SECCIONES: Seccion[] = [
  {
    h2: "Empieza por el problema",
    parrafo:
      "Casi nadie llega buscando «una campaña de publicidad digital». Se llega con un problema: el teléfono no suena, llegan contactos que no compran, la marca se ve improvisada al lado de la competencia. Por eso conviene entrar por ahí. Esta tabla es el atajo que usamos en la primera conversación, y sirve igual si decides no trabajar con nosotros.",
    tabla: {
      cabeceras: ["Lo que te pasa", "Dónde suele estar la causa", "Por dónde empezar"],
      filas: [
        ["No llegan contactos", "Nadie sabe que existes o no te encuentran", "Publicidad digital y SEO"],
        ["Llegan contactos que no compran", "Atraes al público equivocado o no calificas", "Estrategia y CRM"],
        ["Contactan y se enfrían", "Nadie responde a tiempo", "CRM y automatización"],
        ["Compiten contigo por precio", "No hay una razón visible para elegirte", "Branding y contenido"],
        ["La web no convierte", "Estructura y velocidad, casi nunca el diseño", "Desarrollo web"],
        ["Nadie te ve en la calle", "Toda la inversión está en pantalla", "BTL, imprenta y publicidad móvil"],
      ],
      nota: "Es un punto de partida. La causa real aparece al mirar tus números.",
    },
  },
  {
    h2: "Por qué lo digital y la calle están en el mismo sitio",
    parrafo:
      "La mayoría de agencias hace una cosa u otra: o campañas o producción física. Nosotros hacemos las dos, y no por ampliar catálogo. En buena parte del Perú, y en Ica lo vemos a diario, la decisión de compra rara vez ocurre entera en la pantalla: alguien ve un anuncio, pregunta por WhatsApp, pasa por el local y decide delante del producto. Cuando la campaña la lleva una empresa y el material del punto de venta otra, el cliente nota la costura —el envase no se parece al anuncio, el mensaje cambia a mitad de camino— y esa incoherencia se paga en ventas.",
    bullets: [
      { titulo: "Un solo mensaje", texto: "lo que ve en Instagram, lo que lee en la web y lo que encuentra en el local dicen lo mismo." },
      { titulo: "Un solo responsable", texto: "si algo falla, no hay dos proveedores echándose la culpa." },
      { titulo: "Tiempos que encajan", texto: "la gigantografía está lista cuando arranca la campaña, no dos semanas después." },
    ],
  },
  {
    h2: "Qué pasa en las primeras semanas",
    parrafo:
      "Para que no haya sorpresas, este es el recorrido real de un encargo, con lo que se ve y lo que todavía no. La parte más aburrida —medir bien— es la que decide si todo lo demás sirve para algo.",
    pasos: [
      { titulo: "Diagnóstico", texto: "miramos tu proceso comercial completo, no solo tu marketing: de dónde llegan hoy tus clientes, qué les cuesta y dónde se pierden. Casi siempre hay más ventas en las fugas que en un canal nuevo." },
      { titulo: "Medición antes que campaña", texto: "si no está claro qué cuenta como lead y cómo se registra, cualquier resultado posterior es una opinión. Esto se monta primero." },
      { titulo: "Primeras campañas", texto: "arrancan con presupuesto de aprendizaje, no con el total. Las plataformas necesitan volumen para optimizar, y tocarlo cada dos días reinicia ese aprendizaje." },
      { titulo: "Ajuste con datos", texto: "a partir de aquí las decisiones dejan de ser de gusto: se mira qué mensaje trae contactos que cierran y se mueve el presupuesto hacia ahí." },
      { titulo: "Reporte", texto: "costo por lead, por cita y por venta. Con los números como son, incluidos los meses en que no salen." },
    ],
    nota: {
      titulo: "Lo que necesitamos de ti",
      texto: "Alguien que responda los mensajes el mismo día, claridad en precios y condiciones para que el asesor no tenga que consultar, y acceso a tus números reales de venta. Sin esas tres cosas cualquier inversión se pierde en un tramo que no controlamos, y preferimos decirlo al principio.",
    },
  },
  {
    h2: "Agencia, freelance o equipo propio",
    parrafo:
      "No siempre la respuesta somos nosotros, y decirlo ahorra tiempo a todos. Estas son las tres formas de resolverlo y cuándo tiene sentido cada una.",
    tabla: {
      cabeceras: ["", "Freelance", "Agencia", "Equipo interno"],
      filas: [
        ["Cuándo conviene", "Una pieza concreta y puntual", "Varias piezas que tienen que encajar", "Volumen alto y constante"],
        ["Coordinación", "La haces tú", "Va incluida", "La haces tú"],
        ["Cobertura", "Una especialidad", "Todo el proceso", "La que contrates"],
        ["Riesgo", "Depende de una persona", "Depende de la relación", "Costo fijo alto"],
        ["Se nota antes en", "Costo", "Consistencia", "Conocimiento del producto"],
      ],
      nota: "Muchos negocios acaban combinando: equipo interno para el día a día y agencia para lo que exige método y volumen.",
    },
  },
];

/** Preguntas del pilar: comerciales, no técnicas. Las técnicas de cada
 *  servicio viven en su propia página. */
export const SERVICIOS_PILAR_FAQ: Faq[] = [
  {
    q: "¿Puedo contratar un solo servicio?",
    a: "Sí, y a veces es lo correcto: si lo que necesitas es imprimir un pedido o montar una web, no hace falta nada más. Lo que no recomendamos es contratar campañas sueltas sin resolver antes la medición y la respuesta a los contactos, porque el resultado depende de esos dos tramos tanto como de la pauta.",
  },
  {
    q: "¿Trabajan por proyecto o de forma continua?",
    a: "Las dos. La producción —imprenta, merchandising, un evento, una web— es por proyecto y tiene principio y fin. La captación y la medición funcionan de forma continua, porque su valor está en el ajuste mes a mes; un mes suelto de publicidad casi nunca alcanza para salir de la fase de aprendizaje.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Los servicios con plan fijo tienen su precio publicado en su página, para que puedas hacerte una idea sin pedir cotización. Lo que depende del pedido —imprenta, gigantografías, letreros, estructuras, material POP, merchandising, publicidad móvil, BTL y eventos— se cotiza por WhatsApp con tus especificaciones. La cifra que importa, en todo caso, no es el precio del servicio sino cuánto te cuesta hoy conseguir un cliente: si no lo tienes medido, es lo primero que calculamos juntos.",
  },
  {
    q: "¿Atienden en todo el Perú o solo en Ica?",
    a: "Sí. Nuestro equipo está en Ica y trabajamos con marcas de todo el Perú; la parte digital es igual en cualquier ciudad. Para producción física y activaciones coordinamos envíos y equipos según el destino, y lo decimos por adelantado cuando el plazo cambia.",
  },
  {
    q: "¿Y si ya tengo un equipo de marketing?",
    a: "Trabajamos en las dos formas: llevando la parte que exige método y volumen mientras tu equipo se ocupa del día a día, o al revés. Lo que no funciona es duplicar decisiones sobre la misma campaña sin que nadie tenga la última palabra.",
  },
  {
    q: "¿Garantizan resultados?",
    a: "No, y desconfía de quien lo haga: nadie controla la competencia, el mercado ni tu capacidad de cierre. A lo que sí nos comprometemos es a la transparencia en los números —costo por lead, por cita y por venta— y a decirte cuando algo no está funcionando, incluso si eso significa recomendarte parar.",
  },
];

const CATEGORIAS_RAW: Servicio[] = [
  {
    slug: "estrategia",
    tipo: "categoria",
    nombre: "Estrategia y datos",
    metaTitle: "Estrategia y Datos de Marketing | Suggestion",
    metaDescription:
      "Estrategia y datos para crecer con certeza: consultoría e investigación de mercado antes de invertir. Consultoría cero: 30 minutos, gratis.",
    h1: "Estrategia y datos para crecer con certeza",
    hero: "¿Inviertes en marketing y decides por intuición? Cada mes sin un plan es dinero que no sabes si volvió. Aquí ordenamos primero qué vender, a quién y con cuánto presupuesto.",
    cta: "Agenda tu consultoría cero",
    keyword: "estrategia de marketing",
    secciones: [
      {
        h2: "Antes de invertir, entender",
        parrafo:
          "La mayoría de negocios que llegan con un problema de marketing en realidad tienen un problema de definición: no saben con precisión a quién le venden mejor, por qué les compran los que sí compran, ni dónde exactamente se les cae la venta. Encender campañas sin resolver eso es la forma más rápida de gastar bien un presupuesto en la dirección equivocada. Esta categoría existe para responder esas preguntas antes de que cuesten dinero.",
      },
      {
        h2: "Qué incluye esta categoría",
        parrafo:
          "Dos servicios que suelen ir juntos: uno mira hacia afuera y el otro ordena hacia adentro.",
        bullets: [
          { titulo: "Consultoría", texto: "diagnóstico del proceso comercial completo y un plan priorizado: qué hacer primero, qué después y qué no hacer." },
          { titulo: "Investigación de mercado", texto: "datos reales sobre tu público, tu competencia y tu categoría, para decidir con evidencia en vez de con intuición." },
        ],
      },
      {
        h2: "Qué revisamos en un diagnóstico",
        parrafo:
          "Seguimos el recorrido completo del cliente, desde que te descubre hasta que paga, buscando dónde se pierde. Casi siempre hay más ventas escondidas en las fugas que en un canal nuevo.",
        bullets: [
          { titulo: "Tu oferta", texto: "qué vendes, a qué precio y por qué alguien debería elegirte a ti y no al de al lado." },
          { titulo: "Tu captación", texto: "de dónde llegan hoy tus clientes y cuánto te cuesta cada uno, si es que lo sabes." },
          { titulo: "Tu conversión", texto: "qué pasa entre el primer contacto y la venta: quién responde, en cuánto tiempo y con qué argumentos." },
          { titulo: "Tu medición", texto: "qué datos tienes realmente y cuáles estás decidiendo a ciegas." },
        ],
      },
      {
        h2: "Investigar no siempre es caro",
        parrafo:
          "No toda investigación requiere un estudio formal. Muchas veces las respuestas más valiosas salen de hablar con diez clientes actuales, revisar qué te preguntan por WhatsApp o mirar en serio lo que hace la competencia. Ese trabajo, hecho con orden, ya cambia decisiones. Los estudios más grandes tienen sentido cuando la decisión que depende de ellos es igual de grande: entrar a un mercado nuevo, lanzar una línea, cambiar el precio.",
      },
      {
        h2: "Qué te llevas al final",
        parrafo:
          "Un documento que se pueda ejecutar, no una presentación bonita: los hallazgos, las prioridades ordenadas por impacto y esfuerzo, y qué se mide para saber si funcionó. Y algo que valoramos más que el entregable: si en el diagnóstico concluimos que tu problema no se resuelve con marketing —porque es de producto, de precio o de capacidad de atención—, te lo decimos. Es más útil que venderte una campaña que no iba a funcionar.",
      },
    ],
    faq: [
      {
        q: "¿Qué diferencia hay entre consultoría y ejecutar campañas?",
        a: "La consultoría decide el rumbo; la ejecución lo recorre. Puedes contratar solo el diagnóstico y aplicarlo con tu propio equipo o con otro proveedor: el plan es tuyo. De hecho, buena parte de lo que recomendamos se puede implementar sin nosotros.",
      },
      {
        q: "¿Sirve una consultoría si mi negocio es pequeño?",
        a: "Suele servir más, porque con presupuesto limitado equivocarse cuesta proporcionalmente más. La consultoría cero —30 minutos, gratis— ya sirve para ordenar prioridades y puede ahorrarte meses invirtiendo en el canal equivocado.",
      },
      {
        // FALTA DATO DEL DUEÑO: cuánto dura el plan Diagnóstico (S/1,500). Aquí dice
        // «cuestión de días»; la página de consultoría, «de 2 a 4 horas» la
        // consultoría puntual y «de 2 a 4 semanas» el proyecto completo.
        q: "¿Cuánto dura un diagnóstico?",
        a: "Un diagnóstico inicial es cuestión de días, no de meses: revisar tu situación, hablar contigo y devolverte las prioridades. Los estudios de mercado más profundos requieren más tiempo porque implican recoger datos de terceros.",
      },
      {
        q: "¿Necesito tener datos ordenados para empezar?",
        a: "No. Es habitual que el punto de partida sea justamente que no hay datos, y ordenar eso es parte del trabajo. Lo que sí ayuda mucho es que tengas claro cuánto vale un cliente para ti y cuántos puedes atender.",
      },
      {
        q: "¿Y si el diagnóstico dice que no necesito una agencia?",
        // FALTA DATO DEL DUEÑO: qué parte de los clientes llega por recomendación
        // (decía «la mitad de nuestros clientes», sin respaldo; se quitó la cifra).
        a: "Te lo decimos igual. Preferimos perder un contrato que cobrar por algo que no iba a mover tu negocio: una recomendación no sobrevive a vender humo.",
      },
    ],
    enlazaA: ["consultoria", "investigacion-de-mercado"],
    cierre: { h2: "Decide con un plan", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "marketing-digital-publicidad",
    tipo: "categoria",
    nombre: "Marketing y publicidad digital",
    metaTitle: "Marketing y Publicidad Digital | Suggestion",
    metaDescription:
      "Marketing y publicidad digital de performance: estrategia, pauta y comunidad conectadas en un solo embudo. Consultoría cero: 30 minutos, gratis.",
    h1: "Marketing y publicidad digital de performance",
    hero: "Alguien te lleva los anuncios, otro las redes y nadie mira las ventas. Así pagas por mensajes que no terminan en nada. Unimos estrategia, pauta y comunidad en un solo embudo y lo medimos hasta la venta.",
    cta: "Agenda tu consultoría cero",
    keyword: "marketing y publicidad digital",
    secciones: [
      {
        h2: "Atraer y convertir: los dos trabajos distintos",
        parrafo:
          "Marketing y publicidad digital se usan como sinónimos y no lo son. La publicidad compra atención hoy: enciendes el presupuesto y llegan contactos; lo apagas y dejan de llegar. El marketing construye la demanda que no depende del presupuesto: contenido, marca y presencia que siguen trabajando el mes que decidas no invertir. Un negocio que solo hace publicidad vive alquilando clientes; uno que solo hace contenido tarda demasiado en facturar. La combinación es lo que sostiene el crecimiento.",
      },
      {
        h2: "Qué incluye esta categoría",
        parrafo:
          "Tres frentes que se coordinan entre sí, porque el mismo mensaje tiene que sostenerse en los tres para que el cliente reconozca a la misma marca.",
        bullets: [
          { titulo: "Marketing digital", texto: "la estrategia completa: qué canal, qué mensaje, para qué público y con qué objetivo comercial." },
          { titulo: "Publicidad digital", texto: "campañas en Meta y Google que traen contactos con intención de compra." },
          { titulo: "Redes sociales", texto: "la presencia que sostiene la confianza entre campaña y campaña, y que revisa todo el que va a comprarte." },
        ],
      },
      {
        h2: "Cómo medimos que funciona",
        parrafo:
          "Reportamos la cadena completa: contactos, citas y cierres, con el costo de cada paso. El alcance y los seguidores aparecen en el informe, pero no son la métrica que decide si seguimos invirtiendo. Por eso los casos que publicamos se cuentan en ventas cerradas y no en clics: lotes, autos, reservas y contratos.",
        enlaces: [{ label: "Casos con cifras, por rubro", href: "/casos" }],
      },
      {
        h2: "Un método por rubro",
        parrafo:
          "Un concesionario necesita llenar el piso de pruebas de manejo; una clínica, llenar la agenda sin quemar presupuesto; una inmobiliaria, citas calificadas en sala de ventas. Los tres podrían usar las mismas herramientas y fracasar con la misma estrategia. Por eso trabajamos con un enfoque distinto para cada uno de los siete rubros en los que nos enfocamos, en lugar de aplicar la misma plantilla a todos.",
      },
      {
        h2: "Qué necesitas tener antes de invertir en pauta",
        parrafo:
          "La publicidad acelera lo que ya funciona, pero no arregla lo que falla. Antes de encender campañas conviene tener resuelto a dónde llega el interesado —una página o un WhatsApp que responda—, quién atiende y en cuánto tiempo, y qué se le ofrece exactamente. Si falta alguna de las tres, la pauta solo consigue que más gente descubra el problema. Cuando detectamos eso en la consultoría cero, lo decimos antes de cobrar.",
      },
    ],
    faq: [
      {
        q: "¿Cuál es la diferencia entre marketing digital y publicidad digital?",
        a: "La publicidad es una parte del marketing: es el dinero que pones en plataformas para comprar atención. El marketing incluye además la estrategia, el mensaje, el contenido, la web y el seguimiento. Puedes hacer marketing sin publicidad, pero es más lento; hacer publicidad sin estrategia es más rápido y más caro.",
      },
      {
        q: "¿Meta Ads o Google Ads?",
        a: "Google captura a quien ya está buscando lo que vendes, así que suele traer intención más alta y funciona bien para servicios que se buscan por necesidad. Meta genera demanda en quien no te estaba buscando y rinde mejor en productos visuales y decisiones más impulsivas. Muchos negocios terminan usando ambos, pero conviene empezar por el que corresponde a cómo compra tu cliente.",
      },
      {
        // FALTA DATO DEL DUEÑO: en cuántas semanas se estabiliza el costo por
        // contacto. Aquí decía «entre 4 y 8 semanas»; las páginas de Google Ads y
        // de Meta Ads dicen «dos a cuatro semanas». Se dejó sin cifra para no
        // contradecirlas.
        q: "¿En cuánto tiempo veo resultados?",
        a: "Los primeros contactos por publicidad llegan en días. Estabilizar el costo por contacto toma varias semanas, porque la plataforma necesita datos para aprender. El posicionamiento orgánico y el contenido van en otra escala: meses. Desconfía de quien te prometa ventas garantizadas la primera semana.",
      },
      {
        q: "¿Manejan el presupuesto de pauta o lo pago yo directamente?",
        a: "Lo habitual y más transparente es que la cuenta publicitaria sea tuya y pagues la pauta directamente a la plataforma. Así ves el gasto real sin intermediarios y la cuenta queda a tu nombre, con su historial, aunque algún día dejemos de trabajar juntos.",
      },
      {
        q: "¿Necesito publicar todos los días en redes?",
        a: "No. La frecuencia importa menos que la consistencia y que tener algo que decir. Es mejor publicar dos veces por semana con contenido que aporte, que siete veces con relleno. Lo que sí es innegociable es responder rápido los mensajes: ahí se pierden más ventas que en el calendario de publicaciones.",
      },
    ],
    enlazaA: ["marketing-digital", "publicidad-digital", "redes-sociales"],
    cierre: { h2: "Que tu publicidad traiga ventas", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "web-seo",
    tipo: "categoria",
    nombre: "Web, SEO y automatización",
    metaTitle: "Páginas Web, SEO y CRM para Empresas | Suggestion",
    metaDescription:
      "Web, SEO y automatización que venden: una web que convierte, posicionamiento que te hace visible y CRM que no deja caer ningún lead.",
    h1: "Web, SEO y automatización que venden",
    hero: "Si tu web tarda en cargar, no sale en Google o nadie contesta lo que llega, el cliente se va con otro y tú ni te enteras. Trabajamos la web, el posicionamiento y la automatización para que ese contacto llegue a tu equipo.",
    cta: "Agenda tu consultoría cero",
    keyword: "web seo y automatización",
    secciones: [
      {
        h2: "Lo único de internet que sí es tuyo",
        parrafo:
          "Tus redes son alquiladas: si mañana cambia el algoritmo, te suspenden la cuenta o la plataforma pierde relevancia, se va con ella tu canal de venta. Tu web y tu base de contactos son lo único que controlas del todo. Por eso esta categoría no va de tener una página bonita: va de construir el activo que sostiene el negocio cuando lo demás falla.",
      },
      {
        h2: "Qué incluye esta categoría",
        parrafo:
          "Tres piezas que resuelven el mismo problema en momentos distintos: que te encuentren, que al llegar decidan, y que ninguno se pierda después.",
        bullets: [
          { titulo: "Desarrollo web", texto: "sitios pensados para convertir visitas en contactos, rápidos en el celular y fáciles de actualizar." },
          { titulo: "SEO", texto: "aparecer cuando alguien busca lo que vendes, que es el tráfico con más intención de compra que existe." },
          { titulo: "CRM y automatización", texto: "que cada contacto quede registrado, reciba respuesta rápida y tenga seguimiento hasta el cierre." },
        ],
      },
      {
        h2: "Una web que convierte visitas en contactos",
        parrafo:
          "La mayoría de webs de pyme son un folleto: cuentan quién eres y ahí termina. Una web que convierte hace tres cosas más: deja clarísimo qué problema resuelves en los primeros cinco segundos, quita cada obstáculo entre el interés y el contacto, y da señales de confianza —casos, cifras, datos de contacto visibles— justo donde el visitante duda. Lo que separa una de otra es el orden de la información, más que el diseño.",
      },
      {
        h2: "SEO: lento, pero es el que se queda",
        parrafo:
          "Posicionarse toma meses y nadie honesto te garantiza una posición en Google, porque no depende solo del trabajo que hagamos. Lo que sí se puede prometer es el método: contenido que responde lo que la gente realmente busca, estructura técnica correcta y presencia local bien resuelta. La ventaja compensa la espera: cuando una página se posiciona, sigue trayendo contactos sin que pagues por cada clic.",
      },
      {
        h2: "Automatizar sin volverse frío",
        parrafo:
          "Automatizar no es responder con un robot. Es que el primer mensaje salga en segundos mientras tu equipo llega, que ninguna cotización quede sin seguimiento porque alguien la olvidó, y que sepas de qué campaña vino cada cliente. El toque humano se reserva para donde hace la diferencia: la conversación que cierra.",
      },
      {
        h2: "Cómo se nota que está funcionando",
        parrafo:
          "En tres números: cuánta gente llega, qué porcentaje deja sus datos y cuántos de esos compran. Si sube el tráfico pero no los contactos, el problema es la web. Si hay contactos pero no ventas, el problema es el seguimiento. Medir por separado es lo que permite arreglar la pieza correcta en vez de gastar más en publicidad.",
      },
    ],
    faq: [
      {
        q: "¿Cuánto tarda una web en estar lista?",
        a: "Depende del alcance, pero lo que más influye es la rapidez con que se define el contenido y se aprueban los textos e imágenes. Un proyecto con el contenido listo avanza mucho más rápido que uno donde se va decidiendo sobre la marcha.",
      },
      {
        q: "¿Es mejor una web hecha a medida o una plantilla?",
        a: "Una plantilla resuelve bien si necesitas presencia rápida y económica. Empieza a quedarse corta cuando necesitas velocidad de carga real, posicionamiento serio o funciones propias. Conviene preguntar cuánto te costaría migrar después si tu negocio crece.",
      },
      {
        q: "¿Cuánto tiempo toma ver resultados de SEO?",
        a: "Se mide en meses, no semanas. Las primeras señales —que Google indexe y muestre tus páginas— aparecen pronto, pero subir a las primeras posiciones en términos con competencia es un trabajo sostenido. Si necesitas ventas este mes, el SEO no es el canal: sus resultados llegan en los meses siguientes.",
      },
      {
        q: "¿Necesito un CRM si tengo pocos clientes?",
        a: "Cuantos menos clientes tengas, más caro te sale perder uno. No hace falta un sistema costoso: lo esencial es que exista un solo lugar con todos los contactos, su historial y la próxima acción con fecha. Eso ya evita la mayoría de las pérdidas por olvido.",
      },
      {
        q: "¿Puedo actualizar la web yo mismo?",
        a: "La web corporativa incluye un administrador de contenido para que cambies textos, fotos y publicaciones, y en la tienda en línea subes productos y cambias precios desde el panel. Lo que conviene dejar en manos técnicas son los cambios de estructura, porque ahí es donde un ajuste mal hecho puede afectar el posicionamiento que costó meses.",
      },
    ],
    enlazaA: ["desarrollo-web", "seo", "crm-automatizacion"],
    cierre: {
      h2: "Que ningún contacto se pierda en el camino",
      cta: "Agenda tu consultoría cero",
    },
  },
  {
    slug: "marca-contenido",
    tipo: "categoria",
    nombre: "Marca y contenido",
    metaTitle: "Marca y Contenido: Branding, Video y Fotografía | Suggestion",
    metaDescription:
      "Marca y contenido que dejan huella: branding que justifica el precio y producción audiovisual que mueve a la acción. Construyamos tu marca.",
    h1: "Marca y contenido que dejan huella",
    hero: "¿Tu cliente te pide descuento antes de preguntar qué incluye? Cuando todas las marcas se ven iguales, gana la más barata. Trabajamos tu marca y tu contenido para que tenga una razón para elegirte.",
    cta: "Agenda tu consultoría cero",
    keyword: "marca y contenido",
    secciones: [
      {
        h2: "La marca es lo que queda cuando apagas la pauta",
        parrafo:
          "Puedes comprar atención todos los meses o construir una razón para que te elijan sin pagar por ella. La marca es eso: la diferencia entre competir por precio y competir por preferencia. En mercados donde muchos ofrecen lo mismo, la marca suele ser la única forma de ganar sin bajar el margen.",
      },
      {
        h2: "Qué incluye esta categoría",
        parrafo:
          "Dos frentes que resuelven la misma pregunta —por qué elegirte a ti— desde ángulos distintos.",
        bullets: [
          { titulo: "Branding", texto: "identidad, mensaje y posicionamiento: cómo te ven, qué prometes y en qué te diferencias." },
          { titulo: "Producción audiovisual", texto: "el material que demuestra lo que dices: video de producto, institucional, testimonios y contenido para campañas." },
        ],
      },
      {
        h2: "Branding no es solo el logo",
        parrafo:
          "Cambiar el logo es lo último y lo menos importante. Antes va lo que casi nadie define: a quién le hablas, qué problema resuelves mejor que los demás, con qué tono lo dices y qué te hace reconocible en tres segundos. Cuando eso está claro, el diseño se vuelve una consecuencia. Cuando no lo está, cada pieza se ve distinta y la marca se diluye por más bonito que sea el logotipo.",
      },
      {
        h2: "El video ya no es opcional",
        parrafo:
          "Para un producto que se toca, un servicio que se explica o un local que todavía no abre, el video hace algo que ninguna foto puede: demuestra. Un recorrido por el local, un testimonio real de un cliente, el producto funcionando. Es también el formato que más rinde en pauta, porque retiene la atención lo suficiente para que el mensaje llegue completo.",
      },
      {
        h2: "Marca fuerte, publicidad más barata",
        parrafo:
          "Esto se ve en los números y no es teoría: cuando la gente ya te conoce, tus anuncios necesitan menos esfuerzo para convencer, y eso baja el costo de cada contacto. Cuando se recorta la marca para ahorrar, el resto del presupuesto rinde menos.",
      },
      {
        h2: "Cómo trabajamos la coherencia",
        parrafo:
          "El mismo mensaje tiene que sostenerse en el anuncio, en la web, en el vendedor que atiende y en el banner de la fachada. Por eso definimos la marca antes de producir piezas, y dejamos documentado cómo se aplica. Es lo que evita que cada proveedor interprete la marca a su manera y que el cliente termine viendo tres empresas distintas.",
      },
    ],
    faq: [
      {
        q: "¿Cuándo conviene hacer un rebranding?",
        a: "Cuando la marca ya no representa lo que vendes, cuando te confunden con la competencia o cuando cambió tu público. Lo que no es buena razón es el aburrimiento interno: tú ves tu logo todos los días, tu cliente lo ve unos segundos al mes. Cambiar sin motivo estratégico tira a la basura el reconocimiento que ya habías construido.",
      },
      {
        q: "¿Qué incluye un manual de marca?",
        a: "Cómo se usa el logo y cómo no, colores y tipografías con sus códigos exactos, tono de comunicación y ejemplos de aplicación. Su valor real es práctico: cualquier proveedor puede producir una pieza correcta sin adivinar, y tu marca se ve igual en todos lados.",
      },
      {
        q: "¿Necesito video si ya tengo buenas fotos?",
        a: "Las fotos muestran, el video demuestra. Si vendes algo que hay que ver en funcionamiento, un proceso que genera confianza o un espacio que hay que recorrer, el video convierte mejor. Si tu producto se entiende de un vistazo, la foto puede ser suficiente.",
      },
      {
        q: "¿Cuánto material audiovisual necesito para empezar?",
        a: "Menos del que crees. Un video principal bien hecho y algunas piezas cortas derivadas de la misma grabación suelen cubrir varios meses de campañas. Es más rentable planificar una sola producción con varios usos que grabar cada mes sin plan.",
      },
      {
        q: "¿La marca sirve si mi negocio vende a otras empresas?",
        a: "Sirve igual o más. En ventas entre empresas la decisión pasa por la confianza y por reducir el riesgo de equivocarse: quien elige un proveedor está poniendo su propio prestigio en juego. Una marca sólida y material institucional serio hacen esa decisión más fácil.",
      },
    ],
    enlazaA: ["branding", "produccion-audiovisual"],
    cierre: { h2: "Dale a tu cliente una razón para elegirte", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "btl-medios",
    tipo: "categoria",
    nombre: "Activación y medios físicos",
    metaTitle: "Publicidad Exterior y BTL en Ica | Suggestion",
    metaDescription:
      "Activación y medios físicos de alto impacto: BTL, publicidad móvil, estructuras, material POP, imprenta y merchandising. Pide tu cotización.",
    h1: "Activación y medios físicos de alto impacto",
    hero: "Tu cliente pasa todos los días frente a locales, vitrinas y avisos. Si el tuyo no se nota, la compra se hace en otro lado. Con activaciones y medios físicos ponemos tu marca en la calle, en el punto de venta y en sus manos.",
    cta: "Pide tu cotización",
    keyword: "activación y medios físicos",
    secciones: [
      {
        h2: "Por qué lo físico sigue vendiendo (y más en Ica)",
        parrafo:
          "Un anuncio se cierra con el pulgar; una gigantografía en la avenida no. El medio físico tiene una ventaja que lo digital no puede comprar: ocupa un espacio real en la ruta diaria de tu cliente y no compite con veinte notificaciones. En una plaza como Ica, donde buena parte de la decisión de compra todavía pasa por la calle, el punto de venta y el boca a boca, la presencia física sigue siendo donde está el cliente. Lo que sí cambió es que ahora se puede medir, y esa es la parte que casi nadie hace.",
      },
      {
        h2: "Qué cubre esta categoría",
        parrafo:
          "Seis frentes que suelen contratarse por separado y funcionan mucho mejor coordinados, porque comparten la misma marca, el mismo mensaje y el mismo calendario.",
        bullets: [
          { titulo: "BTL y activaciones", texto: "presencia en eventos, ferias y punto de venta, con equipo y guion de contacto para que cada activación deje datos de contacto." },
          { titulo: "Publicidad móvil", texto: "tu marca circulando por las rutas donde está tu público, con cobertura que un panel fijo no alcanza." },
          { titulo: "Estructuras publicitarias", texto: "paneles, tótems, letreros y señalización que convierten tu fachada en el mejor anuncio permanente que puedes tener." },
          { titulo: "Material POP", texto: "lo que decide la compra en el último metro: exhibidores, señalética de góndola, piezas de mostrador." },
          { titulo: "Imprenta", texto: "gigantografías, banners, tarjetas y todo el impreso corporativo, con producción rápida y color controlado." },
          { titulo: "Merchandising", texto: "el objeto útil que se queda meses en el escritorio de tu cliente recordándole quién eres." },
        ],
      },
      {
        h2: "Cómo se conecta con lo digital",
        parrafo:
          "El error más común es tratarlos como mundos aparte: la agencia digital por un lado y el imprentero por otro. El resultado es una marca que se ve de dos maneras distintas y una inversión que nadie sabe si funcionó. Nosotros trabajamos ambos lados bajo el mismo método: la activación captura datos que entran al mismo embudo que la publicidad digital, el material lleva un código o un número que permite atribuir de dónde vino cada contacto, y la campaña en redes avisa del evento antes de que ocurra. Físico y digital empujando en la misma dirección.",
      },
      {
        h2: "Se puede medir, y así lo hacemos",
        parrafo:
          "Que sea físico no significa que sea a ciegas. En cada activación registramos cuántos contactos se captaron y cuántos terminaron en venta; en material y estructuras medimos el efecto en consultas y en tráfico al local. La prueba está en los eventos que operamos para un concesionario: 3 vehículos vendidos en la activación del 22 de mayo y 5 en la del 25 de junio de 2026. No es alcance estimado: son unidades salidas del piso.",
      },
      {
        h2: "Producción y montaje, sin intermediarios",
        parrafo:
          "Diseñamos, producimos y montamos. Eso evita el problema clásico de dividir el trabajo entre tres proveedores: el diseño que se ve distinto al impreso, el impreso que llega tarde al evento y el montaje que nadie supervisó. Un solo responsable del calendario y del resultado final.",
      },
      {
        h2: "Para qué tipo de negocio funciona mejor",
        parrafo:
          "Para el que necesita presencia local visible y decisiones de compra que ocurren cerca: concesionarios y marcas de vehículos —19 marcas de vehículos atendidas, de livianos a línea amarilla—, inmobiliarias con sala de ventas, marcas de consumo en punto de venta, hoteles y restaurantes, y empresas que van a ferias sectoriales. Si tu cliente decide sin verte físicamente nunca, probablemente te convenga empezar por el frente digital.",
      },
    ],
    faq: [
      {
        q: "¿Cuánto tiempo toma producir una gigantografía o un banner?",
        a: "Depende del formato y del acabado, pero la producción impresa suele resolverse en días. Lo que más retrasa un pedido es la aprobación del arte. Si el diseño ya está cerrado y el archivo llega en condiciones, los tiempos se acortan mucho.",
      },
      {
        q: "¿Hacen el diseño o tengo que llevarlo listo?",
        a: "Podemos hacer ambas cosas. Si ya tienes tu manual de marca y tu arte, lo producimos respetando color y proporciones. Si no lo tienes, lo diseñamos nosotros, que suele ser más barato que reimprimir un material que salió mal.",
      },
      {
        q: "¿Una activación BTL sirve si mi negocio es pequeño?",
        a: "Sirve si tu cliente se concentra en un lugar y un momento: una feria del rubro, un fin de semana en el local, una fecha comercial. Lo que no recomendamos es una activación suelta sin objetivo claro; sin una meta de contactos y un seguimiento posterior, se convierte en un gasto con buenas fotos.",
      },
      {
        q: "¿Cómo sé si el material físico está funcionando?",
        a: "Poniéndole una forma de rastrear el origen: un número de WhatsApp o un código exclusivos de esa pieza, o simplemente preguntando a cada contacto cómo llegó y anotándolo. Es de las cosas más fáciles de medir y de las que casi nadie hace.",
      },
      {
        q: "¿Trabajan fuera de Ica?",
        a: "Sí. Operamos desde Ica para todo el Perú y ya coordinamos producción y montaje en otras plazas. Para trabajos fuera de la región conviene planificar con más anticipación por la logística de traslado.",
      },
      {
        q: "¿Puedo contratar solo imprenta sin el resto?",
        a: "Sí, se puede contratar cada frente por separado. Lo que ganas al juntarlos es coherencia de marca y un solo calendario; lo que ganas al separarlos es empezar con menos compromiso. Ambas son opciones válidas según tu momento.",
      },
    ],
    enlazaA: [
      "btl",
      "publicidad-movil",
      "estructuras-publicitarias",
      "material-pop",
      "imprenta",
      "merchandising",
    ],
    cierre: { h2: "Que te vean donde compran", cta: "Pide tu cotización" },
  },
];

/**
 * Las 5 categorías son INDEXABLES: tienen copy propio (varias secciones H2
 * cada una) y title propio que ataca su keyword de categoría, así que aportan
 * valor al usuario y al buscador. Antes iban `noindex` para no canibalizar a los
 * hijos, pero eso dejaba al pilar /servicios enlazando solo a páginas excluidas
 * y cortaba el flujo de enlace hacia los 16 servicios. Cada hija sigue siendo la
 * canónica de SU keyword específica; la categoría rankea por el término genérico.
 */
const CATEGORIAS: Servicio[] = CATEGORIAS_RAW;

const SERVICIOS_BASE: Servicio[] = [
  // ---------- Estrategia y datos ----------
  {
    slug: "consultoria",
    lecturas: [
      { label: "Cuánto cobra una agencia de marketing en Perú", href: "/blog/performance/cuanto-cobra-una-agencia-de-marketing-digital-en-peru" },
      { label: "Cómo elegir una agencia de marketing digital", href: "/blog/performance/como-elegir-una-agencia-de-marketing-digital" },
      { label: "Cuánto cuesta un plan de marketing en Perú", href: "/blog/performance/cuanto-cuesta-un-plan-de-marketing-en-peru" },
    ],
    tipo: "servicio",
    categoriaSlug: "estrategia",
    nombre: "Consultoría",
    metaTitle: "Consultoría de Marketing Digital para Empresas | Suggestion",
    metaDescription:
      "Consultoría de marketing: diagnóstico, estrategia y detección de fugas para que tu negocio venda más. Empieza con la consultoría cero: 30 minutos, gratis.",
    h1: "Consultoría de marketing digital que ordena tu crecimiento",
    hero: "¿Pruebas un canal, luego otro, y sigues sin saber cuál funciona? Cada intento suelto te cuesta dinero y meses. En la consultoría revisamos dónde estás, qué te frena y qué conviene hacer primero.",
    enCorto: [
      "La consultoría ordena antes de invertir: dónde estás, a dónde vas y qué te está frenando, con un plan atado a metas de venta.",
      "Hay tres formatos de pago: Diagnóstico por S/1,500 en pago único, Plan completo por S/3,500 con 2 meses de seguimiento y Acompañamiento mensual de S/2,000 al mes con un consultor dedicado. Precios más IGV.",
      "Antes de pagar nada puedes pedir la consultoría cero: una reunión de 30 minutos, gratis, en la que nos cuentas tu caso y te llevas qué conviene hacer, en qué orden y con qué servicios.",
      "Una consultoría puntual dura de 2 a 4 horas; un proyecto completo de auditoría y plan estratégico, de 2 a 4 semanas. Para empezar necesitamos acceso a tus cuentas de marketing, a la analítica y a tus datos de ventas.",
    ],
    // Para otro archivo (lib/cta): el botón de esta página, que vende la
    // consultoría de pago, es el de la consultoría cero (gratis). El plan
    // Diagnóstico no tiene un botón propio fuera de la tabla de precios.
    cta: "Agenda tu consultoría cero",
    keyword: "consultoría de marketing",
    proof: PRUEBA_GENERAL,
    secciones: [
      {
        h2: "Estrategia de marketing a medida",
        parrafo:
          "No te entregamos teoría de manual. Construimos una estrategia que se puede ejecutar, atada a metas de venta, con prioridades claras para los próximos meses.",
        sub: [
          {
            h3: "Estrategia de marca y posicionamiento",
            texto:
              "Definimos qué lugar quieres ocupar en la mente de tu cliente —y cómo llegar ahí.",
          },
          {
            h3: "Segmentación y público objetivo",
            texto:
              "Identificamos a quién venderle y con qué mensaje, para dejar de gastar en públicos que no compran.",
          },
        ],
      },
      {
        h2: "Qué resolvemos",
        parrafo:
          "Diagnóstico honesto de tu marketing, detección de fugas en el embudo y un plan que puedes ejecutar. Te decimos qué funciona, qué no y qué dejar.",
      },
      {
        h2: "Cómo trabajamos",
        parrafo:
          "Leemos · Moldeamos · Convertimos · Medimos. La consultoría es el «Leemos» llevado a fondo.",
      },
    ],
    incluye: [
      { titulo: "Auditoría digital completa", texto: "Análisis de canales, métricas, procesos y herramientas actuales." },
      { titulo: "Plan estratégico", texto: "Documento con objetivos, estrategias, tácticas e indicadores atados a venta." },
      { titulo: "Auditoría de competencia", texto: "Análisis de la estrategia digital de tus principales competidores." },
      { titulo: "Perfil del cliente ideal", texto: "Perfiles detallados de tus clientes ideales y qué los mueve a comprar." },
      { titulo: "Mapa del recorrido del cliente", texto: "Mapeo de los puntos de contacto y dónde se pierde la conversión." },
      { titulo: "Análisis del embudo", texto: "Identificación de fugas y oportunidades de mejora en el embudo." },
      { titulo: "Herramientas", texto: "Recomendación de las herramientas que conviene usar en tu operación." },
      { titulo: "Capacitación del equipo", texto: "Capacitación en herramientas y buenas prácticas para tu gente." },
      { titulo: "Sesiones de seguimiento", texto: "Reuniones periódicas para ajustar el rumbo con datos." },
    ],
    beneficios: [
      { titulo: "Visión objetiva", texto: "Una auditoría imparcial de tu situación actual, con recomendaciones que puedes ejecutar." },
      { titulo: "Plan de acción", texto: "Una hoja de ruta con prioridades, tiempos y recursos —no teoría de manual." },
      { titulo: "Casos con cifras", texto: "Recomendaciones apoyadas en casos medidos hasta la venta: lotes, autos, reservas y contratos." },
      { titulo: "Acompañamiento", texto: "No solo decimos qué hacer: te acompañamos en la implementación." },
    ],
    proceso: [
      { paso: "01", titulo: "Diagnóstico", texto: "Entrevistas, auditoría y análisis de tu situación actual." },
      { paso: "02", titulo: "Análisis", texto: "Identificación de oportunidades y áreas de mejora prioritarias." },
      { paso: "03", titulo: "Propuesta", texto: "Documento con plan de acción y hoja de ruta detallada." },
      { paso: "04", titulo: "Implementación", texto: "Acompañamiento en la ejecución de las recomendaciones." },
    ],
    faq: [
      {
        q: "¿Qué tipos de estrategia de marketing existen?",
        a: "De posicionamiento, de contenidos, de pauta, de segmentación, omnicanal y más. En el diagnóstico definimos cuáles aplican a tu caso, no todas a la vez.",
      },
      {
        q: "¿Para qué tamaño de empresa sirve?",
        a: "Desde pymes que quieren ordenarse hasta empresas que necesitan una mirada externa y honesta.",
      },
      {
        q: "¿Cuánto dura una consultoría?",
        a: "Una consultoría puntual puede ser de 2 a 4 horas. Un proyecto completo de auditoría y plan estratégico toma de 2 a 4 semanas. La consultoría cero, que es gratis, dura 30 minutos.",
      },
      {
        q: "¿Qué necesito preparar?",
        a: "Acceso a tus cuentas de marketing, a la analítica y a tus datos de ventas, y disposición para compartir información honesta de tu negocio.",
      },
      {
        q: "¿Trabajan con cualquier industria?",
        a: "Trabajamos con un enfoque propio para siete rubros: inmobiliario, automotriz, turismo, marcas y consumo, salud, agroexportación, y pisco y vino. Si tu industria es nueva para nosotros, la investigamos antes de recomendar.",
      },
      {
        q: "¿Es lo mismo que una asesoría de marketing digital?",
        a: "Sí: es asesoría de marketing con un consultor que revisa tu caso, prioriza qué hacer primero y te deja un plan. Puedes empezar por la consultoría cero: una reunión de 30 minutos, gratis, en la que nos cuentas tu caso y te llevas qué conviene hacer, en qué orden y con qué servicios. El Diagnóstico de S/1,500 más IGV es el trabajo de pago que viene después, si lo necesitas.",
      },
    ],
    enlazaA: ["investigacion-de-mercado", "marketing-digital"],
    cierre: { h2: "Empieza por lo que más te frena", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "investigacion-de-mercado",
    tipo: "servicio",
    categoriaSlug: "estrategia",
    nombre: "Investigación de Mercado",
    metaTitle: "Empresa de Investigación de Mercados en Perú | Suggestion",
    metaDescription:
      "Investigación de mercado con datos para decidir con menos riesgo: demanda, competencia y consumidor. Pide tu estudio. Consultoría cero: 30 minutos, gratis.",
    h1: "Investigación de mercados que guía tus decisiones",
    hero: "Abrir un local, lanzar un producto o cambiar un precio sin preguntar antes puede salirte mucho más caro que averiguarlo. Con una investigación de mercado te damos datos de tu demanda, tu competencia y tu cliente antes de que inviertas.",
    enCorto: [
      "Un estudio de mercado responde una pregunta de negocio concreta: si hay demanda, a qué precio, qué hace tu competencia y qué quiere tu cliente.",
      "Hay tres planes por proyecto: S/1,500 con 50 encuestas, S/3,000 con 150 y S/6,000 con 300 encuestas más 10 a 15 entrevistas a clientes reales. Precios más IGV.",
      "Combinamos encuestas y análisis de datos con entrevistas y focus groups, según lo que necesites responder.",
      "Entregamos un informe ejecutivo con hallazgos y recomendaciones que puedes ejecutar.",
    ],
    cta: "Agenda tu consultoría cero",
    keyword: "investigación de mercado",
    proof: PRUEBA_GENERAL,
    secciones: [
      {
        h2: "Estudio de mercado a la medida de tu negocio",
        parrafo:
          "Como empresa de investigación de mercados, diseñamos el estudio según tu pregunta de negocio: ¿hay demanda?, ¿a qué precio?, ¿qué hace la competencia?, ¿qué quiere el cliente?",
        sub: [
          {
            h3: "Análisis de mercado y demanda",
            texto: "Tamaño, tendencias y oportunidad real de tu categoría.",
          },
          {
            h3: "Estudio para nuevos proyectos",
            texto: "Antes de lanzar, validamos que el mercado esté ahí.",
          },
        ],
      },
      {
        h2: "Qué entregamos",
        parrafo:
          "Conclusiones claras y recomendaciones que puedes ejecutar.",
      },
    ],
    incluye: [
      { titulo: "Análisis de competencia", texto: "Mapeo de competidores, estrategias y posicionamiento." },
      { titulo: "Estudios de mercado", texto: "Tamaño de mercado, segmentación, tendencias y proyecciones." },
      { titulo: "Conocimiento del consumidor", texto: "Entrevistas, focus groups, encuestas y observación." },
      { titulo: "Seguimiento de marca", texto: "Monitoreo de percepción, recordación y salud de marca." },
      { titulo: "Comparación con el sector", texto: "Comparación con las mejores prácticas de la industria." },
      { titulo: "Satisfacción de cliente", texto: "Encuestas de satisfacción y de recomendación (NPS, CSAT) y estudios de lealtad." },
      { titulo: "Pruebas de producto", texto: "Test de concepto, producto y precio antes de lanzar." },
      { titulo: "Análisis de tendencias", texto: "Identificación de tendencias emergentes en tu categoría." },
      { titulo: "Investigación secundaria", texto: "Análisis de datos, reportes y fuentes existentes." },
    ],
    beneficios: [
      { titulo: "Reduce riesgos", texto: "Valida hipótesis antes de invertir: conoce el mercado antes de entrar." },
      { titulo: "Conoce a tu cliente", texto: "Entiende qué piensan, necesitan y valoran tus clientes." },
      { titulo: "Supera a la competencia", texto: "Identifica sus fortalezas y debilidades para diferenciarte." },
      { titulo: "Descubre oportunidades", texto: "Encuentra nichos, tendencias y espacios no atendidos." },
    ],
    proceso: [
      { paso: "01", titulo: "Objetivos", texto: "Definimos las preguntas clave que necesitas responder." },
      { paso: "02", titulo: "Metodología", texto: "Elegimos los métodos óptimos para cada objetivo." },
      { paso: "03", titulo: "Recolección", texto: "Ejecutamos la investigación de campo y el análisis de datos." },
      { paso: "04", titulo: "Hallazgos", texto: "Entregamos hallazgos con recomendaciones que puedes ejecutar." },
    ],
    lecturas: [
      { label: "Comportamiento del consumidor peruano: cómo decide tu cliente", href: "/blog/psicologia-de-mercado/comportamiento-del-consumidor-peruano" },
      { label: "6 gatillos de la psicología de ventas", href: "/blog/psicologia-de-mercado/psicologia-de-ventas" },
      { label: "Qué es el neuromarketing y cómo usarlo para vender más", href: "/blog/psicologia-de-mercado/que-es-neuromarketing" },
    ],
    faq: [
      {
        q: "¿Qué es la investigación de mercado?",
        a: "Es recopilar y analizar datos sobre tu mercado, competencia y clientes para decidir con menos riesgo.",
      },
      {
        q: "¿Cómo se hace un estudio de mercado?",
        a: "Definimos la pregunta, elegimos el método (análisis de datos, encuestas, entrevistas o focus groups), recopilamos y traducimos los hallazgos en decisiones.",
      },
      {
        q: "¿Qué métodos de investigación utilizan?",
        a: "Combinamos métodos cuantitativos (encuestas, análisis de datos) y cualitativos (entrevistas, focus groups) según los objetivos.",
      },
      {
        q: "¿Cómo entregan los resultados?",
        a: "Un informe ejecutivo con hallazgos y recomendaciones que puedes aplicar.",
      },
    ],
    enlazaA: ["consultoria", "seo"],
    cierre: { h2: "Pregunta antes de invertir", cta: "Agenda tu consultoría cero" },
  },
  // ---------- Marketing y publicidad digital ----------
  {
    slug: "marketing-digital",
    lecturas: [
      { label: "Cuánto cobra una agencia de marketing en Perú", href: "/blog/performance/cuanto-cobra-una-agencia-de-marketing-digital-en-peru" },
      { label: "Cómo elegir una agencia de marketing digital", href: "/blog/performance/como-elegir-una-agencia-de-marketing-digital" },
      { label: "Qué es un embudo de ventas", href: "/blog/conversion/que-es-un-embudo-de-ventas" },
    ],
    tipo: "servicio",
    categoriaSlug: "marketing-digital-publicidad",
    nombre: "Marketing Digital",
    // Dueña de «agencia de marketing digital» (la home va por «agencia de
    // marketing en Ica»). «Para empresas» suma la búsqueda «marketing digital
    // para empresas» sin quitarle la principal (keyword research 2026-11-14).
    metaTitle: "Agencia de Marketing Digital para Empresas en Perú",
    metaDescription:
      "Agencia de marketing digital para empresas y pymes en Perú: estrategia, contenidos, pauta y SEO orientados a ventas. Consultoría cero: 30 minutos, gratis.",
    h1: "Marketing digital para empresas que genera ventas",
    hero: "¿Tus redes suman likes y tus ventas siguen igual? Mientras solo midas likes, no vas a saber qué parte de tu inversión vende. Conectamos todo tu marketing digital en un solo embudo y te reportamos leads, citas y cierres.",
    enCorto: [
      "Una sola estrategia con todo el embudo conectado, medida en leads, citas y cierres.",
      "Planes mensuales: Inicial S/1,500 con 2 redes y 8 publicaciones, Profesional S/2,500 con 4 redes, 15 publicaciones y una campaña, y Empresa S/4,500 con varias campañas y SEO avanzado. Precios más IGV.",
      "La pauta puede traer leads en días; el posicionamiento y la marca, en meses.",
      "No hace falta contratar todo junto: se empieza por lo esencial y se escala con resultados.",
    ],
    cta: "Agenda tu consultoría cero",
    keyword: "agencia de marketing digital",
    // Barra de prueba de varios rubros, con las cifras exactas de casos.ts.
    // Antes citaba solo el caso inmobiliario de S/350K, que no se repite fuera
    // de su propia página de caso (regla del 28-dic-2026).
    proof:
      "Pauta medida hasta la venta: 15 contratos con S/2,500 de inversión (Granjas Bonanza, consumo) · 75 reservas en una sola campaña (Hoteles Señor de Luren) · 18 lotes cerrados por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote, del 26 de agosto al 29 de septiembre de 2026.",
    pruebas: [
      { label: "Caso Granjas Bonanza · 15 contratos con S/2,500", href: "/casos/granjas-bonanza" },
      { label: "Caso Señor de Luren · 75 reservas en una campaña", href: "/casos/hoteles-senor-de-luren" },
      { label: "Todos los casos, por rubro", href: "/casos" },
      { label: "Cómo medimos una campaña", href: "/metodo" },
    ],
    secciones: [
      {
        h2: "Estrategia de marketing digital a medida",
        parrafo:
          "No copiamos plantillas. Leemos tu mercado, tu competencia y tu cliente, y construimos una estrategia con un solo objetivo: vender más. Cada canal cumple un rol dentro del embudo.",
      },
      {
        h2: "¿Qué incluyen nuestros servicios de marketing digital?",
        bullets: [
          {
            titulo: "Plan de marketing digital",
            texto:
              "La hoja de ruta: objetivos, públicos, canales y presupuesto, atados a metas de venta.",
          },
          {
            titulo: "Marketing de contenidos",
            texto: "Contenido pensado para que te escriban.",
          },
          {
            titulo: "Publicidad y posicionamiento (SEO y SEM)",
            texto: "Tráfico que convierte, pagado y orgánico, trabajando juntos.",
          },
        ],
      },
      {
        h2: "Marketing digital en Perú orientado a performance",
        parrafo:
          "Conocemos al consumidor peruano y operamos en todo el país desde Ica. No le hablamos igual a todos: el mensaje que mueve a un comprador que busca progresar no es el que tranquiliza a uno más conservador.",
      },
    ],
    incluye: [
      { titulo: "Análisis de mercado", texto: "Investigación de tu industria, competencia y audiencia objetivo." },
      { titulo: "Estrategia digital", texto: "Plan con objetivos claros y hoja de ruta de implementación atada a venta." },
      { titulo: "SEO técnico", texto: "Optimización técnica para mejorar tu visibilidad en buscadores." },
      { titulo: "Publicidad digital", texto: "Campañas en Google Ads, Meta Ads y plataformas relevantes." },
      { titulo: "Marketing de contenidos", texto: "Contenido que atrae, educa y convierte —no que rellena el feed." },
      { titulo: "Email marketing", texto: "Secuencias que nutren leads y fidelizan clientes." },
      { titulo: "Medición y reportes", texto: "Paneles con las métricas que importan: costo por lead, retorno de la inversión en anuncios y cierres." },
      { titulo: "Optimización continua", texto: "Mejora constante basada en datos y pruebas A/B." },
      { titulo: "Gestión de redes", texto: "Manejo profesional de tus redes sociales con foco comercial." },
    ],
    beneficios: [
      { titulo: "Resultados medibles", texto: "Cada estrategia tiene metas claras: medimos, analizamos y ajustamos para mejorar tu retorno." },
      { titulo: "Estrategia personalizada", texto: "No hay dos negocios iguales; la armamos a medida de tus objetivos y mercado." },
      { titulo: "Enfoque integral", texto: "SEO, pauta, contenido y redes en una sola estrategia." },
      { titulo: "Un solo equipo", texto: "Estrategia, pauta, contenido y web en el mismo equipo de siete personas." },
    ],
    proceso: [
      { paso: "01", titulo: "Descubrimiento", texto: "Analizamos tu negocio, competencia y mercado para hallar oportunidades." },
      { paso: "02", titulo: "Estrategia", texto: "Plan personalizado con objetivos claros y medibles." },
      { paso: "03", titulo: "Ejecución", texto: "Implementación con agilidad y comunicación transparente." },
      { paso: "04", titulo: "Optimización", texto: "Medimos resultados y ajustamos para mejorar el retorno." },
    ],
    faq: [
      {
        q: "¿Qué es el marketing digital y cómo funciona?",
        a: "Es atraer, convertir y fidelizar clientes usando canales digitales (búsqueda, redes, web, email). Funciona cuando todo el embudo está conectado y medido; si solo se ven likes, no está funcionando.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "Los planes mensuales van de S/1,500 a S/4,500 según canales, publicaciones y campañas, y la inversión en anuncios se paga aparte. En la consultoría cero te decimos cuál encaja con tu objetivo, sin inflar.",
      },
      {
        q: "¿En cuánto tiempo veo resultados?",
        a: "La pauta puede traer leads en días; el posicionamiento y la marca, en meses. Te decimos qué esperar de cada uno desde el inicio.",
      },
      {
        q: "¿Necesito contratar todos los servicios juntos?",
        a: "No. Armamos paquetes flexibles según tus objetivos y presupuesto: empezamos por lo esencial y escalamos con resultados.",
      },
      {
        q: "¿Cómo miden el éxito de las campañas?",
        a: "Con indicadores de tu negocio, no likes: costo por lead, retorno de la inversión en anuncios y cierres, medidos en GA4, Google Ads, Meta y paneles propios.",
      },
      {
        q: "¿Trabajan con pymes y con empresas B2B?",
        a: "Sí. Somos una agencia de marketing para empresas: pymes que buscan sus primeros clientes por internet y empresas B2B que venden a otras empresas, donde el ciclo de venta es más largo y cada contacto vale más.",
      },
    ],
    enlazaA: ["publicidad-digital", "redes-sociales", "seo"],
    cierre: { h2: "Que tu próximo reporte hable de ventas", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "publicidad-digital",
    lecturas: [
      { label: "Qué es el remarketing", href: "/blog/performance/que-es-el-remarketing" },
      { label: "Cuánto invertir en Google y Meta Ads en Perú", href: "/blog/performance/cuanto-invertir-en-ads-peru" },
      { label: "Cuánto cuesta la publicidad en Facebook e Instagram", href: "/blog/performance/cuanto-cuesta-publicidad-en-facebook-e-instagram-en-peru" },
    ],
    tipo: "servicio",
    // FALTA DATO DEL DUEÑO: un caso medido de Google Ads. Hoy no hay ninguno
    // publicado (los seis casos de casos.ts son de Meta Ads, de eventos o no
    // dicen la plataforma), así que esta página enlaza los casos en general y
    // el método, y su barra de prueba es la línea general.
    pruebas: [
      { label: "Casos con cifras, por rubro", href: "/casos" },
      { label: "Cómo medimos una campaña", href: "/metodo" },
    ],
    categoriaSlug: "marketing-digital-publicidad",
    // Desde el 2026-11-14 esta URL es la de Google Ads; Meta Ads tiene página
    // propia (/servicios/meta-ads). La URL se mantiene para no perder lo ganado.
    nombre: "Google Ads",
    metaTitle: "Agencia de Google Ads (AdWords) en Perú | Suggestion",
    metaDescription:
      "Agencia de Google Ads (antes AdWords) en Perú: búsqueda, display y YouTube medidos en ventas. Desde S/800 al mes + IGV. Consultoría cero: 30 minutos, gratis.",
    h1: "Agencia de Google Ads en Perú: campañas que se miden en ventas",
    hero: "Ahora mismo alguien busca en Google lo que vendes. Si no apareces, llama al que sí salió. Gestionamos tus campañas de Google Ads para que te encuentre a ti, y medimos cada sol invertido en leads y ventas.",
    enCorto: [
      "Google Ads (antes Google AdWords) te muestra a quien ya está buscando lo que vendes, en la Búsqueda de Google, en Display y en YouTube.",
      // FALTA DATO DEL DUEÑO: qué es «una plataforma», «dos» y «todas» en una
      // página que solo trata de Google Ads (ver content/precios.ts).
      "La gestión cuesta S/800 al mes con una plataforma, S/1,500 con dos y landing page, y S/3,000 con todas. Precios más IGV.",
      "Medimos hasta la venta, con costo por lead y retorno de la inversión en anuncios (ROAS).",
      "Si te buscan por nombre o por servicio, empieza por Google; si primero tienen que conocerte, por Meta.",
    ],
    cta: "Agenda tu consultoría cero",
    keyword: "agencia de google ads",
    // Barra de prueba: la línea general. La anterior abría con los autos de
    // Autoniza, que se vendieron en eventos presenciales y no con Google Ads
    // (auditoría del 27-dic-2026, C17). No hay caso de Google Ads publicado.
    proof: PRUEBA_GENERAL,
    secciones: [
      {
        // El ejemplo es de Meta Ads y de venta de lotes: se dice en el título
        // para que no pase por prueba de Google Ads (auditoría, C18).
        h2: "Cómo se ve un resultado medido (campaña en Meta Ads)",
        parrafo:
          "Del 26 de agosto al 29 de septiembre de 2026, Grupo Inmobiliario Ceinys, venta de lotes. Esa campaña fue en Meta Ads; en Google Ads medimos igual, hasta la venta. Es el último reporte que publicamos con autorización del cliente, y está entero —con la resta de lo que no nos corresponde— en la página del caso.",
        enlaces: [{ label: "El caso completo, con la resta hecha", href: "/casos/ceinys-septiembre-2026" }],
        tabla: {
          cabeceras: ["Qué medimos", "Resultado"],
          filas: [
            ["Invertido en Meta Ads", "S/4,149.21 en 35 días"],
            ["Lotes cerrados por leads que entraron durante el período de pauta", "18"],
            ["Publicidad por lote vendido", "S/230.51"],
          ],
          nota: "Resultado medido al 29 de septiembre de 2026. En el período se cerraron 25 lotes en total; 7 los cerró cartera anterior a la campaña y por eso no entran en esta cuenta.",
        },
      },
      {
        h2: "Campañas de Google Ads",
        parrafo: "Aparece justo cuando tu cliente está buscando lo que vendes.",
        sub: [
          {
            h3: "Anuncios en Búsqueda",
            texto:
              "Captura la intención de quien escribe tu servicio en Google: es el clic que más vale, porque esa persona ya quiere comprar.",
          },
          {
            h3: "Display y YouTube",
            texto: "Recupera al indeciso que ya te visitó y te mantiene presente mientras decide.",
          },
        ],
      },
      {
        h2: "Google Ads o Meta Ads: cuál te conviene",
        parrafo:
          "Google recoge la demanda que ya existe: aparece cuando alguien busca. Meta la crea: interrumpe con una oferta a quien todavía no buscaba. Si te buscan por nombre o por servicio, empieza por Google. Si tienes que darte a conocer o vendes algo que se decide mirando, empieza por Meta. La mayoría de negocios termina usando los dos; lo que cambia es el reparto. Para Facebook e Instagram tenemos una página propia: Meta Ads.",
      },
      {
        h2: "Gestión y optimización de campañas",
        parrafo:
          "No «prendemos y olvidamos». Ajustamos pauta, segmentación y creatividades con pruebas A/B, mirando el costo por lead y el retorno de la inversión en anuncios.",
      },
    ],
    // Solo Google Ads (auditoría EXT3-02, tarea 2.05 del plan): antes
    // listaba Meta, TikTok y LinkedIn Ads, que compiten con /servicios/meta-ads
    // y no constan como servicio.
    incluye: [
      { titulo: "Anuncios en Búsqueda", texto: "Apareces cuando escriben tu servicio en Google, con palabras clave elegidas por intención de compra." },
      { titulo: "Display y YouTube", texto: "Imagen y video para que el indeciso te recuerde mientras decide." },
      { titulo: "Performance Max y Shopping", texto: "Campañas que reparten el presupuesto entre los espacios de Google; Shopping, si vendes productos con catálogo." },
      { titulo: "Remarketing", texto: "Recupera a quien visitó tu web con anuncios personalizados." },
      { titulo: "Medición de conversiones", texto: "Definimos qué cuenta como contacto o venta —formulario, WhatsApp o llamada— para optimizar hacia eso y no hacia clics." },
      { titulo: "Palabras clave negativas", texto: "Cortamos las búsquedas que gastan sin vender, como las de quien busca empleo o algo gratis." },
      { titulo: "Pruebas A/B", texto: "Probamos anuncios, mensajes y páginas de destino." },
      { titulo: "Landing pages", texto: "Páginas de destino hechas para convertir el clic en contacto." },
    ],
    beneficios: [
      { titulo: "Costo por cliente", texto: "Medimos las conversiones que se pueden registrar —formulario, WhatsApp o llamada— para saber cuánto cuesta cada cliente." },
      { titulo: "Intención de compra", texto: "Pagas por aparecer ante quien ya busca lo que vendes, en la zona donde vendes." },
      { titulo: "Revisión constante", texto: "Revisamos las campañas con frecuencia y cambiamos solo cuando los datos lo piden, para no reiniciar el aprendizaje de la plataforma." },
      { titulo: "Reportes claros", texto: "Cuánto costó cada contacto y cada venta, y qué cambiamos por eso." },
    ],
    proceso: [
      { paso: "01", titulo: "Estrategia", texto: "Definimos objetivos, presupuesto y canales según tu negocio." },
      { paso: "02", titulo: "Configuración", texto: "Configuramos la cuenta, la medición de conversiones, las palabras clave y las campañas." },
      { paso: "03", titulo: "Lanzamiento", texto: "Activamos con las primeras pruebas de anuncios y palabras clave." },
      { paso: "04", titulo: "Escala", texto: "Escalamos lo que funciona y cortamos lo que no." },
    ],
    // 8 preguntas comerciales escritas como se buscan (auditoría EXT3-02 y
    // benchmark, movimiento 5). Cifras: planes de precios.ts, el método del
    // artículo de inversión y pujas del Planificador de Google (oct-2026).
    faq: [
      {
        q: "¿Cuánto cuesta una agencia de Google Ads?",
        a: "Nuestra gestión cuesta S/800 al mes con una plataforma, S/1,500 con dos y landing page, y S/3,000 con todas. El detalle de cada plan está en la tabla de precios de esta página. Precios más IGV.",
      },
      {
        q: "¿La inversión en anuncios está incluida en el precio?",
        a: "No. Los planes son la gestión. Lo que inviertes en anuncios lo cobra Google aparte, según lo que gasten tus campañas, y tú decides el tope diario.",
      },
      {
        q: "¿Cuánto debo invertir al mes en Google Ads?",
        a: "Se calcula al revés, desde tu meta de ventas: ventas que quieres, entre tu tasa de cierre, por lo que te cuesta cada contacto. Con 10 ventas al mes, 1 cierre de cada 5 contactos y S/15 por contacto, la pauta base es S/750. Lo explicamos paso a paso en el artículo «Cuánto invertir en Google y Meta Ads en Perú».",
      },
      {
        q: "¿Cuánto cuesta un clic en Google Ads en Perú?",
        a: "Depende de la búsqueda. Según el Planificador de palabras clave de Google para Perú, consultado en octubre de 2026, la puja alta sugerida para salir arriba fue de S/2.10 en «gigantografías», S/2.80 en «imprenta», S/6.60 en «marketing inmobiliario» y S/12.12 en «agencia de marketing digital». Son estimaciones de Google, no tarifas de Suggestion: lo que pagas sale de la subasta y puede quedar por debajo.",
      },
      {
        q: "¿En cuánto tiempo veo resultados?",
        a: "Las búsquedas traen clics desde el primer día. El costo por contacto se estabiliza en dos a cuatro semanas, y el costo por venta real se lee entre el segundo y el tercer mes, según lo largo que sea tu ciclo de cierre.",
      },
      {
        q: "¿Necesito una landing page?",
        a: "Ayuda mucho: el anuncio promete algo y la página tiene que cumplirlo de un vistazo, con un solo botón. Puede ser una página de tu web si ya convierte; si no, el plan Negocio incluye una landing page.",
      },
      {
        q: "¿Trabajan con empresas de todo el Perú?",
        a: "Sí. Gestionamos Google Ads para empresas de todo el Perú desde Ica: la campaña se segmenta por la ciudad o región donde vendes, sea Lima, Ica o cualquier otra.",
      },
      {
        q: "¿Incluye la creación de los anuncios?",
        a: "Sí: diseño de las piezas (imágenes, video corto y copy). Para producción audiovisual completa, está nuestro servicio aparte.",
      },
      {
        q: "¿Google Ads es lo mismo que AdWords?",
        a: "Sí. AdWords es el nombre que tuvo hasta 2018; desde entonces se llama Google Ads. Si buscabas una agencia de Google AdWords en Perú o en Lima, es este servicio: publicamos y gestionamos tus anuncios en Google para que te encuentren quienes ya te buscan.",
      },
    ],
    enlazaA: ["meta-ads", "marketing-digital", "crm-automatizacion"],
    cierre: { h2: "Alguien busca lo que vendes. Que te encuentre.", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "redes-sociales",
    lecturas: [
      { label: "Cuánto cobra un community manager en Perú", href: "/blog/marca/cuanto-cobra-un-community-manager-en-peru" },
      { label: "Cuánto cuesta la publicidad en Facebook e Instagram", href: "/blog/performance/cuanto-cuesta-publicidad-en-facebook-e-instagram-en-peru" },
    ],
    tipo: "servicio",
    categoriaSlug: "marketing-digital-publicidad",
    nombre: "Redes Sociales",
    metaTitle: "Community Manager y Gestión de Redes Sociales | Suggestion",
    metaDescription:
      "Community manager y gestión de redes para empresas en Perú: contenido, respuesta a tiempo y reportes que terminan en una decisión. Desde S/800 al mes + IGV.",
    h1: "Community manager para empresas: redes que traen clientes",
    hero: "¿Publicas todas las semanas y nadie te escribe para comprar? Son horas que le quitas a tu negocio. Nuestro community manager planifica, produce y responde, con contenido que resuelve lo que tu cliente pregunta antes de comprar.",
    enCorto: [
      "La gestión de redes cuesta S/800 al mes con 2 redes y 12 publicaciones, S/1,500 con 3 redes, 24 publicaciones y 4 reels, y S/2,800 con 4 redes o más y publicaciones diarias. Precios más IGV.",
      "Medimos conversaciones iniciadas y clics al WhatsApp.",
      "El contenido orgánico construye confianza con quien ya te sigue; el volumen de clientes nuevos llega con pauta.",
      "Si el presupuesto obliga a elegir: primero pauta con una oferta clara y alguien que responda rápido, y el orgánico después.",
    ],
    cta: "Agenda tu consultoría cero",
    keyword: "community manager",
    // Los dos casos publicados que listan «Gestión de Redes Sociales» entre
    // sus servicios (casos.ts). Cifras exactas; ninguno publica fecha.
    proof:
      "Casos publicados que usaron este servicio junto con pauta: Granjas Bonanza, 15 contratos con S/2,500 de inversión · Hoteles Señor de Luren, 75 reservas en una sola campaña.",
    pruebas: [
      { label: "Caso Granjas Bonanza · 15 contratos con S/2,500", href: "/casos/granjas-bonanza" },
      { label: "Caso Señor de Luren · 75 reservas en una campaña", href: "/casos/hoteles-senor-de-luren" },
    ],
    secciones: [
      {
        h2: "Servicio de community manager profesional",
        parrafo:
          "Somos una agencia de redes sociales: hacemos el manejo de redes sociales de tu marca —contenido, respuestas y mensajería— con tono de marca y foco comercial.",
      },
      {
        h2: "Estrategia de redes sociales",
        parrafo:
          "Detrás de cada post hay un plan: objetivos, formatos y calendario pensados para generar conversaciones y leads.",
        sub: [
          {
            h3: "Manejo de contenido y comunidad",
            texto:
              "Publicación constante, interacción real y mensajes que sí se responden.",
          },
          {
            h3: "Paquetes y entregables",
            texto: "Planes claros según tu nivel de actividad y objetivos.",
          },
        ],
      },
      {
        h2: "Por qué con Suggestion",
        parrafo:
          "Trabajamos las redes con mentalidad de embudo: el contenido atrae, la conversación califica y el mensaje cierra.",
      },
      {
        h2: "Qué medimos y qué ignoramos",
        parrafo:
          "Casi todos los reportes de redes que llegan a nuestras manos están llenos de números que suben y no significan nada. La diferencia entre una cuenta que trabaja y una que entretiene está en qué se mira cada mes.",
        tabla: {
          cabeceras: ["Métrica de vanidad", "Lo que sí dice algo"],
          filas: [
            ["Seguidores ganados", "Conversaciones iniciadas, y de dónde salieron"],
            ["Alcance e impresiones", "Clics al enlace, al WhatsApp o a la ficha"],
            ["Me gusta por publicación", "Mensajes que el equipo pudo atender y qué pasó con cada uno"],
            ["La mejor hora para publicar", "Qué formato y qué mensaje trajeron clientes, no aplausos"],
          ],
          nota: "Las de la izquierda sirven para diagnosticar. El problema aparece cuando se presentan como resultado y el negocio lo que necesita son ventas.",
        },
      },
      {
        h2: "Orgánico y pauta no son lo mismo, y confundirlos sale caro",
        parrafo:
          "Es el malentendido más común en redes. El contenido orgánico construye criterio y confianza con quien ya te sigue; la pauta pone tu mensaje delante de quien todavía no te conoce. Pedirle al orgánico el volumen de clientes de una campaña es pedirle algo que no hace, y de ahí nace la frustración de muchos negocios con sus redes.",
        tabla: {
          cabeceras: ["", "Contenido orgánico", "Pauta"],
          filas: [
            ["A quién llega", "Sobre todo a quien ya te sigue", "A quien tú elijas, te conozca o no"],
            ["Para qué sirve", "Confianza, criterio y quedarte en la memoria", "Volumen de contactos nuevos"],
            ["Cuándo da fruto", "Meses, de forma acumulativa", "Desde el primer día"],
            ["Qué pasa si paras", "Se enfría despacio", "Se corta de golpe"],
          ],
        },
        nota: {
          tipo: "aviso",
          titulo: "El orden que recomendamos",
          texto: "Si el presupuesto obliga a elegir, primero la pauta con una oferta clara y alguien que responda rápido; el contenido orgánico después, cuando ya hay con quién hablar. Al revés se tarda mucho más en ver la primera venta.",
        },
      },
      {
        h2: "Qué pedirle a quien lleva tus redes",
        parrafo:
          "Da igual si es una agencia, un freelance o alguien de tu equipo. Estas cuatro cosas separan a quien gestiona de quien solo publica.",
        bullets: [
          { titulo: "Un calendario que puedas ver antes", texto: "saber qué se va a publicar y por qué, en lugar de enterarte cuando ya está arriba." },
          { titulo: "Alguien que conteste en horario comercial", texto: "la mayoría de ventas por redes se pierde en los mensajes sin responder, no en el contenido." },
          { titulo: "Un reporte que termine en una decisión", texto: "el informe tiene que decir qué se cambia el mes que viene." },
          { titulo: "Los accesos a tu nombre", texto: "las cuentas, el administrador comercial y el píxel se quedan contigo el día que cambies de proveedor. Esto se acuerda al empezar." },
        ],
      },
    ],
    incluye: [
      { titulo: "Estrategia de contenidos", texto: "Calendario editorial mensual alineado con tus objetivos de negocio." },
      { titulo: "Creación de contenido", texto: "Diseño gráfico, fotografía y video profesional para tus redes." },
      { titulo: "Community management", texto: "Gestión diaria de comentarios, mensajes y menciones." },
      { titulo: "Reportes mensuales", texto: "Métricas de crecimiento, interacción y conversiones." },
      // Antes: «Campañas de pauta: Publicidad pagada en Meta, TikTok, LinkedIn y
      // más». La propia página dice que los anuncios van aparte, y TikTok y
      // LinkedIn Ads no constan como servicio.
      // FALTA DATO DEL DUEÑO: si algún plan de redes incluye gestión de pauta.
      // FALTA DATO DEL DUEÑO: si estos tres servicios se prestan de verdad y en
      // qué plan (no figuran en ningún plan de content/precios.ts).
      { titulo: "Influencer marketing", texto: "Conexión con influencers relevantes para tu marca." },
      { titulo: "Escucha de redes", texto: "Monitoreo de menciones y tendencias en tu industria." },
      { titulo: "Gestión de crisis", texto: "Protocolos y manejo profesional de situaciones complejas." },
      { titulo: "Historias y reels", texto: "Formatos cortos que muestran el día a día de tu marca." },
    ],
    beneficios: [
      { titulo: "Comunidad activa", texto: "Construimos comunidades comprometidas que interactúan y defienden tu marca." },
      { titulo: "Contenido estratégico", texto: "Cada post tiene un propósito: educa, entretiene y convierte." },
      { titulo: "Interacción que importa", texto: "Conversaciones iniciadas y clics al WhatsApp, no métricas de vanidad." },
      { titulo: "Respuesta a tiempo", texto: "Comentarios y mensajes atendidos en horario comercial, que es donde se pierden más ventas." },
    ],
    proceso: [
      { paso: "01", titulo: "Auditoría", texto: "Analizamos tu presencia actual, competencia y oportunidades." },
      { paso: "02", titulo: "Estrategia", texto: "Definimos tono, contenido y canales según tu audiencia." },
      { paso: "03", titulo: "Creación", texto: "Producimos contenido atractivo y relevante de forma constante." },
      { paso: "04", titulo: "Optimización", texto: "Medimos resultados y ajustamos para máximo impacto." },
    ],
    faq: [
      {
        q: "¿Qué incluye el servicio?",
        a: "Estrategia, contenido, gestión de comunidad y reportes.",
      },
      {
        // FALTA DATO DEL DUEÑO: el plan Premium vende «publicaciones diarias» y la
        // categoría dice que no hace falta publicar todos los días (contradicción
        // sin resolver; ver registro).
        q: "¿Con qué frecuencia se publica?",
        a: "Según tu plan: 12 publicaciones al mes en el plan Inicial, 24 en el plan Negocio y publicaciones diarias en el plan Premium.",
      },
      {
        q: "¿Qué redes sociales gestionan?",
        a: "Instagram, Facebook, TikTok, LinkedIn, YouTube y más, según dónde esté tu audiencia.",
      },
      {
        q: "¿Quién crea el contenido?",
        a: "Nuestro equipo de diseño, copy y video crea todo el contenido. También podemos partir de tu material.",
      },
      {
        q: "¿Cuánto cuesta un servicio de community manager?",
        a: "S/800 al mes con 2 redes y 12 publicaciones, S/1,500 con 3 redes, 24 publicaciones y 4 reels, y S/2,800 con 4 redes o más y publicaciones diarias. Lo que inviertas en anuncios va aparte. Precios más IGV.",
      },
      {
        q: "¿Tienen community manager en Ica y para el resto del Perú?",
        a: "Sí. Nuestro equipo está en Ica y hace community management para marcas de todo el Perú: de la región, de Lima y del resto del país.",
      },
    ],
    enlazaA: ["marketing-digital", "publicidad-digital", "produccion-audiovisual"],
    cierre: { h2: "Que te escriban para comprar", cta: "Agenda tu consultoría cero" },
  },
  // ---------- Web, SEO y automatización ----------
  {
    slug: "desarrollo-web",
    tipo: "servicio",
    categoriaSlug: "web-seo",
    nombre: "Desarrollo Web",
    metaTitle: "Diseño de Páginas Web para Empresas en Perú | Suggestion",
    metaDescription:
      "Diseño de páginas web para empresas en Perú: rápidas, con SEO básico y pensadas para convertir visitas en clientes. Landing desde S/1,500 + IGV.",
    h1: "Diseño de páginas web para empresas que convierten visitas en clientes",
    hero: "¿Tu página web está publicada y no te escribe nadie? Quien entra y no encuentra tu trabajo, tu precio o tu WhatsApp se va a buscar a otro. Diseñamos páginas web rápidas y claras para que tu visitante compre, escriba o agende.",
    enCorto: [
      "Tres formatos por proyecto: landing page por S/1,500, web corporativa por S/4,000 y tienda virtual por S/8,000. Precios más IGV.",
      "Si vendes un producto o cierras por WhatsApp, muchas veces basta una landing page: una sola página pensada para una sola acción.",
      "Una landing está en pocos días; una web corporativa o una tienda, en algunas semanas.",
      "Después del lanzamiento hay planes de mantenimiento mensual: actualizaciones, copias de seguridad y soporte.",
    ],
    cta: "Agenda tu consultoría cero",
    keyword: "diseño de páginas web",
    // FALTA DATO DEL DUEÑO: una web hecha por Suggestion que se pueda enseñar.
    proof: PRUEBA_GENERAL,
    secciones: [
      {
        h2: "Diseño web profesional: estrategia, diseño y desarrollo",
        parrafo:
          "Somos una agencia de diseño web: la creación de páginas web va de principio a fin en un mismo equipo, con estrategia, diseño y programación web. Tu web puede vender a cualquier hora.",
      },
      {
        h2: "¿Qué incluye?",
        sub: [
          {
            h3: "Diseño UX/UI y copywriting de conversión",
            texto:
              "Cada sección guía al visitante hacia la acción, con textos que persuaden.",
          },
          {
            h3: "Desarrollo (WordPress y a medida)",
            texto: "Construimos en la tecnología correcta para tu caso, fácil de administrar.",
          },
          {
            h3: "Aplicaciones web a medida",
            texto:
              "Cuando necesitas algo más que una web: funcionalidad hecha para tu negocio.",
          },
          {
            h3: "Velocidad y SEO técnico de base",
            texto:
              "Carga rápida y bases de SEO desde el día uno (Core Web Vitals), porque una web lenta pierde clientes y posiciones.",
          },
        ],
      },
      {
        h2: "Landing page: cuando basta una sola página",
        parrafo:
          "Si vendes un producto o un servicio, o cierras por WhatsApp, muchas veces no necesitas una web completa: necesitas una landing page, una sola página pensada para que el visitante haga una cosa. Es la que mejor rinde con publicidad, porque no distrae con menús ni secciones. Nuestro plan Landing page cuesta S/1,500 por proyecto, más IGV; si después necesitas más, la web crece desde ahí. Y si vendes muchos productos con pago en línea, lo tuyo es una tienda virtual.",
      },
      {
        h2: "Tipos de web que desarrollamos",
        bullets: [
          {
            titulo: "Landing pages de conversión",
            texto: "Una página, un objetivo: capturar el lead o la cita.",
          },
          { titulo: "Webs corporativas", texto: "Tu presencia profesional, completa y escalable." },
          {
            titulo: "Tiendas virtuales (e-commerce)",
            texto: "Vende directo, con una experiencia de compra sin fricción.",
          },
        ],
      },
    ],
    incluye: [
      { titulo: "Landing pages", texto: "Páginas de aterrizaje optimizadas para campañas y conversión." },
      { titulo: "Sitios corporativos", texto: "Webs institucionales que reflejan tu marca y generan confianza." },
      { titulo: "Tienda virtual (e-commerce)", texto: "Tiendas preparadas para vender y para volver a mostrar tu oferta a quien ya te visitó." },
      { titulo: "Aplicaciones web a medida", texto: "CRM, paneles y portales de clientes hechos para tu negocio." },
      { titulo: "CMS personalizado", texto: "Gestiona tu contenido fácilmente, sin saber de código." },
      { titulo: "Aplicaciones web progresivas (PWA)", texto: "Se instalan desde el navegador y se abren como una app." },
      { titulo: "Integraciones", texto: "Conexión con CRM, pagos, analítica y automatizaciones." },
      { titulo: "Mantenimiento", texto: "Soporte, actualizaciones y mejoras continuas." },
      { titulo: "Hosting optimizado", texto: "Servidores configurados para que el sitio cargue rápido." },
    ],
    beneficios: [
      { titulo: "Carga rápida", texto: "Sitios que cargan rápido (Core Web Vitals); el usuario no espera." },
      { titulo: "Primero el celular", texto: "Diseñados primero para el celular, donde está la mayoría de tu tráfico." },
      { titulo: "SEO de base", texto: "Estructura técnica optimizada para buscadores desde el día uno." },
      { titulo: "Seguridad", texto: "Certificado SSL, copias de seguridad y protección frente a los ataques más comunes." },
    ],
    proceso: [
      { paso: "01", titulo: "Descubrimiento", texto: "Definimos objetivos, funcionalidades y arquitectura del sitio." },
      { paso: "02", titulo: "Diseño", texto: "Esquema de cada página, prototipo y diseño visual de toda la experiencia." },
      { paso: "03", titulo: "Desarrollo", texto: "Programación con buenas prácticas y tecnología moderna." },
      { paso: "04", titulo: "Lanzamiento", texto: "Pruebas, optimización y puesta en producción con soporte." },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta una página web?",
        a: "La landing page cuesta S/1,500, la web corporativa S/4,000 y la tienda virtual S/8,000, por proyecto. El precio final depende del alcance y te lo confirmamos en la consultoría cero. Precios más IGV.",
      },
      {
        q: "¿En cuánto tiempo está lista?",
        a: "Una landing en pocos días; una web corporativa o tienda, algunas semanas. Te damos plazos claros.",
      },
      {
        q: "¿Qué tecnologías utilizan?",
        a: "Según el proyecto: WordPress, o desarrollo a medida con React y Next.js. Elegimos la que conviene a tu caso.",
      },
      {
        q: "¿Qué pasa después del lanzamiento?",
        // FALTA DATO DEL DUEÑO: precio y alcance del mantenimiento mensual (no está en content/precios.ts).
        a: "Planes de mantenimiento mensual: actualizaciones, copias de seguridad, soporte y mejoras continuas.",
      },
      {
        q: "¿Cuánto cuesta una landing page?",
        a: "S/1,500 por proyecto, más IGV: una sola página con un objetivo, diseño responsive, formulario de contacto, optimización SEO básica y una revisión incluida. Es la opción para una campaña o para empezar.",
      },
      {
        q: "¿Hacen páginas web económicas?",
        a: "La opción más económica es la landing page de S/1,500, una sola página pensada para que te escriban. Si necesitas varias secciones y administrar tu contenido, la web corporativa cuesta S/4,000. Las dos se diseñan primero para el celular. Precios más IGV.",
      },
      {
        q: "¿Son una empresa de desarrollo web en Ica?",
        a: "Sí. Somos una empresa de desarrollo web con base en Ica: hacemos diseño de páginas web en Ica y para empresas de todo el Perú.",
      },
    ],
    enlazaA: ["tienda-virtual", "seo", "crm-automatizacion"],
    cierre: { h2: "Tu web debería traerte clientes", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "seo",
    lecturas: [
      { label: "Ficha de empresa en Google: crearla y verificarla", href: "/blog/conversion/ficha-de-empresa-en-google-crear-y-verificar" },
      { label: "Cómo aparecer primero en Google Maps", href: "/blog/conversion/como-aparecer-primero-en-google-maps" },
    ],
    tipo: "servicio",
    categoriaSlug: "web-seo",
    nombre: "SEO",
    metaTitle: "Servicio SEO y Posicionamiento Web en Perú | Suggestion",
    metaDescription:
      "Servicio SEO mensual en Perú: auditoría, SEO técnico, contenidos y SEO local para que te encuentren en Google. Planes desde S/1,200 al mes + IGV.",
    h1: "Agencia SEO que te hace visible cuando te buscan",
    hero: "El mejor lugar para esconder un cadáver es la segunda página de Google. Trabajamos para sacarte de ahí y que te encuentren justo cuando tu cliente busca lo que ofreces —sin pagar por cada clic.",
    enCorto: [
      // Esta página critica vender SEO por número de palabras clave mientras los
      // tres planes se venden así (anotado para el dueño).
      "Planes mensuales: Básico S/1,200 con 5 palabras clave, Profesional S/2,500 con 15 y contenido mensual, y Empresa S/5,000 con 40 palabras clave, 8 artículos al mes y consultoría dedicada. Precios más IGV.",
      "Los primeros movimientos se ven en semanas y los resultados sólidos en meses. Nadie honesto puede garantizar el primer puesto.",
      "Empezamos por una auditoría: qué tienes indexado de verdad, qué te frena en lo técnico y para qué búsquedas te encuentran hoy.",
      "Si tu equipo ya escribe y edita la web, también trabajamos como consultor SEO: auditamos, priorizamos y revisamos lo que publica.",
    ],
    cta: "Agenda tu consultoría cero",
    keyword: "posicionamiento web",
    // FALTA DATO DEL DUEÑO: un resultado de SEO que se pueda enseñar (por
    // ejemplo, Search Console de la propia web o de un cliente, con permiso).
    proof: PRUEBA_GENERAL,
    secciones: [
      {
        h2: "Posicionamiento web orgánico",
        parrafo:
          "Nuestros servicios de posicionamiento web trabajan tu visibilidad en Google de forma sostenida: tráfico que no se apaga cuando apagas la pauta. Es posicionamiento SEO para empresas que quieren que las encuentren cuando las buscan.",
        sub: [
          {
            h3: "Qué incluye nuestro servicio SEO",
            texto:
              "SEO técnico, contenidos optimizados, enlazado interno y medición en GA4 y Search Console.",
          },
          {
            h3: "SEO para el mercado peruano",
            texto: "Optimizamos para cómo busca tu cliente en Perú.",
          },
        ],
      },
      {
        h2: "Consultor SEO para tu equipo",
        parrafo:
          "No todas las empresas necesitan que les hagan el SEO: algunas tienen quien escriba y quien toque la web, y lo que les falta es criterio. Para ellas trabajamos como consultor SEO: auditamos, priorizamos qué hacer primero y revisamos lo que tu equipo publica, sin que tengas que tercerizar la ejecución.",
      },
      {
        h2: "Consultoría y auditoría SEO",
        parrafo:
          "Empezamos por una auditoría: qué te frena, qué oportunidades tienes y por dónde ganar primero.",
      },
      {
        h2: "Posicionamiento local y nacional no son el mismo trabajo",
        parrafo:
          "Es la primera decisión de una estrategia y la que más presupuesto desperdicia cuando se toma mal. Un servicio que se presta en persona se busca con la ciudad al lado; uno que se presta a distancia, casi nunca. Conviene saber en cuál de los dos juegos estás antes de escribir una sola palabra, porque las páginas que ganan son distintas.",
        tabla: {
          cabeceras: ["", "Búsqueda local", "Búsqueda nacional"],
          filas: [
            ["Qué se busca así", "Imprenta, taller, clínica, restaurante, ferretería", "Agencias, software y servicios que se prestan a distancia"],
            ["Cómo escribe la gente", "Servicio más ciudad, o «cerca de mí»", "El servicio a secas, o servicio más país"],
            ["Dónde se gana", "Perfil de empresa, reseñas y el mapa", "Contenido, autoridad y una página por intención"],
            ["Contra quién compites", "Los negocios de tu calle", "Todo el país, y algunos de fuera"],
          ],
          nota: "El error caro es dar por hecho que tu rubro es local porque tu oficina lo es. Se comprueba en minutos: si al escribir tu servicio junto al nombre de tu ciudad el buscador no sugiere nada parecido, ese no es el camino.",
        },
      },
      {
        h2: "Lo que se puede prometer en SEO y lo que no",
        parrafo:
          "El SEO arrastra más promesas vacías que cualquier otro servicio de marketing, así que conviene decir dónde está la línea. Hay cosas que dependen de quien trabaja y otras que dependen de Google; mezclarlas es la receta de una decepción.",
        tabla: {
          cabeceras: ["Lo que suena en una propuesta", "Lo que pasa en realidad"],
          filas: [
            ["«Primer puesto garantizado»", "Nadie controla el ranking de Google. Quien lo garantiza, o no lo sabe o lo sabe y lo dice igual"],
            ["«Resultados en 30 días»", "Lo técnico mejora en semanas; posicionar un término con competencia es cosa de meses"],
            ["«500 enlaces entrantes»", "La cantidad no es la métrica. Enlaces malos en volumen hacen daño, no bien"],
            ["«SEO para 50 palabras clave»", "Una página bien hecha compite sola por decenas de variantes. Perseguir 50 términos sueltos produce 50 páginas flojas"],
          ],
        },
        nota: {
          tipo: "aviso",
          titulo: "La pregunta que destapa a cualquiera",
          texto: "Pide ver Search Console de un cliente, aunque sea con el nombre tapado: impresiones, clics y posición media de los últimos seis meses. Es un dato difícil de maquillar, y quien trabaja bien lo tiene a mano.",
        },
      },
      {
        h2: "Por dónde empieza una auditoría nuestra",
        parrafo:
          "No empezamos por las palabras clave. Empezamos por comprobar que Google puede leer y entender lo que ya tienes, porque optimizar contenido que el buscador no rastrea es pintar una pared que nadie va a ver.",
        pasos: [
          { titulo: "Qué hay indexado de verdad", texto: "cuántas de tus páginas están realmente en Google y cuáles de las que importan no lo están. Es habitual encontrar páginas de servicio fuera del índice mientras el blog entra entero." },
          { titulo: "Qué te frena en lo técnico", texto: "velocidad, estructura de encabezados, enlazado interno, datos estructurados y los errores que Search Console ya te está avisando." },
          { titulo: "Para qué te encuentran hoy", texto: "las consultas que ya te traen gente, que casi nunca son las que crees. Ahí suele estar la victoria más rápida y la más barata." },
          { titulo: "Con qué palabras busca tu cliente", texto: "y con qué intención. No es lo mismo quien busca para aprender que quien busca para contratar; mezclar las dos en una página es perder las dos." },
        ],
      },
    ],
    incluye: [
      { titulo: "Auditoría SEO", texto: "Análisis completo de tu sitio: técnico, contenido y autoridad." },
      { titulo: "SEO técnico", texto: "Optimización de velocidad, estructura, schema e indexación." },
      { titulo: "Investigación de palabras clave", texto: "Identificamos las búsquedas rentables de tu industria." },
      { titulo: "Contenido SEO", texto: "Creación de contenido optimizado para posicionar y convertir." },
      { titulo: "Enlaces entrantes (link building)", texto: "Estrategia para conseguir enlaces de calidad hacia tu web, que suman autoridad." },
      { titulo: "SEO local", texto: "Posicionamiento en mapas y búsquedas locales, para negocios que atienden en persona." },
      { titulo: "SEO para tiendas virtuales (e-commerce)", texto: "Optimización de fichas de producto y categorías." },
      { titulo: "Reportes mensuales", texto: "Posiciones, tráfico orgánico, palabras clave y conversiones." },
      { titulo: "Core Web Vitals", texto: "Optimización de las métricas de experiencia de usuario." },
    ],
    beneficios: [
      { titulo: "Tráfico orgánico de calidad", texto: "Visitantes que buscan justo lo que ofreces: intención de compra real." },
      { titulo: "Resultados sostenibles", texto: "A diferencia de la pauta, el SEO genera resultados que persisten." },
      { titulo: "Contenido que trabaja", texto: "Contenido que responde lo que tu cliente busca y lo lleva a contactarte." },
      { titulo: "Confianza antes del contacto", texto: "Aparecer en las búsquedas de tu rubro genera confianza antes de la primera conversación." },
    ],
    proceso: [
      { paso: "01", titulo: "Auditoría", texto: "Analizamos tu sitio, competencia y oportunidades de posicionamiento." },
      { paso: "02", titulo: "Estrategia", texto: "Plan de palabras clave, contenido y optimización técnica." },
      { paso: "03", titulo: "Implementación", texto: "Ejecutamos optimizaciones y creamos contenido SEO." },
      { paso: "04", titulo: "Escalamiento", texto: "Medimos resultados y escalamos lo que funciona." },
    ],
    faq: [
      {
        q: "¿Qué diferencia hay entre SEO y SEM?",
        a: "SEO es posicionamiento orgánico (no pagas por clic); SEM es publicidad pagada en buscadores. Lo ideal es combinarlos.",
      },
      {
        q: "¿En cuánto tiempo se ven resultados?",
        a: "El SEO es inversión a mediano plazo: los primeros movimientos en semanas, los resultados sólidos en meses.",
      },
      {
        q: "¿Garantizan las primeras posiciones?",
        a: "No. Nadie honesto puede garantizar posiciones específicas en Google. A lo que nos comprometemos es al trabajo y a reportarlo cada mes: posiciones, tráfico orgánico y conversiones, también cuando no suben.",
      },
      {
        q: "¿Qué incluye el servicio de posicionamiento en Google?",
        a: "Auditoría inicial, SEO técnico, investigación de palabras clave, estrategia de contenido, enlaces entrantes y reportes mensuales.",
      },
      {
        q: "¿Cuánto cuesta contratar posicionamiento SEO?",
        a: "El servicio de SEO mensual cuesta S/1,200 en el plan Básico, S/2,500 en el plan Profesional y S/5,000 en el plan Empresa. El detalle de cada plan está en la tabla de precios de esta página. Precios más IGV.",
      },
    ],
    enlazaA: ["desarrollo-web", "marketing-digital", "crm-automatizacion"],
    cierre: { h2: "Sal de la segunda página de Google", cta: "Agenda tu consultoría cero" },
  },
  {
    pruebas: [
      { label: "Caso Ceinys · septiembre 2026", href: "/casos/ceinys-septiembre-2026" },
      { label: "Caso Ceinys · agosto 2026", href: "/casos/ceinys-agosto-2026" },
      { label: "Cómo medimos una campaña", href: "/metodo" },
    ],
    slug: "crm-automatizacion",
    lecturas: [
      { label: "CRM para WhatsApp: qué debe tener", href: "/blog/ia-automatizacion/crm-para-whatsapp" },
      { label: "CRM inmobiliario: qué debe tener", href: "/blog/inmobiliario/crm-inmobiliario" },
      { label: "Qué es un CRM y cuándo lo necesitas", href: "/blog/ia-automatizacion/que-es-un-crm" },
    ],
    tipo: "servicio",
    categoriaSlug: "web-seo",
    nombre: "CRM y Automatización",
    metaTitle: "CRM para Pequeñas Empresas y WhatsApp | Suggestion",
    metaDescription:
      "CRM para ventas y WhatsApp: captura cada lead, automatiza el seguimiento y califica solo. Con el campo de origen bien puesto desde el primer contacto.",
    h1: "CRM para pequeñas empresas que no deja caer ningún lead",
    hero: "¿Cuántas personas te escribieron este mes y nadie las volvió a llamar? Ya pagaste por traerlas, y hoy le compran a quien sí contestó. Con un CRM, cada lead queda registrado, con un responsable y un seguimiento que no depende de la memoria de nadie.",
    enCorto: [
      "La implementación es en pago único: plan Inicial S/1,800, plan Negocio S/3,500 con integración de WhatsApp y correo, y plan Empresa S/6,500 con automatizaciones multicanal y puntuación de leads (lead scoring). Precios más IGV.",
      "La campaña queda guardada en cada lead desde el primer contacto, para saber qué publicidad trajo cada venta.",
      "Un proyecto típico de CRM con automatizaciones básicas toma de 4 a 8 semanas.",
      "Un CRM ordena y recuerda, pero no vende: si nadie contesta los leads, solo documenta cuántos se enfriaron.",
    ],
    cta: "Agenda tu consultoría cero",
    keyword: "crm para pequeñas empresas",
    // Prueba propia del servicio: el caso se mide cruzando la pauta contra el
    // CRM del cliente (casos.ts, ceinys-septiembre-2026). Cifras y frase exactas.
    proof:
      "18 lotes cerrados por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote, del 26 de agosto al 29 de septiembre de 2026: la cuenta sale de cruzar la inversión contra el CRM del cliente.",
    secciones: [
      // 10-dic-2026: CierraLead, el CRM de Suggestion. Las búsquedas de CRM
      // que llegan aquí y venden por formulario se mandan a sus páginas y a
      // cierralead.pe (decisión del owner). La implementación a medida sigue
      // abajo para el resto de empresas.
      {
        h2: "CierraLead, el CRM de Suggestion para equipos que venden por formulario",
        parrafo:
          "Si tus clientes llegan por formularios de Meta o TikTok y tus asesores trabajan desde el celular, no necesitas un proyecto de implementación: necesitas que nadie deje un lead sin atender. Para eso hicimos CierraLead. El lead suena en el celular del asesor en segundos, con su campaña de origen, y si en 15 minutos nadie lo contactó, se entera el supervisor. Va desde S/390 al mes + IGV.",
        bullets: [
          { titulo: "Aviso en segundos", texto: "con la ficha del lead y el botón de WhatsApp con el mensaje de presentación ya escrito." },
          { titulo: "Alerta a los 15 minutos", texto: "si no hubo llamada, WhatsApp ni gestión registrada." },
          { titulo: "Panel del gerente", texto: "atención a tiempo por asesor y costo por lead de cada campaña junto a lo que pasó con cada lead." },
          { titulo: "Listo sin cambiar tus campañas", texto: "conectamos tus formularios, cargamos a tu equipo y dejamos la app en cada celular." },
        ],
        enlaces: [
          { label: "CRM para inmobiliarias", href: "/servicios/crm-para-inmobiliarias" },
          { label: "CRM para concesionarios", href: "/servicios/crm-para-concesionarios" },
          { label: "Conoce CierraLead en cierralead.pe", href: cierraleadHref("crm-automatizacion") },
        ],
      },
      {
        h2: "Automatización de WhatsApp y chatbots",
        parrafo:
          "Respuestas al momento, seguimiento automático y citas agendadas desde el chat. La conversación que cierra la sigue haciendo una persona.",
        enlaces: [{ label: "Agente de IA para WhatsApp", href: "/servicios/chatbot-whatsapp" }],
      },
      {
        h2: "Implementación de CRM",
        parrafo:
          "Centralizamos tus contactos y tu embudo de ventas para que veas, en un solo lugar, en qué etapa está cada venta.",
        sub: [
          {
            h3: "Captación y calificación de leads",
            texto: "Cada lead entra, se etiqueta y se prioriza solo.",
          },
          {
            h3: "Alertas y seguimiento comercial",
            texto: "Tu equipo recibe el aviso correcto en el momento correcto.",
          },
        ],
      },
      {
        h2: "CRM para inmobiliarias",
        parrafo:
          "Es el rubro donde un CRM deja de ser orden administrativo y pasa a ser la diferencia entre saber qué funciona y adivinarlo. La venta tarda semanas, el comprador compara varios proyectos y el cierre casi nunca ocurre el mismo mes que el primer mensaje. Con ese desfase, si el origen no queda escrito al crear el lead, tres meses después nadie puede decir qué campaña pagó qué venta.",
        bullets: [
          { titulo: "El origen se escribe al entrar, no al cerrar", texto: "la campaña queda guardada en el lead desde el primer contacto. Reconstruirla después, de memoria, nunca sale bien." },
          { titulo: "La cartera se cuenta aparte", texto: "un lead de hace dos meses que madura y cierra ahora no es una venta de la pauta de este mes. Si el sistema no los separa, los números engordan solos." },
          { titulo: "El tiempo de primera respuesta se mide", texto: "en lotes y departamentos, quien contesta primero se suele quedar con la visita." },
          { titulo: "Cada etapa con dueño y fecha", texto: "contactado, interesado, visita agendada, visita realizada, cierre. Sin eso no se puede medir el embudo." },
        ],
        nota: {
          titulo: "Dónde se ve esto funcionando",
          texto: "El caso de Ceinys publicado en este sitio sale justo de aquí. El reporte cruza la inversión de la pauta contra el CRM del cliente, y por eso se puede separar qué parte de las ventas del período vino de los leads que entraron con la campaña y qué parte venía de cartera anterior.",
        },
      },
      {
        h2: "Lo que un CRM no arregla",
        parrafo:
          "Conviene decirlo antes de vender nada: un CRM ordena y recuerda, pero no vende. Hemos visto implementaciones impecables que no movieron un sol, y casi siempre por las mismas cuatro razones.",
        bullets: [
          { titulo: "No llama por ti", texto: "si nadie contesta los leads, el sistema solo va a documentar con mucha precisión cuántos se enfriaron." },
          { titulo: "No arregla una oferta que no interesa", texto: "automatizar el seguimiento de algo que nadie quiere acelera el «no»; no lo convierte en «sí»." },
          { titulo: "No sobrevive si nadie lo llena", texto: "un campo que el equipo no completa es un campo que miente. Mejor tres obligatorios y bien puestos que veinte opcionales." },
          { titulo: "No sustituye la conversación", texto: "las plantillas sirven para responder a tiempo; el cierre lo hace una persona." },
        ],
      },
    ],
    incluye: [
      { titulo: "Implementación de CRM", texto: "HubSpot, Pipedrive, Zoho o el que encaje con tu operación." },
      { titulo: "Migración de datos", texto: "Importamos y limpiamos tu base de datos existente." },
      { titulo: "Correos automáticos", texto: "Secuencias de bienvenida, de seguimiento y de reactivación." },
      { titulo: "Puntuación de leads (lead scoring)", texto: "Puntuación automática para priorizar los mejores leads." },
      { titulo: "Flujos automáticos", texto: "Automatizaciones que se activan según lo que hace cada contacto." },
      { titulo: "Integraciones", texto: "Conexión con tu web, tus anuncios, calendarios y herramientas." },
      { titulo: "Embudo de ventas", texto: "Etapas personalizadas con seguimiento automático." },
      { titulo: "Chatbots", texto: "Atención automatizada en web y WhatsApp." },
      { titulo: "Reportes y paneles", texto: "El embudo de ventas y de marketing en un solo panel." },
    ],
    beneficios: [
      { titulo: "Ahorro de tiempo", texto: "Automatiza tareas repetitivas y libera a tu equipo para lo importante." },
      { titulo: "Seguimiento que no se olvida", texto: "Secuencias que mantienen el contacto con quien todavía no decide." },
      { titulo: "Todo en un lugar", texto: "Contactos, oportunidades, tareas y métricas en un solo sistema." },
      { titulo: "Crece contigo", texto: "El sistema ordena el mismo proceso con diez leads o con miles; atenderlos sigue siendo trabajo de tu equipo." },
    ],
    proceso: [
      { paso: "01", titulo: "Auditoría", texto: "Revisamos tus procesos actuales y herramientas." },
      { paso: "02", titulo: "Arquitectura", texto: "Diseñamos el flujo de datos y las automatizaciones." },
      { paso: "03", titulo: "Implementación", texto: "Configuramos el CRM, las integraciones y los flujos automáticos." },
      { paso: "04", titulo: "Capacitación", texto: "Entrenamos a tu equipo y documentamos todo." },
    ],
    faq: [
      {
        q: "¿Para qué sirve un CRM en una empresa?",
        a: "Para organizar tus contactos y oportunidades, no perder seguimientos y cerrar más ventas con el mismo esfuerzo.",
      },
      {
        q: "¿Qué tipos de CRM existen?",
        a: "Operativos, analíticos y colaborativos. Elegimos e implementamos el que encaja con tu operación.",
      },
      {
        q: "¿Qué CRM recomiendan?",
        a: "Depende de cómo vendes. Si tus clientes llegan por formularios de Meta o TikTok y tus asesores trabajan desde el celular, CierraLead, nuestro propio CRM. Para otros casos, según presupuesto y necesidades: HubSpot para marketing, Pipedrive para ventas simples y soluciones más robustas para empresas grandes.",
      },
      {
        q: "¿Cuánto toma implementar?",
        a: "Un proyecto típico de CRM con automatizaciones básicas toma de 4 a 8 semanas; los complejos, algo más.",
      },
      {
        q: "¿Hacen un CRM personalizado para mi empresa?",
        a: "Sí: configuramos el CRM a tu proceso de venta, con las etapas de tu embudo de ventas, los campos que usa tu equipo, las alertas y las automatizaciones. Si lo que necesitas no existe en una herramienta, lo desarrollamos a medida, como hacemos con las aplicaciones web.",
      },
    ],
    enlazaA: ["crm-para-inmobiliarias", "crm-para-concesionarios", "chatbot-whatsapp", "desarrollo-web", "publicidad-digital"],
    cierre: { h2: "Que ningún lead se quede sin respuesta", cta: "Agenda tu consultoría cero" },
  },
  // ---------- Marca y contenido ----------
  {
    slug: "branding",
    lecturas: [
      { label: "Cuánto cuesta un logotipo en Perú", href: "/blog/marca/cuanto-cuesta-un-logotipo-en-peru" },
      { label: "Cuánto cuesta registrar una marca en Indecopi", href: "/blog/marca/cuanto-cuesta-registrar-una-marca-en-indecopi" },
      { label: "Crear un logo con IA", href: "/blog/marca/crear-logo-con-ia" },
    ],
    tipo: "servicio",
    categoriaSlug: "marca-contenido",
    nombre: "Branding",
    metaTitle: "Branding e Identidad de Marca en Ica | Suggestion",
    metaDescription:
      "Branding estratégico que deja huella y vende: naming, logotipo, manual de marca e identidad visual. Consultoría cero: 30 minutos, gratis.",
    h1: "Branding que deja huella y vende",
    hero: "¿Te comparan por precio aunque tu producto sea mejor? Sin una razón visible para elegirte, terminas bajando el precio para vender. En branding definimos qué te diferencia y lo llevamos a tu nombre, tu logo, tus colores y todo lo que tu cliente ve.",
    enCorto: [
      "Tres alcances en pago único: plan Inicial S/1,800 con logotipo, paleta, tipografías y manual básico; plan Negocio S/3,500 con sistema visual completo y aplicaciones; plan Empresa S/6,500 con la estrategia de marca completa. Precios más IGV.",
      "Primero definimos qué debe sentir y pensar tu cliente; el diseño viene después.",
      "Un proyecto completo de identidad toma de 4 a 8 semanas.",
      "Entregamos archivos vectoriales y en PNG y JPG de todas las versiones, el manual de marca y una sesión de presentación.",
    ],
    cta: "Agenda tu consultoría cero",
    keyword: "branding",
    // FALTA DATO DEL DUEÑO: una marca hecha por Suggestion que se pueda enseñar.
    proof: PRUEBA_GENERAL,
    secciones: [
      {
        h2: "¿Qué incluye nuestro servicio de branding?",
        sub: [
          {
            h3: "Creación de logotipo e identidad",
            texto:
              "Diseñamos tu marca desde el concepto, no desde una plantilla: imagotipo, isotipo y versiones (principal, secundaria, monocromática y de aplicación) listas para usar.",
          },
          {
            h3: "Diseño de logotipo profesional",
            texto: "Un logotipo memorable, coherente y atemporal —no una moda que caduca en un año.",
          },
          {
            h3: "Manual de marca",
            texto:
              "Las reglas que mantienen tu marca consistente en cada pieza: colores, tipografías, usos y tono.",
          },
          {
            h3: "Identidad visual",
            texto: "El sistema visual completo que hace que te reconozcan a primera vista.",
          },
          {
            h3: "Naming y estrategia de marca",
            texto: "El nombre y la narrativa que posicionan tu marca antes de decir una palabra.",
          },
        ],
      },
      {
        h2: "Branding de marca personal y empresarial",
        parrafo:
          "Para empresas que quieren diferenciarse y para profesionales que son su propia marca. La estrategia cambia; la exigencia, no.",
      },
      {
        h2: "Branding estratégico",
        parrafo:
          "Antes de diseñar, definimos qué debe sentir y pensar tu cliente. El arte viene después de la estrategia, nunca al revés.",
      },
    ],
    incluye: [
      { titulo: "Investigación de marca", texto: "Análisis de competencia, mercado y tendencias." },
      { titulo: "Estrategia de marca", texto: "Posicionamiento, arquitectura y personalidad de marca." },
      { titulo: "Naming", texto: "Creación de nombres memorables y disponibles." },
      { titulo: "Diseño de logotipo", texto: "Concepto, bocetos, versiones y aplicaciones." },
      { titulo: "Sistema visual", texto: "Colores, tipografías, iconografía y patrones." },
      { titulo: "Manual de marca", texto: "Guía completa de aplicación y uso correcto." },
      { titulo: "Diseño de papelería", texto: "Tarjetas, sobres, carpetas y más." },
      { titulo: "Plantillas corporativas", texto: "Presentaciones, documentos y email." },
      { titulo: "Señalética", texto: "Diseño de señales y espacios físicos." },
    ],
    beneficios: [
      { titulo: "Diferenciación real", texto: "Te distingues de la competencia con una identidad propia y reconocible." },
      { titulo: "Conexión emocional", texto: "Diseñamos para que tu marca se recuerde." },
      { titulo: "Consistencia", texto: "Un manual para que tu marca se vea igual en todos los puntos de contacto." },
      { titulo: "Valor a largo plazo", texto: "Una marca fuerte es un activo que gana valor con el tiempo." },
    ],
    proceso: [
      { paso: "01", titulo: "Descubrimiento", texto: "Entendemos tu negocio, valores y audiencia objetivo." },
      { paso: "02", titulo: "Concepto", texto: "Exploramos direcciones creativas y definimos el concepto." },
      { paso: "03", titulo: "Diseño", texto: "Desarrollamos el sistema visual completo." },
      { paso: "04", titulo: "Entrega", texto: "Archivos finales, manual y acompañamiento en el lanzamiento." },
    ],
    faq: [
      {
        q: "¿Qué es un rebranding y cuándo conviene?",
        a: "Es renovar una marca existente. Conviene cuando tu marca ya no representa lo que eres, no conecta con tu cliente o se ve desactualizada frente a la competencia.",
      },
      {
        q: "¿Cuánto cuesta un manual de marca?",
        a: "El manual básico va incluido desde el plan Inicial, de S/1,800 en pago único; los planes Negocio (S/3,500) y Empresa (S/6,500) suman el sistema visual completo y la estrategia de marca. En la consultoría cero definimos qué necesitas realmente, sin venderte de más. Precios más IGV.",
      },
      {
        q: "¿Cuánto tiempo toma un proyecto de branding?",
        a: "Un proyecto completo de identidad toma de 4 a 8 semanas según la complejidad y el alcance.",
      },
      {
        q: "¿Qué incluye la entrega final?",
        a: "Archivos vectoriales y en PNG/JPG de todas las versiones, manual de marca y una sesión de presentación.",
      },
      {
        q: "¿Son una agencia de branding?",
        a: "Sí: somos una agencia de marca y branding digital. Trabajamos identidad, voz y sistema visual pensados para funcionar en redes, web y anuncios.",
      },
    ],
    enlazaA: ["produccion-audiovisual", "desarrollo-web", "merchandising"],
    cierre: { h2: "Que te elijan sin pedirte descuento", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "produccion-audiovisual",
    tipo: "servicio",
    categoriaSlug: "marca-contenido",
    nombre: "Producción Audiovisual",
    // Google ya nos muestra por "productora", "postproducción" y "servicios de
    // producción audiovisual" (130 impresiones en 52 días), pero ni el título ni
    // la descripción usaban esas palabras. Ojo: en posición 53-73 esto no trae
    // clics por sí solo; sirve para cuando el contenido haga subir la página.
    metaTitle: "Productora Audiovisual en Ica y Videos Corporativos",
    metaDescription:
      "Servicios de producción audiovisual y postproducción en Ica: spots, video sell, fotografía y drone. Productora propia. Consultoría gratis.",
    h1: "Productora audiovisual: videos corporativos que cuentan y venden",
    hero: "¿Muestras un buen producto con un video oscuro y mal grabado? Quien no te conoce asume que así trabajas. Somos productora audiovisual: hacemos videos que enseñan lo que haces y le dan a tu cliente un motivo para escribirte.",
    enCorto: [
      "Planes mensuales: Inicial S/1,200 con 1 jornada de grabación y 8 piezas, Negocio S/2,500 con 3 jornadas y 16 piezas, y Empresa S/4,500 con 5 jornadas y 31 piezas. Precios más IGV.",
      "De un solo rodaje salen el video principal, los cortes verticales para redes, fotos y material de recurso para meses.",
      "Como productora audiovisual hacemos videos de empresas, spots y comerciales, fotografía publicitaria y postproducción, en Ica y en todo el país.",
      "Si ya tienes material grabado, podemos encargarnos solo de la postproducción.",
    ],
    cta: "Agenda tu consultoría cero",
    keyword: "producción audiovisual",
    // Pieza propia publicada: la cobertura de los dos eventos del caso Autoniza
    // (casos.ts: «Cobertura del evento (incluido drone)»). Sin cifra de ventas,
    // porque los autos los vendió el evento, no el video.
    proof:
      "Cobertura audiovisual, con drone, de los dos eventos del caso Autoniza: el 22 de mayo y el 25 de junio de 2026.",
    pruebas: [
      { label: "Caso Autoniza · los dos eventos que cubrimos", href: "/casos/autoniza-eventos" },
      { label: "Portafolio, con fotos propias de cada montaje", href: "/portafolio" },
    ],
    secciones: [
      {
        h2: "Videos corporativos para empresas",
        parrafo:
          "El video que presenta tu empresa a un cliente, a un inversionista o a tu propio equipo: quiénes son, qué hacen y por qué confiar. Lo grabamos pensando en dónde se va a ver —la web, una reunión, LinkedIn, una feria— porque de eso depende cuánto debe durar y cómo debe empezar.",
      },
      {
        h2: "Spots publicitarios",
        parrafo:
          "Piezas pensadas para vender: gancho en los primeros segundos, mensaje claro y llamado a la acción.",
      },
      {
        h2: "Fotografía publicitaria",
        parrafo: "Imágenes que hacen ver tu producto como lo que es: deseable.",
      },
      {
        h2: "Edición y postproducción",
        parrafo: "El detalle que separa un video amateur de uno que convierte.",
        sub: [
          {
            h3: "Video con drone",
            texto:
              "Tomas aéreas para mostrar locales, terrenos, eventos y avances de obra.",
          },
          {
            h3: "Videos institucionales y para redes",
            texto: "Del corporativo al reel vertical: el formato correcto para cada canal.",
          },
        ],
      },
      {
        h2: "Productora de contenido audiovisual en Ica",
        parrafo:
          "Trabajamos como productora de contenido audiovisual de punta a punta: idea, guion, rodaje y entrega final. Eso significa que no tienes que coordinar por tu cuenta al camarógrafo, al editor y a quien hace las locuciones, ni asumir el riesgo de que cada uno entienda la marca a su manera. Un solo responsable del calendario y del resultado, y una marca que se ve igual en todas las piezas.",
      },
      {
        h2: "Servicios de postproducción",
        parrafo:
          "La postproducción es donde un material bien grabado termina de convertirse en una pieza que vende, y donde uno mediocre se salva a medias. Cubrimos el montaje, la corrección de color, el diseño de sonido, los gráficos en movimiento y los subtítulos —imprescindibles hoy, porque buena parte del video en redes se ve sin audio—. También hacemos postproducción de material que grabaste tú o que ya tenías archivado.",
      },
      {
        h2: "De una grabación, varias piezas",
        parrafo:
          "Es la forma más rentable de producir: se planifica un solo rodaje pensando desde el inicio en todos los formatos que vas a necesitar. De ahí salen el video principal, los cortes verticales para redes, las fotos del mismo set y material de recurso para meses de campaña. Grabar cada mes sin plan cuesta bastante más y da menos.",
      },
    ],
    incluye: [
      { titulo: "Videos corporativos", texto: "Presentación de empresa, cultura y testimonios de clientes." },
      { titulo: "Spots publicitarios", texto: "Piezas para digital, redes y TV con gancho y llamado a la acción." },
      { titulo: "Contenido para redes", texto: "Reels, TikToks, historias y más para tu marca." },
      { titulo: "Videos de producto", texto: "Demostraciones, unboxing y reseñas." },
      { titulo: "Videos de capacitación", texto: "Capacitación interna y manuales en video." },
      { titulo: "Cobertura de eventos", texto: "Registro audiovisual de eventos presenciales y virtuales." },
      { titulo: "Fotografía comercial", texto: "Producto, estilo de vida y retratos corporativos." },
      { titulo: "Tomas con drone", texto: "Aéreas para eventos, locales, terrenos y avance de obra." },
      { titulo: "Postproducción", texto: "Edición, color, animación (motion graphics) y efectos." },
    ],
    beneficios: [
      { titulo: "Contenido que engancha", texto: "El video retiene más que el texto." },
      { titulo: "Productora propia", texto: "Rodaje, edición y postproducción en el mismo equipo." },
      { titulo: "Varios formatos", texto: "Un rodaje, varias piezas para todos tus canales." },
      { titulo: "Historia antes que cámara", texto: "Definimos qué se cuenta y para qué antes de grabar." },
    ],
    proceso: [
      { paso: "01", titulo: "Concepto", texto: "Definimos el mensaje, el formato y el enfoque creativo." },
      { paso: "02", titulo: "Preproducción", texto: "Guion, locaciones, casting y planificación." },
      { paso: "03", titulo: "Producción", texto: "Grabación con equipo profesional y dirección." },
      { paso: "04", titulo: "Postproducción", texto: "Edición, color, audio, gráficos en movimiento y entregables." },
    ],
    lecturas: [
      { label: "Marketing automotriz: ejemplos con contenido del auto en uso", href: "/blog/automotriz/marketing-automotriz-ejemplos" },
      { label: "Publicidad inmobiliaria en redes: qué funciona en Perú", href: "/blog/inmobiliario/publicidad-inmobiliaria-en-redes" },
    ],
    faq: [
      {
        q: "¿Qué es un spot publicitario?",
        a: "Es un video corto y persuasivo creado para promocionar un producto, servicio o marca.",
      },
      {
        q: "¿Cuánto demora una producción?",
        a: "Depende del tipo de pieza; te damos un cronograma claro desde el inicio.",
      },
      {
        q: "¿Qué incluyen las entregas?",
        a: "Archivo maestro y versiones para redes (horizontal, vertical y cuadrado), con cortes para anuncios.",
      },
      {
        q: "¿Pueden grabar en locación?",
        a: "Sí: cubrimos producciones en Ica y en todo el país según el proyecto.",
      },
      {
        q: "¿Hacen solo la postproducción si yo ya tengo el material grabado?",
        a: "Sí. Podemos encargarnos solo del montaje, el color, el sonido y los gráficos sobre material que grabaste tú o que tenías archivado. Lo único que pedimos es revisar antes los archivos originales: de la calidad de la grabación depende hasta dónde se puede llegar en postproducción.",
      },
      {
        q: "¿Cuánto material audiovisual necesito para empezar?",
        a: "Menos del que crees. Un video principal bien hecho y varias piezas cortas derivadas de la misma grabación suelen cubrir varios meses de campañas. Es más rentable planificar una producción con varios usos que grabar cada mes sin un plan detrás.",
      },
      {
        q: "¿Qué servicios de producción audiovisual ofrecen?",
        a: "Videos corporativos, spots y comerciales, fotografía publicitaria, video con drone, contenido para redes y postproducción. De un mismo rodaje salen el video principal, los cortes verticales y las fotos.",
      },
      {
        q: "¿Hacen grabación de eventos?",
        a: "Sí: grabamos y fotografiamos lanzamientos, inauguraciones y eventos de empresa, y del material salen el video resumen y los cortes para redes.",
      },
    ],
    enlazaA: ["branding", "redes-sociales", "publicidad-digital"],
    cierre: { h2: "Que tu video se vea tan bien como tu trabajo", cta: "Agenda tu consultoría cero" },
  },
  // ---------- Activación y medios físicos ----------
  {
    pruebas: [
      { label: "Portafolio de activaciones BTL", href: "/portafolio" },
      { label: "Caso Autoniza · 8 autos en 2 eventos", href: "/casos/autoniza-eventos" },
    ],
    slug: "btl",
    tipo: "servicio",
    categoriaSlug: "btl-medios",
    nombre: "BTL y Activaciones",
    metaTitle: "Activaciones BTL y Campañas BTL en Perú | Suggestion",
    metaDescription:
      "BTL y activaciones que conectan: marketing experiencial, sampling y presencia en puntos clave con captación de datos. Cotiza tu activación.",
    h1: "Activaciones BTL que conectan y captan datos",
    hero: "¿Repartiste volantes todo el día y no sabes quién se interesó? Sin un nombre y un teléfono, a esa persona no la vuelves a encontrar. Diseñamos activaciones BTL donde la gente prueba, participa y deja sus datos, para seguir vendiendo después.",
    enCorto: [
      "Cada activación se cotiza según lo que quieres lograr, el lugar, la fecha, la duración y el personal: nos escribes por WhatsApp y te pasamos la propuesta.",
      "Antes de montar definimos qué cuenta como resultado: muestras entregadas, datos capturados, ventas del día o citas.",
      "Una activación sin datos es una fiesta: preparamos la captura y damos seguimiento en las 48 horas siguientes.",
      "Somos una agencia BTL en Perú con base en Ica y equipo propio en Nazca: hacemos activaciones publicitarias y roadshows en Lima y otras regiones.",
    ],
    cta: "Cotiza tu activación",
    especificaciones: ["Qué quiero lograr (ventas, datos o lanzamiento)", "Lugar y fecha", "Duración", "Personal (anfitrionas, impulsadoras, volanteo, cortatráfico, animación o perifoneo)", "Cuántas activaciones"],
    keyword: "activaciones btl",
    // Prueba propia: el caso de eventos (casos.ts) y una pieza de calle del
    // portafolio (centro-idiomas-continental). Cifras y fechas exactas.
    proof: `8 autos vendidos en 2 eventos: 3 el 22 de mayo y 5 el 25 de junio de 2026 · 390 interesados registrados en tres jornadas de calle, del 27 al 29 de noviembre de 2026 · ${PRUEBA_PORTAFOLIO}`,
    secciones: [
      {
        h2: "Marketing experiencial",
        parrafo:
          "Experiencias que la gente recuerda y comparte —y que dejan tu marca en su memoria.",
      },
      {
        h2: "Activaciones de marca",
        parrafo:
          "Presencia en el punto y momento correctos, con personal de animación, captación y apoyo.",
        sub: [
          {
            h3: "Campañas BTL a medida",
            texto:
              "Diseñamos la mecánica según tu objetivo: prueba de producto, captación o recordación de marca.",
          },
          {
            h3: "Por qué una agencia BTL con data",
            texto: "No solo activamos: medimos cuántos contactos y leads dejó la activación.",
          },
        ],
      },
      {
        h2: "Qué significa BTL, y por qué el nombre ya se quedó corto",
        parrafo:
          "BTL viene de «below the line», por debajo de la línea. El nombre nace de una época en que los presupuestos se partían en dos: arriba iban los medios masivos —televisión, radio, prensa— y abajo todo lo demás, que se consideraba secundario. Hoy esa frontera casi no significa nada, pero el término quedó y sigue siendo útil para nombrar una cosa concreta: las acciones en las que la marca y la persona se encuentran cara a cara. Sampling, activaciones, eventos, roadshows, promotoría. Todas tienen contacto directo con el público, y ese contacto se puede medir.",
      },
      {
        h2: "Qué tipo de acción necesitas",
        parrafo:
          "«Hacer BTL» agrupa acciones con objetivos distintos, y meterlas en el mismo saco es la forma habitual de que una activación salga cara y no deje nada. Esto es lo que cambia entre una y otra.",
        tabla: {
          cabeceras: ["Acción", "Para qué sirve", "Qué se mide"],
          filas: [
            ["Sampling", "Que prueben el producto", "Muestras entregadas y recompra"],
            ["Activación en punto de venta", "Mover la venta en el sitio", "Ventas del día frente a un día normal"],
            ["Evento propio", "Cerrar ventas o fidelizar", "Asistentes registrados y cierres"],
            ["Roadshow", "Cubrir varias zonas o ciudades", "Contactos por plaza y costo por contacto"],
            ["Promotoría", "Presencia sostenida en tienda", "Rotación del producto en el periodo"],
          ],
          nota: "Si la acción no tiene una forma clara de medirse antes de empezar, tampoco la tendrá después.",
        },
      },
      {
        h2: "BTL en Nazca, Marcona, Palpa y Puquio",
        parrafo:
          "En Nazca tenemos equipo propio de BTL: cortatráfico, volanteo, anfitrionas, impulsadoras, animación y perifoneo, y desde ahí cubrimos Marcona, Palpa y Puquio. El personal no viaja desde Lima, así que la activación no carga ese traslado y la hace gente que conoce la ciudad. Trabajamos para negocios de la zona y para agencias de Lima que necesitan personal en el sur.",
      },
      {
        h2: "Una activación sin datos es una fiesta",
        parrafo:
          "Es la diferencia que nos importa y la razón de que trabajemos el BTL junto a lo digital. Una activación puede salir preciosa, llenarse de gente y no dejar absolutamente nada: fotos bonitas y ningún nombre. La misma acción, con captura de datos y un seguimiento preparado de antemano, deja una base de personas que estuvieron frente a tu marca y que se pueden volver a contactar. El costo del montaje es el mismo; lo que cambia es qué te llevas a casa.",
        pasos: [
          { titulo: "Definimos qué cuenta como resultado", texto: "muestras entregadas, datos capturados, ventas del día o citas agendadas. Una sola cosa principal, decidida antes de montar nada." },
          { titulo: "Preparamos la captura", texto: "un formulario corto, un código o una dinámica que pida los datos a cambio de algo. Sin esto, todo el que no compra hoy se pierde." },
          { titulo: "Activamos", texto: "con personal de animación y captación, y con la mecánica pensada para que participar sea fácil y rápido." },
          { titulo: "Damos seguimiento en 48 horas", texto: "es el tramo que más resultados deja y el que más se abandona. El recuerdo de una activación se enfría rápido." },
          { titulo: "Reportamos", texto: "contactos, costo por contacto y qué pasó después. También cuando el número no acompaña." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Lo que hay que resolver antes de la fecha",
          texto: "Permisos del local o de la autoridad, energía, montaje y desmontaje, y qué pasa si llueve o el espacio cambia de sitio. Una activación se juega en la logística tanto como en la idea, y los imprevistos del día no se improvisan bien. Por eso pedimos un mínimo de cuatro semanas para acciones simples y de ocho a doce para eventos grandes.",
        },
      },
    ],
    incluye: [
      { titulo: "Activaciones de marca", texto: "Experiencias inmersivas en punto de venta y eventos." },
      { titulo: "Sampling", texto: "Distribución de muestras con personal capacitado." },
      { titulo: "Roadshows", texto: "Tours itinerantes por múltiples locaciones." },
      { titulo: "Eventos corporativos", texto: "Lanzamientos, inauguraciones y aniversarios." },
      { titulo: "Tiendas temporales", texto: "Puntos de venta por temporada en lugares de alto tránsito." },
      { titulo: "Exhibiciones", texto: "Stands en ferias, expos y convenciones." },
      { titulo: "Marketing de guerrilla", texto: "Acciones sorpresa en la calle." },
      { titulo: "Ambientaciones", texto: "Decoración temática de espacios." },
      { titulo: "Personal y logística", texto: "Coordinación completa de personal y recursos." },
    ],
    beneficios: [
      { titulo: "Contacto directo", texto: "La persona prueba, pregunta y conversa con tu marca cara a cara." },
      { titulo: "Se recuerda", texto: "Lo que se vive en persona se recuerda más que un anuncio." },
      { titulo: "Genera contenido", texto: "Cada activación es contenido orgánico para redes." },
      { titulo: "Datos de primera mano", texto: "Escuchas a tu público en persona y te quedas con sus datos." },
    ],
    proceso: [
      { paso: "01", titulo: "Concepto", texto: "Idea creativa alineada a los objetivos de marca." },
      { paso: "02", titulo: "Planificación", texto: "Logística, permisos, recursos y cronograma." },
      { paso: "03", titulo: "Producción", texto: "Montaje, personal, materiales y ejecución." },
      { paso: "04", titulo: "Informe", texto: "Métricas, fotos, videos y aprendizajes." },
    ],
    lecturas: [
      { label: "El evento en concesionario que sale con autos firmados", href: "/blog/automotriz/marketing-automotriz-ejemplos" },
      { label: "Cuánto cuesta un millar de volantes en Perú", href: "/blog/imprenta-btl/cuanto-cuesta-un-millar-de-volantes-en-peru" },
    ],
    faq: [
      {
        q: "¿Qué es el BTL en publicidad?",
        a: "Es marketing «below the line»: acciones directas y presenciales con el público (activaciones, sampling, eventos), en vez de medios masivos.",
      },
      {
        q: "¿Incluye personal y logística?",
        a: "Sí, manejamos equipo de activación y toda la logística.",
      },
      {
        q: "¿Con cuánta anticipación debo planificar?",
        a: "Mínimo 4 semanas para activaciones simples; los eventos grandes requieren de 8 a 12 semanas.",
      },
      {
        q: "¿Gestionan los permisos?",
        a: "Sí, gestionamos los permisos necesarios con autoridades y locales.",
      },
      {
        q: "¿Hacen activaciones fuera de Ica?",
        a: "Sí. Operamos desde Ica y trabajamos con marcas de todo el Perú, incluidas activaciones y roadshows en Lima y otras regiones. Lo que cambia según el destino es la logística y los plazos de montaje, y lo detallamos en la propuesta.",
      },
      {
        q: "¿Qué diferencia hay entre BTL y ATL?",
        a: "ATL —«above the line»— son los medios masivos: televisión, radio, prensa, exterior de gran formato. BTL son las acciones de contacto directo con la persona. La distinción nació de cómo se repartían los presupuestos y hoy importa menos que antes; lo que sigue siendo distinto es que en BTL hay una conversación real y, por tanto, datos que se pueden capturar.",
      },
      {
        q: "¿Cómo se mide una activación?",
        a: "Decidiendo antes qué cuenta como resultado —muestras, datos capturados, ventas del día o citas— y montando la captura desde el principio. Medir por asistencia hace parecer buena una activación llena de gente que no dejó ni un nombre.",
      },
      {
        q: "¿Ponen ustedes a las promotoras y el personal?",
        a: "Sí: equipo de activación, animación, captación y apoyo, más la logística completa. Trabajamos con personal capacitado en la mecánica de tu acción.",
      },
      {
        q: "¿Se puede combinar la activación con campañas digitales?",
        a: "Es lo que recomendamos. La campaña digital previa llena el punto con la gente correcta —igual que en un evento automotriz— y los datos capturados en la activación alimentan después el seguimiento. Hacer las dos cosas por separado desaprovecha la mitad del trabajo.",
      },
      {
        q: "¿Tienen personal de BTL en Nazca?",
        a: "Sí: equipo propio en Nazca para cortatráfico, volanteo, anfitrionas, impulsadoras, animación y perifoneo, que cubre también Marcona, Palpa y Puquio. Trabajamos para negocios de la zona y para agencias de Lima que necesitan personal en el sur, con factura.",
      },
    ],
    enlazaA: ["eventos-corporativos", "publicidad-movil", "material-pop"],
    cierre: { h2: "Que tu próxima activación deje nombres y teléfonos", cta: "Cotiza tu activación" },
  },
  {
    // Piezas de publicidad móvil del portafolio (antes enlazaba el caso de los
    // autos vendidos en eventos, que no es de bicivallas).
    pruebas: [
      { label: "Bicivalla iluminada para la apertura de un local · octubre de 2026", href: "/portafolio#bicivalla-little-caesars" },
      { label: "Bicivalla, bicipluma y publimanes · 390 interesados en tres jornadas", href: "/portafolio#centro-idiomas-continental" },
      { label: "Todo el portafolio", href: "/portafolio" },
    ],
    slug: "publicidad-movil",
    tipo: "servicio",
    categoriaSlug: "btl-medios",
    nombre: "Publicidad Móvil",
    metaTitle: "Publicidad Móvil y Bicivallas en Ica | Suggestion",
    metaDescription:
      "Publicidad móvil en Ica: bicivallas, publicidad rodante y volanteo con captura de datos. Cotiza bicivallas y publicidad rodante por WhatsApp.",
    h1: "Publicidad móvil y bicivallas: tu marca en movimiento",
    hero: "¿Abres un local o lanzas una oferta y el barrio ni se entera? Pasan las semanas y la gente sigue comprando donde siempre. Con publicidad móvil llevamos tu marca por las calles de Ica: bicivallas, rotulación y volanteo.",
    enCorto: [
      // FALTA DATO DEL DUEÑO: qué es una bicipluma, en una frase. La palabra sale
      // aquí y en el pedido de WhatsApp y ninguna parte de la web la explica.
      "Se cotiza según cuántas bicivallas o biciplumas, cuántas horas al día, cuántos días y por qué zonas: nos escribes por WhatsApp y te pasamos la propuesta.",
      "La ruta se diseña según dónde está tu público y a qué hora.",
      "Circula a velocidad de peatón, así que admite más texto que un panel de avenida, y en su versión luminosa se ve de noche.",
      "Rinde más junto con volanteo con captura de datos: la bicivalla da el reconocimiento y el volanteo convierte el interés en contactos.",
    ],
    cta: "Pide tu cotización",
    especificaciones: ["Qué quiero anunciar", "Bicivallas o biciplumas, y cuántas", "Zonas o rutas", "Horas al día y cuántos días", "Fecha de inicio"],
    keyword: "publicidad móvil ica",
    // Dos piezas propias del portafolio, con sus fechas y cifras exactas.
    proof:
      "Bicivalla iluminada cuatro noches, de miércoles a sábado, en octubre de 2026, para la apertura de un local de pizzas · 390 interesados registrados en tres jornadas, del 27 al 29 de noviembre de 2026, para un centro de idiomas: 261 por publimanes y 129 por formulario con QR.",
    schema: "localbusiness",
    secciones: [
      {
        h2: "Bicivallas y publicidad rodante",
        parrafo:
          "Presencia en zonas de alto tránsito, contratada por días y no por meses.",
      },
      {
        h2: "Publicidad en vehículos",
        parrafo: "Rotulamos tu vehículo o tu flota para que la marca circule por las rutas de tu operación.",
        sub: [
          {
            h3: "Volanteo con captura de datos",
            texto:
              "Repartimos y, además, capturamos datos para que la acción deje base de clientes.",
          },
        ],
      },
      {
        h2: "Qué es una bicivalla",
        parrafo:
          "Una bicivalla es un panel publicitario montado sobre una bicicleta o triciclo que recorre la ciudad en lugar de esperar a que la ciudad pase por delante. Lleva la gráfica por las dos caras, circula por las zonas y horas que tú decides, y en las versiones luminosas sigue trabajando cuando cae la noche. Es la forma más flexible de publicidad exterior: no depende de que haya un espacio libre en una avenida ni de contratar meses de un soporte fijo.",
        nota: {
          titulo: "Se lee distinto que un panel de avenida",
          texto: "Esta es la diferencia práctica que casi nadie aprovecha. Un panel de avenida lo ve alguien que va en auto a 60 km/h y solo admite unas pocas palabras. Una bicivalla circula a velocidad de peatón, por calles comerciales, y quien la ve suele estar caminando o esperando: puede leer bastante más y puede reaccionar en el momento —anotar el número, escanear un código, entrar al local—. Diseñar una bicivalla con el mismo criterio que una valla es desperdiciar la mitad de lo que puede hacer.",
        },
      },
      {
        h2: "Bicivalla, panel fijo o vehículo rotulado",
        parrafo:
          "Las tres son publicidad exterior y resuelven cosas distintas. Elegir por precio sin mirar la función es lo que hace que una inversión razonable parezca mala.",
        tabla: {
          cabeceras: ["", "Bicivalla", "Panel fijo", "Vehículo rotulado"],
          filas: [
            ["Dónde impacta", "Donde tú decidas, y cambia cada día", "En un punto, siempre el mismo", "Por las rutas de tu operación"],
            ["Compromiso", "Por días", "Por meses", "Pago único, dura años"],
            ["Flexibilidad de mensaje", "Alta: se cambia la gráfica", "Baja: reimprimir e instalar", "Ninguna: hay que re-rotular"],
            ["Quién lo ve", "Peatón y tráfico lento", "Tráfico rápido", "Quien coincide con tu recorrido"],
            ["Cuánto texto admite", "Bastante: se lee de cerca", "Muy poco: se ve en segundos", "Poco: casi siempre en movimiento"],
            ["Permisos", "Los de circulación habituales", "Autorización municipal del soporte", "Ninguno especial"],
          ],
          nota: "El vehículo rotulado sale prácticamente gratis una vez instalado, pero recorre las rutas de tu negocio, no las de tu público: por eso complementa a las otras dos en lugar de sustituirlas.",
        },
      },
      {
        h2: "Cómo se diseña una ruta que sirva",
        parrafo:
          "Una bicivalla dando vueltas sin plan es un gasto bonito. La diferencia entre una campaña que se nota y una que no está en decidir estas cuatro cosas antes de salir.",
        pasos: [
          { titulo: "Dónde está tu público, no dónde hay gente", texto: "el mercado central concentra multitud, pero si tu cliente es universitario, está en la puerta de la universidad, no en el mercado. Más flujo no es mejor flujo." },
          { titulo: "A qué hora", texto: "las horas de recorrido no rinden igual a las diez de la mañana que a la salida de oficinas. La franja se elige según cuándo está disponible tu cliente." },
          { titulo: "Cuántas pasadas por el mismo punto", texto: "la publicidad exterior funciona por repetición: ver una vez no deja huella, ver cinco veces en una semana sí. Eso se planifica antes de salir." },
          { titulo: "Qué queremos que pase después", texto: "si el mensaje pide escribir por WhatsApp, alguien tiene que estar contestando esa tarde. Si no, la campaña genera interés y lo deja caer." },
        ],
      },
    ],
    incluye: [
      { titulo: "Bicivallas", texto: "Publicidad rodante a pedal para zonas de alto tránsito." },
      { titulo: "Rotulado vehicular", texto: "Impresión e instalación en flotas o vehículos propios." },
      // FALTA DATO DEL DUEÑO: si se ofrecen pantallas LED en vehículos y reporte
      // con GPS. El resumen de la página solo habla de bicivallas, biciplumas,
      // rotulación y volanteo.
      { titulo: "Pantallas LED móviles", texto: "Pantallas de video en vehículos para campañas itinerantes." },
      { titulo: "Publicidad en vehículos", texto: "Tu marca en las rutas que tu vehículo ya recorre." },
      { titulo: "Flotas de reparto", texto: "Rotulado de vehículos de reparto y logística." },
      { titulo: "Volanteo con captura", texto: "Reparto que además deja base de datos de clientes." },
      { titulo: "Rutas personalizadas", texto: "Recorridos según tu público y objetivos." },
      { titulo: "Reporte con GPS", texto: "Registro de rutas y cobertura de la operación." },
      { titulo: "Diseño e instalación", texto: "Servicio completo de producción e instalación." },
    ],
    beneficios: [
      { titulo: "Alcance amplio", texto: "Tu mensaje recorre varias zonas en un solo día." },
      { titulo: "Va donde está tu público", texto: "Sale a las calles y a las horas en que está tu cliente, en lugar de esperarlo en un punto fijo." },
      { titulo: "Flexibilidad", texto: "Rutas personalizadas según tu público y objetivos." },
      { titulo: "Se contrata por días", texto: "Sin comprometer meses de un soporte fijo." },
    ],
    proceso: [
      { paso: "01", titulo: "Estrategia", texto: "Definimos zonas objetivo y rutas." },
      { paso: "02", titulo: "Producción", texto: "Diseño e impresión del material publicitario." },
      { paso: "03", titulo: "Instalación", texto: "Colocación de la gráfica en la bicivalla o en el vehículo." },
      { paso: "04", titulo: "Operación", texto: "Ejecución de rutas con registro y reportes." },
    ],
    lecturas: [
      { label: "Panel, valla, bicivalla o vehículo rotulado: cuál te conviene", href: "/blog/imprenta-btl/panel-valla-bicivalla-o-vehiculo-rotulado" },
      { label: "Cuánto cuesta un millar de volantes en Perú", href: "/blog/imprenta-btl/cuanto-cuesta-un-millar-de-volantes-en-peru" },
    ],
    faq: [
      {
        q: "¿Qué cobertura tienen?",
        a: "Operamos en Ica y coordinamos rutas según tu público.",
      },
      {
        q: "¿Por cuántos días se contrata?",
        a: "Según tu campaña; armamos el plan a tu medida.",
      },
      {
        q: "¿Cuánto dura un rotulado vehicular?",
        // FALTA DATO DEL DUEÑO: si hay garantía de instalación y por cuánto tiempo
        // (decía «ofrecemos garantía de instalación», sin condiciones; se quitó).
        a: "Con buen mantenimiento, varios años.",
      },
      {
        q: "¿Puedo elegir las rutas?",
        a: "Sí: diseñamos rutas a tu medida y también te sugerimos las más probadas.",
      },
      {
        q: "¿Qué es exactamente una bicivalla?",
        a: "Un panel publicitario montado sobre una bicicleta o triciclo, con gráfica por las dos caras, que recorre las zonas y horarios que elijas. En su versión luminosa sigue siendo visible de noche. Su ventaja frente a un soporte fijo es que el impacto se lleva hasta donde está tu público, y se contrata por días en lugar de por meses.",
      },
      {
        q: "¿Cuánta gente ve una bicivalla?",
        a: "Depende por completo de la ruta y la franja horaria, y desconfía de quien te dé una cifra cerrada sin conocer ninguna de las dos. Lo que sí se puede planificar es la repetición: cuántas veces pasa por los mismos puntos, que es lo que hace que la publicidad exterior se recuerde.",
      },
      {
        q: "¿Cuánto texto puede llevar la gráfica?",
        a: "Más que un panel de avenida, porque se lee de cerca y a velocidad de peatón. Aun así, la regla sigue siendo una idea principal grande y legible; el detalle puede ir debajo para quien se acerque.",
      },
      {
        q: "¿Se puede combinar con volanteo?",
        a: "Sí, y suele ser la combinación que mejor funciona: la bicivalla genera el reconocimiento y el volanteo con captura de datos convierte ese interés en una base de contactos con la que después se puede trabajar.",
      },
      {
        q: "¿Hace falta permiso municipal?",
        a: "Para circular con una bicivalla se aplican las condiciones habituales de circulación, más simples que las de instalar una estructura fija en vía pública. Aun así, cada municipalidad tiene sus reglas y las verificamos según la zona.",
      },
      {
        q: "¿Hacen perifoneo y volanteo en Nazca?",
        a: "Sí: en Nazca tenemos equipo propio de BTL para perifoneo, volanteo y cortatráfico, que cubre también Marcona, Palpa y Puquio. Se cotiza por WhatsApp con la fecha, la zona y cuántas personas necesitas.",
      },
    ],
    enlazaA: ["btl", "estructuras-publicitarias", "material-pop"],
    cierre: { h2: "Que todo el barrio se entere", cta: "Pide tu cotización" },
  },
  {
    // Piezas del portafolio con módulos y stands montados (antes enlazaba el
    // caso de los autos vendidos en eventos, que no es de estructuras).
    // FALTA DATO DEL DUEÑO: fotos de paneles, tótems o letreros fabricados e
    // instalados por Suggestion; hoy el portafolio no tiene ninguno.
    pruebas: [
      { label: "Módulos de marca montados en un mercado", href: "/portafolio#mercado-santo-domingo-dfsk" },
      { label: "Stand en un campeonato de natación", href: "/portafolio#campeonato-natacion-pb" },
      { label: "Todo el portafolio", href: "/portafolio" },
    ],
    slug: "estructuras-publicitarias",
    tipo: "servicio",
    categoriaSlug: "btl-medios",
    nombre: "Estructuras Publicitarias",
    metaTitle: "Paneles Publicitarios y Estructuras en Ica | Suggestion",
    metaDescription:
      "Paneles publicitarios y estructuras de alto impacto: paneles LED, tótems, toldos, stands y módulos para tu marca. Diseño, fabricación e instalación. Cotiza hoy.",
    h1: "Paneles publicitarios y estructuras de alto impacto",
    hero: "Tu cliente pasa todos los días por la misma avenida y se acuerda de la marca que ve ahí. Si es la de tu competencia, a ella la va a llamar. Diseñamos y fabricamos paneles y estructuras para que la que vea sea la tuya.",
    enCorto: [
      "Diseñamos, fabricamos e instalamos paneles, paneles LED, tótems, letreros, módulos y stands para ferias, y toldos.",
      "No hay precio fijo: cotizamos según la estructura, la medida, el lugar y si necesitas diseño e instalación.",
      "En vía pública suele hacer falta autorización municipal, y las condiciones cambian por distrito: lo verificamos contigo antes de producir.",
      "Una idea por pieza: quien pasa en auto tiene un par de segundos para leerla.",
    ],
    cta: "Pide tu cotización",
    keyword: "paneles publicitarios",
    proof: PRUEBA_PORTAFOLIO,
    especificaciones: ["Qué estructura necesito", "Medida", "Dónde va a ir", "Si necesito diseño e instalación", "Fecha"],
    secciones: [
      {
        h2: "Cuánto cuestan las estructuras publicitarias: qué necesitamos para cotizarte",
        parrafo:
          "No manejamos precios fijos: cotizamos cada pedido según lo que necesitas, porque el tipo de estructura, su tamaño, el material y el lugar donde va cambian el costo. Para darte un precio te pedimos estos datos. Si todavía no lo tienes claro, cuéntanos para qué es y te orientamos.",
        bullets: [
          { titulo: "Qué estructura", texto: "panel, tótem, letrero o módulo." },
          { titulo: "Medida", texto: "el tamaño que buscas, o el espacio que tienes disponible." },
          { titulo: "Dónde va a ir", texto: "la dirección o la zona, y si es interior o exterior." },
          { titulo: "Diseño e instalación", texto: "si ya tienes el arte y si necesitas que la instalemos." },
          { titulo: "Fecha", texto: "para cuándo la necesitas funcionando." },
        ],
      },
      {
        h2: "Paneles publicitarios",
        parrafo: "Gran formato para dominar el espacio: un panel publicitario bien ubicado trabaja todos los días frente a quien pasa.",
        sub: [
          {
            h3: "Paneles LED publicitarios",
            texto: "Movimiento y luz para captar la mirada de día y de noche.",
          },
        ],
      },
      {
        h2: "Tótems publicitarios",
        parrafo: "Presencia vertical que ordena y destaca tu marca en piso.",
      },
      {
        h2: "Letreros y avisos",
        parrafo: "Identifica tu negocio y atrae a quien pasa.",
        sub: [
          {
            h3: "Letreros luminosos",
            texto: "Para que tu local se encuentre también de noche.",
          },
        ],
      },
      {
        h2: "Módulos y stands para ferias",
        parrafo:
          "Fabricamos stands y módulos para ferias, centros comerciales y activaciones: un punto de marca que se ve desde el pasillo y deja espacio para atender y registrar a los visitantes.",
      },
      {
        h2: "Toldos publicitarios",
        parrafo:
          "Sombra en la entrada, la terraza o la vitrina, con tu marca impresa. Es publicidad que además le sirve al cliente, y por eso se queda años en la fachada.",
      },
      {
        h2: "Cuántas palabras caben en un panel",
        parrafo:
          "Quien pasa en auto frente a un panel tiene un par de segundos, y la mitad los pasa mirando la pista. En ese tiempo se reconoce una marca y se retiene una idea. Por eso los paneles que funcionan tienen pocas palabras, grandes, con buen contraste y una sola cosa que hacer. Con teléfono, dirección, web, redes y tres servicios, no se lee nada.",
        bullets: [
          { titulo: "Una idea por pieza", texto: "si hay que elegir entre el qué y el dónde, gana el que responda la duda del que pasa." },
          { titulo: "Legible a la distancia real", texto: "no en la pantalla del diseñador. La prueba es alejarse del monitor hasta que el texto sea del tamaño que tendrá en la calle." },
          { titulo: "Contraste antes que color de marca", texto: "si el mensaje no se lee, el color corporativo no sirve de nada." },
          { titulo: "Marca visible sin leerla", texto: "el logo tiene que reconocerse de un vistazo, porque muchas veces es lo único que quedará." },
        ],
      },
      {
        h2: "Cómo se elige la ubicación",
        parrafo:
          "El mismo panel rinde muy distinto según dónde esté, y no basta con que pase mucha gente. Lo que decide es cuánta atención tiene disponible quien pasa y desde qué ángulo lo ve.",
        pasos: [
          { titulo: "Tránsito, pero del tuyo", texto: "una avenida muy transitada no sirve si por ahí no pasa tu cliente. Vale más un punto con menos flujo y mejor perfil." },
          { titulo: "Velocidad de paso", texto: "en una vía rápida el mensaje tiene que ser más corto y más grande que en una calle comercial donde la gente camina." },
          { titulo: "Ángulo y distancia de lectura", texto: "un panel perpendicular a la marcha se ve más tiempo que uno de frente, y eso cambia cuánto texto admite." },
          { titulo: "Iluminación", texto: "si tu público pasa de noche y la estructura no ilumina, media campaña no existe." },
          { titulo: "Qué hay alrededor", texto: "una estructura rodeada de otras cinco compite por la mirada; a veces una ubicación más discreta rinde más." },
        ],
        nota: {
          tipo: "aviso",
          titulo: "Antes de instalar en vía pública",
          texto: "La publicidad exterior suele requerir autorización municipal, y las condiciones cambian de un distrito a otro: medidas permitidas, tipo de soporte, distancia a cruces o a otras estructuras. Conviene verificarlo con la municipalidad antes de producir. Te acompañamos en ese trámite, pero la normativa aplicable la marca cada municipio.",
        },
      },
      {
        h2: "Qué estructura conviene según lo que buscas",
        parrafo:
          "«Estructura publicitaria» agrupa piezas con propósitos distintos. Elegir por precio sin mirar la función es lo que hace que una inversión buena parezca mala.",
        tabla: {
          cabeceras: ["Pieza", "Para qué sirve", "Dónde funciona"],
          filas: [
            ["Panel de gran formato", "Que te conozcan y te recuerden", "Avenidas y vías de alto tránsito"],
            ["Panel LED", "Mensajes que cambian o campañas por horario", "Ubicaciones premium y zonas nocturnas"],
            ["Tótem", "Ordenar y señalar en piso", "Ferias, exteriores de local, estacionamientos"],
            ["Letrero o aviso", "Que encuentren tu negocio", "La fachada: es tu señal permanente"],
            ["Módulo", "Vender o captar datos en el sitio", "Centros comerciales, ferias, activaciones"],
          ],
          nota: "El letrero de fachada suele ser la estructura más rentable de todas y la que más se descuida: trabaja todos los días para quien ya está delante de tu puerta.",
        },
      },
    ],
    // FALTA DATO DEL DUEÑO: ¿Suggestion solo fabrica e instala estructuras, o
    // también alquila espacios publicitarios? El resumen, el texto y tres
    // preguntas dicen «diseñamos, fabricamos e instalamos»; en cambio
    // «Paraderos», el proceso (mapa de ubicaciones con costos, monitoreo de la
    // campaña) y la pregunta del «tiempo mínimo de contratación» describen
    // alquiler de espacios. No se puede deducir del contenido: quedan los dos y
    // se anota en el registro.
    incluye: [
      { titulo: "Paneles de gran formato", texto: "Gran formato en avenidas y vías de alto tránsito." },
      { titulo: "Paneles LED", texto: "Video digital para mensajes que cambian." },
      { titulo: "Tótems publicitarios", texto: "Estructuras verticales de alta visibilidad." },
      { titulo: "Letreros y avisos", texto: "Identifican tu negocio y atraen a quien pasa." },
      { titulo: "Mantas y banderolas", texto: "Cobertura en fachadas e intersecciones clave." },
      { titulo: "Paraderos", texto: "Publicidad en puntos de transporte público." },
      { titulo: "Módulos publicitarios", texto: "Tu punto de marca para ferias y centros comerciales." },
      { titulo: "Letreros luminosos", texto: "Cajas de luz y letras iluminadas para la fachada." },
      { titulo: "Producción e instalación", texto: "Del diseño a la colocación, todo en un lugar." },
    ],
    beneficios: [
      { titulo: "Visibilidad", texto: "Piezas pensadas para leerse a la distancia y a la velocidad reales de quien pasa." },
      { titulo: "Presencia diaria", texto: "Un panel bien ubicado trabaja todos los días frente a quien pasa." },
      { titulo: "Recordación", texto: "La publicidad exterior funciona por repetición: quien pasa a diario la ve muchas veces." },
      { titulo: "Siempre a la vista", texto: "Tu mensaje trabaja todos los días, todo el día." },
    ],
    proceso: [
      { paso: "01", titulo: "Análisis", texto: "Definimos ubicaciones según tu público y presupuesto." },
      { paso: "02", titulo: "Propuesta", texto: "Mapa con ubicaciones, fotos, tránsito y costos." },
      { paso: "03", titulo: "Producción", texto: "Diseño e impresión del material publicitario." },
      { paso: "04", titulo: "Instalación", texto: "Colocación y monitoreo durante la campaña." },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta una estructura publicitaria?",
        a: "No hay un precio fijo: se cotiza según tu necesidad, porque depende del tipo de estructura, la medida, el material y la ubicación. Pásanos esos datos y te cotizamos por WhatsApp.",
      },
      {
        q: "¿Con qué materiales trabajan?",
        a: "Según la pieza: acrílico, PVC y metal, con iluminación LED cuando la pieza lo pide.",
      },
      {
        // FALTA DATO DEL DUEÑO: esta pregunta describe alquiler de espacios
        // (ver el comentario sobre «incluye»).
        q: "¿Cuál es el tiempo mínimo de contratación?",
        a: "Generalmente 4 semanas, aunque hay ubicaciones con periodos más cortos.",
      },
      {
        q: "¿Incluye el diseño?",
        a: "Podemos diseñar la creatividad o imprimir tu archivo; cotizamos ambas opciones.",
      },
      {
        q: "¿Necesito permiso municipal para un panel?",
        a: "En vía pública, normalmente sí, y las condiciones cambian de un distrito a otro: medidas, tipo de soporte y distancias mínimas. Lo verificamos contigo antes de producir y te acompañamos en el trámite, pero la normativa la marca cada municipalidad.",
      },
      {
        q: "¿Cuántas palabras debe llevar un panel?",
        a: "Las menos posibles. Quien pasa en auto dispone de un par de segundos y la mitad mirando la vía: en ese tiempo se reconoce una marca y se retiene una idea, no una lista. Si dudas entre dos mensajes, quita uno.",
      },
      {
        q: "¿Qué diferencia hay entre un panel y un letrero?",
        a: "El propósito. El panel busca que te conozcan y trabaja para gente que va de paso; el letrero identifica tu local y trabaja para quien ya está delante. El letrero de fachada suele ser la estructura más rentable y la que más se descuida.",
      },
      {
        q: "¿Los paneles LED valen la pena?",
        a: "Cuando tienes varios mensajes o quieres cambiar por horario o temporada, sí: es la única pieza que se actualiza sin producir material nuevo. Si tu mensaje es uno solo y estable, un panel impreso bien ubicado rinde igual por bastante menos.",
      },
      {
        q: "¿Fabrican e instalan ustedes?",
        a: "Sí: diseño, fabricación e instalación salen del mismo sitio. Eso evita el problema habitual de que la pieza llegue con medidas que no encajan en la estructura o en el espacio autorizado.",
      },
    ],
    enlazaA: ["letreros-luminosos", "gigantografias", "eventos-corporativos"],
    cierre: { h2: "Que la marca que vean sea la tuya", cta: "Pide tu cotización" },
  },
  {
    // Piezas de punto de venta del portafolio (antes enlazaba el caso de los
    // autos vendidos en eventos, que no es de material POP).
    pruebas: [
      { label: "Colgantes, banderolas y roll-ups de una campaña en sala de ventas", href: "/portafolio#ahorra-o-nunca-despliegue" },
      { label: "Moño de PVC, vinilo de piso y ficha impresa para un lanzamiento", href: "/portafolio#changan-cs15-presentacion" },
      { label: "Todo el portafolio", href: "/portafolio" },
    ],
    slug: "material-pop",
    tipo: "servicio",
    categoriaSlug: "btl-medios",
    nombre: "Material POP",
    metaTitle: "Material POP y Punto de Venta en Ica | Suggestion",
    metaDescription:
      "Material POP que destaca en el punto de venta: exhibidores, displays y letras volumétricas. Diseño y producción a medida. Pide tu cotización.",
    h1: "Material POP que destaca en el punto de venta",
    hero: "Tu producto está en la tienda, al lado de otros parecidos. Si nada lo señala, el cliente se lleva el que ya conoce. Diseñamos y producimos material POP para que vea el tuyo primero.",
    enCorto: [
      "Displays, exhibidores, letras volumétricas y cartelería para el punto de venta, diseñados según el espacio real de la tienda.",
      "No hay precio fijo: cotizamos según la pieza, la medida, el material y la cantidad.",
      "El material se elige por cuánto tiene que durar: cartón corrugado para semanas, PVC y foam para meses, acrílico, metal o madera para años.",
      "Coordinamos la instalación en tienda y el envío a otras regiones.",
    ],
    cta: "Pide tu cotización",
    keyword: "material pop",
    // Pieza propia del portafolio (ahorra-o-nunca-despliegue, junio 2025).
    proof: `Una campaña desplegada en todos los soportes de un concesionario: gigantografía de fachada, colgantes de techo, banderolas y roll-ups, en junio de 2025 · ${PRUEBA_PORTAFOLIO}`,
    especificaciones: ["Qué pieza necesito", "Medida", "Material (si lo sé)", "Cantidad", "Fecha y lugar de entrega"],
    secciones: [
      {
        h2: "Cuánto cuesta el material POP: qué necesitamos para cotizarte",
        parrafo:
          "No manejamos precios fijos: cotizamos cada pedido según lo que necesitas, porque la pieza, su tamaño, el material y la cantidad cambian el costo. Para darte un precio te pedimos estos datos. Si todavía no lo tienes claro, cuéntanos para qué es y te orientamos.",
        bullets: [
          { titulo: "Qué pieza", texto: "display, exhibidor, letras volumétricas u otra pieza de punto de venta." },
          { titulo: "Medida", texto: "el tamaño final, o el espacio que tienes disponible en la tienda." },
          { titulo: "Material", texto: "si no lo sabes, dinos cuánto tiempo tiene que estar en pie y dónde." },
          { titulo: "Cantidad", texto: "cuántas piezas y para cuántos puntos de venta." },
          { titulo: "Fecha y lugar de entrega", texto: "y si necesitas que la instalemos." },
        ],
      },
      {
        h2: "Displays y exhibidores",
        parrafo: "Piezas que ordenan tu producto y lo ponen al frente.",
      },
      {
        h2: "Letras volumétricas",
        parrafo: "Tu marca con volumen, para el mostrador, la vitrina o el espacio de marca dentro de la tienda.",
      },
      {
        h2: "Publicidad POP en el punto de venta",
        parrafo: "Todo lo que comunica y vende dentro de la tienda.",
        sub: [
          {
            h3: "Exhibidores y góndolas",
            texto: "Espacios de marca que aumentan la visibilidad y la rotación.",
          },
        ],
      },
      {
        h2: "Qué significa POP",
        parrafo:
          "POP viene de «point of purchase», punto de compra. Se llama así a todo el material que trabaja dentro de la tienda, justo donde el cliente decide: exhibidores, displays, cartelería, señalética, cabeceras de góndola. Es la única publicidad que aparece en el momento de la decisión: su trabajo es que la mano vaya hacia tu producto y no al de al lado.",
        nota: {
          titulo: "La diferencia con el resto de tu publicidad",
          texto: "Un anuncio compite por atención; una pieza POP compite por espacio. La tienda tiene un metraje limitado y el encargado decide qué entra. Por eso una buena pieza, además de verse, tiene que ser fácil de montar para el local, no estorbar el paso y durar.",
        },
      },
      {
        h2: "El material decide cuánto dura y cuánto cuesta",
        parrafo:
          "Es la pregunta que más ordena un presupuesto, y casi siempre se responde al revés: se elige el material por precio y luego se descubre que no aguanta la campaña. La lógica correcta es empezar por cuánto tiempo tiene que estar en pie y en qué condiciones va a vivir la pieza.",
        tabla: {
          cabeceras: ["Material", "Cuánto aguanta", "Cuándo conviene"],
          filas: [
            ["Cartón corrugado", "Semanas", "Campañas cortas, lanzamientos, alto volumen de piezas"],
            ["PVC y foam", "Meses", "Cartelería y señalética de interior que rota poco"],
            ["Acrílico", "Años", "Piezas de marca permanentes y de buena percepción"],
            ["Metal y madera", "Años", "Mobiliario, islas y espacios de marca dedicados"],
          ],
          nota: "En zonas con humedad o exposición al sol la vida útil baja; conviene decirlo antes de producir.",
        },
      },
      {
        h2: "Cómo saber qué pieza necesitas",
        parrafo:
          "No hay una pieza mejor que otra: hay una que encaja con lo que quieres conseguir y con el espacio que te da la tienda. Estas cuatro preguntas suelen bastar para cerrar la decisión en una conversación.",
        pasos: [
          { titulo: "¿Dónde va a estar?", texto: "mostrador, pasillo, cabecera de góndola o vitrina. El sitio manda sobre el tamaño y el peso; una pieza que no cabe no se instala, por buena que sea." },
          { titulo: "¿Cuánto tiempo?", texto: "una promoción de dos semanas y una presencia permanente no piden el mismo material ni el mismo presupuesto." },
          { titulo: "¿Quién la monta?", texto: "si la arma el personal de la tienda, tiene que montarse sin herramientas y en minutos, o acabará en el almacén." },
          { titulo: "¿Cuántos puntos?", texto: "el costo por unidad cambia mucho con la cantidad, y también la técnica de producción que conviene." },
        ],
      },
      {
        h2: "Los errores que dejan la pieza en el almacén",
        parrafo:
          "Producir material POP es barato comparado con lo que cuesta que no se use. Estos cuatro fallos son los que más veces hemos visto, y los cuatro se evitan antes de imprimir.",
        bullets: [
          { titulo: "No medir el espacio real", texto: "el plano del local y lo que hay de verdad rara vez coinciden. Una foto con una cinta métrica evita rehacer la pieza entera." },
          { titulo: "Demasiado texto", texto: "el cliente pasa por delante en segundos. Si hay que detenerse a leer, no se lee." },
          { titulo: "Olvidar el permiso de la tienda", texto: "cadenas y supermercados tienen sus propias reglas de formato, materiales y fechas. Consultarlas primero ahorra una producción completa." },
          { titulo: "Producir sin prueba", texto: "una unidad de muestra colocada en el punto real revela en cinco minutos lo que una vista previa no muestra." },
        ],
      },
    ],
    incluye: [
      { titulo: "Displays de mostrador", texto: "Exhibidores compactos para el punto de venta." },
      { titulo: "Displays de piso", texto: "Estructuras autoportantes de gran visibilidad." },
      { titulo: "Cabeceras de góndola", texto: "Espacios premium en supermercados." },
      { titulo: "Islas y espacios de marca", texto: "Espacios de marca dedicados dentro de tiendas." },
      { titulo: "Cartelería", texto: "Carteles, afiches, colgantes de góndola y más material de punto de venta." },
      { titulo: "Salientes y tiras de góndola", texto: "Material que sobresale o cuelga en el lineal." },
      { titulo: "Letras volumétricas", texto: "Letras con volumen para mostradores, vitrinas y espacios de marca." },
      { titulo: "Señalética", texto: "Letreros y señalización para tiendas." },
      { titulo: "Mobiliario", texto: "Mostradores, kioscos y mobiliario temporal." },
    ],
    beneficios: [
      { titulo: "Presente en el momento clave", texto: "Tu producto se ve justo cuando el consumidor decide." },
      { titulo: "Más rotación", texto: "Un POP bien ejecutado mueve el producto en el lineal." },
      { titulo: "Visibilidad competitiva", texto: "Destaca entre decenas de productos similares." },
      { titulo: "Versatilidad de formatos", texto: "Soluciones para cualquier espacio y presupuesto." },
    ],
    proceso: [
      { paso: "01", titulo: "Pedido", texto: "Objetivos, puntos de venta y productos a exhibir." },
      { paso: "02", titulo: "Diseño", texto: "Concepto, vistas previas y aprobación visual." },
      { paso: "03", titulo: "Producción", texto: "Fabricación en el material acordado." },
      { paso: "04", titulo: "Instalación", texto: "Logística y colocación en tiendas." },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta el material POP?",
        a: "No hay un precio fijo: se cotiza según tu necesidad, porque depende de la pieza, la medida, el material y la cantidad. Pásanos esos datos y te cotizamos por WhatsApp.",
      },
      {
        q: "¿Qué tipos de material POP hay?",
        a: "Exhibidores, displays, cubos, letras volumétricas, señalética y más. Te asesoramos según tu producto y punto de venta.",
      },
      {
        q: "¿Qué materiales utilizan?",
        a: "Corrugado, plástico, metal, madera o acrílico, según la durabilidad y el presupuesto.",
      },
      {
        q: "¿Cuánto tiempo toma producir?",
        a: "Depende de la cantidad y la dificultad de la pieza. Te damos la fecha al cotizar, antes de empezar a producir.",
      },
      {
        q: "¿Qué significa POP en publicidad?",
        a: "Viene de «point of purchase», punto de compra. Agrupa todo el material que comunica dentro de la tienda —exhibidores, displays, cartelería, señalética— y su rasgo distintivo es que aparece justo en el momento en que el cliente decide qué llevarse.",
      },
      {
        q: "¿Hay una cantidad mínima?",
        a: "Depende del producto y de la técnica: al cotizar te decimos el mínimo de cada opción. Lo que cambia con la cantidad es la técnica que conviene y, por tanto, el costo por pieza: para pocos puntos de venta suele salir mejor una producción distinta que para un despliegue en decenas de tiendas.",
      },
      {
        q: "¿Diseñan la pieza o solo la producen?",
        a: "Las dos cosas: somos proveedores de material POP de principio a fin. Si ya tienes el diseño, hacemos la producción del material POP; si no, lo diseñamos partiendo del espacio real y de lo que la tienda permite, que suele ser la restricción que más condiciona el resultado.",
      },
      {
        q: "¿Instalan en las tiendas?",
        a: "Sí, coordinamos logística e instalación. En cadenas conviene revisar antes sus normas de material y fechas de montaje, porque a veces obligan a cambiar el formato.",
      },
      {
        q: "¿Trabajan fuera de Ica?",
        a: "Sí. Producimos aquí y coordinamos envío e instalación a otras regiones; en ese caso el plazo de transporte se suma al de producción y lo decimos junto con la cotización.",
      },
    ],
    enlazaA: ["estructuras-publicitarias", "imprenta", "merchandising"],
    cierre: { h2: "Que vean tu producto primero", cta: "Pide tu cotización" },
  },
  {
    // Piezas impresas del portafolio (antes enlazaba el caso de los autos
    // vendidos en eventos, que no tiene relación con imprimir).
    pruebas: [
      { label: "Una campaña impresa desplegada en todos los soportes de un local", href: "/portafolio#ahorra-o-nunca-despliegue" },
      { label: "Banner de gran formato para una semana de cortatráfico en Nazca", href: "/portafolio#cortatrafico-entel-nazca" },
      { label: "Todo el portafolio", href: "/portafolio" },
    ],
    slug: "imprenta",
    lecturas: [
      { label: "Gigantografías: medidas, material y precio por m²", href: "/blog/imprenta-btl/gigantografias-medidas-materiales-precios" },
      { label: "Tarjetas de presentación: medidas y errores", href: "/blog/imprenta-btl/tarjetas-de-presentacion-medidas-y-errores" },
      { label: "Cuánto cuesta un millar de volantes en Perú", href: "/blog/imprenta-btl/cuanto-cuesta-un-millar-de-volantes-en-peru" },
      { label: "Letreros para negocio: cuál elegir", href: "/blog/imprenta-btl/letreros-para-negocio-cual-elegir" },
    ],
    tipo: "servicio",
    categoriaSlug: "btl-medios",
    nombre: "Imprenta Corporativa",
    metaTitle: "Imprenta en Ica: Volantes, Tarjetas y Banners | Suggestion",
    metaDescription:
      "Imprenta en Ica por pedido: volantes, tarjetas, banners, vinil, etiquetas y gigantografías. Cotiza por WhatsApp con medida y cantidad, sin moverte.",
    h1: "Imprenta en Ica: impresión por pedido para tu negocio",
    hero: "Imprimimos desde una tarjeta hasta una gigantografía. Cuéntanos qué necesitas, en qué medida, material y cantidad, y te cotizamos por WhatsApp sin que tengas que moverte. Trabajamos por pedido, sin atención al paso: la entrega o el recojo se coordinan contigo.",
    enCorto: [
      "Imprimimos por pedido: tarjetas, volantes, banners, vinil, etiquetas y gigantografías.",
      "No hay lista de precios fija: cotizamos por WhatsApp con lo que vas a imprimir, la medida, el material, la cantidad y la fecha.",
      "Cotizas por WhatsApp sin moverte; la entrega o el recojo se coordinan contigo.",
      "Para tirajes cortos conviene la impresión digital; para tirajes largos, el offset, porque el costo por unidad baja con el volumen.",
    ],
    cta: "Cotiza tu impresión",
    keyword: "imprenta ica",
    schema: "localbusiness",
    // Pieza propia del portafolio (ahorra-o-nunca-despliegue, junio 2025).
    proof: `Una campaña impresa desplegada en todos los soportes de un concesionario: gigantografía de fachada, colgantes de techo, banderolas y roll-ups, en junio de 2025 · ${PRUEBA_PORTAFOLIO}`,
    especificaciones: ["Qué necesito imprimir", "Medida", "Material (si lo sé)", "Cantidad", "Fecha y lugar de entrega"],
    secciones: [
      {
        h2: "Cuánto cuesta imprimir: qué necesitamos para cotizarte",
        parrafo:
          "No manejamos una lista de precios fijos, porque hay muchos materiales y tamaños y el mismo pedido cambia bastante de uno a otro. El precio sale de la descripción exacta de lo que vas a imprimir. Por eso, antes de darte un número te pedimos estas especificaciones. Si alguna no la tienes clara, dinos para qué es la pieza y te orientamos.",
        bullets: [
          { titulo: "Qué vas a imprimir", texto: "tarjetas, volantes, banner, vinil, etiquetas o lo que necesites." },
          { titulo: "Medida", texto: "el tamaño final de la pieza, ancho por alto." },
          { titulo: "Material", texto: "si no lo sabes, dinos dónde va a estar y cuánto tiene que durar." },
          { titulo: "Cantidad", texto: "cuántas piezas necesitas, porque de eso depende también la técnica que conviene." },
          { titulo: "Acabados", texto: "por ejemplo ojales, laminado o corte, si ya sabes que los necesitas." },
          { titulo: "Archivo", texto: "si ya tienes el diseño listo o necesitas que lo hagamos." },
          { titulo: "Fecha y lugar de entrega", texto: "para confirmarte si llegamos y cómo te lo hacemos llegar." },
        ],
      },
      {
        h2: "Impresiones en Ica: servicios de impresión por pedido",
        sub: [
          {
            h3: "Impresión digital y láser",
            texto: "Para tirajes cortos, con color fiel y acabado limpio.",
          },
          {
            h3: "Gran formato y gigantografías",
            texto:
              "Para que tu marca se vea a metros: banners, vinilos adhesivos, foam y rígidos, DTF y textil, e impresión UV resistente.",
          },
          {
            h3: "Lonas y exteriores",
            texto: "Resistentes al sol y la lluvia, pensadas para durar a la intemperie.",
          },
          {
            h3: "Impresión offset",
            texto: "La opción ideal para grandes volúmenes con costo eficiente.",
          },
          {
            h3: "Tarjetas, dípticos y folletos",
            texto: "La papelería que tu marca entrega en mano —impecable.",
          },
        ],
      },
      {
        h2: "Trabajamos por pedido: cotizas sin moverte",
        parrafo:
          "Todo se coordina antes: no hace falta venir al local para cotizar ni para hacer el pedido. Los pedidos se cotizan con sus especificaciones y te decimos la fecha de entrega antes de empezar. Si necesitas recoger tu pedido o revisar algo en persona, lo coordinamos. Si buscas copias o impresiones al momento y sin cita, te conviene un centro de copiado cercano. Si llegaste buscando «imprentas cerca de mí» o «impresiones cerca de mí», esto es lo que somos en Ica: una empresa de imprenta por pedido que coordina contigo la entrega o el recojo.",
      },
      {
        h2: "Impresiones por tiraje corto o largo",
        parrafo:
          "Lo que cambia de un pedido a otro es la máquina que conviene. Por debajo de unos cientos de ejemplares la impresión digital sale más barata y se entrega antes, porque no hay que preparar planchas. A partir de ahí el offset empieza a compensar y el costo por unidad baja cuanto más subes. Si no sabes en qué punto está tu pedido, dinos cuántos necesitas y te decimos cuál de las dos te conviene —incluso cuando la respuesta es la que factura menos.",
        bullets: [
          { titulo: "Tirajes cortos", texto: "digital: sin costo de arranque, ideal para pruebas y piezas personalizadas." },
          { titulo: "Tirajes largos", texto: "offset: el costo por unidad cae con el volumen y el color se mantiene parejo en todo el tiraje." },
        ],
      },
      {
        h2: "Gigantografías y gran formato para exteriores",
        parrafo:
          "Una gigantografía se juzga a diez metros y bajo el sol de Ica, no en la pantalla. Por eso importa tanto el material como la tinta: una lona con tinta que no es para exterior se destiñe rápido con el sol del verano, y un vinilo mal elegido se levanta con el viento. Elegimos el soporte según dónde va a estar la pieza y cuánto tiene que durar, y te decimos qué esperar de cada opción antes de imprimir.",
        sub: [
          {
            h3: "Banners y lonas",
            texto: "Lona frontlit para fachadas y ferias, con refuerzo perimetral y ojales donde toque sujetar. La medida se define por la estructura que ya tienes, no al revés.",
          },
          {
            h3: "Vinilos y adhesivos",
            texto: "Para vidrios, paredes, vehículos y escaparates. Vinilo microperforado cuando hay que cubrir una ventana sin dejar el local a oscuras.",
          },
          {
            h3: "Rígidos y foam",
            texto: "Foam, PVC y acrílico para señalética, tótems y piezas de punto de venta que tienen que sostenerse solas.",
          },
          {
            h3: "Textil y DTF",
            texto: "Impresión sobre tela para banderolas, roll-ups y prendas, resistente al lavado.",
          },
        ],
      },
      {
        h2: "Cómo preparar tu archivo antes de imprimir",
        parrafo:
          "La mayoría de retrasos en imprenta vienen de archivos que llegan mal y hay que devolver. Estos cuatro puntos evitan casi todos. Y si no manejas ninguno, no es problema: también diseñamos la pieza.",
        bullets: [
          { titulo: "PDF de alta resolución", texto: "es el formato que menos sorpresas da. También aceptamos AI y PSD; evita JPG para piezas con texto." },
          { titulo: "300 ppp a tamaño real", texto: "una imagen que se ve bien en pantalla puede salir pixelada al imprimir. En gran formato basta menos, porque se mira de lejos." },
          { titulo: "Color en CMYK", texto: "las pantallas trabajan en RGB y hay colores —los fluorescentes sobre todo— que no existen en tinta. Convertir antes evita que el resultado te sorprenda." },
          { titulo: "3 mm de sangrado", texto: "extiende el fondo 3 mm más allá del corte y deja los textos a 5 mm del borde, o el guillotinado se comerá parte del diseño." },
        ],
      },
      {
        h2: "Dónde entregamos",
        parrafo:
          // FALTA DATO DEL DUEÑO: confirmar el nombre «Salas Guadalupe» (el distrito
          // se llama Salas y Guadalupe es su capital). Sale también en gigantografías.
          "El taller trabaja para toda la región de Ica. En la ciudad y en los distritos cercanos —Parcona, Subtanjalla, La Tinguiña, Los Aquijes, Salas Guadalupe— coordinamos la entrega, o el recojo si lo acordamos antes. Para las provincias —Chincha, Pisco, Nazca y Palpa— y para zonas como Ocucaje o Villacurí trabajamos con fecha de envío comprometida desde el momento en que apruebas la prueba. Fuera de la región coordinamos envío a cualquier punto del país; en ese caso el plazo de transporte se suma al de producción y te lo decimos junto con la cotización.",
      },
    ],
    incluye: [
      { titulo: "Tarjetas de presentación", texto: "Offset y digital, con acabados especiales." },
      { titulo: "Papelería corporativa", texto: "Hojas membretadas, sobres y carpetas." },
      { titulo: "Folletos y afiches", texto: "Dípticos, trípticos, volantes y afiches publicitarios." },
      { titulo: "Catálogos", texto: "Encuadernación profesional de alta gama." },
      { titulo: "Revistas y boletines", texto: "Publicaciones periódicas impresas." },
      { titulo: "Libros y manuales", texto: "Impresión de libros, manuales y anuarios." },
      { titulo: "Etiquetas y stickers", texto: "Stickers personalizados, adhesivos y etiquetas de producto." },
      { titulo: "Empaques", texto: "Cajas, bolsas y packaging personalizado." },
      { titulo: "Gran formato", texto: "Afiches, banners, gigantografías y displays." },
    ],
    beneficios: [
      { titulo: "Material según el uso", texto: "Te decimos qué papel, tinta y acabado conviene según dónde va la pieza y cuánto tiene que durar." },
      { titulo: "Asesoría técnica", texto: "Te guiamos en formatos, papeles y acabados." },
      { titulo: "Plazos claros", texto: "La fecha depende de la cantidad y la dificultad, y la conoces antes de empezar." },
      { titulo: "Cotización clara", texto: "El precio sale de tus especificaciones y lo conoces antes de empezar." },
    ],
    proceso: [
      { paso: "01", titulo: "Cotización", texto: "Especificaciones técnicas y presupuesto detallado." },
      { paso: "02", titulo: "Preprensa", texto: "Revisión de archivos y pruebas de color." },
      { paso: "03", titulo: "Impresión", texto: "Producción con control de calidad." },
      { paso: "04", titulo: "Entrega", texto: "Empacado y logística de envío." },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta imprimir?",
        a: "No hay un precio fijo: depende de la descripción exacta de lo que vas a imprimir, y hay muchos materiales y tamaños. Pásanos qué necesitas, la medida, el material y la cantidad, y te cotizamos por WhatsApp.",
      },
      {
        q: "¿Puedo ir al local sin cita?",
        a: "No. Trabajamos por pedido y no atendemos al público en el local a menos que se coordine antes. Escríbenos y acordamos la entrega o el recojo.",
      },
      {
        q: "¿Cuánto demora un pedido?",
        a: "Varía según la cantidad y la dificultad del pedido. Te damos la fecha al cotizar, antes de empezar.",
      },
      { q: "¿Diseñan el material?", a: "Sí, ofrecemos diseño además de la impresión." },
      {
        q: "¿Qué formatos de archivo aceptan?",
        a: "PDF, AI o PSD. Preferimos PDF de alta resolución con sangrado incluido.",
      },
      {
        q: "¿Hay una cantidad mínima para imprimir?",
        a: "Depende del producto y de la técnica. Con la cantidad cambia la técnica que conviene: digital para tirajes cortos, offset cuando el volumen hace que baje el costo por unidad. Al cotizar te decimos el mínimo de cada opción.",
      },
      {
        q: "¿Cuánto dura una gigantografía en exterior?",
        a: "Depende del material y de la tinta. Con lona y tinta UV, una pieza aguanta bien la exposición al sol y la lluvia durante temporadas completas. Con materiales de interior puesta a la intemperie, se destiñe en semanas. Te decimos qué esperar antes de imprimir.",
      },
      {
        q: "¿Puedo pedir una prueba antes del tiraje completo?",
        a: "Sí, y en pedidos grandes lo recomendamos. Una prueba de color impresa cuesta poco y evita descubrir un tono equivocado cuando ya hay mil ejemplares hechos.",
      },
      {
        q: "¿Qué pasa si mi archivo no está listo para imprenta?",
        a: "Lo revisamos en preprensa y te decimos qué falta: resolución, sangrado, color o tipografías sin convertir. Si prefieres no lidiar con eso, diseñamos la pieza nosotros.",
      },
      {
        q: "¿Trabajan con empresas de fuera de la ciudad de Ica?",
        a: "Sí. Atendemos toda la región —Chincha, Pisco, Nazca, Palpa y los distritos de la ciudad— con fecha de entrega comprometida, y coordinamos envíos al resto del país.",
      },
      {
        q: "¿Imprimen para Nazca, Chincha o Pisco?",
        a: "Sí. El taller trabaja para toda la región de Ica: para Chincha, Pisco, Nazca y Palpa la fecha de envío se compromete desde que apruebas la prueba, y fuera de la región coordinamos el envío a cualquier punto del país.",
      },
    ],
    enlazaA: ["gigantografias", "material-pop", "merchandising"],
    cierre: { h2: "Tu material listo y a tiempo", cta: "Cotiza tu impresión" },
  },
  {
    // Pieza del portafolio con obsequio corporativo (antes enlazaba el caso de
    // los autos vendidos en eventos, que no es de merchandising).
    pruebas: [
      { label: "Obsequio corporativo para una gala: caja de madera con pisco y piezas de la marca", href: "/portafolio#gala-oficiales-la-reserva" },
      { label: "Todo el portafolio", href: "/portafolio" },
    ],
    slug: "merchandising",
    lecturas: [
      { label: "Regalos corporativos de Navidad", href: "/blog/imprenta-btl/regalos-corporativos-de-navidad" },
      { label: "Merchandising corporativo: qué regalar", href: "/blog/imprenta-btl/merchandising-corporativo-que-regalar" },
      { label: "Polos personalizados para empresa", href: "/blog/imprenta-btl/polos-personalizados-para-empresa" },
    ],
    tipo: "servicio",
    categoriaSlug: "btl-medios",
    nombre: "Merchandising",
    metaTitle: "Merchandising Personalizado para Empresas en Ica",
    metaDescription:
      "Merchandising que refuerza tu marca: llaveros, gorras, tazas y regalos corporativos personalizados. Pide tu cotización por WhatsApp hoy.",
    h1: "Merchandising y regalos corporativos que refuerzan tu marca",
    hero: "¿Cuántos lapiceros con logo terminaron en un cajón? Los pagaste tú y tu cliente nunca los usó. Diseñamos y producimos merchandising publicitario que la gente sí se lleva a la oficina, al auto y a la casa.",
    enCorto: [
      "Llaveros, gorras, tazas, polos y regalos corporativos con tu marca, para clientes, eventos o tu propio equipo.",
      "No hay precio fijo: cotizamos según el producto, la cantidad y cómo va la marca.",
      "La cantidad mínima cambia según el producto y la técnica: en la cotización te decimos el mínimo de cada opción.",
      "Aprobamos el arte antes de producir y trabajamos con fecha de entrega comprometida desde la cotización.",
    ],
    cta: "Pide tu cotización",
    keyword: "merchandising publicitario",
    // Pieza propia del portafolio (gala-oficiales-la-reserva, agosto 2024).
    proof: `Obsequio corporativo para una gala con ochenta oficiales en sala, en agosto de 2024: una caja de madera con un pisco y piezas de la marca · ${PRUEBA_PORTAFOLIO}`,
    especificaciones: ["Qué producto necesito", "Cantidad", "Cómo va la marca (si lo sé)", "Para qué es", "Fecha y lugar de entrega"],
    secciones: [
      {
        h2: "Cuánto cuesta tu merchandising: qué necesitamos para cotizarte",
        parrafo:
          "No manejamos precios fijos: cotizamos cada pedido según lo que necesitas, porque el producto, la cantidad y la forma de personalizarlo cambian el costo. Para darte un precio te pedimos estos datos. Si todavía no lo tienes claro, cuéntanos para qué es y te orientamos.",
        bullets: [
          { titulo: "Qué producto", texto: "llaveros, gorras, tazas, polos o lo que tengas en mente." },
          { titulo: "Cantidad", texto: "cuántas unidades necesitas, porque también define la técnica que conviene." },
          { titulo: "Cómo va la marca", texto: "si ya tienes el logo listo o necesitas que lo diseñemos, y dónde va." },
          { titulo: "Para qué es", texto: "un evento, un regalo a clientes o el uso diario del equipo." },
          { titulo: "Fecha y lugar de entrega", texto: "para confirmarte si llegamos y cómo te lo hacemos llegar." },
        ],
      },
      {
        h2: "Productos de merchandising publicitario",
        sub: [
          {
            h3: "Llaveros y artículos personalizados",
            texto:
              "El detalle de bajo costo y alta recordación: acrílicos, de madera y con foto para campañas y fechas especiales.",
          },
          {
            h3: "Gorras y textiles",
            texto: "Gorras y polos publicitarios que tu equipo y tus clientes sí usan.",
          },
          {
            h3: "Tazas y utilitarios",
            texto: "Tazas, libretas y utilitarios de oficina que viven en el escritorio de tu cliente.",
          },
          {
            h3: "Merchandising ecológico",
            texto: "Productos sostenibles para marcas que cuidan su imagen y el planeta.",
          },
        ],
      },
      {
        h2: "Regalos corporativos para fechas clave",
        parrafo:
          "Día del Padre, Navidad, aniversarios. Conviene pedirlos con tiempo, cuando todavía hay stock: un regalo que llega tarde no es regalo.",
      },
      {
        h2: "Merchandising para empresas: por qué con Suggestion",
        parrafo:
          "Diseño, producción y logística en un solo lugar. No solo imprimimos: pensamos qué pieza refuerza tu marca y cuál es plata tirada.",
      },
      {
        h2: "Souvenirs corporativos para eventos y ferias",
        parrafo:
          "El souvenir corporativo tiene un trabajo concreto: que la persona se lleve tu marca a casa después de un evento, una feria o una activación. Funciona cuando es útil o bonito de verdad; si no, acaba en el cajón el mismo día. Elegimos la pieza según el momento —no es lo mismo un stand de feria, donde la gente carga cosas todo el día, que una cena de cierre de año— y la producimos con tu marca aplicada como debe verse.",
      },
      {
        h2: "Tu proveedor de merchandising en Ica: plazos y entrega",
        parrafo:
          "La diferencia entre un buen proveedor de merchandising y uno cualquiera casi nunca está en el producto: está en si llega a tiempo y sale como en la muestra. Trabajamos con fecha de entrega comprometida desde la cotización, aprobación de arte antes de producir y control de color al recibir. Coordinamos la entrega en tu local de Ica o donde la necesites, y para pedidos grandes fraccionamos los envíos si te conviene por espacio.",
      },
      {
        h2: "Merchandising para empresas: cómo elegir la pieza correcta",
        parrafo:
          "Antes de elegir el producto conviene responder tres cosas: a quién se lo vas a dar, dónde lo va a usar y qué quieres que recuerde. Un cliente corporativo que trabaja en escritorio valora lo utilitario; un público joven en la calle, lo vestible. Con esa respuesta se decide el presupuesto por unidad.",
      },
    ],
    incluye: [
      { titulo: "Ropa corporativa", texto: "Polos con logo de empresa, camisetas, casacas y uniformes." },
      { titulo: "Artículos de oficina", texto: "Agendas, lapiceros, libretas y accesorios de escritorio." },
      { titulo: "Tecnología", texto: "Memorias USB, baterías portátiles (power banks), audífonos y accesorios." },
      { titulo: "Hogar y estilo de vida", texto: "Termos, tazas, paraguas y bolsas." },
      { titulo: "Kits corporativos", texto: "De bienvenida, navideños y especiales." },
      { titulo: "Regalos corporativos premium", texto: "Para clientes clave y directivos." },
      { titulo: "Ecológicos", texto: "Productos sostenibles y reciclados." },
      // Antes: «Producción express: Entregas urgentes cuando lo necesitas». La
      // propia página dice que la entrega depende del producto y la cantidad.
      // FALTA DATO DEL DUEÑO: si existe un servicio de entrega urgente y con qué plazo.
      { titulo: "Producción express", texto: "Entregas urgentes cuando lo necesitas." },
      { titulo: "Diseño de empaque", texto: "Caja o empaque con tu marca para cada producto." },
    ],
    beneficios: [
      { titulo: "Recordación de marca", texto: "Artículos útiles que mantienen tu marca visible día a día." },
      { titulo: "Fidelización", texto: "Regalos que crean vínculo con clientes y equipo." },
      { titulo: "Piezas que se usan", texto: "Elegimos productos útiles y duraderos, para que no terminen en el cajón." },
      { titulo: "A tu marca", texto: "Diseño, materiales y técnicas adaptados a tu marca." },
    ],
    proceso: [
      { paso: "01", titulo: "Pedido", texto: "Definimos objetivos, presupuesto y productos ideales." },
      { paso: "02", titulo: "Propuesta", texto: "Selección de opciones y cotización detallada." },
      { paso: "03", titulo: "Aprobación", texto: "Muestras físicas y diseño final para aprobación." },
      { paso: "04", titulo: "Entrega", texto: "Producción y logística hasta tu puerta." },
    ],
    faq: [
      {
        q: "¿Cuánto cuesta el merchandising?",
        a: "No hay un precio fijo: se cotiza según tu necesidad, porque depende del producto, la cantidad y la personalización. Pásanos esos datos y te cotizamos por WhatsApp.",
      },
      { q: "¿Ustedes hacen el diseño?", a: "Sí, podemos diseñar la pieza o trabajar con tu arte." },
      {
        q: "¿Pueden crear productos personalizados?",
        a: "Sí: desarrollamos productos a medida desde cero si ningún catálogo cubre tu necesidad.",
      },
      {
        q: "¿Cuánto demora la entrega de merchandising?",
        a: "Depende del producto y de la cantidad, pero lo que más retrasa un pedido casi nunca es la producción: es la aprobación del arte. Con el diseño cerrado y el arte aprobado, los tiempos se acortan mucho. Te damos una fecha comprometida desde la cotización para que puedas planificar tu evento o tu campaña.",
      },
      {
        q: "¿Hay una cantidad mínima por pedido?",
        a: "Sí, y varía según el producto y la técnica de personalización: bordar tiene un mínimo distinto al de un grabado o una impresión. En la cotización te decimos el mínimo de cada opción para que compares con el presupuesto que tienes.",
      },
      {
        q: "¿Qué souvenir corporativo conviene para una feria?",
        a: "Algo liviano, útil y que no estorbe: en una feria la gente ya carga bolsas y folletos. Lo pesado o frágil se abandona en el stand. Si quieres dejar una pieza de más valor, es mejor entregarla solo a los contactos calificados en lugar de repartirla a todo el que pasa.",
      },
      {
        q: "¿Son una empresa de regalos corporativos?",
        a: "Sí: diseñamos y producimos merchandising empresarial y regalos corporativos —polos, tazas, termos, kits y otros productos corporativos con tu marca— y los entregamos en Ica o los enviamos al resto del país.",
      },
    ],
    enlazaA: ["imprenta", "eventos-corporativos", "branding"],
    cierre: { h2: "Regala algo que sí se use", cta: "Pide tu cotización" },
  },
];

/** Los 16 servicios originales más los 8 de servicios-nuevos.ts (keyword research de nov-2026 y las dos páginas de CRM de dic-2026). */
const SERVICIOS_LIST: Servicio[] = [...SERVICIOS_BASE, ...SERVICIOS_NUEVOS];

/** Todos los nodos de /servicios/[slug]: 5 categorías + 24 servicios. */
export const SERVICIOS: Servicio[] = [...CATEGORIAS, ...SERVICIOS_LIST];

export const getServicio = (slug: string): Servicio | undefined =>
  SERVICIOS.find((s) => s.slug === slug);

export const getServiciosByCategoria = (categoriaSlug: string): Servicio[] =>
  SERVICIOS_LIST.filter((s) => s.categoriaSlug === categoriaSlug);

export const allServicioSlugs = (): string[] => SERVICIOS.map((s) => s.slug);

export const soloServicios = (): Servicio[] => SERVICIOS_LIST;

export const soloCategorias = (): Servicio[] => CATEGORIAS;
