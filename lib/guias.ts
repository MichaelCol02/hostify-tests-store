// Generado por scripts/guias.mjs: no editar a mano.
export const GUIAS: Record<string, string> = {
  "5-casas": "En un equipo sano no todos hacen lo mismo: cada uno tiene una casa desde la que aporta mejor.",
  "5-heridas": "La armadura que te protegió de niño puede ser lo que hoy te aleja de quienes más quieres.",
  "5-niveles-liderazgo": "El cargo te lo dan. El liderazgo se sube, un nivel encima del otro, y no se salta ninguno.",
  "amor-de-tu-hijo": "Puedes amar muchísimo a tu hijo y que ese amor no le llegue en su idioma.",
  "apego": "La forma en que amas hoy tiene una historia, y también se puede transformar.",
  "areas-vida": "Tu vida no se daña toda a la vez: casi siempre hay un área que está sosteniendo a las demás.",
  "asertividad": "Ser asertivo es decir lo que piensas y necesitas sin pasar por encima de nadie, ni de ti.",
  "calidez-firmeza": "La gente decide rápido dos cosas de ti: si le importas y si puede contar contigo.",
  "caracter-berger": "Tu carácter explica por qué reaccionas, decides y te vinculas como lo haces.",
  "checkbox-5-niveles": "Cincuenta casillas, sí o no. Sin el más o menos que te deja calificarte mejor de lo que estás.",
  "cierre-ano-familia": "El mejor regalo de fin de año es que te escuchen los tuyos.",
  "cinco-grandes": "No eres «complicado» ni «demasiado intenso»: tienes un perfil, y se puede leer.",
  "cronotipo": "No es pereza ni falta de disciplina: tu cuerpo tiene un horario propio.",
  "disc": "No hay perfiles buenos ni malos: hay estilos, y saber cuál es el tuyo cambia cómo trabajas.",
  "dones-motivacionales": "Hay una forma de servir que te nace sin esfuerzo. Ese es tu don, y tiene nombre.",
  "eneagrama": "El Eneagrama no te dice qué haces: te muestra por qué lo haces, y qué tan libre eres de eso.",
  "eneagrama-pareja": "No pelean por lo que creen: pelean porque cada uno reacciona distinto cuando hay tensión.",
  "estilo-crianza": "No hay papás perfectos. Hay papás que se conocen.",
  "finanzas": "Tu salud financiera no depende solo de cuánto ganas, sino de cómo piensas y qué necesitas hoy.",
  "florecimiento": "No estar mal no es lo mismo que estar bien. Florecer es otra cosa.",
  "fortalezas-caracter": "Sabes de memoria qué te falta. ¿Y si primero le pones nombre a lo que ya tienes?",
  "hii": "La hospitalidad no se improvisa en la recepción: se entrena de adentro hacia afuera.",
  "inteligencia-emocional": "No se trata de sentir menos, sino de saber qué hacer con lo que sientes.",
  "inteligencias-hijo": "No preguntes qué tan inteligente es tu hijo. Pregunta cómo es inteligente.",
  "intimidad-matrimonio": "Se puede dormir en la misma cama y sentirse lejos. La intimidad se cuida en lo pequeño.",
  "lenguajes-amor": "Todos amamos en un idioma. Casi nunca es el mismo que el de quien amamos.",
  "lenguajes-amor-pareja": "Amar bien no es amar más: es aprender el idioma del otro.",
  "listo-para-amar": "Antes de buscar a la persona correcta, vale la pena saber cómo está tu corazón.",
  "mama-hoy": "Cuidas a todos en la casa. Esta guía pregunta por la única persona que casi nadie mira: tú.",
  "nivel-enfoque": "No te falta tiempo. Te falta atención sin interrupciones.",
  "nuestro-2027": "Un buen año no se improvisa. Se sueña entre dos, con una cita y un solo celular.",
  "oratoria": "Hablar en público no es un don de pocos: es un conjunto de habilidades que se entrenan.",
  "papa-presente": "Estar en la casa no es lo mismo que estar con tus hijos. La diferencia se puede ver.",
  "salud-matrimonio": "Un matrimonio no se daña de un día para otro: se cuida o se descuida en lo pequeño.",
  "temperamento-hijo": "Tu hijo no se porta así por llevarte la contraria: llegó al mundo con su propio temperamento.",
  "tiempo-procrastinacion": "No te falta tiempo ni fuerza de voluntad: te falta entender por qué postergas.",
  "vendedor-alto-nivel": "Vender a alto nivel no es hablar más: es escuchar mejor y cerrar sin presionar."
}

export function guiaDe(id: string) {
  return id in GUIAS ? `/guias/${id}.pdf` : null
}
