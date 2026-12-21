/** Imágenes reales del informe de cada test, para verlo antes de pagar.
 *  Se generan desde el propio test con un perfil de ejemplo (public/informes/<id>/). */
export interface Muestra {
  src: string
  alt: string
  pie: string
}

export const MUESTRAS: Record<string, Muestra[]> = {
  "eneagrama": [
    { "src": "/informes/eneagrama/perfil.jpg", "alt": "Resultado con la esencia identificada", "pie": "Tu esencia, con ala y tríada" },
    { "src": "/informes/eneagrama/escala.jpg", "alt": "Las nueve esencias ordenadas por presencia", "pie": "Las nueve, de la más presente a la menos" },
    { "src": "/informes/eneagrama/candidatas.jpg", "alt": "Las tres esencias candidatas con su motivación", "pie": "Tus tres candidatas, para que elijas con criterio" }
  ],
  "amor-de-tu-hijo": [
    {
      "src": "/informes/amor-de-tu-hijo/1.jpg",
      "alt": "Resultado del test: el lenguaje del amor de Camila es Actos de servicio, con Tiempo de calidad como segundo lenguaje",
      "pie": "Descubre en qué idioma recibe amor tu hijo"
    },
    {
      "src": "/informes/amor-de-tu-hijo/2.jpg",
      "alt": "Mapa con los cinco lenguajes del amor de 0 a 100 y una nota según la edad del niño",
      "pie": "Sus cinco lenguajes, de 0 a 100"
    },
    {
      "src": "/informes/amor-de-tu-hijo/3.jpg",
      "alt": "Guía para corregir sin herir: qué evitar y qué hacer mejor según su lenguaje del amor",
      "pie": "Cómo poner límites sin dañar su lenguaje"
    }
  ],
  "apego": [
    {
      "src": "/informes/apego/1.jpg",
      "alt": "Portada del resultado de Laura: estilo Base segura, con ansiedad 43, evitación 24 y seguridad 67 de 100, y su punto en el mapa de los cuatro estilos de apego",
      "pie": "Tu estilo de apego y tu lugar en el mapa"
    },
    {
      "src": "/informes/apego/2.jpg",
      "alt": "Barras con las 6 áreas de la forma de vincularse, de 0 a 100, separadas en eje de ansiedad y eje de evitación, cada una con su explicación",
      "pie": "Tus 6 áreas, de 0 a 100, explicadas"
    },
    {
      "src": "/informes/apego/3.jpg",
      "alt": "Guía práctica para el área a cuidar: qué hacer estas semanas, frases para decirte y frases para decirle a quien quieres",
      "pie": "Qué hacer y qué decir, paso a paso"
    }
  ],
  "areas-vida": [
    {
      "src": "/informes/areas-vida/1.jpg",
      "alt": "Portada del mapa de Laura: nivel real promedio 6,3 de 10, deseo 8,3, brecha de +2, 7 de 12 áreas fuertes, su palanca (Carácter) y su área raíz (Salud física)",
      "pie": "Tu vida en 12 áreas, resumida en cifras"
    },
    {
      "src": "/informes/areas-vida/2.jpg",
      "alt": "Árbol dibujado con las respuestas: raíces, tronco, ramas y frutos con el puntaje de cada una de las 12 áreas de la vida",
      "pie": "Tu árbol: las 12 áreas de un vistazo"
    },
    {
      "src": "/informes/areas-vida/3.jpg",
      "alt": "El libro de la vida de Laura, «Dale la cara a la colina», con su árbol en la portada, 2 de 12 capítulos escritos y el índice por partes",
      "pie": "El libro de tu vida: 12 capítulos para construirla"
    }
  ],
  "asertividad": [
    {
      "src": "/informes/asertividad/1.jpg",
      "alt": "Índice de asertividad de 67 sobre 100 con la lectura «Asertividad sólida»",
      "pie": "Tu índice de asertividad, explicado"
    },
    {
      "src": "/informes/asertividad/2.jpg",
      "alt": "Gráfico de barras con los cinco estilos de respuesta: asertivo, complaciente, pasivo agresivo, agresivo y pasivo",
      "pie": "Tus cinco estilos de respuesta"
    },
    {
      "src": "/informes/asertividad/3.jpg",
      "alt": "Frases listas para usar en los contextos donde más cuesta ser asertivo",
      "pie": "Frases para tus situaciones difíciles"
    }
  ],
  "calidez-firmeza": [
    {
      "src": "/informes/calidez-firmeza/1.jpg",
      "alt": "Resultado del test: Mariana proyecta una presencia firme, con calidez 44 y firmeza 72",
      "pie": "Cómo te perciben los demás"
    },
    {
      "src": "/informes/calidez-firmeza/2.jpg",
      "alt": "Mapa de cuadrantes que ubica el resultado entre calidez y firmeza, con cómo te ves y cómo actúas",
      "pie": "Dónde estás entre calidez y firmeza"
    },
    {
      "src": "/informes/calidez-firmeza/3.jpg",
      "alt": "Guía práctica para fortalecer el interés genuino: qué hacer esta semana",
      "pie": "Acciones concretas para esta semana"
    }
  ],
  "caracter-berger": [
    {
      "src": "/informes/caracter-berger/1.jpg",
      "alt": "Portada del informe de Andrés: tipo colérico (Emotivo, Activo, Primario) con sus puntajes en los tres factores",
      "pie": "Tu tipo de carácter, con tu fórmula"
    },
    {
      "src": "/informes/caracter-berger/2.jpg",
      "alt": "Escala de emotividad con el puntaje 66 de 90 frente al límite de 50 y su explicación",
      "pie": "Cada factor, medido y explicado"
    },
    {
      "src": "/informes/caracter-berger/3.jpg",
      "alt": "Plan de 21 días con un reto pequeño por día, empezando por regular la emotividad",
      "pie": "Tu plan de 21 días, reto por reto"
    }
  ],
  "cinco-grandes": [
    {
      "src": "/informes/cinco-grandes/1.jpg",
      "alt": "Resultado principal de Andrés: «Mente exploradora con corazón conciliador», con sus puntajes en los cinco rasgos",
      "pie": "Tu personalidad, resumida en una frase"
    },
    {
      "src": "/informes/cinco-grandes/2.jpg",
      "alt": "Detalle del rasgo Apertura con su escala, sus dos facetas y su explicación",
      "pie": "Cada rasgo, medido y explicado"
    },
    {
      "src": "/informes/cinco-grandes/3.jpg",
      "alt": "Guía práctica para equilibrar los dos rasgos más marcados, con acciones para esta semana",
      "pie": "Qué hacer esta semana con tus rasgos"
    }
  ],
  "cronotipo": [
    {
      "src": "/informes/cronotipo/1.jpg",
      "alt": "Resultado del test: Julián es una lechuza, cronotipo nocturno moderado con índice de matutinidad 32",
      "pie": "Descubre tu cronotipo"
    },
    {
      "src": "/informes/cronotipo/2.jpg",
      "alt": "Contraste entre el reloj interno y el horario real, con desfase social, sueño promedio y deuda de sueño",
      "pie": "Tu reloj interno vs. tu horario"
    },
    {
      "src": "/informes/cronotipo/3.jpg",
      "alt": "Día ideal calculado desde el despertar natural: mejor hora para pensar, tareas mecánicas e ideas creativas",
      "pie": "Tu día ideal, hora por hora"
    }
  ],
  "dones-motivacionales": [
    {
      "src": "/informes/dones-motivacionales/1.jpg",
      "alt": "Resultado de Laura: su don motivacional principal es Exhortación, con servicio como segundo don",
      "pie": "Tu don principal, en palabras sencillas"
    },
    {
      "src": "/informes/dones-motivacionales/2.jpg",
      "alt": "Barras de 0 a 100 con los siete dones de Romanos 12, del más marcado al menos activo",
      "pie": "Tus siete dones, de 0 a 100"
    },
    {
      "src": "/informes/dones-motivacionales/3.jpg",
      "alt": "Guía práctica con frases para usar el don con madurez y prácticas para esta semana",
      "pie": "Frases y prácticas para esta semana"
    }
  ],
  "estilo-crianza": [
    {
      "src": "/informes/estilo-crianza/1.jpg",
      "alt": "Resultado del test: el estilo de crianza de Laura es El Guía, ubicado en el mapa de calidez y estructura",
      "pie": "Tu estilo de crianza, en un mapa"
    },
    {
      "src": "/informes/estilo-crianza/2.jpg",
      "alt": "Perfil completo con las ocho áreas de la crianza de 0 a 100",
      "pie": "Las 8 áreas de tu crianza"
    },
    {
      "src": "/informes/estilo-crianza/3.jpg",
      "alt": "Plan de 21 días: un reto pequeño por día, empezando por la semana de escucha",
      "pie": "Tu plan de 21 días, día por día"
    }
  ],
  "florecimiento": [
    {
      "src": "/informes/florecimiento/1.jpg",
      "alt": "Portada del resultado de Valentina: nivel Creciendo, índice de florecimiento de 63 sobre 100, y su flor de bienestar con un pétalo por cada pilar",
      "pie": "Tu bienestar de hoy, dibujado como una flor"
    },
    {
      "src": "/informes/florecimiento/2.jpg",
      "alt": "Barras de 0 a 100 de los 6 pilares del florecimiento y comparación entre lo que sientes y lo que vives",
      "pie": "Tus 6 pilares, de 0 a 100"
    },
    {
      "src": "/informes/florecimiento/3.jpg",
      "alt": "Guía práctica para el pilar prioritario, Vitalidad: qué hacer esta semana, preguntas para reflexionar y qué evitar",
      "pie": "Qué hacer esta semana para florecer"
    }
  ],
  "fortalezas-caracter": [
    {
      "src": "/informes/fortalezas-caracter/1.jpg",
      "alt": "Virtud dominante de Camila: Humanidad, con sus cinco fortalezas firma",
      "pie": "Tu virtud dominante y tus 5 fortalezas firma"
    },
    {
      "src": "/informes/fortalezas-caracter/2.jpg",
      "alt": "Barras de 0 a 100 con las 24 fortalezas agrupadas por virtud",
      "pie": "Tus 24 fortalezas, de 0 a 100"
    },
    {
      "src": "/informes/fortalezas-caracter/3.jpg",
      "alt": "Ideas concretas para usar las fortalezas principales en pareja, familia y trabajo",
      "pie": "Cómo usar tus fortalezas en tu vida real"
    }
  ],
  "inteligencia-emocional": [
    {
      "src": "/informes/inteligencia-emocional/1.jpg",
      "alt": "Resultado de Julián: «Inteligencia emocional sólida», índice 67 de 100",
      "pie": "Tu nivel de inteligencia emocional"
    },
    {
      "src": "/informes/inteligencia-emocional/2.jpg",
      "alt": "Barras de los cinco componentes comparando cómo te describes y cómo respondes en situaciones reales",
      "pie": "Tus 5 componentes, uno por uno"
    },
    {
      "src": "/informes/inteligencia-emocional/3.jpg",
      "alt": "Frases listas para decirte y decir cuando la rabia sube y en otros momentos difíciles",
      "pie": "Frases para tus momentos difíciles"
    }
  ],
  "inteligencias-hijo": [
    {
      "src": "/informes/inteligencias-hijo/1.jpg",
      "alt": "Resultado del test: la inteligencia principal de Sofía es la intrapersonal, con su constelación de tres inteligencias",
      "pie": "Sus tres inteligencias más fuertes"
    },
    {
      "src": "/informes/inteligencias-hijo/2.jpg",
      "alt": "Mapa completo de las ocho inteligencias de 0 a 100",
      "pie": "Las 8 inteligencias, de 0 a 100"
    },
    {
      "src": "/informes/inteligencias-hijo/3.jpg",
      "alt": "Lectura de su inteligencia principal: cómo aprende mejor, cómo potenciarla en casa y frases que la alimentan",
      "pie": "Cómo aprende y cómo potenciarla"
    }
  ],
  "intimidad-matrimonio": [
    {
      "src": "/informes/intimidad-matrimonio/1.jpg",
      "alt": "Portada del resultado de Camila: perfil Un amor que florece, con índice general de intimidad de 65 sobre 100 y su lectura explicada",
      "pie": "Tu matrimonio hoy, en un índice claro"
    },
    {
      "src": "/informes/intimidad-matrimonio/2.jpg",
      "alt": "Barras de 0 a 100 de las 6 formas de intimidad: confianza, emocional, espiritual, tiempo y juego, comunicación y física y afectiva",
      "pie": "Las 6 formas de intimidad, de 0 a 100"
    },
    {
      "src": "/informes/intimidad-matrimonio/3.jpg",
      "alt": "Guía práctica para el área prioritaria: qué hacer esta semana y frases para decirle a tu pareja",
      "pie": "Qué hacer esta semana y qué decirle"
    }
  ],
  "lenguajes-amor": [
    {
      "src": "/informes/lenguajes-amor/1.jpg",
      "alt": "Resultado de Camila: su lenguaje del amor principal es Tiempo de calidad, con un mapa de barras de cuántas veces eligió cada uno de los 5 lenguajes",
      "pie": "Tu lenguaje del amor y tu mapa completo"
    },
    {
      "src": "/informes/lenguajes-amor/2.jpg",
      "alt": "Guía para la pareja titulada Cómo amar a Camila bien, con lo que más la llena y lo que más le duele, lista para enviar",
      "pie": "Una guía para que te amen como necesitas"
    },
    {
      "src": "/informes/lenguajes-amor/3.jpg",
      "alt": "Reto de 21 días para llenar el tanque del amor, con una acción concreta para cada día de la primera semana",
      "pie": "Reto de 21 días, una acción al día"
    }
  ],
  "lenguajes-amor-pareja": [
    {
      "src": "/informes/lenguajes-amor-pareja/1.jpg",
      "alt": "Resultado de pareja de Camila y Julián: Tiempo de calidad más Actos de servicio, con barras dobles que comparan cómo recibe amor cada uno en los 5 lenguajes",
      "pie": "Los lenguajes de los dos, lado a lado"
    },
    {
      "src": "/informes/lenguajes-amor-pareja/2.jpg",
      "alt": "Lectura de cómo se cruzan los lenguajes de la pareja: si lo que cada uno da le llega al otro, y cómo se ve su amor cuando los dos tanques están llenos",
      "pie": "Si lo que cada uno da le llega al otro"
    },
    {
      "src": "/informes/lenguajes-amor-pareja/3.jpg",
      "alt": "Acuerdos de amor de la pareja: un ritual semanal, tres acciones de cada uno para el otro y una frase para pedir lo que necesitan",
      "pie": "Acuerdos concretos para amarse mejor"
    }
  ],
  "listo-para-amar": [
    {
      "src": "/informes/listo-para-amar/1.jpg",
      "alt": "Portada del resultado de Julián: perfil Corazón en flor, con 63 sobre 100 de preparación para una relación sana y su lectura explicada",
      "pie": "Qué tan listo está tu corazón hoy"
    },
    {
      "src": "/informes/listo-para-amar/2.jpg",
      "alt": "Barras de 0 a 100 de las 6 dimensiones de preparación para amar: seguridad, heridas sanadas, claridad, amor propio, patrón de elección y disponibilidad",
      "pie": "Tus 6 dimensiones, de 0 a 100"
    },
    {
      "src": "/informes/listo-para-amar/3.jpg",
      "alt": "Plan de 21 días con una acción pequeña cada día, empezando por la semana dedicada a sanar heridas",
      "pie": "Tu plan de 21 días, un paso al día"
    }
  ],
  "mama-hoy": [
    {
      "src": "/informes/mama-hoy/1.jpg",
      "alt": "Resultado del test: Laura está en equilibrio frágil, con un índice de bienestar materno de 57 y su rueda de seis áreas",
      "pie": "Tu índice de bienestar y tu rueda"
    },
    {
      "src": "/informes/mama-hoy/2.jpg",
      "alt": "Perfil completo con las seis áreas de la maternidad de 0 a 100 y una frase para cada una",
      "pie": "Las 6 áreas de tu maternidad hoy"
    },
    {
      "src": "/informes/mama-hoy/3.jpg",
      "alt": "Guía práctica para el área de descanso y cuerpo: qué hacer esta semana y frases para decirte",
      "pie": "Tu guía para cuidarte esta semana"
    }
  ],
  "nivel-enfoque": [
    {
      "src": "/informes/nivel-enfoque/1.jpg",
      "alt": "Resultado del test: Camila tiene un enfoque en construcción, con índice de enfoque 57 y su lectura personal",
      "pie": "Tu nivel de enfoque, explicado"
    },
    {
      "src": "/informes/nivel-enfoque/2.jpg",
      "alt": "Mapa de las seis dimensiones de la atención de 0 a 100",
      "pie": "Las 6 dimensiones de tu atención"
    },
    {
      "src": "/informes/nivel-enfoque/3.jpg",
      "alt": "Rutina ideal: el bloque de enfoque con sus pasos de antes, foco, pausa y cierre",
      "pie": "Tu bloque de enfoque, paso a paso"
    }
  ],
  "oratoria": [
    {
      "src": "/informes/oratoria/1.jpg",
      "alt": "Escenario personal de Camila: índice de oratoria 74 de 100, «Orador hábil», con un reflector por cada una de sus ocho dimensiones",
      "pie": "Tu escenario: tu índice de oratoria"
    },
    {
      "src": "/informes/oratoria/2.jpg",
      "alt": "Triángulo de Aristóteles con los puntajes de ethos, pathos y logos y el punto de equilibrio",
      "pie": "Tu equilibrio entre carácter, emoción y razón"
    },
    {
      "src": "/informes/oratoria/3.jpg",
      "alt": "Plan de 21 días de entrenamiento de oratoria con ejercicios diarios de 10 a 15 minutos",
      "pie": "Tu plan de 21 días para hablar mejor"
    }
  ],
  "papa-presente": [
    {
      "src": "/informes/papa-presente/1.jpg",
      "alt": "Resultado del test: Andrés es un papá presente, con un índice de presencia de 70 y su lectura personal",
      "pie": "Tu nivel de presencia como papá"
    },
    {
      "src": "/informes/papa-presente/2.jpg",
      "alt": "Mapa de las seis áreas de la paternidad de 0 a 100, con fortalezas y áreas por fortalecer",
      "pie": "Las 6 áreas de tu paternidad"
    },
    {
      "src": "/informes/papa-presente/3.jpg",
      "alt": "Frases concretas para decirles a los hijos esta semana, agrupadas por área",
      "pie": "Frases para usar con tus hijos"
    }
  ],
  "salud-matrimonio": [
    {
      "src": "/informes/salud-matrimonio/1.jpg",
      "alt": "Portada del resultado de Andrés: perfil Buena base, momento de crecer, con índice de salud de la relación de 67 sobre 100 y su lectura explicada",
      "pie": "El estado de tu matrimonio, en un índice"
    },
    {
      "src": "/informes/salud-matrimonio/2.jpg",
      "alt": "Mapa de los 8 pilares de la relación: puntajes de amistad, conflicto y sentido, y barras de 0 a 100 por pilar con fortalezas marcadas",
      "pie": "Los 8 pilares de su relación, de 0 a 100"
    },
    {
      "src": "/informes/salud-matrimonio/3.jpg",
      "alt": "Lista de frases de reparación para usar en medio de una discusión, cada una con el momento en que conviene decirla",
      "pie": "Frases para reparar después de discutir"
    }
  ],
  "temperamento-hijo": [
    {
      "src": "/informes/temperamento-hijo/1.jpg",
      "alt": "Resultado del test: Julián tiene un temperamento observador, con su lectura explicada en palabras sencillas",
      "pie": "Su temperamento, explicado con claridad"
    },
    {
      "src": "/informes/temperamento-hijo/2.jpg",
      "alt": "Mapa de los nueve rasgos del temperamento de Julián, cada uno en su escala con una explicación",
      "pie": "Los nueve rasgos de su temperamento"
    },
    {
      "src": "/informes/temperamento-hijo/3.jpg",
      "alt": "Guía práctica para el área retadora de acercamiento a lo nuevo: qué hacer en casa y frases para decirle",
      "pie": "Qué hacer en casa y qué decirle"
    }
  ],
  "tiempo-procrastinacion": [
    {
      "src": "/informes/tiempo-procrastinacion/1.jpg",
      "alt": "Portada del informe profesional de Camila con su perfil «Planifica y ejecuta» y sus dos índices",
      "pie": "Tu perfil de tiempo, con tus dos índices"
    },
    {
      "src": "/informes/tiempo-procrastinacion/2.jpg",
      "alt": "Matriz que cruza organización del tiempo y procrastinación, con el punto de la persona en su cuadrante",
      "pie": "Dónde quedas en la matriz de perfiles"
    },
    {
      "src": "/informes/tiempo-procrastinacion/3.jpg",
      "alt": "Tres prioridades personalizadas con objetivo y acciones concretas para empezar",
      "pie": "Tus tres prioridades, con acciones"
    }
  ],
  "vendedor-alto-nivel": [
    {
      "src": "/informes/vendedor-alto-nivel/1.jpg",
      "alt": "Resumen ejecutivo con índice comercial de 72 sobre 100 y nivel «Negociador hábil»",
      "pie": "Tu nivel comercial, en un número"
    },
    {
      "src": "/informes/vendedor-alto-nivel/2.jpg",
      "alt": "Mapa en forma de radar con las siete dimensiones comerciales y su puntaje",
      "pie": "Tus 7 dimensiones de venta"
    },
    {
      "src": "/informes/vendedor-alto-nivel/3.jpg",
      "alt": "Caja de herramientas con frases listas para usar con clientes y cuándo usarlas",
      "pie": "Frases listas para tus ventas"
    }
  ]
}

export function muestrasDe(id: string): Muestra[] {
  return MUESTRAS[id] ?? []
}
