// Public catalog. Test URLs are deliberately absent: they live only in store_tests.url
// and are returned by store_redeem_credit after a credit is spent.

export type TestIcon = 'levels' | 'disc' | 'voice' | 'hospitality' | 'houses' | 'enneagram' | 'couple' | 'tree' | 'money' | 'shield' | 'family' | 'heart' | 'spark'

export interface CatalogTest {
  id: string
  name: string
  kicker: string
  description: string
  duration: string
  questions: number
  modules: string[]
  icon: TestIcon
  /** Credits a run costs. Must match store_tests.credit_cost, which is what the
   *  server actually charges; this copy only drives what the page says. */
  credits: number
  /** How many people one run covers. */
  people: number
  /** Contextual pack to put first when this test is opened without enough
   *  credits. Only ids from CONTEXTUAL_PACKS do anything here; the general
   *  packs are always offered. */
  suggestedPack?: 'pareja'
  /** Qué mide, para quién es y qué se lleva: las tres columnas del comparador. */
  measures: string
  idealFor: string
  deliver: string
  /** Perfiles a los que el selector de la home le recomienda este test. */
  audience: Audience[]
  /** Día en que sale a la venta (AAAA-MM-DD, hora de Colombia). Antes de esa
   *  fecha la ficha muestra «Próximamente» y no deja comprar; el día llega y
   *  la tienda lo lanza sola, sin publicar nada. Sin fecha: ya está a la venta. */
  lanzamiento?: string
  /** Video vertical que explica el test (en public/videos). La ficha lo muestra antes de comprar. */
  video?: { src: string; poster: string; titulo: string; texto: string }
  /** Es un taller guiado y no un test: «questions» cuenta sus momentos. */
  taller?: boolean
  /** Un solo pago cubre a todo el grupo que se sienta a la mesa. */
  grupo?: boolean  /** Es un juego en vivo para grupos (zona de recursos): no es un test y no
   *  cuenta entre los tests. Se dirige desde una pantalla y se juega con celulares. */
  juego?: Juego
}

export interface Juego {
  /** Nombre corto, para botones y títulos. */
  corto: string
  /** Desde cuántas personas vale la pena. */
  desde: number
  /** Cuánto dura una partida normal. */
  partida: string
  /** La promesa en una frase. */
  promesa: string
  /** Para qué momentos sirve. */
  sirve: string[]
  /** Cómo se juega, paso a paso. */
  pasos: { t: string; d: string }[]
  /** Lo que trae la demostración gratis. */
  demo: string
}

export type Audience = 'colaborador' | 'lider' | 'gerente'

export const AUDIENCES: { id: Audience; label: string; blurb: string }[] = [
  { id: 'colaborador', label: 'Colaborador', blurb: 'Trabajas de cara al huésped y quieres crecer.' },
  { id: 'lider', label: 'Líder de equipo', blurb: 'Diriges personas y quieres liderar mejor.' },
  { id: 'gerente', label: 'Dueño o gerente', blurb: 'Necesitas conocer y elegir a tu equipo.' },
]

