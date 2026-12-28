import type { Ciudad } from "./types";
import { FOTOS_PORTAFOLIO, fotoPortafolio } from "./portafolio-fotos";

/**
 * Páginas de cobertura por ciudad (/agencia-de-marketing-en-<slug>).
 *
 * REGLA DE HONESTIDAD: no afirmamos tener oficina ni clientes en estas
 * ciudades. Excepciones confirmadas por el dueño: en Nazca hay equipo propio
 * de BTL (20-nov-2026: cortatráfico, volanteo, anfitrionas, impulsadoras,
 * animación y perifoneo) que cubre también Marcona, Palpa y Puquio; y ya
 * trabajamos con empresas de Ayacucho, sin nombrarlas (23-nov-2026, ver
 * servicios-ciudad.ts). La oficina y el equipo están en Ica (primera entrada).
 * Lo que se afirma es real y verificable: operamos desde Ica para
 * todo el Perú, y la red de concesionarios que atendemos ya opera en Ica y
 * Cusco. El copy de cada ciudad habla de SU economía (lo que sí conocemos del
 * mercado) y de cómo trabajamos a distancia, no de casos que no existen.
 *
 * Arequipa y Tacna se titulan «Marketing para empresas de…» desde el 21-nov-2026
 * (decisión 8 de la auditoría): el H1 ya no promete una agencia en la ciudad
 * cuando el texto aclara que trabajamos en remoto. La URL no cambia.
 *
 * Cada ciudad lleva secciones y FAQ propias: no son plantillas con el nombre
 * cambiado (eso Google lo trata como página-puerta y lo penaliza).
 */

