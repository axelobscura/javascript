import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getJavascriptNews, getNoticiaBySlug } from '../../../lib/noticias'
import ArticleTools from '../../components/ArticleTools'
import NewsCard from '../../components/NewsCard'
import SplitText from '../../components/SplitText'

export const revalidate = 900

type PageProps = {
  params: { slug: string }
}

export async function generateMetadata({ params }: PageProps) {
  const noticia = await getNoticiaBySlug(params.slug)
  if (!noticia) {
    return { title: 'Noticia no encontrada — JavaScript México' }
  }

  return {
    title: `${noticia.titulo} — JavaScript México`,
    description: noticia.resumen,
  }
}

export async function generateStaticParams() {
  const { noticias } = await getJavascriptNews()
  return noticias.map((item) => ({ slug: item.slug }))
}

const outlineBtn =
  'border border-js-yellow/50 px-8 py-3.5 font-display text-sm font-medium tracking-widest text-js-ink uppercase transition-colors hover:border-js-yellow hover:bg-js-yellow/10'
const primaryBtn =
  'bg-js-yellow px-8 py-3.5 font-display text-sm font-bold tracking-widest text-js-black uppercase transition-transform hover:scale-[1.02]'

export default async function NoticiaDetalle({ params }: PageProps) {
  const noticia = await getNoticiaBySlug(params.slug)

  if (!noticia) {
    notFound()
  }

  const { noticias } = await getJavascriptNews()
  const relacionadas = noticias
    .filter((item) => item.slug !== noticia.slug)
    .slice(0, 3)

  const idioma = noticia.idioma === 'en' ? 'Inglés' : 'Español'

  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 pt-10 md:px-8 md:pt-14">
      <nav
        aria-label="Ruta de navegación"
        className="flex flex-wrap items-center gap-3 font-display text-[11px] uppercase tracking-[0.25em] text-js-muted"
      >
        <Link href="/" className="transition-colors hover:text-js-yellow">
          Inicio
        </Link>
        <span aria-hidden className="h-1 w-1 rotate-45 bg-js-yellow" />
        <Link href="/noticias" className="transition-colors hover:text-js-yellow">
          Noticias
        </Link>
        <span aria-hidden className="h-1 w-1 rotate-45 bg-js-yellow" />
        <span className="text-js-ink">{noticia.categoria}</span>
      </nav>

      <header className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.3em] text-js-yellow">
            {noticia.categoria} · {noticia.fuente}
            {noticia.idioma === 'en' ? ' · EN' : ''}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.75rem,7vw,6.5rem)] font-black uppercase leading-[0.88] tracking-tight text-js-ink">
            <SplitText text={noticia.titulo} />
          </h1>
          <p
            data-r
            className="mt-6 max-w-xl text-lg font-light leading-relaxed text-js-muted sm:text-xl"
          >
            {noticia.resumen}
          </p>
          <div
            data-r
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-js-muted"
          >
            {noticia.autor ? (
              <span>
                Por <b className="font-medium text-js-ink">{noticia.autor}</b>
              </span>
            ) : null}
            <time dateTime={noticia.fechaIso}>{noticia.fecha}</time>
          </div>
        </div>

        <figure data-r className="relative overflow-hidden bg-js-surface">
          {noticia.imagen ? (
            // External news images; plain <img> avoids remote domain config.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={noticia.imagen}
              alt=""
              className="aspect-[4/3] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[4/3] items-end bg-js-yellow p-6">
              <span className="font-display text-[10rem] font-black leading-none text-js-black">
                {noticia.categoria.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm text-js-muted">
            <span>{noticia.fuente}</span>
            {noticia.pais ? (
              <span className="font-display text-[11px] uppercase tracking-[0.25em]">
                {noticia.pais}
              </span>
            ) : null}
          </figcaption>
        </figure>
      </header>

      <div className="mt-16 grid gap-12 border-t border-js-rule pt-12 lg:grid-cols-[280px_1fr]">
        <aside data-r className="h-fit border border-js-rule p-6 lg:sticky lg:top-28">
          <h4 className="font-display text-xs uppercase tracking-[0.3em] text-js-yellow">
            Ficha
          </h4>
          <dl className="mt-6 space-y-5 text-sm">
            <div>
              <dt className="font-display text-[11px] uppercase tracking-[0.25em] text-js-muted">
                Fuente
              </dt>
              <dd className="mt-1 text-js-ink">{noticia.fuente}</dd>
            </div>
            <div>
              <dt className="font-display text-[11px] uppercase tracking-[0.25em] text-js-muted">
                Publicada
              </dt>
              <dd className="mt-1 text-js-ink">{noticia.fecha}</dd>
            </div>
            <div>
              <dt className="font-display text-[11px] uppercase tracking-[0.25em] text-js-muted">
                Categoría
              </dt>
              <dd className="mt-1 text-js-ink">{noticia.categoria}</dd>
            </div>
            <div>
              <dt className="font-display text-[11px] uppercase tracking-[0.25em] text-js-muted">
                Idioma
              </dt>
              <dd className="mt-1 text-js-ink">{idioma}</dd>
            </div>
            <div>
              <dt className="font-display text-[11px] uppercase tracking-[0.25em] text-js-muted">
                Autor
              </dt>
              <dd className="mt-1 text-js-ink">{noticia.autor ?? '—'}</dd>
            </div>
          </dl>
          <Link
            href="/noticias"
            className="mt-8 inline-flex font-display text-[11px] uppercase tracking-[0.28em] text-js-yellow transition-opacity hover:opacity-80"
          >
            ← Todas las noticias
          </Link>
        </aside>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-display text-[11px] uppercase tracking-[0.3em] text-js-muted">
              Nota
            </p>
            <ArticleTools />
          </div>

          <div id="articulo-cuerpo" className="mt-8 [--article-scale:1]">
            <p
              data-r
              className="font-serif text-[calc(1.35rem*var(--article-scale))] leading-relaxed text-js-ink"
            >
              {noticia.resumen}
            </p>

            <blockquote
              data-r
              className="my-14 border-y border-js-rule py-10 text-center"
            >
              <p className="font-serif text-[calc(1.9rem*var(--article-scale))] italic leading-snug text-js-ink">
                “{noticia.titulo}”
              </p>
              <cite className="mt-6 block font-display text-[11px] not-italic uppercase tracking-[0.3em] text-js-yellow">
                {noticia.fuente}
              </cite>
            </blockquote>

            <p
              data-r
              className="max-w-prose text-base font-light leading-relaxed text-js-muted"
            >
              Currents proporciona un resumen corto de la nota. Para el contenido
              completo, visita la fuente original.
            </p>
          </div>

          <div data-r className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={noticia.url}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryBtn}
            >
              Leer en la fuente
            </a>
            <Link href="/noticias" className={outlineBtn}>
              Más noticias
            </Link>
          </div>
        </div>
      </div>

      {relacionadas.length > 0 ? (
        <section className="mt-24 border-t border-js-rule pt-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-4xl font-black uppercase leading-none tracking-tight text-js-ink sm:text-6xl">
              Más noticias
            </h2>
            <Link
              href="/noticias"
              className="font-display text-[11px] uppercase tracking-[0.28em] text-js-muted transition-colors hover:text-js-yellow"
            >
              Todas las noticias →
            </Link>
          </div>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {relacionadas.map((item, i) => (
              <li key={item.id}>
                <NewsCard noticia={item} index={i} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  )
}
