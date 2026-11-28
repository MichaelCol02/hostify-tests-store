import { NextResponse, NextRequest } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { getCatalogTest } from '@/lib/catalog'
import { PASE_INCLUYE, prefijoNotaPase } from '@/lib/pase'
import { crearCodigosPase } from '@/lib/pase-codigos'
import { estaPublicado, fechaLarga } from '@/lib/catalog'

export const dynamic = 'force-dynamic'

/** Los códigos del pase total de quien pregunta. Solo los suyos: la marca del
 *  código lleva su identificador, y el identificador sale de su sesión. */
export async function GET(req: NextRequest) {
  const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '')
  if (!token) return NextResponse.json({ error: 'sin_sesion' }, { status: 401 })

  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '')
  const { data } = await supabase.auth.getUser(token)
  const usuario = data?.user?.id
  if (!usuario) return NextResponse.json({ error: 'sin_sesion' }, { status: 401 })

  // Completa los códigos que falten: los de tests que se registraron después de la compra.
  const { data: compras } = await supabaseAdmin
    .from('credit_transactions')
    .select('wompi_reference')
    .eq('user_id', usuario)
    .eq('pack_id', 'pase')
  for (const c of compras ?? []) {
    if (c.wompi_reference) await crearCodigosPase(usuario, c.wompi_reference).catch(() => 0)
  }

  const { data: filas, error } = await supabaseAdmin
    .from('coupons')
    .select('code, test_id, used_count, max_uses, expires_at')
    .like('note', `${prefijoNotaPase(usuario)}%`)
    .order('created_at', { ascending: true })
  if (error) return NextResponse.json({ error: 'no_disponible' }, { status: 500 })

  const codigos = (filas ?? []).map((f) => {
    const test = f.test_id ? getCatalogTest(f.test_id) : undefined
    return {
      codigo: f.code as string,
      testId: f.test_id as string,
      test: test?.name ?? f.test_id,
      paraDos: (test?.people ?? 1) > 1,
      usado: (f.used_count as number) >= (f.max_uses as number),
      disponibleDesde: test && !estaPublicado(test) ? fechaLarga(test) : null,
      vence: f.expires_at as string | null,
    }
  })
  // En el orden del pase: primero los que ya están a la venta, luego los nuevos.
  codigos.sort((a, b) => PASE_INCLUYE.indexOf(a.testId) - PASE_INCLUYE.indexOf(b.testId))
  return NextResponse.json({ codigos })
}