export const CATALOG: CatalogTest[] = [
  {
    id: 'stop-en-vivo',
    name: 'Stop en vivo: el rompehielo que despierta cualquier reunión',
    kicker: 'Juego para equipos',
    description:
      'El Stop de toda la vida, ahora en pantalla grande. Tú proyectas, cada persona escribe desde su celular y el sistema saca la letra, corre el reloj y califica solo. En cinco minutos el salón está riéndose y atento.',
    duration: '10–20 min · en vivo',
    questions: 5,
    modules: ['Letra al azar', 'Reloj en pantalla', 'Califica solo', 'Cantar STOP', 'Pistas', 'Desempate', 'Podio final'],
    icon: 'spark',
    measures: 'No mide nada: es un juego. Rompe el hielo, sube la energía y pone a todos a participar desde el primer minuto.',
    idealFor: 'Equipos de trabajo, capacitaciones, clases, reuniones de inicio de semana y convenciones. Desde 3 personas y sin tope fijo de jugadores: cada uno entra con su celular.',
    deliver: 'El juego completo durante 3 días: abre las salas que necesites, con las rondas, casillas y dificultad que elijas. Incluye el manual de 5 pasos para dirigirlo.',
    audience: [],
    credits: 1,
    people: 1,
    lanzamiento: '2027-01-02',
    taller: true,
    grupo: true,
    juego: {
      corto: 'Stop en vivo',
      desde: 3,
      partida: '10 a 20 minutos',
      promesa: 'Cinco minutos y todo el salón está jugando.',
      sirve: ['Abrir una reunión con buena energía', 'Despertar al grupo después del almuerzo', 'Arrancar una capacitación o un taller', 'Integrar a personas que no se conocen', 'Cerrar una convención con risas'],
      pasos: [
        { t: 'Proyecta el juego', d: 'Ábrelo en el computador y compártelo en el televisor, el videobeam o la videollamada.' },
        { t: 'Arma la partida', d: 'Elige las casillas, la dificultad, los segundos y cuántas rondas. Toma un minuto.' },
        { t: 'Todos escanean', d: 'En pantalla sale un código QR. Cada persona entra con su celular y escribe su nombre. Nadie instala nada.' },
        { t: 'Sale la letra y corre el reloj', d: 'Cada quien llena sus casillas. El primero que termina canta STOP y se acaba el tiempo para todos.' },
        { t: 'El sistema califica', d: 'Muestra qué vale, qué se repitió y el puntaje de cada uno. Tú puedes corregir con un toque. Al final, podio.' },
      ],
      demo: 'Una ronda con hasta 3 personas',
    },
  },
  {
    id: 'bingo-en-vivo',
    name: 'Bingo en vivo: el clásico que pone a todo el salón de pie',
    kicker: 'Juego para equipos',
    description:
      'Cada persona recibe su cartón en el celular, la pantalla grande canta las balotas y el sistema comprueba solo quién ganó. Sin imprimir cartones, sin fichas y sin discutir si el bingo vale.',
    duration: '10–20 min · en vivo',
    questions: 5,
    modules: ['Cartón en el celular', 'Balota gigante', 'Tablero de 75', 'Tres formas de ganar', 'Canto con voz', 'Comprueba solo', 'Varios ganadores'],
    icon: 'spark',
    measures: 'No mide nada: es un juego. Sube la energía del salón y pone a todos pendientes de la misma pantalla.',
    idealFor: 'Cualquier grupo, desde 5 personas hasta un auditorio: celebraciones de empresa, cierres de mes, convenciones, integraciones y rifas de premios entre el equipo.',
    deliver: 'El juego completo durante 3 días: las partidas que quieras, con las tres formas de ganar y canto manual o automático. Incluye el manual de 5 pasos para dirigirlo.',
    audience: [],
    credits: 1,
    people: 1,
    lanzamiento: '2027-01-02',
    taller: true,
    grupo: true,
    juego: {
      corto: 'Bingo en vivo',
      desde: 5,
      partida: '10 a 20 minutos',
      promesa: 'Una balota gigante en pantalla y todo el salón esperando su número.',
      sirve: ['Celebraciones y fechas especiales', 'Entregar premios o reconocimientos', 'Cerrar una convención o un mes', 'Integrar a un grupo grande sin esfuerzo', 'Una pausa que todos entienden sin explicar'],
      pasos: [
        { t: 'Proyecta el juego', d: 'Ábrelo en el computador y compártelo en la pantalla grande del salón.' },
        { t: 'Elige cómo se gana', d: 'Una línea, cuatro esquinas o cartón lleno. Y si cantas tú o el sistema canta solo.' },
        { t: 'Todos escanean', d: 'Cada persona entra con el QR y recibe su cartón en el celular. Nadie imprime nada.' },
        { t: 'Salen las balotas', d: 'La pantalla muestra la balota en grande y la dice en voz alta. Cada quien marca en su cartón.' },
        { t: 'Alguien toca ¡BINGO!', d: 'El sistema revisa el cartón. Si vale, lo anuncia en pantalla; si no, le dice cuánto le falta.' },
      ],
      demo: 'Hasta 5 personas y 40 balotas',
    },
  },
  {
    id: 'sancocho-en-vivo',
    name: 'Sancocho: el reto de letras revueltas por equipos',
    kicker: 'Juego para equipos',
    description:
      'Dos equipos, una olla de letras revueltas y pocos segundos para ordenarlas. Se juega desde el celular y la pantalla lleva el marcador. Sirve igual para 10 personas que para un auditorio, porque responden por equipo.',
    duration: '15–25 min · en vivo',
    questions: 5,
    modules: ['Dos equipos', 'Temas con sabor de acá', 'Tres niveles', 'Pistas', 'Calentamiento', 'Desempate', 'Marcador en pantalla'],
    icon: 'spark',
    measures: 'No mide nada: es un juego. Pone a cada equipo a ponerse de acuerdo rápido, a escucharse y a celebrar juntos.',
    idealFor: 'Grupos de 10 personas en adelante: áreas completas, encuentros de empresa, capacitaciones y convenciones. Como se juega por equipos, no importa cuántos sean.',
    deliver: 'El juego completo durante 3 días: todos los temas, las tres duraciones y las salas que necesites. Incluye el manual de 5 pasos para dirigirlo.',
    audience: [],
    credits: 1,
    people: 1,
    lanzamiento: '2027-01-02',
    taller: true,
    grupo: true,
    juego: {
      corto: 'Sancocho',
      desde: 10,
      partida: '15 a 25 minutos',
      promesa: 'Dos equipos, una olla de letras y todo el salón gritando la respuesta.',
      sirve: ['Trabajo en equipo sin discurso', 'Integrar dos áreas que casi no se hablan', 'Pausa activa en una jornada larga', 'Actividad central de un encuentro', 'Competencia sana entre sedes o turnos'],
      pasos: [
        { t: 'Proyecta el juego', d: 'Ábrelo en el computador y compártelo en la pantalla grande del salón.' },
        { t: 'Arma los dos equipos', d: 'Ponles nombre, elige los temas (frutas, animales, ciudades, comida…) y los segundos por palabra.' },
        { t: 'Todos escanean y escogen equipo', d: 'Entran con el QR desde su celular. Nadie instala nada ni se registra.' },
        { t: 'Salen las letras revueltas', d: 'El equipo se pone de acuerdo y envía una sola respuesta. Acertar suma; fallar resta.' },
        { t: 'La pantalla lleva el marcador', d: 'Palabras cortas valen 1, medianas 3 y largas 5. Si empatan, hay una palabra de desempate.' },
      ],
      demo: 'Un tema con hasta 4 personas',
    },
  },
  {
    id: 'oratoria',
    name: 'Tu nivel de oratoria: el arte de hablar en público',
    kicker: 'Test insignia',
    description:
      'El test insignia de Michael Colmenares, con más de 10 años hablando en público: 40 afirmaciones y 16 situaciones reales de escenario miden tus ocho habilidades de orador, y preguntas abiertas descubren tu estilo único. Recibes tu escenario interactivo, tu ADN de comunicación, tus oradores espejo entre 16 grandes de la historia, un análisis con IA de tus respuestas, tus rutas de crecimiento y un plan de 21 días.',
    duration: '25–35 min',
    questions: 73,
    modules: ['Seguridad escénica', 'Presencia y voz', 'Claridad y estructura', 'Storytelling', 'Persuasión', 'Conexión con la audiencia', 'Credibilidad', 'Preparación y palabra'],
    icon: 'voice',
    measures: 'Tus ocho habilidades de orador, sobre la base clásica de la retórica (ethos, pathos y logos) y lo que enseñan los grandes libros de oratoria, storytelling y predicación.',
    idealFor: 'Líderes, vendedores, docentes, pastores y predicadores, conferencistas y cualquiera que quiera hablar en público con seguridad e impacto.',
    deliver: 'Tu escenario interactivo con ocho reflectores, tu índice y nivel de orador, tu triángulo de Aristóteles y los cinco cánones, tu estilo de orador, un simulador, el constructor de tu próxima charla, plan de 21 días, informe en PDF e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 3,
    people: 1,
    lanzamiento: '2026-12-11',
  },
  {
    id: 'vendedor-alto-nivel',
    name: 'Tu nivel comercial: vendedor de alto nivel',
    kicker: 'Test especializado',
    description:
      'Test especializado para comerciales y equipos de ventas: 35 afirmaciones y 15 situaciones reales de venta miden cómo negocias, escuchas, manejas el «no» y cierras. Recibes un informe profesional con tu índice comercial, tu perfil de vendedor y un plan de entrenamiento de 21 días.',
    duration: '20–25 min',
    questions: 50,
    modules: ['Dominio de sí', 'Resiliencia ante el no', 'Escucha táctica', 'Descubrir intereses', 'Objeciones', 'Cierre colaborativo', 'Poder sereno'],
    icon: 'spark',
    measures: 'Tus siete competencias comerciales, inspiradas en los grandes libros de negociación y de inteligencia emocional en la empresa.',
    idealFor: 'Vendedores, asesores y líderes comerciales que quieren vender a alto nivel, y empresas que quieren entrenar a su equipo de ventas.',
    deliver: 'Un informe especializado en PDF: índice comercial, tu perfil de vendedor, lectura de cada competencia con técnicas y frases listas para usar, análisis de tus situaciones, plan de 21 días, guía para tu líder comercial e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 3,
    people: 1,
    lanzamiento: '2026-12-09',
  },
  {
    id: 'caracter-berger',
    name: 'Tu carácter: ocho formas de ser',
    kicker: 'Test especializado',
    description:
      'Treinta situaciones de todos los días revelan tus tres factores de base y tu tipo de carácter entre ocho. Con un informe extenso, a nivel de especialista, para guardar en PDF.',
    duration: '8–10 min',
    questions: 30,
    modules: ['Emotividad', 'Actividad', 'Resonancia', 'Tipo de carácter', 'Plan de 21 días'],
    icon: 'spark',
    measures: 'Tu emotividad, tu actividad y tu resonancia, y tu tipo de carácter según la caracterología de Heymans y Le Senne.',
    idealFor: 'Quien quiere conocerse a fondo y entender por qué reacciona, decide y se vincula como lo hace.',
    deliver: 'Un informe completo en PDF: tus tres factores leídos por intensidad, tu tipo en pareja, familia, trabajo y estudio, tus respuestas comentadas, recomendaciones, plan de 21 días, bibliografía e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 3,
    people: 1,
    lanzamiento: '2026-12-03',
  },
  {
    id: 'asertividad',
    name: '¿Qué tan asertivo eres?',
    kicker: 'Test especializado',
    description:
      'Test especializado: 30 situaciones de la vida real revelan cómo respondes cuando debes decir que no, pedir, reclamar o defender tu opinión. Recibes un informe profesional con tu índice de asertividad, tus cinco estilos y un plan de 21 días.',
    duration: '20–25 min',
    questions: 30,
    modules: ['Decir «no»', 'Pedir lo que necesitas', 'Expresar molestia', 'Dar y recibir críticas', 'Límites', 'Defender tu punto de vista'],
    icon: 'voice',
    measures: 'Tu asertividad en cinco estilos de respuesta (asertivo, complaciente, pasivo, pasivo agresivo y agresivo), en seis contextos y seis habilidades.',
    idealFor: 'Quien dice que sí cuando quiere decir no, se calla lo que le molesta o se le va la mano al reclamar.',
    deliver: 'Un informe especializado en PDF: índice de asertividad, lectura de tu estilo, análisis por contextos y habilidades, cada respuesta no asertiva con una frase modelo, técnicas, un plan de 21 días, libros e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 3,
    people: 1,
    lanzamiento: '2026-12-03',
  },
  {
    id: 'tiempo-procrastinacion',
    name: 'Tu tiempo y tu procrastinación',
    kicker: 'Test especializado',
    description:
      'Un test especializado con informe profesional: cómo planificas, priorizas y ejecutas, qué te lleva a postergar y un plan de acción de 21 días para recuperar el control de tu tiempo.',
    duration: '15–25 min',
    questions: 45,
    modules: ['Planificación', 'Priorización', 'Equilibrio', 'Ejecución', 'Organización', 'Procrastinación'],
    icon: 'levels',
    measures: 'Tu organización del tiempo en cinco áreas, tu tendencia a procrastinar y los motores que la impulsan.',
    idealFor: 'Quien sabe lo que tiene que hacer pero lo deja para después, o siente que el tiempo le maneja.',
    deliver: 'Un informe profesional en PDF con portada, tus dos índices, tu perfil en una matriz de cuatro perfiles, la lectura de cada área, tu motor de procrastinación, tus reflexiones, un plan de 21 días, libros e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 3,
    people: 1,
    lanzamiento: '2026-12-03',
  },
  {
    id: 'apego',
    name: 'Tu estilo de apego',
    kicker: 'Pareja y relaciones',
    description:
      'Descubre cómo te vinculas cuando alguien te importa: qué tanto te inquieta la distancia, qué tanto te incomoda la cercanía y cuál es tu estilo de apego. Para adultos, con pareja o sin ella.',
    duration: '11–13 min',
    questions: 46,
    modules: ['Calma', 'Valor propio', 'Reparación', 'Cercanía', 'Confianza', 'Expresión'],
    icon: 'heart',
    measures: 'Tu estilo de apego adulto (seguro, ansioso, evitativo o temeroso) en dos ejes, ansiedad y evitación, y seis áreas de tu forma de vincularte.',
    idealFor: 'Adultos con pareja o sin ella que quieren entender por qué aman como aman y vincularse con más calma.',
    deliver: 'Tu estilo y tu lugar en el mapa del apego, guías para tus dos áreas más bajas con frases para usar, un plan de 21 días, libros recomendados e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-12-03',
  },
  {
    id: 'salud-matrimonio',
    name: 'La salud de tu matrimonio',
    kicker: 'Pareja y matrimonio',
    description:
      'Revisa los ocho pilares que, según la investigación de John Gottman, separan a las parejas que se fortalecen de las que se desgastan. Con guía para tus dos áreas más bajas, frases de reparación y un plan de 21 días.',
    duration: '12–15 min',
    questions: 48,
    modules: ['Mapas de amor', 'Admiración', 'Acercarse', 'Mirada positiva', 'Conflicto', '4 jinetes', 'Sueños', 'Sentido compartido'],
    icon: 'couple',
    measures: 'La salud de tu relación en ocho pilares, de la amistad al manejo del conflicto y el sentido compartido.',
    idealFor: 'Personas casadas o en unión que quieren revisar cómo está su relación y fortalecerla. Ideal que lo hagan los dos por separado.',
    deliver: 'El mapa de los 8 pilares, tu jinete más presente con su antídoto, guías para las dos áreas más bajas, frases de reparación, un ritual semanal, un plan de 21 días e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-12-03',
  },
  {
    id: 'amor-de-tu-hijo',
    name: 'Cómo se siente amado tu hijo',
    kicker: 'Familia',
    description:
      'Puedes amar muchísimo a tu hijo y que no le llegue con la fuerza que imaginas. Descubre en qué idioma recibe amor, cómo corregirle sin herirle y qué hacer cada día según su edad.',
    duration: '10–12 min',
    questions: 40,
    modules: ['Palabras', 'Tiempo', 'Regalos', 'Servicio', 'Contacto', 'Corregir sin herir'],
    icon: 'heart',
    measures: 'El lenguaje del amor principal y secundario de tu hijo (Chapman y Campbell), lo que más le duele cuando le corriges y cómo da cariño.',
    idealFor: 'Papás y mamás de niños de 3 a 14 años que quieren que su amor les llegue y poner límites sin herir.',
    deliver: 'Su lenguaje con lectura amplia, cómo corregir y disciplinar sin herirlo, ideas para su edad, frases para usar, un plan de 21 días, libros recomendados e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-12-03',
  },
  {
    id: 'temperamento-hijo',
    name: 'El temperamento de tu hijo',
    kicker: 'Familia',
    description:
      'Cada niño llega al mundo con una forma propia de reaccionar. Descubre el temperamento de tu hijo o hija, sus nueve rasgos y cómo acompañarle sin pelear contra su naturaleza.',
    duration: '12–15 min',
    questions: 45,
    modules: ['Actividad', 'Ritmo', 'Acercamiento', 'Adaptabilidad', 'Intensidad', 'Humor', 'Persistencia', 'Distracción', 'Sensibilidad'],
    icon: 'family',
    measures: 'Los 9 rasgos del temperamento de tu hijo (Thomas y Chess) y su perfil: flexible, observador, intenso o mixto.',
    idealFor: 'Papás y mamás de niños de 2 a 12 años que quieren entender sus reacciones y criar a su medida.',
    deliver: 'Su perfil de temperamento con lectura amplia, guías para las dos áreas más retadoras, frases para usar con tu hijo, un plan de 21 días, libros recomendados e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-12-03',
  },
  {
    id: 'mama-hoy',
    name: 'Mamá hoy: carga, culpa e identidad',
    kicker: 'Familia',
    description:
      'Un test para mamás que mira cómo estás tú, no tus hijos: lo que cargas en la cabeza, la culpa, la mujer que sigues siendo, quién te sostiene, tu descanso y lo que disfrutas. Con una lectura compasiva y un plan para cargar distinto.',
    duration: '10–12 min',
    questions: 44,
    modules: ['Carga mental', 'Culpa', 'Identidad propia', 'Red de apoyo', 'Descanso y cuerpo', 'Disfrute'],
    icon: 'heart',
    measures: 'Cómo estás hoy como mamá en seis áreas, de la carga mental invisible al disfrute de la maternidad.',
    idealFor: 'Mamás que se sienten agotadas, culpables o perdidas en la maternidad, desde el embarazo hasta hijos adolescentes.',
    deliver: 'Tu índice de bienestar como mamá, tu rueda de 6 áreas, guías y frases para las dos más bajas, un plan de 21 días, libros recomendados e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-12-03',
  },
  {
    id: 'papa-presente',
    name: 'Papá presente',
    kicker: 'Familia',
    description:
      'Qué tan presente estás de verdad como papá: tu tiempo, tu conexión, tus límites, tu ejemplo, el equipo con la mamá y cómo llegas a la casa. Con guía práctica y plan de 21 días.',
    duration: '12–15 min',
    questions: 44,
    modules: ['Tiempo de calidad', 'Conexión emocional', 'Guía y disciplina', 'Ejemplo', 'Equipo con la mamá', 'Cuidado propio'],
    icon: 'family',
    measures: 'Tu presencia como papá en seis áreas, en tu día a día y cuando la situación aprieta.',
    idealFor: 'Papás que quieren estar más y mejor con sus hijos, aunque el trabajo y el cansancio aprieten.',
    deliver: 'Tu nivel de presencia, tu mapa en 6 áreas, guías para las dos más bajas, frases para tus hijos, consejos según su edad, un plan de 21 días e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-12-03',
  },
  {
    id: 'cinco-grandes',
    name: 'Tus 5 grandes rasgos',
    kicker: 'Autoconocimiento',
    description:
      'Tu personalidad según el modelo más estudiado de la psicología: apertura, responsabilidad, extraversión, amabilidad y estabilidad emocional. Descubre cómo se nota en tu pareja, tu trabajo y tu familia, y qué equilibrar.',
    duration: '12–15 min',
    questions: 48,
    modules: ['Apertura', 'Responsabilidad', 'Extraversión', 'Amabilidad', 'Estabilidad emocional'],
    icon: 'spark',
    measures: 'Tus cinco grandes rasgos de personalidad y sus 10 facetas, según el modelo Big Five (OCEAN).',
    idealFor: 'Quien quiere entender su forma de ser y cómo influye en sus relaciones, su trabajo y su familia.',
    deliver: 'Tu perfil en los 5 rasgos con sus facetas, cómo te afecta en pareja, trabajo y familia, guías y frases para los dos rasgos a equilibrar, un plan de 21 días, libros recomendados e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-12-03',
  },
  {
    id: 'fortalezas-caracter',
    name: 'Tus fortalezas de carácter',
    kicker: 'Autoconocimiento',
    description:
      'Lo mejor de ti tiene nombre. Descubre tus cinco fortalezas firma, la virtud que más te define y cómo usarlas a propósito en tu pareja, tu familia y tu trabajo.',
    duration: '10–12 min',
    questions: 54,
    modules: ['Sabiduría', 'Coraje', 'Humanidad', 'Justicia', 'Templanza', 'Trascendencia'],
    icon: 'spark',
    measures: 'Tus 24 fortalezas de carácter y tus 6 virtudes (clasificación de Peterson y Seligman).',
    idealFor: 'Quien quiere conocer lo mejor de sí y usarlo a propósito en su vida, su familia y su trabajo.',
    deliver: 'Tus 5 fortalezas firma, tu virtud dominante, guías para tus dos fortalezas menos usadas, cómo usarlas en pareja, familia y trabajo, un plan de 21 días e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-12-03',
  },
  {
    id: 'inteligencia-emocional',
    name: 'Tu inteligencia emocional',
    kicker: 'Bienestar',
    description:
      'Cómo reconoces lo que sientes, qué haces con eso y cómo te conectas con los demás. Descubre tus fortalezas emocionales y cómo responder mejor en el trabajo, en pareja y en familia.',
    duration: '10–13 min',
    questions: 45,
    modules: ['Autoconciencia', 'Autorregulación', 'Motivación', 'Empatía', 'Habilidades sociales'],
    icon: 'voice',
    measures: 'Tu inteligencia emocional en cinco componentes, de la autoconciencia a las habilidades sociales (modelo de Daniel Goleman).',
    idealFor: 'Quien reacciona en caliente, evita conversaciones difíciles o quiere relacionarse y liderar con más calma.',
    deliver: 'Tu nivel de inteligencia emocional, la lectura de tus cinco componentes, guías para los dos más bajos, frases para momentos difíciles, un plan de 21 días, libros recomendados e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-12-03',
  },
  {
    id: 'dones-motivacionales',
    name: 'Tus dones motivacionales',
    kicker: 'Fe y propósito',
    description:
      'Descubre cuál de los siete dones de Romanos 12 mueve tu corazón y cómo usarlo con madurez en tu familia, tu iglesia y tu trabajo. Con un plan de 21 días para servir mejor.',
    duration: '12–15 min',
    questions: 49,
    modules: ['Percepción', 'Servicio', 'Enseñanza', 'Exhortación', 'Dar', 'Liderazgo', 'Misericordia'],
    icon: 'spark',
    measures: 'Tus siete dones motivacionales, según Romanos 12:6-8: lo que te nace y lo que haces cuando toca servir.',
    idealFor: 'Creyentes que quieren saber dónde y cómo servir mejor, y entender por qué chocan o se complementan con otros.',
    deliver: 'Tu don principal y el segundo, con sus fortalezas, cómo se malinterpretan y su sombra, cómo conviven con los otros dones, frases para usar, un plan de 21 días, libros recomendados e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-12-03',
  },
  {
    id: 'florecimiento',
    name: 'Tu nivel de florecimiento',
    kicker: 'Bienestar',
    description:
      'Qué tan plena se siente tu vida hoy, en seis pilares: emociones, compromiso, relaciones, sentido, logros y vitalidad. Con un plan de 21 días para florecer.',
    duration: '10–12 min',
    questions: 50,
    modules: ['Emociones', 'Compromiso', 'Relaciones', 'Sentido', 'Logro', 'Vitalidad'],
    icon: 'tree',
    measures: 'Tu bienestar en los seis pilares del florecimiento (modelo PERMA de Martin Seligman).',
    idealFor: 'Quien siente que la vida se le pasa en automático y quiere vivirla más plena.',
    deliver: 'Tu nivel de florecimiento, la flor de tus seis pilares, guías para los dos más bajos, un plan de 21 días e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-11-28',
  },
  {
    id: 'intimidad-matrimonio',
    name: 'La intimidad en tu matrimonio',
    kicker: 'Pareja y matrimonio',
    description:
      'Qué tan cerca están de verdad: en lo emocional, la comunicación, la fe, lo físico, el tiempo juntos y la confianza. Con acuerdos y un plan de 21 días para los dos.',
    duration: '12–15 min',
    questions: 50,
    modules: ['Emocional', 'Comunicación', 'Espiritual', 'Física', 'Tiempo y juego', 'Confianza'],
    icon: 'couple',
    measures: 'La intimidad de tu matrimonio en seis dimensiones, de la emocional a la espiritual.',
    idealFor: 'Esposos que quieren volver a sentirse cerca. Ideal que lo hagan los dos.',
    deliver: 'El mapa de su intimidad, guías para las dos áreas más bajas, un ritual semanal, un plan de 21 días e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-11-28',
  },
  {
    id: 'listo-para-amar',
    name: '¿Listo para amar?',
    kicker: 'Amor y pareja',
    description:
      'Para solteros que quieren una relación sana: qué tan listo estás, qué heridas siguen abiertas y qué patrón repites al elegir pareja.',
    duration: '12–15 min',
    questions: 50,
    modules: ['Seguridad', 'Heridas sanadas', 'Claridad', 'Amor propio', 'Patrón de elección', 'Disponibilidad'],
    icon: 'heart',
    measures: 'Tu preparación para una relación sana y el patrón que repites al elegir pareja (teoría del apego).',
    idealFor: 'Solteros, separados o viudos que quieren amar de nuevo, y mejor.',
    deliver: 'Tu perfil para el amor, guías para tus dos áreas más bajas, un plan de 21 días e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-11-28',
  },
  {
    id: 'cronotipo',
    name: 'Tu cronotipo: ¿alondra o búho?',
    kicker: 'Bienestar',
    description:
      'Descubre tu reloj interno, qué tanto choca con el horario que vives y cuál es tu mejor hora para pensar, entrenar y descansar.',
    duration: '9–11 min',
    questions: 38,
    modules: ['Cronotipo', 'Calidad de sueño', 'Desfase social', 'Hábitos'],
    icon: 'spark',
    measures: 'Tu cronotipo y qué tanto se ajusta tu vida a él (investigación de Horne y Östberg, y de Roenneberg).',
    idealFor: 'Quien vive cansado, duerme mal o siente que su día no rinde.',
    deliver: 'Tu cronotipo, tu horario ideal, qué te ayuda y qué te daña, un plan de 21 días e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-11-28',
  },
  {
    id: 'nivel-enfoque',
    name: 'Tu nivel de enfoque',
    kicker: 'Bienestar',
    description:
      'Qué tanto controlas tu atención: el celular, las prioridades, tu energía y tu entorno. Con una rutina de enfoque y un plan de 21 días.',
    duration: '10–12 min',
    questions: 44,
    modules: ['Atención', 'Distracción digital', 'Prioridades', 'Energía', 'Ambiente', 'Recuperación'],
    icon: 'levels',
    measures: 'Tu enfoque en seis dimensiones, de la atención sostenida a la recuperación.',
    idealFor: 'Quien se siente disperso, distraído por el celular o con días que no rinden.',
    deliver: 'Tu nivel de enfoque, guías para las dos áreas más bajas, tu rutina de enfoque, un plan de 21 días e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-11-28',
  },
  {
    id: 'calidez-firmeza',
    name: 'Cómo te perciben: tu calidez y tu firmeza',
    kicker: 'Autoconocimiento',
    description:
      'La impresión que dejas en los demás: qué tan cercano y qué tan firme te perciben en el trabajo, la familia y la vida social.',
    duration: '12–15 min',
    questions: 44,
    modules: ['Cercanía', 'Escucha', 'Interés genuino', 'Seguridad', 'Claridad y criterio', 'Cumplimiento'],
    icon: 'voice',
    measures: 'Tu calidez y tu firmeza, los dos ejes con que la gente percibe a otros (Susan Fiske).',
    idealFor: 'Quien quiere causar mejor impresión, liderar o relacionarse con más seguridad.',
    deliver: 'Tu perfil en el mapa de calidez y firmeza, guías para equilibrarlo, un plan de 21 días e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-11-28',
  },
  {
    id: 'inteligencias-hijo',
    name: 'Las inteligencias de tu hijo',
    kicker: 'Familia y paternidad',
    description:
      'Todos los niños son inteligentes, pero no de la misma forma. Descubre las inteligencias más fuertes de tu hijo, cómo aprende mejor y qué hacer en casa según su edad.',
    duration: '12–15 min',
    questions: 48,
    modules: ['Palabras', 'Lógica', 'Imágenes', 'Cuerpo', 'Música', 'Personas', 'Interior', 'Naturaleza'],
    icon: 'spark',
    measures: 'Las 8 inteligencias de tu hijo (Gardner): su constelación de tres y cómo aprende mejor.',
    idealFor: 'Papás y mamás de niños de 3 a 17 años que quieren acompañarlos según sus talentos.',
    deliver: 'Su constelación de inteligencias, actividades para su edad, cómo ayudarle a estudiar, un plan de 21 días e imagen para compartir.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-11-28',
  },
  {
    id: 'lenguajes-amor',
    name: 'Cómo te sientes amado',
    kicker: 'Amor y pareja',
    description:
      'Cómo te sientes amado de verdad, cómo das amor tú y qué te duele cuando falta. Con una guía para enviarle a tu pareja y retos de 21 días.',
    duration: '12–15 min',
    questions: 45,
    modules: ['Palabras', 'Tiempo', 'Regalos', 'Servicio', 'Contacto', 'Cómo das amor', 'Lo que duele'],
    icon: 'heart',
    measures: 'Tu lenguaje del amor principal y secundario, cómo das amor y qué ausencia te hiere más.',
    idealFor: 'Parejas, matrimonios y cualquiera que quiera entender cómo ama y cómo quiere ser amado.',
    deliver: 'Tu lenguaje con lectura amplia, el contraste entre cómo das y cómo recibes, una guía «cómo amarme bien» para enviar y retos de 21 días.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-11-23',
  },
  {
    id: 'lenguajes-amor-pareja',
    name: 'Cómo nos amamos',
    kicker: 'Amor y pareja',
    description:
      'Cada uno responde por aparte, en su celular o en el mismo, y reciben tres lecturas: la de cada uno y la de los dos, con su relación en luz y en sombra y cómo vivirla.',
    duration: '12–15 min · cada uno',
    questions: 45,
    modules: ['Los dos lenguajes', 'Cómo se cruzan', 'En luz', 'En sombra', 'Sus acuerdos'],
    icon: 'couple',
    measures: 'El lenguaje de cada uno y si lo que cada uno da le llega al otro.',
    idealFor: 'Parejas y matrimonios que quieren amarse en el idioma del otro.',
    deliver: 'Dos resultados individuales completos y un resultado de pareja: cómo se cruzan, su luz, su sombra, un ritual semanal y acuerdos concretos.',
    audience: [],
    credits: 2,
    people: 2,
    suggestedPack: 'pareja',
    lanzamiento: '2026-11-23',
  },
  {
    id: 'estilo-crianza',
    name: 'Tu estilo de crianza',
    kicker: 'Familia y paternidad',
    description:
      'Qué tipo de papá o mamá eres de verdad: lo que haces en el día a día y lo que haces cuando la situación aprieta. Con guía práctica y plan de 21 días.',
    duration: '15–20 min',
    questions: 48,
    modules: ['Calidez', 'Estructura', 'Autonomía', 'Escucha', 'Autorregulación', 'Coherencia', 'Presencia', 'Reparación'],
    icon: 'family',
    measures: 'Tu estilo de crianza en calma y bajo presión, y ocho áreas que deciden cómo crecen tus hijos.',
    idealFor: 'Mamás, papás y cuidadores que quieren criar con más intención.',
    deliver: 'Tu estilo, tu perfil en 8 áreas, guías para las dos más bajas, consejos según la edad de tus hijos y un plan de 21 días.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
    lanzamiento: '2026-11-21',
  },
  {
    id: 'nuestro-2027',
    name: 'Nuestro 2027: el taller para soñar el año en pareja',
    kicker: 'Taller para parejas',
    description:
      'Una cita guiada de 90 minutos, desde un solo celular: juegan, sueñan y salen con tres metas medibles y un tablero para todo el año. Se adapta a ustedes: novios o casados, con o sin hijos, con o sin mascotas.',
    duration: '90 min · una cita',
    questions: 7,
    modules: ['Adivina qué elijo', 'Gracias por este año', 'El mapa de hoy', 'Sí o no', 'El brindis', 'Tres metas', 'El pacto', 'Tablero del año'],
    icon: 'couple',
    measures: 'Cómo ve cada uno doce áreas de su vida, qué sueños comparten y en qué tres metas se van a enfocar este año.',
    idealFor: 'Cualquier pareja que quiera planear el año sin que se sienta como una reunión de trabajo: novios, parejas que se están conociendo y matrimonios. Al empezar dicen cómo es su familia (hijos, mascotas o solo ustedes dos) y el taller se adapta. Se puede pausar y seguir después.',
    deliver: 'Su mapa de 12 áreas lado a lado, la lista de sueños en común, su brindis, tres metas con número, paso semanal y plan B, un pacto firmado por los dos y un tablero de 12 meses. Queda abierto 400 días y todo se guarda en el celular donde lo hagan.',
    audience: [],
    credits: 2,
    people: 2,
    suggestedPack: 'pareja',
    lanzamiento: '2026-12-29',
    taller: true,
  },
  {
    id: 'cierre-ano-familia',
    name: 'Cierre de año en familia: una noche para agradecer y soñar juntos',
    kicker: 'Taller para familia y amigos',
    description:
      'Un juego guiado de 35 minutos, desde un solo celular que pasa por la mesa. Ríen, se conocen mejor, se dan las gracias y cada uno dice su sueño para 2027 en voz alta. Juegan todos, del más pequeño al más grande.',
    duration: '30–40 min · una noche',
    questions: 8,
    modules: ['¿Quién de nosotros?', '¿Cuánto nos conocemos?', 'La ronda de gracias', 'Lo que dejamos en 2026', 'Cierra los ojos', 'Mi sueño en el tablero', 'Lo digo en voz alta', 'Nuestra meta y brindis'],
    icon: 'couple',
    measures: 'No mide nada: es un juego. Saca a la luz qué tanto se conocen, qué se agradecen y qué sueña cada uno para el año que empieza.',
    idealFor: 'Familias, parejas y grupos de amigos de 2 a 30 personas que quieren cerrar el año con algo más que la cena. Al empezar dicen quiénes están y la edad de cada uno, y el juego se adapta: los niños tienen sus propias preguntas y un adulto habla por los bebés.',
    deliver: 'Una declaración y una promesa para cada persona, un plan de todos, la palabra del año, el brindis (con oración de cierre si quieren), un tablero con los sueños de la mesa, el texto para enviar al chat y una imagen para compartir sin nombres. Queda abierto 90 días y todo se guarda solo en el celular donde lo jueguen.',
    audience: [],
    credits: 2,
    people: 1,
    lanzamiento: '2026-12-31',
    taller: true,
    grupo: true,
  },
  {
    id: 'areas-vida',
    name: 'El árbol de tu vida',
    kicker: 'Equilibrio',
    description:
      'El mapa de tu vida en doce áreas y, con él, el libro que vas a escribir: tu porqué, lo que imaginas, lo que crees, tu estrategia y tu paso de cada día.',
    duration: '15–20 min',
    questions: 59,
    modules: ['Raíz', 'Tronco', 'Ramas', 'Fruto', 'Cómo construyes', 'El libro de tu vida'],
    icon: 'tree',
    measures: 'El estado real de doce áreas de tu vida y cuáles están sosteniendo a las demás, y en qué paso se te rompe lo que te propones.',
    idealFor: 'Quien siente que algo no cuadra, o sabe lo que quiere y no logra construirlo.',
    deliver: 'Tu árbol vivo e interactivo con tus 12 áreas, el mapa de inversión y deseo, tu ruta y el efecto dominó entre áreas. Además, el libro de tu vida: doce capítulos guiados, tu manifiesto, un fondo de pantalla con tu declaración y una ruta de 90 días. Todo en PDF y con 90 días de acceso.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
  },
  {
    id: 'finanzas',
    name: 'Mi relación con el dinero',
    kicker: 'Finanzas personales',
    description:
      'Tres dimensiones que sí miden salud financiera: cómo piensas el dinero, cómo estás hoy y qué necesitas.',
    duration: '3–5 min',
    questions: 3,
    modules: ['Mentalidad', 'Realidad', 'Necesidad'],
    icon: 'money',
    measures: 'Tu relación con el dinero: la emocional, la real y la que te hace falta.',
    idealFor: 'Quien quiere una lectura honesta y rápida de su situación financiera.',
    deliver: 'Tu termómetro financiero y el paso siguiente según dónde estés.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
  },
  {
    id: '5-heridas',
    name: 'Las 5 heridas',
    kicker: 'Inventario de armaduras',
    description:
      'Veinte afirmaciones que revelan qué armadura construiste para protegerte y qué te está costando hoy.',
    duration: '5–8 min',
    questions: 20,
    modules: ['Rechazo', 'Abandono', 'Humillación', 'Traición', 'Injusticia'],
    icon: 'shield',
    measures: 'Cuál de las cinco heridas pesa más en ti y la armadura que levantaste para cubrirla.',
    idealFor: 'Trabajo personal, terapia y procesos de acompañamiento.',
    deliver: 'Tu herida principal, el costo que te cobra y un movimiento concreto para esta semana.',
    audience: ['colaborador', 'lider'],
    credits: 1,
    people: 1,
  },
  {
    id: 'hii',
    name: 'Hospitality Intelligence Index',
    kicker: 'Hospitalidad',
    description: 'Mide tu capacidad para crear experiencias memorables en cinco dimensiones.',
    duration: '15–20 min',
    questions: 50,
    modules: ['Conciencia personal', 'Inteligencia relacional', 'Experiencias', 'Cultura', 'Liderazgo'],
    icon: 'hospitality',
    measures: 'Cinco dimensiones de la hospitalidad: conciencia personal, relación, experiencias, cultura y liderazgo.',
    idealFor: 'Personal de contacto y equipos completos de hotel.',
    deliver: 'Tu índice por dimensión y el nivel de hospitalidad que alcanzas hoy.',
    audience: ['colaborador', 'lider', 'gerente'],
    video: {
      src: '/videos/hii-de-adentro-hacia-afuera.mp4',
      poster: '/videos/hii-de-adentro-hacia-afuera.jpg',
      titulo: '¿En qué nivel de hospitalidad está hoy tu hotel?',
      texto:
        'El éxito en la hotelería no está en invertir más en pauta, hacer más reels o abrir más plataformas. Está en entrenar a tus equipos en la hospitalidad irracional, de adentro hacia afuera.',
    },
    credits: 1,
    people: 1,
  },
  {
    id: 'disc',
    name: 'DISC',
    kicker: 'Perfil conductual',
    description: 'Descubre cómo decides, influyes, colaboras y cuidas los detalles.',
    duration: '20–25 min',
    questions: 28,
    modules: ['Determinación', 'Influencia', 'Serenidad', 'Corrección'],
    icon: 'disc',
    measures: 'Tu estilo conductual: cómo decides, influyes, colaboras y cuidas los detalles.',
    idealFor: 'Selección de personal y armado de equipos que se complementen.',
    deliver: 'Tu perfil DISC dominante y cómo cambia bajo presión.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
  },
  {
    id: '5-niveles-liderazgo',
    name: 'Tu escalera de liderazgo',
    kicker: 'Liderazgo',
    description: 'Evaluación completa de liderazgo con medición de voz y comunicación.',
    duration: '10–30 min',
    questions: 80,
    modules: ['Niveles', 'Voz', 'Comunicación'],
    icon: 'voice',
    measures: 'Los cinco niveles de liderazgo, con medición de voz y comunicación.',
    idealFor: 'Jefes de área, supervisores y quien aspira a dirigir.',
    deliver: 'El nivel desde el que lideras hoy y qué te falta para el siguiente.',
    audience: ['lider', 'gerente'],
    credits: 1,
    people: 1,
  },
  {
    id: 'checkbox-5-niveles',
    name: 'Auditoría de liderazgo: 50 señales',
    kicker: 'Auditoría rápida',
    description: 'Cincuenta casillas para ubicar con precisión dónde está tu liderazgo hoy.',
    duration: '10–15 min',
    questions: 50,
    modules: ['Cargo', 'Confianza', 'Resultados', 'Formación', 'Legado'],
    icon: 'levels',
    measures: 'Cincuenta señales concretas de liderazgo, diez por cada nivel.',
    idealFor: 'Quien quiere una lectura rápida y sin rodeos de dónde está.',
    deliver: 'Tu nivel actual y las casillas que todavía no marcas.',
    audience: ['lider', 'gerente'],
    credits: 1,
    people: 1,
  },
  {
    id: '5-casas',
    name: 'Test 5 Casas',
    kicker: 'Propósito',
    description: 'Encuentra tu casa: Pioneros, Los que Ven, Puente, Mesa o Raíces.',
    duration: '15–20 min',
    questions: 40,
    modules: ['Propósito', 'Rol', 'Servicio'],
    icon: 'houses',
    measures: 'Tu casa de propósito: Pioneros, Los que Ven, Puente, Mesa o Raíces.',
    idealFor: 'Equipos que quieren entender el rol de cada uno.',
    deliver: 'Tu casa, tu rol natural y cómo aporta al equipo.',
    audience: ['colaborador', 'lider'],
    credits: 1,
    people: 1,
  },
  {
    id: 'eneagrama',
    name: 'Eneagrama',
    kicker: 'Esencia',
    description:
      'Cuál de las nueve esencias eres, medida con tres fuentes que se contrastan entre sí. Incluye ala, subtipo y grado de libertad frente al patrón.',
    duration: '20–25 min',
    questions: 79,
    modules: ['Afirmaciones', 'Duelos', 'Escenarios', 'Subtipo', 'Libertad'],
    icon: 'enneagram',
    measures: 'Cuál de las nueve esencias eres, contrastada con tres fuentes distintas.',
    idealFor: 'Quien busca autoconocimiento profundo, no una etiqueta.',
    deliver: 'Tu tipo con ala, subtipo y grado de libertad frente al patrón.',
    audience: ['colaborador', 'lider', 'gerente'],
    credits: 1,
    people: 1,
  },
  {
    id: 'eneagrama-pareja',
    name: 'Eneagrama en pareja',
    kicker: 'Pareja y matrimonio',
    description:
      'Responden los dos y salen tres lecturas: la esencia de cada uno y una tercera sobre cómo se complementan, dónde está el choque y qué acordar esta semana.',
    duration: '40–50 min · los dos',
    questions: 79,
    modules: ['Las dos esencias', 'Tríadas', 'El baile del conflicto', 'Dinero y palabra', 'El puente'],
    icon: 'couple',
    measures: 'Las dos esencias y cómo se comportan cuando están juntas.',
    idealFor: 'Parejas y matrimonios que quieren entenderse mejor.',
    deliver: 'Tres lecturas: la esencia de cada uno y el mapa de la relación.',
    audience: [],
    credits: 2,
    people: 2,
    suggestedPack: 'pareja',
  },
]

