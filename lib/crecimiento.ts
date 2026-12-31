/** Las 12 áreas de la zona gratuita y los tests que ayudan a profundizar en cada una. */
export interface Area {
  id: string
  nombre: string
  detalle: string
  /** Cielo, centro y suelo del paisaje. */
  colores: [string, string, string]
  tests: string[]
}

export const AREAS: Area[] = [
  { id: 'sanidad', nombre: 'Sanidad', detalle: 'Esperanza, cuidado y descanso', colores: ['#7DB8A4', '#3F8C8A', '#2B5F75'], tests: ['5-heridas', 'florecimiento'] },
  { id: 'prosperidad', nombre: 'Prosperidad', detalle: 'Provisión y administración', colores: ['#D9B25A', '#B07F3A', '#6E5235'], tests: ['finanzas'] },
  { id: 'libertad', nombre: 'Libertad mental', detalle: 'Miedo, ansiedad, culpa y paz', colores: ['#8FB7D9', '#4F86B8', '#2F4F86'], tests: ['inteligencia-emocional', '5-heridas'] },
  { id: 'familia', nombre: 'Familia y matrimonio', detalle: 'Amor, hogar y crianza', colores: ['#E69A8D', '#C85F78', '#8B3F75'], tests: ['salud-matrimonio', 'estilo-crianza'] },
  { id: 'futuro', nombre: 'Futuro y decisiones', detalle: 'Dirección y oportunidades', colores: ['#7C9BD6', '#5468B5', '#3C3F85'], tests: ['areas-vida', 'nivel-enfoque'] },
  { id: 'trabajo', nombre: 'Trabajo y negocios', detalle: 'Liderazgo, clientes y problemas', colores: ['#B9A27A', '#8A6F4A', '#54432F'], tests: ['vendedor-alto-nivel', 'tiempo-procrastinacion'] },
  { id: 'relaciones', nombre: 'Relaciones', detalle: 'Límites, perdón y conversaciones', colores: ['#E3A0B5', '#B8648F', '#74407A'], tests: ['asertividad', 'apego'] },
  { id: 'identidad', nombre: 'Identidad', detalle: 'Valor, dignidad y aceptación', colores: ['#E9A15B', '#C9622F', '#8F3F4E'], tests: ['cinco-grandes', 'fortalezas-caracter'] },
  { id: 'espera', nombre: 'Espera y tiempos', detalle: 'Paciencia y confianza', colores: ['#A7A0D6', '#6F64B0', '#433C7C'], tests: ['florecimiento'] },
  { id: 'obstaculos', nombre: 'Obstáculos', detalle: 'Cambios, pérdidas y puertas cerradas', colores: ['#8E9BB3', '#5E6A8C', '#3B4266'], tests: ['inteligencia-emocional'] },
  { id: 'gratitud', nombre: 'Gratitud', detalle: 'Reconocer lo que sí existe', colores: ['#F3B562', '#E27D55', '#A9486F'], tests: ['florecimiento'] },
  { id: 'proposito', nombre: 'Propósito', detalle: 'Sentido, dones y servicio', colores: ['#86C29A', '#4E9A78', '#2E6660'], tests: ['dones-motivacionales', 'areas-vida'] },
]

/** Dirección de la app Declaro con confianza. Mientras esté vacía, la zona no enlaza a ella. */
export const DECLARO_URL = /^https:\/\//.test(process.env.NEXT_PUBLIC_DECLARO_URL ?? '') ? process.env.NEXT_PUBLIC_DECLARO_URL! : ''
