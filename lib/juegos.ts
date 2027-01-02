/** Dónde vive cada juego en vivo. La dirección es pública (ahí mismo está la
 *  demostración gratis); lo que se vende es el pase que quita los límites. */
export const JUEGOS_SITIO: Record<string, { url: string; clave: string }> = {
  'stop-en-vivo': { url: 'https://stop-en-vivo.netlify.app/', clave: 'stop' },
  'sancocho-en-vivo': { url: 'https://stop-en-vivo.netlify.app/sancocho/', clave: 'sancocho' },
  'bingo-en-vivo': { url: 'https://stop-en-vivo.netlify.app/bingo/', clave: 'bingo' },
}

export const sitioDe = (testId: string) => JUEGOS_SITIO[testId]

/** El test de la tienda que corresponde a la clave que manda el juego. */
export function testDeClave(clave: string | null) {
  return Object.entries(JUEGOS_SITIO).find(([, j]) => j.clave === clave)?.[0]
}
