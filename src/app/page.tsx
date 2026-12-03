import Image from 'next/image'
import Link from 'next/link'
import { getJavascriptNews } from '../lib/mediastack'
import NewsCard from './components/NewsCard'
import SiteShell from './components/SiteShell'
import SplitText from './components/SplitText'

export const revalidate = 3600

// Long headlines get a smaller size so the hero always fits one screen.
function headlineSize(text: string) {
  if (text.length > 110) return 'text-[clamp(1.9rem,3.2vw,3.4rem)]'
  if (text.length > 70) return 'text-[clamp(2.2rem,4vw,4.2rem)]'
  return 'text-[clamp(2.6rem,5.4vw,5.6rem)]'
}

const crumb =
  'underline decoration-1 underline-offset-2 hover:text-js-yellow'

export default async function Home() {
  const { noticias } = await getJavascriptNews()
  const destacada = noticias[0] ?? null
  const ultimas = noticias.slice(1, 4)

  const titulo = destacada?.titulo ?? 'El hub de noticias JavaScript en español'
  const resumen =
    destacada?.resumen ??
    'Frameworks, herramientas y tendencias del ecosistema — filtrado para la comunidad hispanohablante.'

  return (
    <SiteShell>
      <main>
        <section className="grid min-h-[calc(100vh-var(--topbar-h))] lg:grid-cols-2">
          {/* Text column */}
          <div className="order-2 flex items-center px-6 py-12 sm:px-10 lg:order-1 lg:px-[clamp(1.5rem,4vw,4.5rem)]">
            <div className="w-full max-w-[36rem]">
              <nav
                aria-label="Ruta"
                className="flex flex-wrap items-center gap-2 text-[11px] font-semibold"
              >
                <Link href="/" className={crumb}>
                  Portada
                </Link>
                <span aria-hidden className="h-1.5 w-1.5 bg-js-ink" />
                <Link href="/noticias" className={crumb}>
                  {destacada?.categoria ?? 'Noticias'}
                </Link>
                <span aria-hidden className="h-1.5 w-1.5 bg-js-ink" />
                <span>{destacada ? 'Destacada' : 'Inicio'}</span>
              </nav>

              <span className="mt-9 inline-block bg-js-yellow px-2 py-1 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-js-black">
                {destacada ? 'Nota destacada' : 'JavaScript México'}
              </span>

              <h1
                className={`mt-4 font-display font-black uppercase leading-[0.88] tracking-tight text-js-ink ${headlineSize(
                  titulo
                )}`}
              >
                {destacada ? (
                  <Link
                    href={`/noticias/${destacada.slug}`}
                    className="line-clamp-5 transition-colors hover:text-js-yellow"
                  >
                    {titulo}
                  </Link>
                ) : (
                  <SplitText text={titulo} />
                )}
              </h1>

              <p className="mt-6 line-clamp-4 font-serif text-[1.05rem] leading-relaxed text-js-ink">
                {resumen}
              </p>

              <div className="mt-8 flex items-center justify-between gap-4 border-y border-js-ink py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0d0d0d] font-display text-lg font-black uppercase text-js-yellow"
                  >
                    {(destacada?.fuente ?? 'JS').charAt(0)}
                  </span>
                  <div className="min-w-0 text-[11px] leading-snug">
                    <p className="truncate font-bold">
                      {destacada
                        ? `Fuente: ${destacada.fuente}`
                        : 'Actualizado cada hora'}
                    </p>
                    <p className="truncate text-js-muted">
                      {destacada
                        ? `${destacada.autor ? `${destacada.autor} · ` : ''}${destacada.fecha}`
                        : 'Hecho en CDMX'}
                    </p>
                  </div>
                </div>
                <Link
                  href={destacada ? `/noticias/${destacada.slug}` : '/noticias'}
                  className="shrink-0 border border-js-ink px-3 py-2 font-display text-xs font-extrabold uppercase tracking-[0.14em] transition-colors hover:bg-js-ink hover:text-js-void"
                >
                  {destacada ? 'Leer nota' : 'Ver noticias'} →
                </Link>
              </div>
            </div>
          </div>

          {/* Image column */}
          <div className="group relative order-1 min-h-[16rem] overflow-hidden bg-[#0d0d0d] lg:order-2 lg:min-h-0">
            {destacada?.imagen ? (
              // External news images; plain <img> avoids remote domain config.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={destacada.imagen}
                alt=""
                className="photo-bw absolute inset-0 h-full w-full object-cover group-hover:scale-[1.03]"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-[#0d0d0d]">
                <Image
                  src="/javascript-logo.svg"
                  alt=""
                  width={320}
                  height={320}
                  priority
                  className="h-1/2 w-auto max-w-[60%]"
                />
              </div>
            )}
            <p className="absolute bottom-0 right-0 max-w-full truncate bg-js-yellow px-3 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-js-black">
              {destacada
                ? `${destacada.fuente}, ${destacada.fecha}`
                : 'JavaScript México, desde 2026'}
            </p>
          </div>
        </section>

        <section className="border-t border-js-ink px-6 py-16 sm:px-10 lg:px-[clamp(1.5rem,4vw,4.5rem)]">
          <div className="flex flex-wrap items-end justify-between gap-6" data-r>
            <h2 className="font-display text-4xl font-black uppercase leading-none tracking-tight text-js-ink sm:text-6xl">
              Últimas notas
            </h2>
            <Link
              href="/noticias"
              className="font-display text-xs font-bold uppercase tracking-[0.2em] underline underline-offset-4 transition-colors hover:text-js-yellow"
            >
              Todas las noticias →
            </Link>
          </div>

          {ultimas.length > 0 ? (
            <ul className="mt-12 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
              {ultimas.map((item, i) => (
                <li key={item.id}>
                  <NewsCard noticia={item} index={i} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-12 text-sm text-js-muted">
              Sin notas por ahora. Vuelve más tarde — la API se actualiza cada
              hora.
            </p>
          )}
        </section>
      </main>
    </SiteShell>
  )
}