/** Medianoche de Colombia (UTC-5) del día de lanzamiento. */
export function fechaLanzamiento(t: CatalogTest): Date | null {
  return t.lanzamiento ? new Date(`${t.lanzamiento}T00:00:00-05:00`) : null
}

export function estaPublicado(t: CatalogTest, ahora = new Date()) {
  const f = fechaLanzamiento(t)
  return !f || f.getTime() <= ahora.getTime()
}

/** Lanzado hace menos de 30 días: lleva la etiqueta «Nuevo». */
export function esNuevo(t: CatalogTest, ahora = new Date()) {
  const f = fechaLanzamiento(t)
  return !!f && f.getTime() <= ahora.getTime() && ahora.getTime() - f.getTime() < 30 * 86400000
}

/** Lo que ya se puede comprar, con los recién lanzados primero. */
export function publicados(ahora = new Date()) {
  const lista = CATALOG.filter((t) => !t.juego && estaPublicado(t, ahora))
  return [...lista.filter((t) => esNuevo(t, ahora)), ...lista.filter((t) => !esNuevo(t, ahora))]
}

/** Lo que ya tiene ficha pero todavía no sale, del más cercano al más lejano. */
export function proximos(ahora = new Date()) {
  return CATALOG.filter((t) => !t.juego && !estaPublicado(t, ahora)).sort(
    (a, b) => fechaLanzamiento(a)!.getTime() - fechaLanzamiento(b)!.getTime()
  )
}

export function fechaLarga(t: CatalogTest) {
  const f = fechaLanzamiento(t)
  return f ? f.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'America/Bogota' }) : ''
}

export function getCatalogTest(id: string) {
  return CATALOG.find((t) => t.id === id)
}

/** Los juegos en vivo de la zona de recursos, ya a la venta. */
export function juegos(ahora = new Date()) {
  return CATALOG.filter((t) => t.juego && estaPublicado(t, ahora))
}
