import { EMPRESA } from './legal'

/** De dónde viene cada test y a quién se reconoce. Un solo lugar: lo muestran el
 *  propio test, su ficha y la página /legal/fuentes.
 *  Aquí solo va lo que consta. No escribas «preguntas propias» sin poder probarlo. */
const CHAPMAN =
  'Se inspira en la idea de los cinco lenguajes del amor de Gary Chapman («Los 5 lenguajes del amor»). No es el cuestionario oficial. The 5 Love Languages® es marca de su titular'
const MAXWELL =
  'Hace referencia al modelo de John C. Maxwell («Los 5 niveles de liderazgo»). No es la evaluación oficial. El nombre del modelo y del libro pertenecen a sus titulares'
const ENEAGRAMA =
  'El eneagrama de la personalidad es un modelo desarrollado por varios autores, entre ellos Óscar Ichazo y Claudio Naranjo; los grupos de estilo social se deben a Karen Horney y a los autores que la aplicaron al eneagrama'

export const FUENTES: Record<string, string> = {
  oratoria: 'Se inspira en la retórica clásica: Aristóteles y los cinco cánones latinos',
  'vendedor-alto-nivel': 'Se inspira en conceptos generales de negociación y de inteligencia emocional, entre ellos los divulgados por Daniel Goleman',
  'caracter-berger':
    'El cuestionario es obra de Gaston Berger («Traité pratique d’analyse du caractère», Presses Universitaires de France, 1950), sobre la caracterología de Heymans, Wiersma y René Le Senne. Los derechos sobre el cuestionario pertenecen a sus titulares',
  asertividad: 'La lista de derechos asertivos se inspira en Manuel J. Smith («Cuando digo no, me siento culpable»)',
  apego: 'Se basa en la teoría del apego de John Bowlby y Mary Ainsworth y en los modelos de apego adulto de ansiedad y evitación',
  'salud-matrimonio': 'Se inspira en la investigación publicada de John Gottman sobre parejas. No es un instrumento de The Gottman Institute',
  'intimidad-matrimonio': 'Se inspira en la investigación publicada sobre intimidad en la pareja y en los estudios de John Gottman. No es un instrumento de The Gottman Institute',
  'amor-de-tu-hijo':
    'Se inspira en la idea de los lenguajes del amor de los niños, de Gary Chapman y Ross Campbell. No es el cuestionario oficial. The 5 Love Languages® es marca de su titular',
  'lenguajes-amor': CHAPMAN,
  'lenguajes-amor-pareja': CHAPMAN,
  'temperamento-hijo': 'Se basa en el modelo de temperamento de Alexander Thomas y Stella Chess',
  'papa-presente': 'Se inspira en la investigación publicada sobre paternidad, coparentalidad y estrés parental',
  'cinco-grandes': 'Se basa en el modelo de los cinco grandes factores de la personalidad, en los aspectos descritos por Colin DeYoung y en el banco de ítems IPIP, de dominio público',
  'fortalezas-caracter': 'Se basa en la clasificación de fortalezas y virtudes de Christopher Peterson y Martin Seligman. No es la encuesta VIA ni la reemplaza',
  'inteligencia-emocional': 'Se basa en el modelo de inteligencia emocional de Daniel Goleman, a partir de Peter Salovey y John Mayer',
  'dones-motivacionales':
    'Se basa en Romanos 12:6-8. Las citas marcadas como Reina-Valera 1960 son de esa versión: © Sociedades Bíblicas en América Latina, 1960; renovado © Sociedades Bíblicas Unidas, 1988',
  florecimiento: 'Se basa en el modelo PERMA de Martin Seligman, con un pilar añadido de vitalidad',
  'listo-para-amar': 'Se basa en la teoría del apego de John Bowlby y Mary Ainsworth y en los estudios de Cindy Hazan y Phillip Shaver',
  cronotipo: 'Se basa en la investigación de Jim Horne y Olov Östberg sobre matutinidad y vespertinidad, y de Till Roenneberg sobre el desfase social',
  'nivel-enfoque': 'Se inspira en la investigación publicada sobre atención, trabajo profundo y hábitos',
  'calidez-firmeza': 'Se basa en la investigación de Susan Fiske, Amy Cuddy y Peter Glick sobre calidez y competencia',
  'inteligencias-hijo': 'Se basa en la teoría de las inteligencias múltiples de Howard Gardner',
  'estilo-crianza': 'Se basa en la investigación sobre estilos parentales de Diana Baumrind, Eleanor Maccoby y John Martin',
  '5-heridas':
    'Las cinco heridas de la infancia se conocen por la obra de Lise Bourbeau («Las cinco heridas que impiden ser uno mismo»); los esquemas y estilos de afrontamiento vienen de la terapia de esquemas de Jeffrey Young. No es un instrumento oficial de ninguno de ellos',
  disc: 'Se basa en el modelo de cuatro ejes de William Moulton Marston («Emotions of Normal People», 1928). No es el instrumento de ninguna otra empresa de evaluación DISC',
  '5-niveles-liderazgo': MAXWELL,
  'checkbox-5-niveles': MAXWELL,
  eneagrama: ENEAGRAMA,
  'eneagrama-pareja': ENEAGRAMA,
}

/** El reconocimiento de un test, listo para mostrar. Vacío si no cita a nadie. */
export function fuenteDe(id: string): string {
  const f = FUENTES[id]
  if (!f) return ''
  return `${f}. Hostify no está afiliado a los autores citados, a sus editoriales ni a sus organizaciones, ni cuenta con su aval.`
}

export const TITULAR = EMPRESA.razonSocial
export const AVISO_AUTOR = `© 2026 ${TITULAR} · Hostify Tests. El diseño, los informes y los textos propios están protegidos por derecho de autor. Prohibida su copia, venta o distribución sin autorización escrita.`
export const AVISO_USO = 'Es una herramienta de autoconocimiento: no es un diagnóstico ni reemplaza la ayuda de un profesional.'

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Pone el reconocimiento y el aviso de autor al final del test, también en el PDF. */
export function conCreditos(html: string, id: string): string {
  const pie = `<aside id="hz-creditos" style="position:relative;z-index:1;box-sizing:border-box;max-width:680px;margin:32px auto 0;padding:16px 24px 32px;font:400 12px/1.6 system-ui,-apple-system,'Segoe UI',sans-serif;color:#6e6e73;background:#fff;border-radius:16px 16px 0 0;text-align:left;break-inside:avoid">${[fuenteDe(id), AVISO_USO, AVISO_AUTOR]
    .filter(Boolean)
    .map((t) => `<p style="margin:0 0 8px;font-size:12px;line-height:1.6;color:#6e6e73">${esc(t)}</p>`)
    .join('')}</aside>`
  // El último </body>: algunos tests escriben otro dentro de su código.
  const fin = html.lastIndexOf('</body>')
  return fin < 0 ? html + pie : html.slice(0, fin) + pie + html.slice(fin)
}
