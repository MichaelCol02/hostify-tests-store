import { estaPublicado, getCatalogTest, type CatalogTest } from './catalog'

/** La zona de temporada de la portada. Cada temporada destaca un producto entre
 *  dos fechas y se quita sola al terminar: para la siguiente (Amor y amistad,
 *  Día de la madre…) basta con agregar otra entrada aquí.
 *  Las horas son de Colombia (UTC-5), guardadas en UTC. */
export interface Temporada {
  id: string
  desde: number
  hasta: number
  testId: string
  etiqueta: string
  titulo: string
  texto: string
  puntos: string[]
  boton: string
  /** Hasta cuándo se muestra, dicho en palabras. */
  cierre: string
}

export const TEMPORADAS: Temporada[] = [
  {
    id: 'ano-nuevo-2027',
    desde: Date.UTC(2026, 11, 26, 5, 0, 0),
    hasta: Date.UTC(2027, 1, 16, 4, 59, 59),
    testId: 'nuestro-2027',
    etiqueta: 'Temporada de año nuevo',
    titulo: 'Empiecen 2027 con una cita, no con una lista de pendientes.',
    texto:
      'Un taller para hacer en pareja desde un solo celular. En 90 minutos juegan, agradecen, sueñan y salen con tres metas que se pueden medir.',
    puntos: ['Siete momentos guiados, paso a paso', 'Tres metas con número y plan B', 'Tablero para revisar cada mes del año'],
    boton: 'Ver el taller',
    cierre: 'En portada hasta el 15 de febrero',
  },
]

export function temporadaActiva(ahora = Date.now()): { temporada: Temporada; test: CatalogTest } | null {
  for (const temporada of TEMPORADAS) {
    if (ahora < temporada.desde || ahora > temporada.hasta) continue
    const test = getCatalogTest(temporada.testId)
    if (test && estaPublicado(test, new Date(ahora))) return { temporada, test }
  }
  return null
}
