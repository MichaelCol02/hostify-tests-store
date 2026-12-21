/** Dos versiones de cada informe: la práctica (lo esencial, para leer en
 *  minutos) y la profunda (el informe completo). Se inyecta en todos los tests
 *  internos y no toca cómo calcula cada uno: solo marca qué bloques entran en
 *  la versión práctica y deja cambiar de una a otra, en pantalla y en PDF.
 *
 *  Los tests arman el informe con bloques .card que llevan un rótulo (.ceja).
 *  Por ese rótulo se sabe qué es cada bloque. Los dos informes largos (oratoria
 *  y 12 áreas) usan secciones con id y se eligen por id. */
export const VISTA_INFORME = `<style>
.hz-vista{margin:0 0 1.4rem;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#111}
.hz-v-in{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.8rem;background:#0f0f12;border-radius:22px;padding:.55rem;box-shadow:0 18px 40px -22px rgba(0,0,0,.55)}
.hz-seg{position:relative;display:grid;grid-template-columns:1fr 1fr;flex:1 1 320px;background:rgba(255,255,255,.07);border-radius:16px;padding:4px}
.hz-seg i{position:absolute;top:4px;bottom:4px;left:4px;width:calc(50% - 4px);border-radius:12px;background:#fff;box-shadow:0 6px 18px -6px rgba(0,0,0,.5);transition:transform .45s cubic-bezier(.16,1,.3,1)}
body.hz-profundo .hz-seg i{transform:translateX(100%)}
.hz-seg button{position:relative;z-index:1;appearance:none;border:0;background:none;cursor:pointer;text-align:left;padding:.6rem .9rem;border-radius:12px;color:rgba(255,255,255,.62);font:inherit;transition:color .3s}
.hz-seg button b{display:flex;align-items:center;gap:.45rem;font-size:.98rem;font-weight:700;letter-spacing:-.01em}
.hz-seg button small{display:block;margin-top:.1rem;font-size:.76rem;font-weight:500;opacity:.8}
.hz-seg button[aria-selected="true"]{color:#111}
.hz-seg svg{width:16px;height:16px;flex:none}
.hz-pdf{display:flex;gap:.4rem;flex-wrap:wrap;padding-right:.2rem}
.hz-pdf button{appearance:none;cursor:pointer;display:inline-flex;align-items:center;gap:.4rem;border:1px solid rgba(255,255,255,.16);background:transparent;color:#fff;font:600 .82rem/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;padding:.7rem .95rem;border-radius:999px;transition:background .25s,border-color .25s}
.hz-pdf button:hover{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.3)}
.hz-pdf svg{width:14px;height:14px}
.hz-nota{margin:.65rem .4rem 0;font-size:.82rem;color:#86868b;line-height:1.45}
.hz-puente{display:none;margin:1.6rem 0;border-radius:24px;padding:1.6rem 1.5rem;background:linear-gradient(135deg,#0f0f12,#24242b);color:#fff;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
body.hz-practico .hz-puente{display:block}
.hz-puente small{display:block;font-size:.72rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#ff8a57}
.hz-puente strong{display:block;margin-top:.45rem;font-size:1.35rem;line-height:1.2;letter-spacing:-.02em}
.hz-puente p{margin:.5rem 0 0;color:rgba(255,255,255,.68);font-size:.95rem;line-height:1.5}
.hz-puente ul{list-style:none;margin:1rem 0 0;padding:0;display:flex;flex-wrap:wrap;gap:.4rem}
.hz-puente li{font-size:.8rem;padding:.38rem .7rem;border-radius:999px;background:rgba(255,255,255,.08);color:rgba(255,255,255,.82)}
.hz-puente button{margin-top:1.2rem;appearance:none;border:0;cursor:pointer;background:#ff6b2c;color:#fff;font:700 .92rem/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;padding:.9rem 1.3rem;border-radius:999px;box-shadow:0 10px 30px -10px rgba(255,107,44,.7)}
.hz-etq{display:inline-block;margin:0 0 .6rem;font:700 .68rem/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#86868b}
body.hz-practico .hz-solo-p,body.hz-practico .hz-pp{display:none!important}
body.hz-practico .lnav a.hz-oculto{display:none!important}
.hz-mas{display:none}
body.hz-practico .hz-mas{display:block;margin-top:.9rem;font-size:.88rem;color:#86868b}
@media (max-width:560px){.hz-pdf{width:100%}.hz-pdf button{flex:1;justify-content:center}}
@media print{.hz-vista,.hz-puente{display:none!important}body.hz-practico .salto{break-before:auto!important;page-break-before:auto!important}body.hz-practico .hz-mas{display:none!important}}
</style>
<script>(function(){
  var LLAVE='hostify_vista_informe';
  // Secciones que entran en la versión práctica de los dos informes largos.
  var SECCIONES_P=['l-arbol','l-resumen','l-ruta','l-escenario','l-ia','l-rutas','l-compartir'];
  // Rótulos de bloque, en orden. «uno»: solo entra el primero que coincide.
  var REGLAS=[
    {k:'seguro',re:/seguridad|se lee aparte|^importante$/},
    {k:'mapa',uno:1,re:/^(tu|su) (mapa|rueda|flor|constelacion|lugar en el mapa|perfil completo)|^donde estas|^indice|^tus tres factores|^tus fortalezas firma|^resumen ejecutivo/},
    {k:'lectura',uno:1,recorta:1,re:/^(tu|su) lectura|lenguaje principal|^tu don principal|^tu tipo de caracter|inteligencia principal|^tu arquetipo|^tu virtud dominante|^lectura de tu estilo dominante|\\d+ de 100$/},
    {k:'fuerte',uno:1,re:/fortalezas|lo que aportas|lo que te sostiene|raiz mas firme|raices mas firmes|tus tres prioridades/},
    {k:'clave',re:/motor dominante|motor a vigilar|^tu mapa comercial|^hoy mismo|^en pareja$|^resultado de pareja|^sus dos mapas|^como se cruzan/},
    {k:'plan',uno:1,plan:1,re:/plan de 21|reto de 21/},
    {k:'cierre',re:/^un ultimo mensaje/}
  ];
  function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/^\\s*\\d+\\s*·\\s*/,'').replace(/\\s+/g,' ').trim()}
  function leer(){try{return localStorage.getItem(LLAVE)}catch(e){return null}}
  var vista=(function(){
    var h=location.hash;
    if(h==='#imprimir-practico')return 'practico';
    if(h==='#imprimir-profundo')return 'profundo';
    var g=leer();if(g==='practico'||g==='profundo')return g;
    return window.HOSTIFY_SOLO_INFORME?'profundo':'practico';
  })();
  window.HOSTIFY_VISTA=function(){return vista};
  function poner(v,guardar){
    vista=v;var b=document.body;if(!b)return;
    b.classList.toggle('hz-practico',v==='practico');b.classList.toggle('hz-profundo',v!=='practico');
    document.querySelectorAll('.hz-seg button').forEach(function(x){x.setAttribute('aria-selected',x.getAttribute('data-v')===v?'true':'false')});
    if(guardar){try{localStorage.setItem(LLAVE,v)}catch(e){}}
  }
  function minutos(nodos){var t=0;nodos.forEach(function(n){t+=(n.innerText||n.textContent||'').split(/\\s+/).length});return Math.max(1,Math.round(t/220))}
  var ICO_P='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>';
  var ICO_F='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20"/></svg>';
  var ICO_D='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14"/></svg>';

  function clasificar(r){
    var bloques=[].slice.call(r.children).filter(function(c){return !c.classList.contains('hz-vista')&&!c.classList.contains('hz-puente')});
    var practicos=[],fuera=[];
    var porId=bloques.some(function(c){return /^l-/.test(c.id)})||r.querySelector('section[id^="l-"]');
    if(porId){
      [].slice.call(r.querySelectorAll('[id^="l-"]')).forEach(function(s){
        if(s.closest('.lnav'))return;
        if(SECCIONES_P.indexOf(s.id)>=0)practicos.push(s);
        else{s.classList.add('hz-solo-p');fuera.push(s)}
      });
      r.querySelectorAll('.lnav a[data-sec]').forEach(function(a){a.classList.toggle('hz-oculto',SECCIONES_P.indexOf(a.getAttribute('data-sec'))<0)});
      return {p:practicos,f:fuera};
    }
    var usados={};
    bloques.forEach(function(c){
      if(c.classList.contains('no-imprimir')||c.classList.contains('no-imp')){return}
      if(c.classList.contains('res-hero')||c.classList.contains('portada')){practicos.push(c);return}
      var ceja=c.querySelector(':scope > .ceja, :scope > .eyebrow');
      var t=norm(ceja?ceja.textContent:'');
      var regla=null;
      if(t){for(var i=0;i<REGLAS.length;i++){var g=REGLAS[i];if(g.re.test(t)&&!(g.uno&&usados[g.k])){regla=g;break}}}
      if(!regla){if(c.offsetHeight>0||t){c.classList.add('hz-solo-p');if(t)fuera.push(c)}return}
      usados[regla.k]=1;practicos.push(c);
      if(regla.recorta){var ps=[].slice.call(c.querySelectorAll(':scope > p:not(.suave)'));ps.slice(2).forEach(function(p){p.classList.add('hz-pp')})}
      if(regla.plan){
        var sem=[].slice.call(c.querySelectorAll(':scope > .semana'));
        if(sem.length>1){sem.slice(1).forEach(function(s){s.classList.add('hz-pp')});
          if(!c.querySelector(':scope > .hz-mas')){var m=document.createElement('p');m.className='hz-mas';m.textContent='Esta es tu primera semana. Las otras dos están en la versión profunda.';c.appendChild(m)}}
      }
    });
    return {p:practicos,f:fuera};
  }

  function nombreDe(n){var e=n.querySelector('.ceja, .eyebrow');var s=(e?e.textContent:'').replace(/^\\s*\\d+\\s*·\\s*/,'').trim();return s}

  function aplicar(){
    var r=document.getElementById('resultado');
    if(!r||r.style.display==='none'||!r.children.length)return;
    if(r.querySelector(':scope > .hz-vista')){clasificar(r);return}
    var c=clasificar(r);
    if(!c.f.length)return; // informe corto: no hace falta elegir
    var todos=c.p.concat(c.f);
    var mp=minutos(c.p.map(function(n){return n}));
    var mf=minutos(todos);
    var barra=document.createElement('div');barra.className='hz-vista no-imprimir no-imp';
    barra.innerHTML='<div class="hz-v-in"><div class="hz-seg" role="tablist" aria-label="Versión del informe"><i aria-hidden="true"></i>'+
      '<button type="button" role="tab" data-v="practico"><b>'+ICO_P+'Práctico</b><small>Lo esencial · '+mp+' min</small></button>'+
      '<button type="button" role="tab" data-v="profundo"><b>'+ICO_F+'Profundo</b><small>Todo el detalle · '+mf+' min</small></button></div>'+
      '<div class="hz-pdf"><button type="button" data-pdf="practico">'+ICO_D+'PDF práctico</button><button type="button" data-pdf="profundo">'+ICO_D+'PDF profundo</button></div></div>'+
      '<p class="hz-nota">Puedes cambiar de versión cuando quieras. Las dos salen de tus mismas respuestas.</p>';
    r.insertBefore(barra,r.firstChild);
    var nombres=c.f.map(nombreDe).filter(function(s,i,a){return s&&a.indexOf(s)===i}).slice(0,12);
    var puente=document.createElement('div');puente.className='hz-puente no-imprimir no-imp';
    puente.innerHTML='<small>Versión práctica</small><strong>Lo esencial ya lo tienes. ¿Quieres entender el porqué?</strong>'+
      '<p>La versión profunda suma '+c.f.length+' secciones más'+(mf>mp?', unos '+(mf-mp)+' minutos de lectura':'')+'.</p>'+
      (nombres.length?'<ul>'+nombres.map(function(s){var d=document.createElement('span');d.textContent=s;return '<li>'+d.innerHTML+'</li>'}).join('')+'</ul>':'')+
      '<button type="button" data-v="profundo">Ver mi informe profundo →</button>';
    var ancla=c.p[c.p.length-1];
    r.insertBefore(puente,ancla&&ancla.nextSibling?ancla.nextSibling:null);
    poner(vista,false);
  }

  function descargar(v){
    if(window.self!==window.top){
      var w=null;try{w=window.open(location.pathname+location.search+'#imprimir-'+v,'_blank')}catch(e){}
      if(w)return;
    }
    var antes=vista;poner(v,false);
    var volver=function(){window.removeEventListener('afterprint',volver);poner(antes,false)};
    window.addEventListener('afterprint',volver);
    setTimeout(function(){if(typeof window.imprimir==='function')window.imprimir();else (window.__hzPrint||window.print)()},60);
  }

  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.hz-vista button, .hz-puente button');if(!b)return;
    if(b.hasAttribute('data-pdf')){descargar(b.getAttribute('data-pdf'));return}
    var v=b.getAttribute('data-v');if(!v)return;
    poner(v,true);
    if(b.closest('.hz-puente')){var r=document.getElementById('resultado');if(r)window.scrollTo({top:r.getBoundingClientRect().top+window.pageYOffset-10,behavior:'smooth'})}
  });

  function iniciar(){
    poner(vista,false);
    var r=document.getElementById('resultado');if(!r)return;
    aplicar();
    new MutationObserver(function(){aplicar()}).observe(r,{childList:true,attributes:true,attributeFilter:['style']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();</script>`