export const CIUDADES: Ciudad[] = [
  {
    // PRUEBA (28-dic-2026, rama prueba/portada-y-whatsapp). La página propia de
    // Ica que faltaba: había página de ocho ciudades y ninguna de la sede. El
    // dueño pidió conservar todo lo de «en Ica» que ya posiciona y crear lo
    // que falta. Aquí va lo que SÍ depende del lugar: el equipo, lo que se
    // imprime y fabrica, y el trabajo de calle hecho en Ica. Todo lo que se
    // afirma ya está publicado en /portafolio, /nosotros o las páginas de
    // servicio; no se publica la calle de la oficina (decisión anterior del dueño).
    slug: "ica",
    enCorto: [
      "El equipo de Suggestion, siete personas, trabaja en la ciudad de Ica desde 2019.",
      "Lo que depende del lugar se hace aquí: imprenta, gigantografías, letreros, estructuras, publicidad móvil, activaciones y eventos.",
      "Las campañas digitales, la web y el CRM se trabajan igual para un negocio de Ica que para uno de cualquier ciudad del Perú.",
    ],
    nombre: "Ica",
    metaTitle: "Agencia de Marketing en Ica, con equipo local | Suggestion",
    metaDescription:
      "Agencia de marketing en Ica con equipo propio de siete personas: campañas, web, imprenta, letreros, publicidad móvil y activaciones hechas en Ica, con fotos.",
    h1: "Agencia de marketing en Ica",
    hero: "Aquí está el equipo: siete personas que hacen la estrategia, las campañas, la web, el diseño, el video y la producción. Por eso en Ica podemos hacer también lo que no se resuelve a distancia: imprimir, fabricar, montar y salir a la calle.",
    cta: "Agenda tu consultoría cero",
    proof: "Siete personas en Ica, desde 2019. El trabajo de calle está en el portafolio, con fotos propias.",
    coberturaTitulo: "En la ciudad de Ica y sus distritos.",
    cobertura:
      "El equipo trabaja en la ciudad de Ica y atiende sus distritos. Desde aquí salimos también a Chincha, Pisco, Nazca y Palpa cuando el trabajo es físico. Lo digital no tiene esa frontera: se lleva igual para una empresa de Ica que para una de Lima, Arequipa o cualquier otra ciudad.",
    secciones: [
      {
        h2: "Qué se hace en Ica y qué se hace para todo el Perú",
        parrafo:
          "Hay dos tipos de trabajo. Las campañas de anuncios, la web, el posicionamiento en buscadores y el CRM no dependen de dónde esté tu negocio: los trabajamos igual para todo el país. Lo físico sí depende del lugar: lo que se imprime, lo que se fabrica, lo que se monta y lo que sale a la calle se produce y se ejecuta en Ica y sus alrededores, con equipo propio.",
        enlaces: [{ label: "Todos los servicios", href: "/servicios" }],
      },
      {
        h2: "Imprenta, gigantografías y letreros",
        parrafo:
          "Volantes, tarjetas, banners, gigantografías, letreros luminosos, estructuras y material para el punto de venta. Se cotiza por WhatsApp con las medidas, la cantidad y la fecha en que lo necesitas, y el mismo equipo que diseña la pieza es el que la manda a producir, así que el arte y el impreso salen coordinados.",
        enlaces: [
          { label: "Imprenta en Ica", href: "/servicios/imprenta" },
          { label: "Gigantografías", href: "/servicios/gigantografias" },
          { label: "Letreros luminosos", href: "/servicios/letreros-luminosos" },
        ],
      },
      {
        h2: "Publicidad móvil y activaciones en la calle",
        parrafo:
          "En octubre de 2026 una bicivalla iluminada recorrió el centro de Ica cuatro noches, de miércoles a sábado, para avisar que abría un local nuevo de Little Caesars Pizza: dos rutas, con paradas frente a los locales de comida con más movimiento. Del 27 al 29 de noviembre de 2026, una bicivalla, una bicipluma y una mochivalla del Centro de Idiomas Continental trabajaron a la salida de la universidad y de los centros comerciales, y se registraron 390 interesados en tres jornadas.",
        enlaces: [
          { label: "Publicidad móvil", href: "/servicios/publicidad-movil" },
          { label: "BTL y activaciones", href: "/servicios/btl" },
        ],
      },
      {
        h2: "Eventos y lanzamientos",
        parrafo:
          "El 22 de mayo de 2026 produjimos el relanzamiento de una tienda de autos en Ica: dirección del evento, protocolo, montaje del showroom y prensa. Ocho canales cubrieron la jornada. En marzo de 2025 montamos la presentación de maquinaria pesada de línea amarilla ante constructores y contratistas. Cada trabajo está en el portafolio, con sus fotos.",
        enlaces: [
          { label: "Eventos corporativos", href: "/servicios/eventos-corporativos" },
          { label: "Portafolio de activaciones", href: "/portafolio" },
        ],
      },
      {
        h2: "Campañas digitales para negocios de Ica",
        parrafo:
          "Anuncios en Facebook, Instagram y Google, página web y seguimiento de cada contacto hasta la venta. Lo que cambia para un negocio de Ica es que la campaña y el material de calle salen del mismo equipo: el anuncio, el volante y el letrero dicen lo mismo y se miden juntos.",
        enlaces: [
          { label: "Meta Ads", href: "/servicios/meta-ads" },
          { label: "Desarrollo web", href: "/servicios/desarrollo-web" },
        ],
      },
      {
        h2: "Qué medimos",
        parrafo:
          "Contactos, citas y ventas. En lo digital, cada mes ves cuántos contactos entraron, cuántos llegaron a visita o cotización y cuánto costó cada uno. En la calle se cuenta lo que se puede contar: jornadas, rutas, datos registrados y asistentes. Lo que no se pudo medir, se dice.",
        enlaces: [{ label: "Cómo medimos una campaña", href: "/metodo" }],
      },
    ],
    serviciosQueUsa: ["imprenta", "gigantografias", "letreros-luminosos", "publicidad-movil", "btl", "eventos-corporativos", "produccion-audiovisual", "meta-ads"],
    faq: [
      {
        q: "¿Suggestion atiende solo a negocios de Ica?",
        a: "No. Las campañas digitales, la web y el CRM se trabajan para empresas de todo el Perú. En Ica y sus alrededores hacemos además lo físico: imprenta, letreros, estructuras, publicidad móvil, activaciones y eventos.",
      },
      {
        q: "¿Qué producen en Ica?",
        a: "Imprenta, gigantografías, letreros luminosos, estructuras publicitarias, material para el punto de venta y merchandising, además de publicidad móvil con bicivallas y biciplumas, activaciones y eventos.",
      },
      {
        q: "¿Cómo pido una cotización?",
        a: "Por WhatsApp. Para algo impreso o fabricado, con las medidas, la cantidad y la fecha en que lo necesitas. Para una activación o un evento, con la fecha, el lugar y lo que quieres lograr.",
      },
      {
        q: "¿En qué horario atienden?",
        a: "De lunes a sábado, de 8:30 a 18:30. La reunión se coordina por WhatsApp.",
      },
      {
        q: "¿Puedo contratar un solo servicio?",
        a: "Sí. Puedes pedir solo un letrero, solo una campaña o solo la web. Si vemos que por separado no va a rendir, te lo decimos antes de cobrar.",
      },
    ],
    cierre: { h2: "Cuéntanos qué necesitas en Ica", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "chincha",
    enCorto: [
      "Atendemos Chincha desde Ica, a menos de dos horas: reuniones presenciales cuando hacen falta y campañas operadas en remoto.",
      "Rubros que pesan en Chincha: agroindustria y avícolas (venta entre empresas), concesionarios, bodegas de pisco y comercio local.",
      "Las campañas buscan al comprador local antes de que busque en Lima, y también al cliente de Lima que compra en Chincha.",
    ],
    nombre: "Chincha",
    metaTitle: "Agencia de Marketing en Chincha | Suggestion",
    metaDescription:
      "Agencia de marketing para negocios de Chincha: agro, avícolas, concesionarios y comercio. Campañas medidas en ventas. Consultoría cero: 30 minutos, gratis.",
    h1: "Agencia de marketing en Chincha",
    hero: "Chincha vende, pero compite con Lima, a unas tres horas de distancia. Armamos campañas que capturan al comprador local antes de que se le ocurra buscar afuera, y que le llegan también al cliente de Lima que compra aquí.",
    cta: "Agenda tu consultoría cero",
    proof:
      "Desde Ica, más de 50 marcas han trabajado con nosotros, y estamos en el mercado de la región desde 2019.",
    cobertura:
      "Chincha está a menos de dos horas de nuestra oficina en Ica. Reuniones presenciales cuando el proyecto lo pide, y el resto de la operación —campañas, reportes, seguimiento— funcionando a diario sin depender de que alguien viaje cada semana.",
    secciones: [
      {
        h2: "El problema de competir con Lima",
        parrafo:
          "Es la particularidad comercial de Chincha: tu cliente puede resolver la compra en Lima el mismo día. Eso obliga a competir con argumentos que no sean solo el precio —cercanía, atención, entrega, posventa— y a que tu negocio aparezca antes de que la búsqueda derive a la capital. La otra cara es la oportunidad: hay demanda limeña que baja los fines de semana y en feriados largos, y casi nadie le habla.",
      },
      {
        h2: "Agroindustria y avícolas: venta B2B",
        // FALTA DATO DEL DUEÑO: qué vende Granjas Bonanza y a quién (empresas o
        // consumidor final). Aquí salía como ejemplo de «consumo directo» dentro
        // de una sección de venta entre empresas; mientras falte el dato, se cita
        // solo como caso publicado, con su cifra tal cual.
        parrafo:
          "El agro y la producción avícola de la zona venden a otras empresas, no al consumidor de la calle. Ahí el marketing útil es una web con fichas técnicas, contenido que genera confianza en el comprador industrial y un seguimiento ordenado de cada cotización. Un caso publicado: Granjas Bonanza cerró 15 contratos con S/2,500 en campañas de demanda directa.",
        enlaces: [
          { label: "Caso Granjas Bonanza · 15 contratos", href: "/casos/granjas-bonanza" },
          { label: "Marketing para agroexportadoras", href: "/marketing-agroexportacion" },
        ],
      },
      {
        h2: "Concesionarios y vehículos",
        parrafo:
          "Hemos atendido 19 marcas de vehículos entre livianos, camiones y línea amarilla. Sabemos lo que cuesta un lead de auto que no llega al piso. Para un concesionario en Chincha el trabajo es doble: captar al comprador de la provincia y no perderlo contra la oferta de Lima, con campañas de financiamiento y modelo del mes que empujan a la prueba de manejo.",
        enlaces: [{ label: "Marketing automotriz para concesionarios", href: "/marketing-automotriz" }],
      },
      {
        h2: "Bodegas, pisco y comercio local",
        parrafo:
          "Chincha comparte con Ica la tradición del pisco y suma su propia identidad afroperuana, que es un activo de marca que casi nadie está aprovechando bien. Para una bodega o un negocio con historia, el trabajo empieza por la marca —cómo se ve, qué cuenta— y sigue por venta directa y enoturismo, que es donde está el margen.",
        enlaces: [{ label: "Marketing para bodegas de pisco y vino", href: "/marketing-pisco-vino" }],
      },
      {
        h2: "Qué medimos",
        parrafo:
          "Contactos, citas y ventas. El alcance y los seguidores no pagan planilla. Cada mes ves cuántos contactos entraron, cuántos se convirtieron en visita o cotización y cuánto costó cada uno. Si un canal no rinde, se corta; no se disfraza con un gráfico bonito.",
      },
    ],
    serviciosQueUsa: ["publicidad-digital", "redes-sociales", "desarrollo-web", "branding"],
    faq: [
      {
        q: "¿Atienden Chincha si su oficina está en Ica?",
        a: "Sí. Chincha está a menos de dos horas de Ica. Coordinamos reuniones presenciales cuando hacen falta y la operación del día a día es remota, igual que con clientes de la misma ciudad.",
      },
      {
        q: "¿Cuánto debo invertir al mes en publicidad?",
        a: "Depende del margen de tu producto y de cuántos clientes puedes atender. Lo honesto es empezar con un monto que puedas sostener tres meses y ajustar con datos reales.",
      },
      {
        q: "¿En cuánto tiempo veo resultados?",
        a: "En publicidad pagada, los primeros contactos llegan en días. Estabilizar el costo por lead toma entre 4 y 8 semanas de ajustes. El posicionamiento en buscadores es más lento: se mide en meses. Quien te prometa ventas garantizadas la primera semana te está vendiendo humo.",
      },
      {
        q: "¿Trabajan con negocios pequeños?",
        a: "Sí, siempre que haya algo que vender y capacidad de atender lo que llegue. Lo que no hacemos es aceptar una cuenta cuando el problema real no es marketing —por ejemplo, que no haya stock o que nadie responda el WhatsApp—; en ese caso lo decimos antes de cobrar.",
      },
      {
        q: "¿Puedo contratar solo la web o solo las redes?",
        a: "Sí. No obligamos a contratar el paquete completo. Ahora bien, si haces una web y nadie la ve, o traes visitas a una web que no convierte, el dinero se va igual. En la consultoría cero te decimos por dónde conviene empezar según tu caso.",
      },
    ],
    cierre: { h2: "Hagamos crecer tu negocio en Chincha", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "pisco",
    enCorto: [
      "En Pisco hay dos mercados, el turismo de Paracas y la industria del puerto, y cada uno lleva su propia campaña.",
      "Para hoteles y agencias trabajamos reservas también fuera de temporada. Nuestro caso de referencia: Hoteles Señor de Luren, 75 reservas en una campaña.",
      "Para empresas industriales: web sólida, aparecer en búsquedas de su especialidad y orden en el seguimiento de cotizaciones.",
    ],
    nombre: "Pisco",
    metaTitle: "Agencia de Marketing en Pisco | Suggestion",
    metaDescription:
      "Marketing para empresas de Pisco: industria portuaria, pesca, turismo en Paracas y bodegas. Campañas medibles en ventas. Consultoría cero: 30 minutos, gratis.",
    h1: "Agencia de marketing en Pisco",
    hero: "Pisco tiene dos economías distintas: la industrial del puerto y la turística de Paracas. Cada una necesita un marketing diferente, y meterlas en la misma campaña es la forma más rápida de quemar presupuesto.",
    cta: "Agenda tu consultoría cero",
    proof:
      "En turismo, Hoteles Señor de Luren generó 75 reservas en una sola campaña, dentro y fuera de temporada.",
    cobertura:
      "Pisco está a cerca de una hora de nuestra oficina en Ica: es prácticamente mercado de casa. Podemos estar presencialmente para una grabación, una activación o una reunión de arranque, y sostener la operación diaria en remoto.",
    secciones: [
      {
        h2: "Turismo en Paracas: llenar también fuera de temporada",
        parrafo:
          "Para un hotel, una agencia o un restaurante de la zona, lo difícil es llenar fuera de temporada. La salida es tener una oferta distinta para cada momento del año y un canal de reserva propio que no dependa solo de las plataformas y su comisión. Con Hoteles Señor de Luren logramos 75 reservas en una sola campaña que cubrió alta y baja temporada.",
        enlaces: [{ label: "Marketing turístico y para hoteles", href: "/marketing-turismo" }],
      },
      {
        h2: "Industria y puerto: el marketing que sí aplica a una B2B",
        parrafo:
          "A una empresa que le vende a otra empresa no le sirve pelear por likes. Le sirve una web que aguante la revisión de un comprador técnico, material corporativo serio, presencia ordenada en buscadores para las búsquedas específicas de su rubro y un registro de cada oportunidad para que ninguna cotización se pierda entre correos.",
      },
      {
        h2: "Bodegas de pisco: la marca es el producto",
        parrafo:
          "En pisco, la etiqueta y la historia valen tanto como el destilado. Un producto con medallas pero con marca pobre se vende al precio del que no las tiene. Trabajamos branding, fotografía y video de producto, venta directa y enoturismo, que es donde el visitante que ya está en la zona se convierte en cliente recurrente.",
        enlaces: [{ label: "Marketing para bodegas de pisco y vino", href: "/marketing-pisco-vino" }],
      },
      {
        h2: "Pesca y agroexportación",
        parrafo:
          "Para quien exporta, el marketing es institucional: presencia digital que resista la mirada de un importador extranjero, catálogo claro, contenido que demuestre estándares y trazabilidad, y material para ferias. Lo que importa es que, cuando el comprador te busque, encuentre una empresa que da confianza.",
        enlaces: [{ label: "Marketing para agroexportadoras", href: "/marketing-agroexportacion" }],
      },
      {
        h2: "Lo que ya hicimos en Paracas",
        parrafo:
          "En febrero de 2024 montamos para GWM Motors un showroom a cielo abierto en el aniversario del distrito de Paracas: dos días con la Haval Dargo y la GWM Poer, para probar cómo recibía un mercado costero y turístico a los modelos todoterreno de la marca antes de invertir en el canal. La gente se subió a conocerlas y de ahí salieron agendamientos de prueba de manejo en el concesionario.",
        foto: {
          src: fotoPortafolio("aniversario-paracas-gwm", 2),
          alt: "Camioneta GWM Poer y módulo de marca en el showroom al aire libre del aniversario de Paracas",
          cap: "GWM Motors, febrero de 2024: showroom al aire libre aprovechando el flujo del aniversario del distrito de Paracas.",
          w: FOTOS_PORTAFOLIO["aniversario-paracas-gwm"]?.[1]?.[0],
          h: FOTOS_PORTAFOLIO["aniversario-paracas-gwm"]?.[1]?.[1],
        },
        enlaces: [{ label: "El showroom de Paracas, en el portafolio", href: "/portafolio#aniversario-paracas-gwm" }],
      },
      {
        h2: "Qué medimos",
        parrafo:
          "Reservas, cotizaciones y contratos según tu rubro, más el costo de conseguir cada uno. Reportamos el número real, incluido cuando baja. Esa es la única forma de decidir dónde poner el siguiente sol.",
      },
    ],
    serviciosQueUsa: ["publicidad-digital", "desarrollo-web", "produccion-audiovisual", "redes-sociales"],
    faq: [
      {
        q: "¿Trabajan con hoteles y agencias de turismo en Paracas?",
        a: "Sí, el turismo es uno de nuestros siete sectores con estrategia propia. El caso que más citamos es Hoteles Señor de Luren, con 75 reservas generadas en una sola campaña que funcionó dentro y fuera de temporada.",
      },
      {
        q: "¿Cómo se llena un hotel en temporada baja?",
        a: "Cambiando la oferta, no el precio. En temporada alta el mensaje apunta a la decisión rápida; en baja hay que dar un motivo para viajar —escapada, paquete, experiencia— y dirigirlo a un público distinto, normalmente más cercano y de fin de semana.",
      },
      {
        q: "¿Sirve el marketing digital para una empresa industrial?",
        a: "Sirve, pero no como en consumo. No vas a vender un servicio industrial con un reel. Sí vas a ganar credibilidad con una web sólida, aparecer cuando alguien busca tu especialidad y dejar de perder cotizaciones por desorden en el seguimiento.",
      },
      {
        q: "¿Pueden ir presencialmente a Pisco?",
        a: "Sí. Estamos a cerca de una hora desde Ica, así que grabaciones, activaciones y reuniones presenciales no son problema. La operación diaria de campañas la llevamos en remoto, que es como se trabaja hoy incluso con clientes de la misma ciudad.",
      },
      {
        q: "¿Necesito una web si ya vendo por redes?",
        a: "Las redes son alquiladas: si mañana se cae tu cuenta o cambia el algoritmo, te quedas sin canal. La web es lo único que controlas y es donde te encuentra quien te busca en Google. Si vendes bien por redes, la web es el siguiente paso, no el primero.",
      },
    ],
    cierre: { h2: "Hagamos crecer tu negocio en Pisco", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "nazca",
    enCorto: [
      "Tenemos equipo propio en Nazca para cortatráfico, volanteo, anfitrionas, impulsadoras, animación y perifoneo.",
      "Desde Nazca cubrimos Marcona, Palpa y Puquio; el traslado va detallado en la cotización.",
      "Trabajamos para negocios de la zona y para agencias de Lima con campañas en el sur.",
    ],
    nombre: "Nazca",
    metaTitle: "Agencia BTL y de Marketing en Nazca | Suggestion",
    metaDescription:
      "Equipo propio de BTL en Nazca: cortatráfico, volanteo, anfitrionas, impulsadoras y perifoneo. También en Marcona, Palpa y Puquio. Cotiza por WhatsApp.",
    kicker: "BTL y marketing en Nazca",
    h1: "Agencia BTL y de marketing en Nazca, con equipo propio",
    hero: "Tenemos equipo propio en Nazca para cortatráfico, volanteo, anfitrionas, impulsadoras, animación y perifoneo, y cubrimos también Marcona, Palpa y Puquio. El personal ya está en la zona: no viaja desde Lima. Trabajamos para negocios de la zona y para agencias de Lima con plazas en el sur.",
    cta: "Cotiza tu activación",
    tema: "una activación BTL en Nazca",
    especificaciones: [
      "Qué necesitas (cortatráfico, volanteo, anfitrionas, impulsadoras o perifoneo)",
      "Ciudad y lugar (Nazca, Marcona, Palpa o Puquio)",
      "Fecha y horario",
      "Cuántas personas y cuántos días",
    ],
    btl: true,
    alrededores: ["Marcona", "Palpa", "Puquio"],
    proof:
      "En Nazca: siete días de cortatráfico para la tienda Entel de la calle Bolognesi (del 12 al 18 de noviembre de 2026) y tres días de exhibición de maquinaria para XCMG · Dercomaq (febrero de 2025), con publimanes, anfitriona y promotora. A esa exhibición llegaron empresarios del sector minero y salió una venta.",
    cobertura:
      "Nazca (Nasca, como la escribe la municipalidad) está a unas dos horas al sur de nuestra oficina en Ica, y ahí tenemos equipo propio de BTL: desde Nazca cubrimos Marcona, Palpa y Puquio. Las campañas digitales las operamos en remoto, y cada activación sale con su factura.",
    coberturaTitulo: "En Nazca, Marcona, Palpa y Puquio.",
    secciones: [
      {
        h2: "BTL en Nazca con equipo propio",
        parrafo:
          "Una activación en Nazca suele cargar con el viaje del personal desde Lima o Ica: pasajes, viáticos, horas de bus y gente que no conoce la ciudad. Nuestro equipo de BTL está en Nazca y se arma para tu fecha, con tu mecánica y tu material.",
        foto: {
          src: fotoPortafolio("cortatrafico-entel-nazca", 2),
          alt: "Equipo de Suggestion con un banner de Entel en un cruce de Nazca, frente a un auto detenido en rojo",
          cap: "Cortatráfico para la tienda Entel de la calle Bolognesi, del 12 al 18 de noviembre de 2026: el conductor que espera la luz verde tiene el mensaje delante.",
          w: FOTOS_PORTAFOLIO["cortatrafico-entel-nazca"]?.[1]?.[0],
          h: FOTOS_PORTAFOLIO["cortatrafico-entel-nazca"]?.[1]?.[1],
        },
        sub: [
          {
            h3: "Cortatráfico",
            texto: "Personal con tu mensaje en los cruces y semáforos de más tránsito, en las horas en que la ciudad se mueve.",
          },
          {
            h3: "Volanteo",
            texto: "Reparto en calles, mercados y puntos de paso, con zona y horario acordados antes de salir. Si no tienes los volantes, también los imprimimos; la impresión se cotiza aparte.",
          },
          {
            h3: "Anfitrionas e impulsadoras",
            texto: "Para ferias, inauguraciones, degustaciones y punto de venta: reciben al público, explican el producto y empujan la venta en el sitio.",
          },
          {
            h3: "Animación y perifoneo",
            texto: "Animador para tu evento o tu tienda, y perifoneo recorriendo la ciudad para anunciar una apertura, una oferta o una fecha.",
          },
        ],
        enlaces: [{ label: "La semana de cortatráfico, en el portafolio", href: "/portafolio#cortatrafico-entel-nazca" }],
      },
      {
        h2: "Qué acción te conviene en Nazca",
        parrafo:
          "Cada acción sirve para algo distinto, y conviene decidir antes de salir a la calle qué va a contar como resultado.",
        tabla: {
          cabeceras: ["Acción", "Cuándo conviene", "Qué se mide"],
          filas: [
            ["Volanteo", "Abrir un local, lanzar una oferta o llenar un evento", "Volantes repartidos y cupones o consultas que vuelven"],
            ["Cortatráfico", "Que la ciudad vea tu mensaje en pocos días", "Cruces y horas cubiertos, y consultas en esos días"],
            ["Anfitrionas e impulsadoras", "Ferias, inauguraciones y punto de venta", "Personas atendidas, datos captados y ventas del día"],
            ["Perifoneo", "Anunciar algo a toda la ciudad o a un barrio", "Recorrido y horas, y llamadas o visitas en esos días"],
          ],
          nota: "Si quieres saber cuánta gente llegó por la activación, ponle un código o un cupón propio: es la forma más simple de medirla.",
        },
      },
      {
        h2: "Para agencias de Lima que necesitan personal en Nazca",
        parrafo:
          "Si tu agencia tiene una campaña con plazas en el sur, no hace falta mandar gente desde Lima. Ponemos el personal en Nazca, Marcona, Palpa o Puquio con tu mecánica y tu material, coordinamos cada jornada y te enviamos las fotos de cada punto. Somos una empresa formal con RUC 20615266753: cada servicio sale con su factura.",
      },
      {
        h2: "Comercio, servicios y proveedores",
        parrafo:
          "No todo en Nazca es turismo. Hay comercio, transporte y empresas que proveen a la actividad minera de la zona. Ese negocio es B2B: se gana con credibilidad, presencia ordenada en buscadores y un seguimiento serio de cada cotización. Así se pensó la exhibición de maquinaria de XCMG en Nazca: tres días para contratistas y empresarios.",
        enlaces: [
          { label: "La exhibición de XCMG en Nazca, en el portafolio", href: "/portafolio#xcmg-linea-amarilla-nazca" },
          { label: "Cómo vender maquinaria pesada", href: "/blog/automotriz/como-vender-maquinaria-pesada" },
        ],
      },
      {
        h2: "Captar al turista antes de que llegue",
        parrafo:
          "Entre un hotel lleno y uno a media capacidad, la diferencia suele estar en cuándo y cómo capta a sus huéspedes. El viajero decide dónde dormir y qué tour tomar días o semanas antes de subir al bus. Si tu negocio solo existe para quien ya está caminando por la plaza, dependes del azar y de la comisión de las plataformas.",
        enlaces: [{ label: "Marketing turístico y para hoteles", href: "/marketing-turismo" }],
      },
      {
        h2: "Reserva directa: dejar de regalar comisión",
        parrafo:
          "Cada reserva que entra por una plataforma se lleva un porcentaje que sale de tu margen. Construir un canal propio —web que reserve, WhatsApp con respuesta rápida, base de clientes que vuelven— no elimina las plataformas, pero cambia la proporción. Esa comisión recuperada suele ser la diferencia entre el año bueno y el regular.",
      },
      {
        h2: "Turismo internacional: el idioma importa",
        parrafo:
          "Buena parte de quien visita Nazca no busca en español. Una web que solo existe en un idioma pierde a ese visitante antes de empezar. Trabajamos presencia y contenido pensando en quién busca y desde dónde.",
      },
      {
        h2: "Qué medimos",
        parrafo:
          "En una activación, lo que pactamos antes de salir a la calle: volantes repartidos, datos captados o ventas del día. En digital, reservas, consultas y ventas cerradas, con su costo. En turismo miramos además la estacionalidad: qué pasó en temporada alta y qué se logró sostener en la baja, que es donde se ve si la estrategia funciona.",
      },
    ],
    serviciosQueUsa: ["btl", "publicidad-movil", "eventos-corporativos", "publicidad-digital", "redes-sociales", "seo"],
    faq: [
      {
        q: "¿Tienen personal para BTL en Nazca?",
        a: "Sí: tenemos equipo propio en Nazca (Nasca) para cortatráfico, volanteo, anfitrionas, impulsadoras, animación y perifoneo. En Nazca, la activación no carga el viaje del personal desde Lima o Ica.",
      },
      {
        q: "¿Hacen cortatráfico y volanteo en Nazca?",
        a: "Sí. Acordamos contigo los cruces, las calles o los mercados, el horario y los días, y cotizamos según cuántas personas y cuántas horas necesitas. Si no tienes los volantes, también los imprimimos, y la impresión se cotiza aparte. Escríbenos por WhatsApp con la fecha y te pasamos la propuesta.",
      },
      {
        q: "¿Llegan a Marcona, Palpa y Puquio?",
        a: "Sí: desde Nazca cubrimos Marcona, Palpa y Puquio. El traslado del equipo a cada ciudad va detallado en la cotización.",
      },
      {
        q: "¿Trabajan con agencias de Lima que necesitan personal en Nazca?",
        a: "Sí. Si tu agencia tiene una campaña con plazas en el sur, ponemos el personal en Nazca y alrededores con tu mecánica y tu material, coordinamos la jornada y te enviamos fotos de cada punto. Facturamos como empresa formal.",
      },
      {
        q: "¿Cómo consigo más reservas directas y menos por plataformas?",
        a: "Con una web que permita reservar sin fricción, respuesta inmediata por WhatsApp y campañas dirigidas a quien está planificando el viaje. Las plataformas pueden quedarse; conviene que dejen de ser tu único canal.",
      },
      {
        q: "¿Sirve la publicidad para captar turistas extranjeros?",
        a: "Sí, y se puede segmentar por país de origen e idioma. Lo que no funciona es traducir la campaña palabra por palabra: lo que motiva a un viajero europeo no es lo mismo que mueve al turista nacional de fin de semana.",
      },
      {
        q: "¿Atienden Nazca desde Ica?",
        a: "La oficina está en Ica, a unas dos horas, y el equipo de BTL está en Nazca. Las campañas digitales se operan en remoto y las activaciones las hace el equipo de la zona.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "Depende del servicio. Una activación se cotiza según el personal, las horas, los días y el lugar: nos escribes por WhatsApp y te pasamos la propuesta. En publicidad digital hay dos costos distintos, lo que le pagas a la agencia y lo que va a la plataforma como pauta, y conviene no mezclarlos.",
      },
      {
        q: "¿Trabajan con negocios que no son de turismo?",
        a: "Sí. Tenemos siete sectores con estrategia propia: inmobiliario, automotriz, turismo, marcas y consumo, salud, agroexportación y pisco y vino. Y si tu rubro no está en la lista, la consultoría cero (30 minutos, gratis) sirve para ver si podemos ayudarte.",
      },
    ],
    cierre: { h2: "Activemos tu marca en Nazca", cta: "Cotiza tu activación" },
  },
  {
    slug: "arequipa",
    enCorto: [
      "Atendemos empresas de Arequipa desde Ica: campañas, reportes y reuniones por videollamada, y viajes cuando hay que grabar.",
      "Rubros que más pesan para una empresa de Arequipa: automotriz (19 marcas de vehículos atendidas), inmobiliario y salud.",
      "Anunciar en Arequipa suele costar más que en Ica; se compensa con mejor segmentación y sin desperdiciar los leads que ya entran.",
    ],
    nombre: "Arequipa",
    metaTitle: "Marketing para Empresas de Arequipa | Suggestion",
    metaDescription:
      "Agencia de marketing para empresas de Arequipa: automotriz, inmobiliario, salud y comercio. Campañas medidas en ventas. Agenda hoy.",
    h1: "Marketing para empresas de Arequipa",
    hero: "Arequipa es la plaza más competida del sur. Con más oferta, gana quien tiene un embudo que convierte mejor y lo mide hasta el cierre.",
    cta: "Agenda tu consultoría cero",
    proof:
      "Hemos atendido 19 marcas de vehículos y operamos planes de marketing para una red de concesionarios presente en Ica y Cusco.",
    cobertura:
      "Atendemos a las empresas de Arequipa en remoto desde Ica, que es como operan hoy la mayoría de cuentas: campañas, reportes y coordinación diaria por videollamada y WhatsApp. Cuando el proyecto pide presencia física —una grabación, un evento, una activación— se planifica y se viaja.",
    secciones: [
      {
        h2: "Competir en una plaza con mucha oferta",
        parrafo:
          "En una ciudad grande hay más competencia pagando por el mismo cliente, así que el costo por contacto sube. La ventaja está en perder menos oportunidades: responder rápido, calificar bien y dar seguimiento. La mayoría de negocios pierde más ventas por desorden interno que por falta de publicidad. En marketing digital, perder menos también es aparecer en Google cuando alguien busca tu servicio en Arequipa: con un buen SEO, parte de los contactos llega sin pagar un anuncio.",
        enlaces: [{ label: "Posicionamiento SEO para empresas", href: "/servicios/seo" }],
      },
      {
        h2: "Automotriz: del clic a la prueba de manejo",
        parrafo:
          "Es donde tenemos más kilómetros recorridos: 19 marcas de vehículos atendidas entre livianos, camiones y línea amarilla, incluida XCMG. Un lead de auto que no llega al piso no vale nada, así que las campañas se diseñan alrededor de la prueba de manejo y del argumento que mueve la decisión: financiamiento, cuota inicial o modelo del mes.",
        enlaces: [{ label: "Marketing automotriz", href: "/marketing-automotriz" }],
      },
      {
        h2: "Inmobiliario: citas calificadas",
        parrafo:
          "Un proyecto se vende en preventa, cuando la valorización todavía es un argumento. El trabajo es separar al comprador que busca vivienda del inversionista, hablarle distinto a cada uno y sostener el seguimiento hasta la visita a sala de ventas. En el caso de Ceinys que publicamos, del 26 de agosto al 29 de septiembre de 2026 se cerraron 18 lotes por leads que entraron durante el período de pauta, a S/230.51 de publicidad por lote (resultado medido al 29 de septiembre de 2026).",
        enlaces: [
          { label: "Marketing inmobiliario", href: "/marketing-inmobiliario" },
          { label: "Caso Ceinys · septiembre 2026", href: "/casos/ceinys-septiembre-2026" },
        ],
      },
      {
        h2: "Salud y servicios profesionales",
        parrafo:
          "Una clínica o un consultorio no necesita más seguidores: necesita agenda llena y pacientes que lleguen a la cita. Eso se logra con campañas segmentadas por especialidad y zona, recordatorios que reducen las ausencias y una reputación digital cuidada, que en salud pesa más que en cualquier otro rubro.",
        enlaces: [{ label: "Marketing para clínicas", href: "/marketing-salud" }],
      },
      {
        h2: "Por qué una agencia que no es de Arequipa",
        parrafo:
          "Sinceramente: si buscas alguien que toque tu puerta cada semana, contrata local. Si lo que buscas es un equipo que ordene tu embudo y te muestre números reales cada mes, la distancia dejó de importar hace rato. Ya operamos cuentas en otras ciudades —la red de concesionarios que atendemos trabaja en Ica y Cusco— y la mecánica es la misma.",
      },
    ],
    serviciosQueUsa: ["publicidad-digital", "crm-automatizacion", "desarrollo-web", "redes-sociales"],
    faq: [
      {
        q: "¿Pueden atender mi empresa en Arequipa desde Ica?",
        a: "Sí. La operación de campañas es digital y se lleva igual desde cualquier ciudad: reportes, reuniones por videollamada y comunicación diaria. Ya trabajamos cuentas en otras ciudades. Cuando hace falta presencia física para grabar o para un evento, se planifica el viaje.",
      },
      {
        q: "¿Es más caro anunciar en Arequipa que en Ica?",
        a: "Suele serlo, porque hay más anunciantes compitiendo por el mismo público y eso sube el costo por contacto. Se compensa con mejor segmentación y con no desperdiciar los leads que ya entran, que es donde casi todos pierden plata.",
      },
      {
        q: "¿Tienen experiencia en el rubro automotriz?",
        a: "Es uno de nuestros rubros fuertes: 19 marcas de vehículos atendidas, entre livianos, camiones y línea amarilla. También hacemos eventos de venta en concesionario; en dos eventos se vendieron 8 autos (3 el 22 de mayo y 5 el 25 de junio de 2026).",
      },
      {
        q: "¿Cómo sé que la inversión está funcionando?",
        a: "Porque ves la cadena completa: cuántos contactos entraron, cuántos llegaron a cita y cuántos compraron, con el costo de cada paso. Si un canal no rinde, se corta. No entregamos reportes de alcance y seguidores para justificar un honorario.",
      },
      {
        q: "¿Trabajan con exclusividad por rubro?",
        a: "En cuentas que compiten directamente en la misma ciudad y el mismo rubro sí lo conversamos antes de empezar, porque no tendría sentido optimizar dos campañas que pelean entre sí. Es una decisión que se toma al inicio, no sobre la marcha.",
      },
      {
        q: "¿Son una agencia de marketing digital en Arequipa?",
        a: "Somos una agencia con equipo en Ica que atiende a empresas de Arequipa a distancia: publicidad en Meta y Google, posicionamiento web, páginas web y redes, con reportes y reuniones por videollamada. Si buscas una agencia de publicidad en Arequipa para producir paneles o impresos allá, conviene un proveedor local: lo que hacemos para Arequipa es lo digital.",
      },
      {
        q: "¿Hacen posicionamiento web en Arequipa?",
        a: "Sí: posicionamiento web en Arequipa para que te encuentren quienes buscan tu servicio junto al nombre de la ciudad, más SEO técnico y la ficha de Google. Como agencia SEO trabajamos a distancia, igual que la pauta.",
      },
    ],
    cierre: { h2: "Hagamos crecer tu empresa en Arequipa", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "tacna",
    enCorto: [
      "El cliente que llega desde Chile se trabaja en una campaña aparte, con mensajes para quien compara en otra moneda.",
      "Frentes en Tacna: turismo médico, dental y estético, comercio fronterizo y automotriz, y agro de exportación.",
      "Atendemos en remoto desde Ica: campañas, seguimiento y reportes.",
    ],
    nombre: "Tacna",
    metaTitle: "Marketing para Empresas de Tacna | Suggestion",
    metaDescription:
      "Marketing para negocios de Tacna: turismo médico, comercio fronterizo, automotriz y agro. Campañas que traen clientes. Consultoría cero: 30 minutos, gratis.",
    h1: "Marketing para empresas de Tacna",
    hero: "En Tacna una parte del cliente llega desde el otro lado de la frontera. Eso cambia todo: las palabras del anuncio, la moneda de la comparación y el momento en que se toma la decisión.",
    cta: "Agenda tu consultoría cero",
    proof:
      "Desde 2019 hemos trabajado con más de 50 marcas, en siete sectores con estrategia propia para cada uno.",
    cobertura:
      "Tacna la trabajamos en remoto desde Ica. La operación diaria —campañas, seguimiento, reportes— es digital, y cuando el proyecto necesita presencia física se coordina con anticipación. Lo que aportamos es el método y los números.",
    secciones: [
      {
        h2: "El cliente chileno: un público que hay que trabajar aparte",
        parrafo:
          "El visitante que cruza la frontera compara precios en otra moneda, busca en otros términos y planifica el viaje con días de anticipación. Meterlo en la misma campaña que al cliente local es desperdiciar presupuesto: hay que segmentarlo por ubicación, hablarle del ahorro y de la garantía, y darle certezas de horario y atención antes de que se suba al auto.",
      },
      {
        h2: "Turismo médico, dental y estético",
        parrafo:
          "Es la actividad que más ha crecido con ese flujo y también la más competida. Aquí la decisión se toma por confianza: el paciente quiere saber quién lo va a atender, con qué respaldo y qué pasa si algo sale mal. Reputación digital, testimonios reales, precios claros y una respuesta inmediata a la consulta valen más que cualquier anuncio bonito.",
        enlaces: [{ label: "Marketing para clínicas", href: "/marketing-salud" }],
      },
      {
        h2: "Comercio fronterizo y automotriz",
        parrafo:
          "El comercio de Tacna vive de la comparación de precios, así que la oferta tiene que estar visible y ser inequívoca. En vehículos aportamos experiencia directa: hemos atendido 19 marcas de vehículos entre livianos, camiones y línea amarilla, y sabemos armar campañas que empujan a la prueba de manejo en lugar de acumular consultas que nunca llegan al piso.",
        enlaces: [{ label: "Marketing automotriz", href: "/marketing-automotriz" }],
      },
      {
        h2: "Agro: olivo, orégano y exportación",
        parrafo:
          "Para el productor que exporta, el marketing es institucional: una web que resista la revisión de un importador, catálogo y ficha de producto en orden, contenido que demuestre estándares y material para ferias. Es el trabajo que ofrecemos a agroexportadoras, uno de nuestros siete sectores.",
        enlaces: [{ label: "Marketing para agroexportadoras", href: "/marketing-agroexportacion" }],
      },
      {
        h2: "Qué medimos",
        parrafo:
          "Consultas, citas agendadas y ventas cerradas, separando el público local del que cruza la frontera. Esa separación es la que permite saber en qué mercado conviene poner el presupuesto.",
      },
    ],
    serviciosQueUsa: ["publicidad-digital", "redes-sociales", "desarrollo-web", "crm-automatizacion"],
    faq: [
      {
        q: "¿Pueden segmentar campañas para público de Chile?",
        a: "Sí, la segmentación por ubicación es estándar en las plataformas. Lo que más pesa es el mensaje: ese público compara en otra moneda y necesita certezas de horario, garantía y atención antes de decidir el viaje.",
      },
      {
        q: "¿Trabajan con clínicas y consultorios?",
        a: "Sí, salud es uno de nuestros siete sectores. El foco está en llenar la agenda con pacientes que efectivamente llegan a la cita y en cuidar la reputación digital, que en salud es lo que más pesa en la decisión.",
      },
      {
        q: "¿Atienden Tacna estando en Ica?",
        a: "Sí, en remoto. Las campañas, el seguimiento y los reportes funcionan igual a distancia. Somos claros: si tu prioridad es tener a la agencia en la misma calle, quizá te convenga una local; si tu prioridad son los resultados y la transparencia en los números, podemos trabajar juntos.",
      },
      {
        q: "¿Cuánto tiempo toma ver resultados?",
        a: "Los primeros contactos por publicidad pagada llegan en días; estabilizar el costo por contacto toma entre 4 y 8 semanas. Posicionarse en buscadores es cuestión de meses. No prometemos posiciones en Google ni ventas garantizadas: no depende solo de nosotros.",
      },
      {
        q: "¿Qué necesito tener antes de empezar?",
        a: "Como mínimo, capacidad de responder rápido las consultas que van a llegar y claridad sobre tu oferta y tus precios. Sin eso, la publicidad solo hace que más gente se entere de que no respondes. Si falta algo de eso, te lo decimos en la consultoría cero.",
      },
    ],
    cierre: { h2: "Hagamos crecer tu negocio en Tacna", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "ayacucho",
    enCorto: [
      "En Ayacucho, el trabajo es convertir la identidad de la ciudad en marca, para no competir solo por precio.",
      "Frentes en Ayacucho: turismo fuera de Semana Santa, artesanía, hotelería y restaurantes, y comercio local.",
      "Ya trabajamos con empresas de Ayacucho. Las campañas se operan desde Ica, y los impresos, gigantografías, merchandising y material POP se producen en Ica y viajan por agencia de carga.",
    ],
    nombre: "Ayacucho",
    metaTitle: "Agencia de Publicidad y Marketing Digital en Ayacucho",
    metaDescription:
      "Marketing digital y publicidad para empresas de Ayacucho: campañas medidas en ventas e imprenta con envío desde Ica. Consultoría cero: 30 minutos, gratis.",
    h1: "Agencia de publicidad y marketing digital en Ayacucho",
    hero: "Ayacucho tiene un activo que pocas ciudades pueden comprar: identidad. El problema es que la identidad no se vende sola, y muchos negocios de la zona compiten por precio cuando podrían competir por lo que son.",
    cta: "Agenda tu consultoría cero",
    proof:
      "En turismo generamos 75 reservas para un hotel en una sola campaña, dentro y fuera de temporada.",
    cobertura:
      "Ayacucho la atendemos desde Ica, y ya trabajamos con empresas de Ayacucho. Las campañas se operan a diario en remoto, con reuniones por videollamada y reportes mensuales. Los impresos y el material de punto de venta se producen en Ica y viajan por agencia de carga, con el flete aparte. Cuando un proyecto necesita producción audiovisual en el lugar, se planifica un viaje.",
    secciones: [
      {
        h2: "Turismo más allá de Semana Santa",
        parrafo:
          "El calendario turístico de Ayacucho tiene un pico enorme y once meses de trabajo por hacer. Depender de una sola fecha es un riesgo: si ese año llueve, hay un problema logístico o cambia el feriado, el año completo se resiente. La salida es construir demanda para el resto del año con motivos distintos —cultura, gastronomía, naturaleza, viaje corto— dirigidos a públicos distintos.",
        enlaces: [{ label: "Marketing turístico y para hoteles", href: "/marketing-turismo" }],
      },
      {
        h2: "Artesanía: de recuerdo a marca",
        parrafo:
          "El retablo, el textil y la cerámica de la zona se venden muchas veces al precio del souvenir cuando tienen valor de pieza. La diferencia la hace la marca: buena fotografía, una historia que se pueda contar, presencia digital y un canal de venta que llegue más allá del visitante que pasó por la tienda. Es el mismo trabajo que hacemos en marcas y consumo, uno de nuestros sectores.",
        enlaces: [{ label: "Marketing para marcas de consumo", href: "/marketing-marcas-consumo" }],
      },
      {
        h2: "Hotelería y restaurantes",
        parrafo:
          "El reto es el de cualquier destino con temporada: llenar cuando no es temporada y depender menos de la comisión de las plataformas. Con Hoteles Señor de Luren fueron 75 reservas en una sola campaña, cubriendo alta y baja temporada. El camino es una oferta distinta por momento del año y un canal propio de reserva.",
      },
      {
        h2: "Imprenta, gigantografías y merchandising con envío a Ayacucho",
        parrafo:
          "Muchas empresas de Ayacucho mandan a imprimir a Lima o a Ica. Producimos en Ica y despachamos por agencia de carga, con el flete cotizado aparte y la fecha de entrega acordada al cotizar. No instalamos allá: el pedido llega listo para usar o colocar.",
        enlaces: [
          { label: "Imprenta en Ayacucho", href: "/imprenta-en-ayacucho" },
          { label: "Gigantografías en Ayacucho", href: "/gigantografias-en-ayacucho" },
          { label: "Merchandising en Ayacucho", href: "/merchandising-en-ayacucho" },
          { label: "Material POP en Ayacucho", href: "/material-pop-en-ayacucho" },
        ],
      },
      {
        h2: "Comercio y servicios locales",
        parrafo:
          "Para el negocio que vende en la ciudad, lo que más rinde suele ser lo más básico y lo que casi nadie tiene ordenado: aparecer bien en Google cuando alguien busca lo que vendes, tener la información de contacto y horarios correcta, y responder rápido. Antes de invertir en campañas grandes, conviene cerrar esas fugas.",
      },
      {
        h2: "Qué medimos",
        parrafo:
          "Reservas, pedidos o clientes según tu rubro, y el costo de conseguir cada uno. En turismo además comparamos temporada alta contra baja: si la baja mejora, la estrategia está funcionando.",
      },
    ],
    serviciosQueUsa: ["publicidad-digital", "redes-sociales", "branding", "produccion-audiovisual"],
    faq: [
      {
        q: "¿Cómo atraigo turistas fuera de Semana Santa?",
        a: "Dándoles otro motivo para viajar. La campaña de temporada alta apunta a quien ya decidió ir; el resto del año hay que crear la razón —una experiencia, un paquete corto, una fecha propia— y dirigirla a un público más cercano que viaja en fin de semana.",
      },
      {
        q: "¿Trabajan con artesanos y productores pequeños?",
        a: "Sí, siempre que haya capacidad de producir y despachar lo que se venda. En estos casos solemos empezar por marca y fotografía antes que por publicidad: sin buen material, la pauta solo acelera un mensaje débil.",
      },
      {
        q: "¿Atienden Ayacucho desde Ica?",
        a: "Sí, y ya trabajamos con empresas de Ayacucho. La operación diaria de campañas es digital y funciona igual a distancia. Los impresos, gigantografías y merchandising se producen en Ica y se envían por agencia de carga. Para producción audiovisual en el lugar coordinamos un viaje específico.",
      },
      {
        q: "¿Vale la pena invertir en Google si mi negocio es local?",
        a: "Casi siempre sí, porque quien busca en Google ya tiene intención de comprar. Y lo primero suele ser gratis: tener la ficha de Google del negocio bien puesta, con horarios, fotos y reseñas. Eso mueve más de lo que la mayoría cree.",
      },
      {
        q: "¿Cuál es la inversión mínima?",
        a: "Depende del rubro y del margen. Lo que sí decimos siempre: es preferible sostener un presupuesto modesto durante tres meses que hacer un mes fuerte y cortar. Las campañas necesitan datos para optimizarse, y eso toma tiempo.",
      },
    ],
    cierre: { h2: "Hagamos crecer tu negocio en Ayacucho", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "huaraz",
    enCorto: [
      "El viajero de montaña decide semanas antes de llegar: las campañas apuntan a quien planifica el viaje, también desde otro país.",
      "Trabajamos la reserva directa para depender menos de las plataformas: web con reserva y respuesta rápida por WhatsApp.",
      "La temporada se puede alargar por sus bordes con público nacional de escapada corta.",
    ],
    nombre: "Huaraz",
    metaTitle: "Agencia de Marketing en Huaraz | Suggestion",
    metaDescription:
      "Marketing para negocios de Huaraz: hoteles, agencias de trekking, restaurantes y proveedores. Más reservas directas y menos comisión. Agenda hoy.",
    h1: "Agencia de marketing en Huaraz",
    hero: "Huaraz vive del viajero que planifica con semanas de anticipación y compara desde otro país. Si tu negocio solo aparece cuando el viajero ya está en el jirón, llegaste tarde a la decisión.",
    cta: "Agenda tu consultoría cero",
    proof:
      "En turismo trabajamos con números concretos: 75 reservas para un hotel en una sola campaña.",
    cobertura:
      "Huaraz la atendemos en remoto desde nuestra oficina en Ica. Campañas, seguimiento y reportes funcionan a distancia sin diferencia; para producción en el lugar se planifica un viaje específico según el proyecto.",
    secciones: [
      {
        h2: "El viajero de montaña decide antes de llegar",
        parrafo:
          "Quien viene a hacer trekking reserva alojamiento, tour y a veces guía con semanas de anticipación, y lo hace comparando en internet desde su ciudad o su país. Eso significa que la competencia por ese cliente no se juega en Huaraz: se juega en el buscador y en las plataformas, mucho antes de que el bus salga.",
        enlaces: [{ label: "Marketing turístico y para hoteles", href: "/marketing-turismo" }],
      },
      {
        h2: "Reserva directa: recuperar el margen",
        parrafo:
          "Las plataformas traen volumen, pero se llevan una comisión que sale directo de tu utilidad. Construir un canal propio —web que reserve, WhatsApp que responda al instante, base de clientes que vuelven o recomiendan— no reemplaza a las plataformas, cambia la proporción. Con Hoteles Señor de Luren, una sola campaña generó 75 reservas.",
      },
      {
        h2: "Estacionalidad: el problema real del negocio",
        parrafo:
          "La temporada de montaña concentra la demanda en pocos meses y deja el resto del año en veremos. Lo que sí se puede trabajar es alargar los bordes de la temporada y captar público nacional de fin de semana con propuestas distintas. No es magia: es tener una oferta pensada para cada momento en lugar de repetir la misma todo el año.",
      },
      {
        h2: "Agencias, restaurantes y proveedores",
        parrafo:
          "Una agencia de tours vive de la confianza —seguridad, guías, equipamiento— y eso se comunica con fotos y videos propios. Los restaurantes se juegan la mesa en las reseñas y en aparecer bien en el mapa. Y las empresas que proveen a la actividad minera de la región juegan otro partido, el B2B, donde valen la credibilidad y el orden en el seguimiento de cotizaciones.",
      },
      {
        h2: "Qué medimos",
        parrafo:
          "Reservas y consultas con su costo, separando temporada alta de baja y público nacional de extranjero. Sin ese desglose es imposible saber qué canal conviene sostener el año siguiente.",
      },
    ],
    serviciosQueUsa: ["publicidad-digital", "desarrollo-web", "seo", "redes-sociales"],
    faq: [
      {
        q: "¿Cómo consigo reservas directas y dependo menos de las plataformas?",
        a: "Con una web donde se pueda reservar sin fricción, respuesta rápida por WhatsApp y campañas dirigidas a quien está planificando el viaje. El objetivo es que las plataformas dejen de ser el único canal y recuperar parte de esa comisión.",
      },
      {
        q: "¿Se puede hacer algo con la temporada baja?",
        a: "Se pueden alargar los bordes de la temporada y atraer público nacional de escapada corta, con una propuesta distinta a la del trekking de altura. Lo que no es realista es prometer que la baja rendirá como la alta: eso no lo hace ninguna campaña.",
      },
      {
        q: "¿Trabajan con turistas extranjeros?",
        a: "Sí, se segmenta por país de origen e idioma. Lo importante es que el mensaje y la web hablen el idioma de ese viajero; traducir literalmente una campaña pensada para el público nacional no funciona.",
      },
      {
        q: "¿Atienden Huaraz desde Ica?",
        a: "Sí, en remoto. Es la forma en que se opera hoy la mayoría de cuentas digitales, incluso en la misma ciudad. Si el proyecto requiere grabar en el lugar, se planifica y se viaja.",
      },
      {
        q: "¿Qué pasa si ya tengo agencia y no veo resultados?",
        a: "Puedes pedir la auditoría gratis en 48 horas: revisamos lo público —tu web, tus redes y tus anuncios visibles— y te entregamos tres mejoras en un máximo de 48 horas hábiles. Puedes aplicarlas con nosotros o por tu cuenta.",
      },
    ],
    cierre: { h2: "Hagamos crecer tu negocio en Huaraz", cta: "Agenda tu consultoría cero" },
  },
  {
    slug: "palpa",
    enCorto: [
      "Estamos a poco más de una hora, camino a Nazca: grabamos, fotografiamos y nos reunimos en Palpa cuando hace falta.",
      "Tres frentes: la marca de la naranja de Palpa, el turismo de los geoglifos y la venta del agro al comprador mayorista.",
      "En un mercado chico conviene un presupuesto modesto sostenido tres meses, antes que un mes fuerte y cortar.",
    ],
    nombre: "Palpa",
    metaTitle: "Agencia de Marketing en Palpa | Suggestion",
    metaDescription:
      "Marketing para negocios de Palpa: agro y cítricos, turismo de geoglifos y comercio local. Campañas operadas desde Ica. Consultoría cero: 30 minutos, gratis.",
    h1: "Agencia de marketing en Palpa",
    hero: "Palpa es un mercado pequeño con dos activos que pocos tienen: una fruta con nombre propio y unos geoglifos más antiguos que los de Nazca. Ninguno de los dos está bien contado, y ahí es donde hay negocio.",
    cta: "Agenda tu consultoría cero",
    proof:
      "En Ica desde 2019: más de 50 marcas han trabajado con nosotros, en siete sectores con estrategia propia.",
    cobertura:
      "Palpa está a poco más de una hora de nuestra oficina en Ica, camino a Nazca, así que es mercado de casa: podemos estar presencialmente para grabar, fotografiar producto o sentarnos con el equipo, y llevar las campañas del día a día en remoto.",
    secciones: [
      {
        h2: "Un mercado pequeño se trabaja distinto",
        parrafo:
          "Con pocos habitantes, el error clásico es copiar la receta de una ciudad grande: mucha pauta apuntando a un público que no existe en ese volumen. En Palpa la ecuación es otra. La recomendación pesa más que el anuncio, el mismo cliente vuelve varias veces al año y buena parte de la venta importante no está en el distrito, sino fuera: el comprador de Lima, el turista que baja por la Panamericana, el acopiador que compra la cosecha. Por eso rinde más hacerse visible afuera.",
        enlaces: [{ label: "BTL en Palpa con nuestro equipo de Nazca", href: "/agencia-de-marketing-en-nazca" }],
      },
      {
        h2: "La naranja de Palpa: un nombre que nadie ha convertido en marca",
        parrafo:
          "Palpa es conocida por sus cítricos y tiene hasta su propia fiesta de la naranja. Eso es un activo de marca que en otros países valdría mucho dinero y que aquí se vende, casi siempre, como fruta a granel sin nombre. La oportunidad para un productor o una asociación es la de siempre en agro: dejar de competir por kilo y empezar a competir por procedencia. Eso se construye con marca, empaque, fotografía cuidada y una presencia digital que un comprador serio pueda revisar antes de llamar.",
      },
      {
        h2: "Turismo: los geoglifos que casi nadie visita",
        parrafo:
          "Los geoglifos de Palpa son anteriores a las líneas de Nazca y están a un lado de la ruta que miles de viajeros recorren cada año camino al sur. La mayoría pasa de largo, no porque no le interese, sino porque no se entera. Para un hospedaje, un restaurante o una agencia de la zona, el trabajo es aparecer en la planificación del viaje, que ocurre semanas antes y en internet, con una propuesta concreta de por qué vale la pena parar.",
        enlaces: [{ label: "Marketing turístico y para hoteles", href: "/marketing-turismo" }],
      },
      {
        h2: "Agro: vender al comprador mayorista",
        parrafo:
          "Para el productor de cítricos, uva o pecana, el marketing útil es que, cuando un acopiador, un exportador o un comprador mayorista te busque, encuentre una empresa que da confianza. Eso significa una web sencilla pero seria, fichas de producto con datos reales de calibre y campaña, fotografías que muestren el estado del cultivo y una forma ordenada de responder cada consulta. Es el trabajo que ofrecemos en agroexportación, uno de nuestros siete sectores.",
        enlaces: [{ label: "Marketing para agroexportadoras", href: "/marketing-agroexportacion" }],
      },
      {
        h2: "Comercio local: primero lo básico, que suele estar suelto",
        parrafo:
          "Antes de pensar en campañas, para un negocio que vende en el distrito lo que más rinde es lo más simple y lo que casi nadie tiene en orden: aparecer en Google Maps con horarios correctos y fotos actuales, responder rápido el WhatsApp y tener reseñas reales. Suena elemental y es exactamente donde se pierden clientes todas las semanas.",
      },
      {
        h2: "Qué medimos",
        parrafo:
          "Consultas, pedidos o reservas según tu rubro, y cuánto costó conseguir cada uno. En un mercado chico los números son pequeños y por eso mismo se pueden seguir uno a uno: sabes de dónde vino cada cliente. Esa trazabilidad es una ventaja.",
      },
    ],
    serviciosQueUsa: ["branding", "desarrollo-web", "redes-sociales", "produccion-audiovisual"],
    faq: [
      {
        q: "¿Tiene sentido invertir en marketing en un distrito pequeño como Palpa?",
        a: "Tiene sentido si tu cliente no está solo en Palpa. Para agro, turismo o cualquier negocio que venda fuera, sí: ahí compites con empresas de otras regiones y la presencia digital decide. Si vendes únicamente al vecindario, lo primero es la ficha de Google y la atención rápida, y eso cuesta más orden que dinero.",
      },
      {
        q: "¿Cuánto debería invertir al mes?",
        a: "En mercados chicos suele bastar un presupuesto modesto bien dirigido, y es preferible sostenerlo tres meses que hacer un mes fuerte y cortar. La cifra sale de tu margen por venta y de cuánto puedes atender. Si en la consultoría cero vemos que aún no es momento de invertir, te lo decimos.",
      },
      {
        q: "¿Pueden ir presencialmente a Palpa?",
        a: "Sí. Estamos a poco más de una hora desde Ica, camino a Nazca, así que grabaciones, fotografía de producto y reuniones presenciales no son problema. Las campañas se operan en remoto, igual que con clientes de la misma ciudad.",
      },
      {
        q: "¿Trabajan con asociaciones de productores?",
        a: "Sí, y suele ser el formato más rentable en agro: varios productores comparten el costo de marca, material y presencia digital, y cada uno mantiene su venta. Lo importante es definir desde el inicio quién decide y quién responde las consultas que lleguen.",
      },
      {
        q: "¿Cómo atraigo turistas si Nazca se lleva la atención?",
        a: "No compitiendo de frente, sino apareciendo antes: el viajero planifica con semanas de anticipación y busca qué ver en el camino. Una propuesta clara —qué se visita, cuánto dura, por qué vale la pena— colocada donde busca esa persona, convierte mejor que intentar disputarle el nombre a Nazca.",
      },
    ],
    cierre: { h2: "Hagamos crecer tu negocio en Palpa", cta: "Agenda tu consultoría cero" },
  },
];

export const getCiudad = (slug: string): Ciudad | undefined =>
  CIUDADES.find((c) => c.slug === slug);

export const allCiudadSlugs = (): string[] => CIUDADES.map((c) => c.slug);

/** URL canónica de la página de cobertura de una ciudad. */
export const ciudadHref = (slug: string): string => `/agencia-de-marketing-en-${slug}`;
