import Link from 'next/link'
import { guiaDe, GUIAS } from '@/lib/guias'

/** Guía gratuita del test: un PDF de dos páginas para entender el tema antes de hacerlo. */
export default function GuiaGratis({ id, nombre }: { id: string; nombre: string }) {
  const href = guiaDe(id)
  if (!href) return null
  return (
    <section className="pb-16">
      <div className="container-x">
        <div data-vida className="relative overflow-hidden rounded-4xl border border-white bg-white/70 p-6 shadow-soft backdrop-blur sm:p-10">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/25 blur-3xl motion-safe:animate-deriva" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[auto,1fr,auto] lg:gap-12">
            <div className="flex items-end gap-3">
              <span className="font-display text-8xl font-bold leading-[0.8] tracking-tightest text-brand">5</span>
              <span className="pb-1 text-sm font-semibold leading-tight text-ink-500">
                preguntas
                <br />
                de muestra
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-deep">Gratis · sin registro</p>
              <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-tighter text-ink sm:text-3xl">Prueba «{nombre}» antes de comprarlo</h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-500">{GUIAS[id]} Responde 5 preguntas, recibe una primera definición de lo que tienes y descarga la guía de dos páginas.</p>
            </div>
            <Link href={`/guias/${id}`} className="btn-dark inline-flex shrink-0 items-center justify-center gap-2 px-7 py-4 text-base">
              Probar la muestra →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
