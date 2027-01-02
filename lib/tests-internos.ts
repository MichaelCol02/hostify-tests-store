// Tests que viven dentro de la tienda en lugar de en un sitio aparte.
// En store_tests.url van como «interno:<id>» y /t/<intento> los entrega desde
// aquí. Para sumar uno: guarda su HTML en tests-internos/ y agrégalo abajo.
import asertividadV1 from '@/tests-internos/anteriores/asertividad-v1.html'
import caracterBergerV1 from '@/tests-internos/anteriores/caracter-berger-v1.html'
import estiloCrianza from '@/tests-internos/estilo-crianza.html'
import lenguajesAmor from '@/tests-internos/lenguajes-amor.html'
import inteligenciasHijo from '@/tests-internos/inteligencias-hijo.html'
import florecimiento from '@/tests-internos/florecimiento.html'
import intimidadMatrimonio from '@/tests-internos/intimidad-matrimonio.html'
import listoParaAmar from '@/tests-internos/listo-para-amar.html'
import cronotipo from '@/tests-internos/cronotipo.html'
import nivelEnfoque from '@/tests-internos/nivel-enfoque.html'
import calidezFirmeza from '@/tests-internos/calidez-firmeza.html'
import areasVida from '@/tests-internos/areas-vida.html'
import vendedorAltoNivel from '@/tests-internos/vendedor-alto-nivel.html'
import nuestro2027 from '@/tests-internos/nuestro-2027.html'
import cierreAnoFamilia from '@/tests-internos/cierre-ano-familia.html'
import oratoria from '@/tests-internos/oratoria.html'
import caracterBerger from '@/tests-internos/caracter-berger.html'
import asertividad from '@/tests-internos/asertividad.html'
import tiempoProcrastinacion from '@/tests-internos/tiempo-procrastinacion.html'
import apego from '@/tests-internos/apego.html'
import saludMatrimonio from '@/tests-internos/salud-matrimonio.html'
import amorDeTuHijo from '@/tests-internos/amor-de-tu-hijo.html'
import temperamentoHijo from '@/tests-internos/temperamento-hijo.html'
import mamaHoy from '@/tests-internos/mama-hoy.html'
import papaPresente from '@/tests-internos/papa-presente.html'
import cincoGrandes from '@/tests-internos/cinco-grandes.html'
import fortalezasCaracter from '@/tests-internos/fortalezas-caracter.html'
import inteligenciaEmocional from '@/tests-internos/inteligencia-emocional.html'
import donesMotivacionales from '@/tests-internos/dones-motivacionales.html'
import t5Casas from '@/tests-internos/5-casas.html'
import t5Heridas from '@/tests-internos/5-heridas.html'
import t5NivelesLiderazgo from '@/tests-internos/5-niveles-liderazgo.html'
import checkbox5Niveles from '@/tests-internos/checkbox-5-niveles.html'
import disc from '@/tests-internos/disc.html'
import eneagrama from '@/tests-internos/eneagrama.html'
import eneagramaPareja from '@/tests-internos/eneagrama-pareja.html'
import finanzas from '@/tests-internos/finanzas.html'
import hii from '@/tests-internos/hii.html'
import juegoLanzador from '@/tests-internos/juego-lanzador.html'
import { SITIO_CORTO, SITIO_EN_LOS_TESTS } from '@/lib/sitio'
import { VISTA_INFORME } from '@/lib/vista-informe'
import { CAPA_DISENO, CON_CAPA } from '@/lib/capa-diseno'

interface TestInterno {
  html: string
  /** Para dos personas: quien compra recibe un enlace aparte para su pareja. */
  pareja?: boolean
  /** No es un test con informe: es un taller. No lleva el selector práctico / profundo ni PDF. */
  taller?: boolean
  /** Es la puerta de un juego en vivo: la página entrega el pase y el manual. */
  juego?: boolean
}

const TESTS: Record<string, TestInterno> = {
  'estilo-crianza': { html: estiloCrianza },
  'lenguajes-amor': { html: lenguajesAmor },
  'lenguajes-amor-pareja': { html: lenguajesAmor, pareja: true },
  'inteligencias-hijo': { html: inteligenciasHijo },
  florecimiento: { html: florecimiento },
  'intimidad-matrimonio': { html: intimidadMatrimonio },
  'listo-para-amar': { html: listoParaAmar },
  cronotipo: { html: cronotipo },
  'nivel-enfoque': { html: nivelEnfoque },
  'calidez-firmeza': { html: calidezFirmeza },
  'areas-vida': { html: areasVida },
  'vendedor-alto-nivel': { html: vendedorAltoNivel },
  oratoria: { html: oratoria },
  'nuestro-2027': { html: nuestro2027, taller: true },
  'cierre-ano-familia': { html: cierreAnoFamilia, taller: true },
  'stop-en-vivo': { html: juegoLanzador, taller: true, juego: true },
  'sancocho-en-vivo': { html: juegoLanzador, taller: true, juego: true },
  'bingo-en-vivo': { html: juegoLanzador, taller: true, juego: true },
  'caracter-berger': { html: caracterBerger },
  asertividad: { html: asertividad },
  'tiempo-procrastinacion': { html: tiempoProcrastinacion },
  apego: { html: apego },
  'salud-matrimonio': { html: saludMatrimonio },
  'amor-de-tu-hijo': { html: amorDeTuHijo },
  'temperamento-hijo': { html: temperamentoHijo },
  'mama-hoy': { html: mamaHoy },
  'papa-presente': { html: papaPresente },
  'cinco-grandes': { html: cincoGrandes },
  'fortalezas-caracter': { html: fortalezasCaracter },
  'inteligencia-emocional': { html: inteligenciaEmocional },
  'dones-motivacionales': { html: donesMotivacionales },
}

