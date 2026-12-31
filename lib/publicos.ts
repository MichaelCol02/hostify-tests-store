import { TONOS } from './tonos'
import { CONTEXTUAL_PACKS, formatPrecio, packsVigentes, precioPack, textosPrecio } from './pricing'

/** Las páginas de entrada por público: /pareja, /familia y /profesionales.
 *  Todo el texto vive aquí; la forma de la página está en components/LandingPublico. */
export interface Publico {
  id: 'pareja' | 'familia' | 'profesionales'
  metaTitulo: string
  metaDescripcion: string
  color: string
  colorClaro: string
  suave: string
  etiqueta: string
  titular: string
  resaltado: string
  subtitulo: string
  botonPrincipal: string
  botonSecundario: string
  mensajeWhatsApp: string
  garantias: string[]
  dolorEtiqueta: string
  dolorTitulo: string
  dolores: { t: string; r: string }[]
  testsEtiqueta: string
  testsTitulo: string
  testsTexto: string
  tests: string[]
  paquetes: 'pareja' | 'familia' | 'profesionales'
  volumen?: { cuantos: number; para: string; whatsapp: string }[]
  /** Los logos de empresas solo pesan para quien compra para un equipo. */
  logos: boolean
  preciosTitulo: string
  preguntas: { q: string; a: string }[]
  cierre: string
}

const precioPareja = () => {
  const p = packsVigentes(CONTEXTUAL_PACKS).find((k) => k.id === 'pareja')
  return p ? formatPrecio(precioPack(p)) : textosPrecio().desde
}

const NO_SUSCRIPCION = { q: '¿Es una suscripción?', a: 'No. Pagas una sola vez y no se renueva ni se cobra nada más. Tus créditos no vencen.' }

