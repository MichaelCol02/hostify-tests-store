// Fechas de fin de año, en hora de Colombia (UTC-5).
// La nieve cae hasta la medianoche del 31 de diciembre; a esa hora entra
// la bienvenida al 2027, que se queda hasta el 15 de enero.
export const MEDIANOCHE_2027 = Date.UTC(2027, 0, 1, 5, 0, 0)
export const NIEVE_DESDE = Date.UTC(2026, 11, 1, 5, 0, 0)
export const BIENVENIDA_HASTA = Date.UTC(2027, 0, 16, 5, 0, 0)

export type Festivo = 'nieve' | '2027' | null

/** Qué toca ahora. Con ?festivo=nieve o ?festivo=2027 en la dirección se puede ver antes. */
export function festivoAhora(ahora = Date.now(), forzar?: string | null): Festivo {
  if (forzar === 'nieve' || forzar === '2027') return forzar
  if (forzar === 'no') return null
  if (ahora >= MEDIANOCHE_2027) return ahora < BIENVENIDA_HASTA ? '2027' : null
  return ahora >= NIEVE_DESDE ? 'nieve' : null
}
