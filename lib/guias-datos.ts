import datos from './guias-datos.json'

export interface GuiaContenido {
  gancho: string
  que_es: string
  por_que: string
  dimensiones: { n: string; d: string }[]
  etiqueta_dimensiones?: string
  senales: string[]
  mito: string
  realidad: string
  ejercicio: { titulo: string; pasos: string[] }
  base: string
  con_el_test: string
}

export interface MiniOpcion {
  t: string
  /** Perfil al que suma (mini-test de tipo perfil). */
  k?: string
  /** Puntos de 0 a 3 (mini-test de tipo nivel). */
  p?: number
}

export interface MiniResultado {
  k?: string
  min?: number
  titulo: string
  definicion: string
  falta: string
}

export interface MiniTestDatos {
  titulo: string
  tipo: 'perfil' | 'nivel'
  preguntas: { q: string; opciones: MiniOpcion[] }[]
  resultados: MiniResultado[]
}

const DATOS = datos as unknown as Record<string, { guia: GuiaContenido; mini: MiniTestDatos | null }>

export function datosGuia(id: string) {
  return DATOS[id] ?? null
}
