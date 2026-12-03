import Link from 'next/link'
import { getJavascriptNews } from '../lib/noticias'
import HeroSlider from './components/HeroSlider'
import NewsCard from './components/NewsCard'
import SiteShell from './components/SiteShell'

export const revalidate = 900

export default async function Home() {
  const { noticias } = await getJavascriptNews()
  // The top stories rotate through the hero; the list below shows the next ones.
  const heroItems = noticias.slice(0, 5)
  const ultimas = noticias.slice(5, 8)

  return (
    <SiteShell>
      <main>
        <HeroSlider items={heroItems} />

        {ultimas.length > 0 || noticias.length === 0 ? (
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
              <ul className="mt-12 grid gap-x-[18px] gap-y-10 md:grid-cols-2 xl:grid-cols-3">
                {ultimas.map((item, i) => (
                  <li key={item.id}>
                    <NewsCard noticia={item} index={i} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-12 text-sm text-js-muted">
                Sin notas por ahora. Vuelve más tarde — la API se actualiza
                cada hora.
              </p>
            )}
          </section>
        ) : null}
      </main>
    </SiteShell>
  )
}
