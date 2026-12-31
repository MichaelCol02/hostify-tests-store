import { publicados } from '@/lib/catalog'
import Portada from './Portada'

/** Imagen a pantalla completa hecha con las portadas de los tests, en movimiento
 *  lento. Va detrás de un título; `claro` la funde con el fondo claro de la página. */
export default function MuroPortadas({ claro = false, className = 'h-[56rem]' }: { claro?: boolean; className?: string }) {
  const tests = publicados()
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 overflow-hidden ${className}`}>
      <div className={`absolute -inset-x-16 -top-8 flex -rotate-3 flex-col gap-4 ${claro ? 'opacity-70 blur-[2px]' : 'opacity-45 blur-[3px] sm:opacity-60 sm:blur-[2px]'}`}>
        {[0, 1, 2, 3, 4].map((f) => {
          const fila = tests.filter((_, i) => i % 5 === f)
          return (
            <div key={f} className="flex w-max gap-4 motion-safe:animate-marquee" style={{ animationDirection: f % 2 ? 'reverse' : 'normal', animationDuration: `${96 + f * 16}s` }}>
              {[...fila, ...fila, ...fila, ...fila].map((t, i) => (
                <Portada key={t.id + i} id={t.id} nombre={t.name} className="aspect-[16/10] w-56 shrink-0 rounded-2xl sm:w-72" />
              ))}
            </div>
          )
        })}
      </div>
      {claro ? (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(251,251,253,.95)_0%,rgba(251,251,253,.86)_50%,rgba(251,251,253,.6)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-ink-50" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(10,10,10,.96)_0%,rgba(10,10,10,.88)_50%,rgba(10,10,10,.6)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-ink-900" />
        </>
      )}
    </div>
  )
}
