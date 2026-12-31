import { estaPublicado, getCatalogTest, type CatalogTest } from './catalog'

/** La zona de temporada de la portada. Cada temporada destaca uno o dos
 *  productos entre dos fechas y se quita sola al terminar: para la siguiente
 *  (Amor y amistad, Día de la madre…) basta con agregar otra entrada aquí.
 *  Las horas son de Colombia (UTC-5), guardadas en UTC. */
export interface Destacado {
  testId: string
  /** Para quién es, en dos o tres palabras. */
  para: string
  titulo: string
  texto: string
  puntos: string[]
  boton: string
}

export interface Temporada {
  id: string
  desde: number
  hasta: number
  etiqueta: string
  titulo: string
  /** Con dos, la zona se parte mitad y mitad. */
  destacados: Destacado[]
  /** Hasta cuándo se muestra, dicho en palabras. */
  cierre: string
}

export const TEMPORADAS: Temporada[] = [
  {
    id: 'ano-nuevo-2027',
    desde: Date.UTC(2026, 11, 26, 5, 0, 0),
    hasta: Date.UTC(2027, 2, 1, 4, 59, 59),
    etiqueta: 'Temporada de año nuevo',
    titulo: 'Empiecen 2027 juntos, no con una lista de pendientes.',
    destacados: [
      {
        testId: 'nuestro-2027',
        para: 'En pareja',
        titulo: 'Una cita para soñar el año.',
        texto: 'En 90 minutos juegan, agradecen, sueñan y salen con tres metas que se pueden medir.',
        puntos: ['Para novios y matrimonios, con o sin hijos', 'Tres metas con número y plan B', 'Tablero para revisar cada mes'],
        boton: 'Ver el taller de pareja',
      },
      {
        testId: 'cierre-ano-familia',
        para: 'En familia o con amigos',
        titulo: 'Una noche para reír y agradecer.',
        texto: 'En 35 minutos, un solo celular pasa por la mesa: risas, gracias y el sueño de cada uno en voz alta.',
        puntos: ['De 2 a 30 personas, del más pequeño al más grande', 'Una declaración y una promesa para cada uno', 'Brindis de cierre, con oración si quieren'],
        boton: 'Ver el taller de familia',
      },
    ],
    cierre: 'En portada hasta el 28 de febrero',
  },
]

export type DestacadoActivo = Destacado & { test: CatalogTest }

export function temporadaActiva(ahora = Date.now()): { temporada: Temporada; destacados: DestacadoActivo[]; test: CatalogTest } | null {
  for (const temporada of TEMPORADAS) {
    if (ahora < temporada.desde || ahora > temporada.hasta) continue
    const destacados = temporada.destacados.flatMap((d) => {
      const test = getCatalogTest(d.testId)
      return test && estaPublicado(test, new Date(ahora)) ? [{ ...d, test }] : []
    })
    // «test» es el primero: lo usa el aviso de arriba de la portada.
    if (destacados.length) return { temporada, destacados, test: destacados[0].test }
  }
  return null
}
