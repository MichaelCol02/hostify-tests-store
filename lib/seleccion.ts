// Para que quien llega no se pierda entre tantos tests: una selección hecha a
// mano por Michael (y dicha así, como recomendación suya) y un elegidor de tres
// preguntas. No hay reseñas ni cifras inventadas: las estrellas y el «más
// hecho» salen de datos reales y solo aparecen cuando hay suficientes.

/** Top 10 · Selección de Michael. El orden es el de la lista. */
export const SELECCION: { id: string; porque: string }[] = [
  { id: 'oratoria', porque: 'Mi test insignia. Si hablas frente a otros, aquí ves cómo comunicas y qué te falta para mover a la gente.' },
  { id: 'areas-vida', porque: 'La foto completa de tu vida en 12 áreas, y la ruta para construir lo que viene. Es el mejor punto de partida.' },
  { id: 'lenguajes-amor-pareja', porque: 'Los dos lo responden y ven por qué a veces el amor no llega aunque sí se dé.' },
  { id: '5-heridas', porque: 'Corto y directo: nombra las armaduras que te pones sin darte cuenta.' },
  { id: 'apego', porque: 'Explica por qué reaccionas como reaccionas cuando alguien te importa.' },
  { id: 'temperamento-hijo', porque: 'Para dejar de pelear con tu hijo y empezar a entenderlo como es.' },
  { id: 'vendedor-alto-nivel', porque: 'Para quien vende: cómo vendes de verdad y qué te separa del siguiente nivel.' },
  { id: 'cinco-grandes', porque: 'El modelo de personalidad con más respaldo científico, explicado sencillo.' },
  { id: 'salud-matrimonio', porque: 'Un chequeo honesto del matrimonio, con lo que ya funciona y lo que conviene cuidar.' },
  { id: 'tiempo-procrastinacion', porque: 'Si sabes lo que tienes que hacer y no lo haces, empieza por aquí.' },
]

export type Para = 'yo' | 'pareja' | 'hijos' | 'trabajo'

export const PREGUNTA_PARA: { id: Para; t: string; d: string; ico: string }[] = [
  { id: 'yo', t: 'Para mí', d: 'Entenderme y crecer', ico: '✦' },
  { id: 'pareja', t: 'Mi pareja', d: 'Amar y convivir mejor', ico: '♥' },
  { id: 'hijos', t: 'Mis hijos', d: 'Criar con intención', ico: '☼' },
  { id: 'trabajo', t: 'Mi trabajo', d: 'Hablar, vender, liderar', ico: '↗' },
]

/** Segunda pregunta según la primera. `tests`: el recomendado y dos alternativas. */
export const PREGUNTA_QUE: Record<Para, { t: string; tests: string[] }[]> = {
  yo: [
    { t: 'Entender mi personalidad', tests: ['cinco-grandes', 'caracter-berger', 'eneagrama'] },
    { t: 'Entender mis emociones y heridas', tests: ['inteligencia-emocional', '5-heridas', 'apego'] },
    { t: 'Ordenar mi vida y mis metas', tests: ['areas-vida', 'florecimiento', 'tiempo-procrastinacion'] },
    { t: 'Encontrar mi propósito', tests: ['dones-motivacionales', 'fortalezas-caracter', '5-casas'] },
  ],
  pareja: [
    { t: 'Sentirnos más amados', tests: ['lenguajes-amor-pareja', 'lenguajes-amor', 'eneagrama-pareja'] },
    { t: 'Entender por qué chocamos', tests: ['apego', 'eneagrama-pareja', 'salud-matrimonio'] },
    { t: 'Cuidar nuestro matrimonio', tests: ['salud-matrimonio', 'intimidad-matrimonio', 'lenguajes-amor-pareja'] },
    { t: 'Prepararme para una relación', tests: ['listo-para-amar', 'apego', 'lenguajes-amor'] },
  ],
  hijos: [
    { t: 'Entender su carácter', tests: ['temperamento-hijo', 'inteligencias-hijo', 'amor-de-tu-hijo'] },
    { t: 'Conectar con él o con ella', tests: ['amor-de-tu-hijo', 'temperamento-hijo', 'estilo-crianza'] },
    { t: 'Revisar cómo estoy criando', tests: ['estilo-crianza', 'calidez-firmeza', 'papa-presente'] },
    { t: 'Cuidarme yo como mamá o papá', tests: ['mama-hoy', 'papa-presente', 'estilo-crianza'] },
  ],
  trabajo: [
    { t: 'Hablar en público', tests: ['oratoria', 'asertividad', 'calidez-firmeza'] },
    { t: 'Vender más', tests: ['vendedor-alto-nivel', 'disc', 'calidez-firmeza'] },
    { t: 'Liderar mejor', tests: ['5-niveles-liderazgo', 'disc', 'calidez-firmeza'] },
    { t: 'Rendir más y procrastinar menos', tests: ['tiempo-procrastinacion', 'nivel-enfoque', 'cronotipo'] },
  ],
}

export type Ritmo = 'rapido' | 'completo'
export const PREGUNTA_RITMO: { id: Ritmo; t: string; d: string }[] = [
  { id: 'rapido', t: 'Algo rápido', d: 'Lo respondo hoy en un rato' },
  { id: 'completo', t: 'Lo más completo', d: 'Quiero ir a fondo' },
]

/** Minutos que toma, según el primer número de la duración («12–15 min» → 12). */
export function minutosDe(duracion: string) {
  const n = parseInt(duracion, 10)
  return Number.isFinite(n) ? n : 15
}

export interface DatoReal {
  /** Personas distintas que lo han hecho. */
  personas: number
  /** Promedio de estrellas, solo si hay suficientes calificaciones. */
  estrellas?: number
  calificaciones: number
}

/** Desde cuántas personas se muestra «de los más hechos». */
export const MIN_PERSONAS = 10
/** Desde cuántas calificaciones se muestran estrellas. */
export const MIN_CALIFICACIONES = 5
