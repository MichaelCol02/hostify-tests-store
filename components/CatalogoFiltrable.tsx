'use client'

import { useEffect, useState } from 'react'
import { publicados } from '@/lib/catalog'
import { TONOS, familiaDe } from '@/lib/tonos'
import TestCard from './TestCard'

// Las categorías del catálogo. Algunas juntan dos familias para que ninguna quede con un solo test.
const FILTROS = [
  { id: 'todos', label: 'Todos', c: '#111111', familias: [], frase: '' },
  { id: 'amor', label: 'Amor y pareja', c: TONOS.amor.c, familias: ['amor'], frase: 'Para entender cómo amas y cómo quieres ser amado.' },
  { id: 'familia', label: 'Familia', c: TONOS.familia.c, familias: ['familia'], frase: 'Para criar con intención y acompañar a tus hijos según quiénes son.' },
  { id: 'yo', label: 'Autoconocimiento', c: TONOS.autoconocimiento.c, familias: ['autoconocimiento'], frase: 'Para entender tu esencia, tus heridas y tu propósito.' },
  { id: 'equipo', label: 'Liderazgo y equipos', c: TONOS.liderazgo.c, familias: ['liderazgo', 'hospitalidad'], frase: 'Para liderar mejor y conocer a las personas con las que trabajas.' },
  { id: 'vida', label: 'Bienestar y dinero', c: TONOS.bienestar.c, familias: ['bienestar', 'dinero'], frase: 'Para ordenar tu vida y tu relación con el dinero.' },
] as const

type FiltroId = (typeof FILTROS)[number]['id']

export default function CatalogoFiltrable() {
  const [sel, setSel] = useState<FiltroId>('todos')
  const tests = publicados()

  // El filtro viaja en el enlace (?f=amor) para poder compartir una categoría.
  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get('f')
    if (f && FILTROS.some((x) => x.id === f)) setSel(f as FiltroId)
  }, [])

  const elegir = (id: FiltroId) => {
    setSel(id)
    const url = new URL(window.location.href)
    if (id === 'todos') url.searchParams.delete('f')
    else url.searchParams.set('f', id)
    window.history.replaceState(null, '', url)
  }

  const de = (id: FiltroId) => {
    const f = FILTROS.find((x) => x.id === id)!
    return id === 'todos' ? tests : tests.filter((t) => (f.familias as readonly string[]).includes(familiaDe(t.id)))
  }
  const actual = FILTROS.find((x) => x.id === sel)!
  const visibles = de(sel)

  return (
    <div>
      {/* La barra de categorías se queda pegada debajo del menú al bajar. */}
      <div className="sticky top-16 z-40 -mx-5 border-b border-black/[0.06] bg-ink-50/85 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8">
        <div role="tablist" aria-label="Categorías" className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {FILTROS.map((f) => {
            const on = f.id === sel
            const n = de(f.id).length
            if (n === 0) return null
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={on}
                onClick={() => elegir(f.id)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                  on ? 'text-white shadow-soft' : 'bg-white text-ink-700 ring-1 ring-black/[0.08] hover:ring-black/20'
                }`}
                style={on ? { background: f.c } : undefined}
              >
                {f.id !== 'todos' && !on && <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: f.c }} />}
                {f.label}
                <span className={`text-xs ${on ? 'text-white/70' : 'text-ink-400'}`}>{n}</span>
              </button>
            )
          })}
        </div>
      </div>

      {actual.frase && (
        <p key={actual.id} className="mt-8 animate-fade-up text-lg text-ink-500">
          <span className="font-semibold" style={{ color: actual.c }}>{actual.label}.</span> {actual.frase}
        </p>
      )}

      <div key={sel + '-g'} className={`grid animate-fade-up gap-x-5 gap-y-10 md:grid-cols-2 lg:grid-cols-3 ${actual.frase ? 'mt-8' : 'mt-10'}`}>
        {visibles.map((t) => (
          <TestCard key={t.id} test={t} />
        ))}
      </div>
    </div>
  )
}