export function getPublico(id: Publico['id']): Publico {
  const precio = textosPrecio()
  if (id === 'pareja') {
    return {
      id,
      metaTitulo: 'Tests para parejas: lenguajes del amor, apego y más — Hostify Tests',
      metaDescripcion: `Entiendan por qué chocan y cómo se aman. Resultado de cada uno, lectura de pareja y plan de 21 días. Desde ${precioPareja()} los dos, pago único.`,
      color: TONOS.amor.c,
      colorClaro: '#FF8FAB',
      suave: TONOS.amor.suave,
      etiqueta: 'Para parejas',
      titular: 'Entiendan por qué chocan.',
      resaltado: 'Y aprendan a amarse mejor.',
      subtitulo: `En unos 15 minutos cada uno reciben su resultado, una lectura de pareja y un plan de 21 días para los dos. Desde ${precioPareja()} los dos, en un solo pago.`,
      botonPrincipal: 'Elegir nuestro test',
      botonSecundario: 'Preguntar por WhatsApp',
      mensajeWhatsApp: 'Hola, vengo de la página de parejas de Hostify Tests y quiero saber qué test nos sirve.',
      garantias: ['Cada uno desde su celular', 'Lectura de pareja', 'Plan de 21 días para los dos'],
      dolorEtiqueta: '¿Les pasa esto?',
      dolorTitulo: 'No es falta de amor. Es que no se están entendiendo.',
      dolores: [
        { t: 'Discutimos siempre por lo mismo', r: 'Muchas veces cada uno da y pide amor en un idioma distinto. Cuando lo ven claro, la misma pelea deja de repetirse.' },
        { t: 'Siento que no me ve', r: 'Cuando sabes cómo recibe amor tu pareja, dejas de adivinar y empiezas a acertar con gestos pequeños.' },
        { t: 'Queremos estar mejor, pero no sabemos por dónde empezar', r: 'Un resultado claro les da un punto de partida y un plan sencillo para los próximos 21 días.' },
      ],
      testsEtiqueta: 'Los tests para parejas',
      testsTitulo: 'Empiecen por el que más les hable hoy.',
      testsTexto: 'Si no saben cuál elegir, empiecen por «Los 5 lenguajes del amor en pareja»: es el más hecho y el que más conversaciones abre.',
      tests: ['lenguajes-amor-pareja', 'nuestro-2027', 'salud-matrimonio', 'eneagrama-pareja', 'apego', 'intimidad-matrimonio', 'listo-para-amar', 'lenguajes-amor'],
      paquetes: 'pareja',
      logos: false,
      preciosTitulo: 'Para los dos, en un solo pago.',
      preguntas: [
        { q: '¿Tenemos que hacerlo juntos?', a: 'No. En «Los 5 lenguajes del amor en pareja» cada uno puede responder en su propio celular, con un enlace que le compartes, o los dos en el mismo. Al final reciben tres lecturas: la de cada uno y una de pareja.' },
        { q: '¿Sirve si somos novios?', a: 'Sí. Los lenguajes del amor y el estilo de apego sirven en cualquier etapa. La salud y la intimidad del matrimonio están pensadas para quienes ya viven juntos.' },
        { q: '¿Y si estamos pasando por una crisis?', a: 'Los tests ayudan a entenderse, pero no reemplazan una terapia. Si están en un momento difícil, les recomendamos buscar acompañamiento profesional.' },
        NO_SUSCRIPCION,
      ],
      cierre: 'Esta misma noche pueden empezar a entenderse mejor.',
    }
  }
  if (id === 'familia') {
    return {
      id,
      metaTitulo: 'Tests para mamás y papás: crianza, temperamento y lenguaje del amor de tu hijo — Hostify Tests',
      metaDescripcion: `Conoce cómo recibe amor tu hijo, su temperamento y tu estilo de crianza. Resultado al instante y plan de 21 días. Desde ${precio.desde}, pago único.`,
      color: TONOS.familia.c,
      colorClaro: '#5FD4C4',
      suave: TONOS.familia.suave,
      etiqueta: 'Para mamás y papás',
      titular: 'Conoce a tu hijo.',
      resaltado: 'Acompáñalo sin adivinar.',
      subtitulo: 'Descubre cómo recibe amor, cuál es su temperamento y qué estilo de crianza estás usando. Resultado al instante, en palabras sencillas, con un plan de 21 días para vivirlo en casa.',
      botonPrincipal: 'Elegir mi test',
      botonSecundario: 'Preguntar por WhatsApp',
      mensajeWhatsApp: 'Hola, vengo de la página de familia de Hostify Tests y quiero saber qué test me sirve.',
      garantias: ['Respondes tú, desde tu celular', 'Resultado al instante', 'Plan de 21 días en casa'],
      dolorEtiqueta: '¿Te pasa esto?',
      dolorTitulo: 'Criar cansa. Hacerlo a ciegas, más.',
      dolores: [
        { t: 'No sé si lo estoy haciendo bien', r: 'La culpa agota. Conocer tu estilo de crianza te muestra lo que ya haces bien y lo poco que conviene ajustar.' },
        { t: 'Mi hijo no reacciona como espero', r: 'Cada niño tiene su temperamento y su manera de recibir amor. Cuando lo conoces, dejas de pelear contra su forma de ser.' },
        { t: 'Llego cansado y no sé cómo conectar', r: 'Pequeños gestos en su idioma valen más que horas sin presencia. El plan de 21 días te da ideas concretas para cada día.' },
      ],
      testsEtiqueta: 'Los tests para familia',
      testsTitulo: 'Uno para conocerlo a él. Otros para conocerte a ti.',
      testsTexto: 'Si es tu primera vez, empieza por «El lenguaje del amor de tu hijo»: lo respondes tú pensando en él y te dice cómo hacer que tu amor le llegue.',
      tests: ['cierre-ano-familia', 'amor-de-tu-hijo', 'temperamento-hijo', 'estilo-crianza', 'inteligencias-hijo', 'mama-hoy', 'papa-presente'],
      paquetes: 'familia',
      logos: false,
      preciosTitulo: 'Un test para cada uno en casa.',
      preguntas: [
        { q: '¿Mi hijo tiene que responder?', a: 'No. Los tests sobre tu hijo los respondes tú, pensando en cómo es él. Así sirven desde los primeros años.' },
        { q: '¿Para qué edades sirven?', a: 'El temperamento, de 2 a 12 años; el lenguaje del amor, de 3 a 14; las inteligencias, de 3 a 17. Los de mamá, papá y estilo de crianza son para ti, tengas hijos de la edad que sea.' },
        { q: '¿Es un diagnóstico psicológico?', a: 'No. Son herramientas de autoconocimiento explicadas en palabras sencillas. Si te preocupa algo de tu hijo, consúltalo con un profesional.' },
        NO_SUSCRIPCION,
      ],
      cierre: 'Hoy puedes empezar a conocer mejor a tu hijo.',
    }
  }
  return {
    id,
    metaTitulo: 'Tests DISC, liderazgo y ventas para coaches y empresas — Hostify Tests',
    metaDescripcion: `Diagnósticos de personalidad, liderazgo, ventas y servicio en español y en pesos, con reporte y plan de acción para cada persona. Desde ${precio.porPersonaEquipo} por test.`,
    color: TONOS.liderazgo.c,
    colorClaro: '#8FB3FF',
    suave: TONOS.liderazgo.suave,
    etiqueta: 'Para coaches, psicólogos y empresas',
    titular: 'Diagnósticos serios para tus procesos.',
    resaltado: 'En español y en pesos.',
    subtitulo: `Personalidad, liderazgo, ventas y servicio: un reporte con plan de acción para cada persona, desde ${precio.porPersonaEquipo} por test. Tú pones el acompañamiento; Hostify pone la herramienta.`,
    botonPrincipal: 'Ver las herramientas',
    botonSecundario: 'Agendar una demo de 20 minutos',
    mensajeWhatsApp: 'Hola Michael, quiero agendar una demo de 20 minutos de Hostify Tests para mi equipo o mis clientes.',
    garantias: ['Sin licencias en dólares', 'Pago único, sin mensualidad', 'Cada persona responde desde su celular'],
    dolorEtiqueta: 'Lo que más nos cuentan',
    dolorTitulo: 'Decidir sobre personas sin datos sale caro.',
    dolores: [
      { t: 'Pago licencias en dólares cada mes', r: 'Aquí pagas en pesos y una sola vez. Los tests no vencen: los usas cuando llega cada cliente o cada nuevo integrante.' },
      { t: 'Contratamos por intuición y nos equivocamos', r: 'Un DISC o un nivel comercial antes de decidir te muestra cómo se comunica, vende y decide cada persona.' },
      { t: 'Mi equipo no se entiende', r: 'Cuando cada uno ve su perfil y el de los demás, las conversaciones difíciles se vuelven más fáciles y los roles más claros.' },
    ],
    testsEtiqueta: 'Las herramientas',
    testsTitulo: 'Para equipos, líderes y procesos de coaching.',
    testsTexto: 'Cada test entrega un reporte amplio y un plan de 21 días. Para empresas, el más pedido es el DISC; para coaches, las 12 áreas de la vida.',
    tests: ['oratoria', 'disc', '5-niveles-liderazgo', 'vendedor-alto-nivel', 'hii', 'areas-vida', 'eneagrama', 'cinco-grandes', 'inteligencia-emocional'],
    paquetes: 'profesionales',
    volumen: [
      { cuantos: 25, para: 'Para coaches, psicólogos y consejeros que acompañan a varios clientes al mes.', whatsapp: 'mis clientes de coaching' },
      { cuantos: 50, para: 'Para equipos medianos, colegios, iglesias o programas de formación.', whatsapp: 'mi equipo' },
      { cuantos: 100, para: 'Para empresas, hoteles y programas corporativos completos.', whatsapp: 'mi empresa' },
    ],
    logos: true,
    preciosTitulo: 'Pruébalo tú primero.',
    preguntas: [
      { q: '¿Cómo les llegan los tests a mis clientes o a mi equipo?', a: 'En los paquetes por volumen te entregamos un código por persona. Cada uno lo usa desde su celular, responde a su ritmo y recibe su propio reporte.' },
      { q: '¿Puedo ver los resultados de mi equipo?', a: 'Cada persona puede guardar su reporte en PDF y compartírtelo. Para programas de empresa armamos además una lectura del equipo completo; pregúntanos en la demo.' },
      { q: '¿Quién está detrás?', a: 'Michael Colmenares, comunicador social, life coach de Unilead y miembro del John Maxwell Team, con más de 10 años acompañando a empresas y a su personal.' },
      { q: '¿Es un diagnóstico psicológico?', a: 'No. Son herramientas de autoconocimiento y desarrollo basadas en modelos reconocidos. Complementan tu criterio profesional; no lo reemplazan.' },
    ],
    cierre: 'Conoce al equipo que ya tienes antes de tomar la próxima decisión.',
  }
}
