import type { CatalogTest } from '@/lib/catalog'
import { colorVivo, marcaDe } from '@/lib/marcas'
import { sitioDe } from '@/lib/juegos'
import JuegoDemo from './JuegoDemo'

/** La ficha de un juego en vivo: probarlo, ver para qué sirve y aprender a
 *  dirigirlo en cinco pasos. Todo antes de pagar. */
export default function JuegoVitrina({ test }: { test: CatalogTest }) {
  const j = test.juego
  const sitio = sitioDe(test.id)
  if (!j || !sitio) return null
  const color = colorVivo(marcaDe(test.id, test.name))

  return (
    <>
      <section id="demo" className="scroll-mt-20 py-16 sm:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Míralo antes de comprarlo</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-5xl">{j.promesa}</h2>
            <p className="mt-4 text-lg text-ink-500">La demostración es gratis y sin registro: {j.demo.toLowerCase()}.</p>
          </div>
          <div className="mt-10">
            <JuegoDemo url={sitio.url} nombre={j.corto} limite={j.demo} color={color} />
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="container-x grid gap-6 lg:grid-cols-[1fr,1.4fr]">
          {/* El número que importa: desde cuántas personas. */}
          <div className="relative overflow-hidden rounded-[2rem] p-8 text-white shadow-lift sm:p-10" style={{ background: marcaDe(test.id, test.name).profundo }}>
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-50 blur-[80px]" style={{ background: color }} />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">Para grupos desde</p>
              <p className="mt-2 font-display text-8xl font-semibold leading-none tracking-tightest sm:text-9xl">{j.desde}</p>
              <p className="mt-2 text-lg text-white/70">personas, y de ahí para arriba.</p>
              <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-white/50">Una partida</dt>
                  <dd className="mt-1 text-base font-semibold">{j.partida}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-white/50">Tu pase</dt>
                  <dd className="mt-1 text-base font-semibold">3 días, salas sin límite</dd>
                </div>
              </dl>
            </div>
          </div>
          <div className="rounded-[2rem] bg-white p-8 shadow-soft ring-1 ring-black/[0.05] sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color }}>Te salva cuando necesitas</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {j.sirve.map((s) => (
                <li key={s} className="flex items-start gap-3 text-[17px] leading-snug text-ink-700">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[15px] leading-relaxed text-ink-500">{test.idealFor}</p>
          </div>
        </div>
      </section>

      <section className="bg-ink-100 py-16 sm:py-24">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Manual de instrucciones</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-5xl">{j.pasos.length} pasos y ya están jugando.</h2>
            <p className="mt-4 text-lg text-ink-500">No necesitas ser animador ni saber de tecnología. Si sabes compartir pantalla, sabes dirigirlo.</p>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {j.pasos.map((p, i) => (
              <li key={p.t} className="flex flex-col rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/[0.05]">
                <span className="font-display text-5xl font-semibold leading-none tracking-tight" style={{ color }}>{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold leading-snug">{p.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
