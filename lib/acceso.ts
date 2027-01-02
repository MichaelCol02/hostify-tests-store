/** Casi todos los tests quedan abiertos 24 horas. Los que incluyen un trabajo
 *  largo después del resultado (escribir un libro, seguir una ruta) necesitan
 *  más días y más aperturas. */
const LARGOS: Record<string, { dias: number; aperturas: number }> = {
  'areas-vida': { dias: 90, aperturas: 300 },
  // El tablero se revisa cada mes, todo el año.
  'nuestro-2027': { dias: 400, aperturas: 1000 },
  // Se compra antes y se juega la noche elegida; el tablero se vuelve a mirar.
  'cierre-ano-familia': { dias: 90, aperturas: 300 },
  // Juegos en vivo: se abren, se prueban y se juegan en la reunión. Tres días
  // dan para ensayar antes y para repetir si algo se cerró por error.
  'stop-en-vivo': { dias: 3, aperturas: 300 },
  'sancocho-en-vivo': { dias: 3, aperturas: 300 },
  'bingo-en-vivo': { dias: 3, aperturas: 300 },
}

export const diasDeAcceso = (testId: string | null | undefined) => (testId ? LARGOS[testId]?.dias : undefined)

export const aperturasDe = (testId: string | null | undefined) => (testId ? LARGOS[testId]?.aperturas : undefined)

/** Cómo se le dice a la persona: «24 horas» o «90 días». */
export function tiempoAbierto(testId: string) {
  const dias = diasDeAcceso(testId)
  return dias ? `${dias} días` : '24 horas'
}
