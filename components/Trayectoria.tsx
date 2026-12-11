import Image from 'next/image'

/** Empresas con las que hemos trabajado. El ancho y el alto de cada logo están
 *  calculados para que todos pesen lo mismo a la vista, sean anchos o altos. */
const CLIENTES = [
  { n: 'Hostal Capullo de Seda', src: '/clientes/hostal-capullo-de-seda.jpg', w: 47, h: 64 },
  { n: 'Casa Benavides', src: '/clientes/casa-benavides.jpg', w: 64, h: 64 },
  { n: 'Eproalco', src: '/clientes/eproalco.jpg', w: 96, h: 28 },
  { n: 'Promotora Chicamocha', src: '/clientes/promotora-chicamocha.jpg', w: 96, h: 25 },
  { n: 'Paniagua Abogados', src: '/clientes/paniagua-abogados.jpg', w: 96, h: 39 },
  { n: 'Cirgal Seguros', src: '/clientes/cirgal-seguros.jpg', w: 96, h: 36 },
  { n: 'Hotel Pauché', src: '/clientes/hotel-pauche.jpg', w: 66, h: 63 },
  { n: 'Hotel Anaconda', src: '/clientes/hotel-anaconda.jpg', w: 87, h: 48 },
  { n: 'Hotel La Triada', src: '/clientes/hotel-la-triada.jpg', w: 66, h: 63 },
  { n: '3C Hotels', src: '/clientes/3c-hotels.jpg', w: 80, h: 53 },
  { n: 'New Generation Center', src: '/clientes/new-generation-center.jpg', w: 72, h: 58 },
  { n: 'Time Out', src: '/clientes/time-out.jpg', w: 51, h: 64 },
  { n: 'Cotelco Santander', src: '/clientes/cotelco-santander.jpg', w: 66, h: 63 },
  { n: 'Hotel Ciudad Bonita', src: '/clientes/hotel-ciudad-bonita.jpg', w: 93, h: 45 },
  { n: 'Acicam', src: '/clientes/acicam.jpg', w: 75, h: 56 },
  { n: 'Ópticas Univer', src: '/clientes/opticas-univer.jpg', w: 96, h: 18 },
  { n: 'Bucayba', src: '/clientes/bucayba.jpg', w: 92, h: 46 },
  { n: 'Piatti dal Cielo', src: '/clientes/piatti-dal-cielo.jpg', w: 65, h: 64 },
  { n: 'Wo', src: '/clientes/wo.jpg', w: 64, h: 64 },
  { n: 'Vióptica', src: '/clientes/vioptica.jpg', w: 96, h: 18 },
  { n: 'Crowne Plaza Barranquilla', src: '/clientes/crowne-plaza-barranquilla.jpg', w: 96, h: 38 },
  { n: 'Salsan', src: '/clientes/salsan.jpg', w: 85, h: 50 },
  { n: 'Clínica El Pinar', src: '/clientes/clinica-el-pinar.jpg', w: 49, h: 64 },
  { n: 'Martiva', src: '/clientes/martiva.jpg', w: 94, h: 45 },
  { n: 'Simbrah Parrilla', src: '/clientes/simbrah-parrilla.jpg', w: 80, h: 52 },
  { n: 'Colegio Canadiense', src: '/clientes/colegio-canadiense.jpg', w: 56, h: 64 },
  { n: 'Carnes y Carnes', src: '/clientes/carnes-y-carnes.jpg', w: 66, h: 63 },
  { n: 'Topowa', src: '/clientes/topowa.jpg', w: 63, h: 64 },
  { n: 'Hotel San Juan Internacional', src: '/clientes/hotel-san-juan-internacional.jpg', w: 64, h: 64 },
  { n: 'Holiday Inn Bucaramanga Cacique', src: '/clientes/holiday-inn-bucaramanga-cacique.jpg', w: 96, h: 37 },
  { n: 'Tiny Steps', src: '/clientes/tiny-steps.jpg', w: 96, h: 33 },
  { n: 'Makelo', src: '/clientes/makelo.jpg', w: 87, h: 48 },
  { n: 'EFP', src: '/clientes/efp.jpg', w: 96, h: 30 },
]

export default function Trayectoria({ logos = true }: { logos?: boolean } = {}) {
  return (
    <section className="border-b border-black/[0.06] bg-white py-16 sm:py-20">
      <div className="container-x">
        {/* Quién está detrás */}
        <div className="overflow-hidden rounded-[2.5rem] bg-ink-900 text-white shadow-lift">
          <div className="grid lg:grid-cols-[0.9fr,1.1fr]">
            <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[560px]">
              <Image
                src="/michael-colmenares.jpg"
                alt="Michael Colmenares dando una conferencia con micrófono en mano"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[50%_25%]"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-ink-900/40" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
              <p className="eyebrow">Quién está detrás</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.05] text-white sm:text-5xl">Michael Colmenares</h2>
              <p className="mt-3 text-lg text-white/70">Comunicador social · Life coach de Unilead · Miembro del John Maxwell Team</p>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-base">
                Llevo más de 10 años dedicado al desarrollo de empresas y de su personal. Trabajo de cerca con directivos y
                equipos en hospitalidad, en el área comercial y en desarrollo humano, con foco en las habilidades blandas que
                más mueven resultados: comunicación, oratoria y liderazgo. Cada test de esta tienda nace de ese trabajo.
              </p>
              <ul className="mt-7 flex flex-wrap gap-2">
                {['Hospitalidad', 'Ventas y equipos comerciales', 'Desarrollo humano', 'Comunicación', 'Oratoria', 'Liderazgo'].map((t) => (
                  <li key={t} className="rounded-full bg-white/[0.08] px-3.5 py-1.5 text-sm text-white/80 ring-1 ring-white/10">{t}</li>
                ))}
              </ul>
              <div className="mt-9 flex items-center gap-5 border-t border-white/10 pt-8">
                <p className="font-display text-7xl font-bold leading-none tracking-tightest sm:text-8xl">
                  <span className="align-top text-5xl font-medium text-[#C9A45C] sm:text-6xl">+</span>10
                </p>
                <div>
                  <p className="text-3xl font-bold tracking-wide text-[#C9A45C] sm:text-4xl">AÑOS</p>
                  <p className="mt-1 max-w-[15rem] text-[15px] leading-snug text-white/75 sm:text-base">
                    trabajando con empresas y su personal
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {logos && (
          <>
        <div className="mt-16 text-center">
          <p className="eyebrow">Nuestra trayectoria</p>
          <h2 className="mt-3 text-3xl font-semibold leading-[1.1] sm:text-4xl">Empresas que han confiado en nuestro trabajo.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-500 sm:text-base">
            Hoteles, restaurantes, clínicas, colegios, firmas de abogados y aseguradoras: más de una década ayudando a
            directivos y a sus equipos a crecer.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-4 items-center gap-x-3 gap-y-5 sm:grid-cols-6 sm:gap-x-4 sm:gap-y-8 lg:grid-cols-11">
          {CLIENTES.map((c) => (
            <li key={c.n} className="flex h-12 items-center justify-center sm:h-16">
              <Image
                src={c.src}
                alt={c.n}
                title={c.n}
                width={c.w}
                height={c.h}
                className="max-h-full max-w-full object-contain mix-blend-multiply"
                style={{ width: `${Math.round((c.w / 96) * 100)}%`, maxWidth: c.w, height: 'auto' }}
              />
            </li>
          ))}
        </ul>
          </>
        )}
      </div>
    </section>
  )
}
