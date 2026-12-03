import Link from 'next/link'
import type { CSSProperties } from 'react'
import type { Noticia } from '../../lib/mediastack'

type Props = {
  noticia: Noticia
  featured?: boolean
  index?: number
}

export default function NewsCard({ noticia, featured = false, index = 0 }: Props) {
  const initial = noticia.categoria.charAt(0).toUpperCase()
  const delay = { '--d': `${(index % 3) * 0.08}s` } as CSSProperties

  return (
    <article
      data-r
      style={delay}
      className={`group ${
        featured ? 'md:grid md:grid-cols-2 md:items-center md:gap-12' : ''
      }`}
    >
      <Link href={`/noticias/${noticia.slug}`} className="block">
        <div
          className={`relative overflow-hidden bg-js-surface ${
            featured ? 'aspect-[4/3]' : 'aspect-[3/2]'
          }`}
        >
          {noticia.imagen ? (
            // External news images; plain <img> avoids remote domain config.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={noticia.imagen}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-end bg-js-yellow p-5">
              <span className="font-display text-[9rem] font-black leading-none text-js-black">
                {initial}
              </span>
            </div>
          )}
        </div>

        <div className={featured ? 'mt-0' : 'mt-5'}>
          <span className="font-display text-[11px] uppercase tracking-[0.28em] text-js-yellow">
            {noticia.categoria}
          </span>
          <h3
            className={`mt-2 font-display font-bold uppercase leading-[0.95] text-js-ink transition-colors duration-300 group-hover:text-js-yellow ${
              featured
                ? 'text-4xl sm:text-6xl'
                : 'text-2xl sm:text-3xl'
            }`}
          >
            {noticia.titulo}
          </h3>
          <p
            className={`mt-3 font-light leading-relaxed text-js-muted ${
              featured ? 'text-base sm:text-lg' : 'line-clamp-3 text-sm'
            }`}
          >
            {noticia.resumen}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-js-muted">
            <span className="font-medium text-js-ink">{noticia.fuente}</span>
            <span aria-hidden>·</span>
            <time dateTime={noticia.fechaIso}>{noticia.fecha}</time>
            {noticia.idioma === 'en' ? <span>· EN</span> : null}
          </div>
        </div>
      </Link>
    </article>
  )
}
