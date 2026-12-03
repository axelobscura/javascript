import Link from 'next/link'
import { getJavascriptNews, type Noticia } from '../../lib/mediastack'
import NewsCard from '../components/NewsCard'
import SplitText from '../components/SplitText'

export const revalidate = 3600

type PageProps = {
  searchParams?: { q?: string }
}

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function matches(noticia: Noticia, query: string) {
  const haystack = normalize(
    `${noticia.titulo} ${noticia.resumen} ${noticia.fuente} ${noticia.categoria}`
  )
  return haystack.includes(normalize(query))
}

export default async function Noticias({ searchParams }: PageProps) {
  const { noticias, error, sourceNote } = await getJavascriptNews()
  const q = (searchParams?.q ?? '').trim()
  const visibles = q ? noticias.filter((n) => matches(n, q)) : noticias
  const [destacada, ...resto] = visibles

  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 pt-10 md:px-8 md:pt-14">
      <header className="border-b border-js-rule pb-10">
        <p
          data-r
          className="font-display text-xs uppercase tracking-[0.4em] text-js-yellow"
        >
          En vivo · Mediastack
        </p>
        <h1 className="mt-4 font-display text-[clamp(3.5rem,10vw,9rem)] font-black uppercase leading-[0.85] tracking-tight text-js-ink">
          <SplitText text="Noticias JavaScript" />
        </h1>
        <p
          data-r
          className="mt-6 max-w-2xl text-base font-light leading-relaxed text-js-muted sm:text-lg"
        >
          Lo último del ecosistema JS, curado en español para desarrolladores en
          México y Latinoamérica.
        </p>
        {sourceNote ? (
          <p className="mt-3 text-sm font-light text-js-muted/80">{sourceNote}</p>
        ) : null}

        <form
          action="/noticias"
          method="get"
          role="search"
          data-r
          className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="buscar-noticias" className="sr-only">
            Buscar noticias
          </label>
          <input
            id="buscar-noticias"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Buscar por tema, framework o fuente"
            className="flex-1 border border-js-rule bg-js-surface px-4 py-3 text-js-ink outline-none transition-colors placeholder:text-js-muted/60 focus:border-js-yellow"
          />
          <button
            type="submit"
            className="bg-js-yellow px-8 py-3 font-display text-sm font-bold uppercase tracking-widest text-js-black transition-transform hover:scale-[1.02]"
          >
            Buscar
          </button>
        </form>

        {q ? (
          <p className="mt-4 text-sm text-js-muted">
            {visibles.length} resultado{visibles.length === 1 ? '' : 's'} para “
            <span className="text-js-ink">{q}</span>”{' '}
            <Link
              href="/noticias"
              className="ml-2 font-display text-[11px] uppercase tracking-[0.25em] text-js-yellow hover:opacity-80"
            >
              Limpiar
            </Link>
          </p>
        ) : null}
      </header>

      {error ? (
        <div className="mt-12 border border-js-yellow/30 bg-js-yellow/5 px-5 py-6">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-js-yellow">
            No se pudieron cargar las noticias
          </p>
          <p className="mt-2 text-sm font-light text-js-muted">{error}</p>
        </div>
      ) : null}

      {!error && visibles.length === 0 ? (
        <div className="mt-12 border border-js-rule px-5 py-6">
          <p className="font-display text-sm uppercase tracking-[0.2em] text-js-muted">
            {q ? 'Sin resultados para esta búsqueda' : 'Sin resultados por ahora'}
          </p>
          <p className="mt-2 text-sm font-light text-js-muted">
            {q
              ? 'Prueba con otro término o limpia la búsqueda.'
              : 'Vuelve más tarde — la API se actualiza cada hora.'}
          </p>
        </div>
      ) : null}

      {destacada ? (
        <section className="border-b border-js-rule py-12">
          <NewsCard noticia={destacada} featured />
        </section>
      ) : null}

      {resto.length > 0 ? (
        <ul className="grid gap-x-8 gap-y-14 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {resto.map((item, i) => (
            <li key={item.id}>
              <NewsCard noticia={item} index={i} />
            </li>
          ))}
        </ul>
      ) : null}
    </main>
  )
}
