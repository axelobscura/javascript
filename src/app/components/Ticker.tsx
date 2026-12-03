import Link from 'next/link'
import { getJavascriptNews } from '../../lib/mediastack'

// Server component: headlines come from the same cached Mediastack request
// the news pages use, so this adds no extra API calls.
export default async function Ticker() {
  const { noticias } = await getJavascriptNews()
  const items = noticias.slice(0, 10)

  return (
    <div
      className="ticker"
      role="region"
      aria-label="Titulares de última hora"
    >
      <div className="ticker-label">Última hora</div>
      <div className="ticker-track">
        {items.length > 0 ? (
          <div className="ticker-run">
            {[...items, ...items].map((item, i) => {
              const duplicate = i >= items.length
              return (
                <Link
                  key={`${item.id}-${i}`}
                  href={`/noticias/${item.slug}`}
                  tabIndex={duplicate ? -1 : 0}
                  aria-hidden={duplicate || undefined}
                >
                  {item.titulo}
                </Link>
              )
            })}
          </div>
        ) : (
          <p className="px-4 text-xs text-[#a3a39b]">
            Sin titulares por ahora
          </p>
        )}
      </div>
    </div>
  )
}
