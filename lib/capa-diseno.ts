// Las seis directrices de diseño de la tienda, aplicadas a los tests que
// comparten la misma base (portada .hero, tarjetas .card, resultado .res-hero):
// el número que importa primero, cuadrícula de 8, cuatro tamaños de letra,
// imagen a pantalla completa, vidrio en capas y luz ambiental.
// Va como una capa encima del diseño de cada test, sin tocar su archivo, y
// se apaga sola al imprimir para que el PDF salga limpio.
export const CAPA_DISENO = `<style id="capa-diseno">
/* Capa de las seis directrices: número primero, cuadrícula de 8, cuatro tamaños,
   imagen a pantalla completa, vidrio en capas y luz ambiental. */
html{background:var(--fondo)}
body{background:transparent;line-height:1.5}
body:before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:
 radial-gradient(60% 40% at 0% 24%,color-mix(in srgb,var(--marca) 26%,transparent),transparent 70%),
 radial-gradient(56% 40% at 100% 56%,color-mix(in srgb,var(--acento) 30%,transparent),transparent 70%),
 radial-gradient(64% 40% at 24% 100%,color-mix(in srgb,var(--marca) 16%,transparent),transparent 70%),var(--fondo)}
/* 4 · imagen a pantalla completa, 6 · luz ambiental */
.hero{position:relative;overflow:hidden}
.hero:before,.hero:after{content:"";position:absolute;border-radius:50%;filter:blur(96px);pointer-events:none}
.hero:before{width:480px;height:480px;left:-160px;top:-200px;background:var(--marca);opacity:.6}
.hero:after{width:400px;height:400px;right:-120px;bottom:-200px;background:var(--acento);opacity:.42}
.hero .in{position:relative;z-index:1;max-width:880px;padding:32px 24px 64px}
.hero .in{min-height:88svh;display:flex;flex-direction:column;justify-content:flex-end;padding-bottom:80px}
body:has(#intro[style*="none"]) .hero .in{min-height:0;padding-bottom:64px}
body:has(#intro[style*="none"]) .hero :is(.stats,p,.puntos){display:none}
body:has(#intro[style*="none"]) .hero h1{font-size:1.5rem;line-height:1.33;margin:0}
.hero .marca{font-size:.75rem;margin-bottom:16px}
.hero h1{font-size:clamp(2.5rem,10vw,4.5rem);line-height:1;letter-spacing:-.03em;margin-bottom:16px}
.hero p{font-size:1rem;max-width:560px}
.puntos{gap:8px;margin:0 0 16px}
/* 1 · el número que importa, 5 · vidrio en capas */
.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:32px;padding:8px;border-radius:24px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px)}
.stats>div{padding:16px;border-radius:16px;min-width:0}
.stats>div:first-child{grid-column:1/-1;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.2)}
.stats b{font-size:1rem;line-height:1.5}
.stats>div:first-child b{font-size:clamp(4rem,18vw,6rem);line-height:1;letter-spacing:-.04em}
.stats span{font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.72)}
@media(max-width:719px){.stats{grid-template-columns:1fr;gap:0}.stats>div:not(:first-child){display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:8px 16px}.stats>div:first-child{margin-bottom:8px}.stats>div:not(:first-child) span{text-align:right}}
@media(min-width:720px){.stats{grid-template-columns:1.4fr 1fr 1fr 1fr;max-width:800px}.stats>div:first-child{grid-column:auto;grid-row:1}.stats>div{display:flex;flex-direction:column;justify-content:flex-end}}
/* 2 · cuadrícula de 8 */
.wrap{position:relative;z-index:1;max-width:880px;margin-top:-48px;padding:0 16px 64px}
.card{background:rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.9);border-radius:24px;padding:32px;margin-bottom:16px;-webkit-backdrop-filter:blur(24px) saturate(1.4);backdrop-filter:blur(24px) saturate(1.4);box-shadow:inset 0 1px 0 #fff,0 24px 48px -24px color-mix(in srgb,var(--marca2,var(--marca)) 40%,transparent)}
.campo{margin-bottom:24px}.lab{margin-bottom:8px}
.chips{gap:8px}.chip{padding:8px 16px}
.btns{gap:8px;margin-top:24px}.btn{padding:16px 24px}
.barra{height:8px;margin-bottom:8px}.paso{margin-bottom:16px}
.escala{gap:8px}.escala button{padding:16px 0;border-radius:16px}
.opciones button{padding:16px;margin-bottom:8px;border-radius:16px}
.escala button,.opciones button,.chip,input[type=text]{background:rgba(255,255,255,.64)}
.nav{gap:8px;margin-top:16px}
.grid2{gap:16px}.fc2{gap:8px;margin-top:8px}.fc2 div{padding:8px 16px;border-radius:16px}
.patron,.nota,.ctx,.guia{padding:16px;border-radius:16px}.patron{margin-bottom:8px}.nota,.ctx,.guia{margin-top:16px}
.frase{padding:8px 16px;margin:8px 0;border-radius:16px}.libro{gap:16px;padding:16px;margin-top:16px;border-radius:16px}
.fc2 div,.frase,.ctx:not(.tuyo),.guia{background:rgba(255,255,255,.56);border:1px solid rgba(255,255,255,.9)}
.rasgo{padding:24px 0 8px}.dia{gap:16px;padding:8px 0}.semana{padding-top:16px;margin-top:16px}
.cita{padding:8px 0 8px 16px;margin:16px 0}
/* 3 · cuatro tamaños: 12, 16, 24 y el titular */
.ceja,.paso,.polos,.faceta,.fc2 small,.tabla th,.ctx small,.pie,.guardado,.aviso,.rasgo .cab span,.escala button{font-size:.75rem}
.lab,.chip,.opciones button,.lectura,.frase,.dia,.ctx p,.tabla,.nota,.fc2,.res-hero .lema,.res-hero .sub,.ejes span,h3,.guia h4,.rasgo .cab b,.dia b{font-size:1rem}
h2,.preg,.escala button b{font-size:1.5rem;line-height:1.33}
.ceja{margin-bottom:8px}h2{margin-bottom:16px}h3{margin:24px 0 8px}.preg{margin:8px 0 24px}
/* resultado: el titular primero, sobre luz */
.res-hero{border-radius:24px;padding:48px 32px 32px;margin-bottom:16px}
.res-hero:before{content:"";position:absolute;left:-120px;bottom:-160px;width:320px;height:320px;border-radius:50%;background:var(--marca);opacity:.5;filter:blur(72px)}
.res-hero h2{font-size:clamp(2.5rem,11vw,4.5rem);line-height:1;letter-spacing:-.03em;margin-bottom:16px}
.ejes{gap:8px;margin-top:24px}.ejes span{padding:8px 16px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
@media(max-width:600px){.card{padding:24px 16px}.res-hero{padding:40px 24px 24px}.escala button{font-size:.75rem;padding:16px 0}}
@media print{body:before,.res-hero:before{display:none}.wrap{margin-top:0}.card{background:#fff;border-color:var(--linea);box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}.fc2 div,.frase,.ctx:not(.tuyo),.guia{background:var(--fondo);border-color:transparent}.ejes span{-webkit-backdrop-filter:none;backdrop-filter:none}}
</style>`

/** Los tests construidos sobre esa base. Los demás tienen diseño propio. */
export const CON_CAPA = new Set([
  'cinco-grandes', 'florecimiento', 'fortalezas-caracter', 'inteligencia-emocional',
  'intimidad-matrimonio', 'mama-hoy', 'nivel-enfoque', 'papa-presente', 'temperamento-hijo',
  'amor-de-tu-hijo', 'calidez-firmeza', 'cronotipo', 'estilo-crianza', 'inteligencias-hijo',
  'lenguajes-amor', 'lenguajes-amor-pareja', 'listo-para-amar', 'salud-matrimonio',
  'dones-motivacionales', 'apego',
])