export const PREFIJO_INTERNO = 'interno:'

export function testInterno(url: string): TestInterno | null {
  if (!url.startsWith(PREFIJO_INTERNO)) return null
  const id = url.slice(PREFIJO_INTERNO.length)
  const t = TESTS[id]
  if (!t) return null
  // La dirección escrita dentro del test (imagen para compartir, enlaces) es la actual.
  let html = t.html.split(SITIO_EN_LOS_TESTS).join(SITIO_CORTO)
  // La capa va al final del <head>, después de los estilos del test, para mandar sobre ellos.
  if (CON_CAPA.has(id) && html.includes('</head>')) html = html.replace('</head>', `${CAPA_DISENO}</head>`)
  return { ...t, html }
}

/** Los tests que vivían en sitios aparte de Netlify. En store_tests conservan su
 *  dirección vieja; la tienda ya entrega esta copia y no depende de aquellos sitios. */
const TRAIDOS: Record<string, string> = {
  '5-casas': t5Casas,
  '5-heridas': t5Heridas,
  '5-niveles-liderazgo': t5NivelesLiderazgo,
  'checkbox-5-niveles': checkbox5Niveles,
  'disc': disc,
  'eneagrama': eneagrama,
  'eneagrama-pareja': eneagramaPareja,
  'finanzas': finanzas,
  'hii': hii,
}

/** Estos cinco guardan el resultado fuera del navegador (una hoja de Google de
 *  Hostify) para armar el informe o el panel del equipo. La persona lo sabe
 *  antes de empezar: un aviso corto, que se cierra con un toque. */
const GUARDAN_FUERA = new Set(['finanzas', 'hii', '5-niveles-liderazgo', '5-casas', 'disc'])
const AVISO_GUARDADO = `<div id="hz-aviso-datos" role="note" style="position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:560px;margin:0 auto;display:flex;gap:16px;align-items:center;padding:16px 16px 16px 24px;border-radius:24px;background:rgba(17,17,17,.88);color:#fff;font:500 14px/1.5 system-ui,-apple-system,sans-serif;box-shadow:0 24px 60px -12px rgba(0,0,0,.4);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)"><span style="flex:1">Al terminar, tu resultado se guarda en el sistema de Hostify para generar tu informe. No se comparte con terceros.</span><button type="button" onclick="this.parentNode.remove()" style="flex:none;border:0;border-radius:999px;padding:8px 16px;background:#fff;color:#111;font:600 14px system-ui,sans-serif;cursor:pointer">Entendido</button></div><style>@media print{#hz-aviso-datos{display:none}}</style>`

export function testTraido(testId: string): string | null {
  const html = TRAIDOS[testId]
  if (!html) return null
  if (!GUARDAN_FUERA.has(testId)) return html
  return html.includes('</body>') ? html.replace('</body>', `${AVISO_GUARDADO}</body>`) : html + AVISO_GUARDADO
}

/** Informes enviados antes de enero de 2027: sus respuestas son de las preguntas
 *  anteriores, así que se dibujan con la versión que la persona respondió.
 *  Solo se usa para abrir esos informes; nunca para responder ni para vender. */
export function versionAnterior(testId: string, estado: Record<string, unknown>): string | null {
  if (testId === 'asertividad' && 'hostify_asertividad_v1' in estado) return asertividadV1
  if (testId === 'caracter-berger' && 'hostify_caracter_berger_v1' in estado) return caracterBergerV1
  return null
}

/** Le cuenta al test, antes de que cargue, si es para dos y quién lo abre. */
export function conContexto(html: string, contexto: Record<string, unknown>) {
  const etiqueta = `<script>window.HOSTIFY=${JSON.stringify(contexto).replace(/</g, '\\u003c')}</script>`
  return html.includes('</head>') ? html.replace('</head>', `${etiqueta}</head>`) : etiqueta + html
}

/** Imprimir desde dentro de la tienda (el test va en un iframe) sale mal en el
 *  celular: el PDF corta o deforma el informe. Si el test está en un iframe,
 *  «Descargar PDF» abre el mismo test en pantalla completa y allí imprime. */
const IMPRESION = `<script>(function(){
  window.__hzPrint = window.print.bind(window);
  if (window.self !== window.top) {
    var original = window.__hzPrint;
    window.print = function () {
      var w = null;
      // Imprime la versión que la persona está viendo: práctica o profunda.
      var v = typeof window.HOSTIFY_VISTA === 'function' ? window.HOSTIFY_VISTA() : 'profundo';
      try { w = window.open(location.pathname + location.search + '#imprimir-' + v, '_blank'); } catch (e) {}
      if (!w) original();
    };
    return;
  }
  if (location.hash.indexOf('#imprimir') !== 0) return;
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  window.addEventListener('load', function () {
    setTimeout(function () { if (typeof window.imprimir === 'function') window.imprimir(); else window.print(); }, 1800);
  });
})();</script>`

/** La vista va antes que la impresión: tiene que leer en el enlace qué
 *  versión imprimir antes de que la impresión lo limpie. */
export function conImpresion(html: string) {
  const extra = VISTA_INFORME + IMPRESION
  return html.includes('</head>') ? html.replace('</head>', `${extra}</head>`) : extra + html
}

/** Solo el selector práctico / profundo, para ver un informe recibido. */
export function conVista(html: string) {
  return html.includes('</head>') ? html.replace('</head>', `${VISTA_INFORME}</head>`) : VISTA_INFORME + html
}
