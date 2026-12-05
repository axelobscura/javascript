import Link from 'next/link'
import {
  articulosHistoricos,
  temaLabel,
  type ArticuloLink,
} from '../../data/articulos'

const grupos: { id: ArticuloLink['tema']; titulo: string; intro: string }[] = [
  {
    id: 'javascript',
    titulo: 'JavaScript temprano',
    intro:
      'Textos y anuncios que marcaron cómo pasamos de un lenguaje de formularios a la plataforma del web.',
  },
  {
    id: 'ai',
    titulo: 'Orígenes de la IA',
    intro:
      'Piezas fundacionales del campo — del nombre “artificial intelligence” a la arquitectura transformer.',
  },
  {
    id: 'js-ai',
    titulo: 'JavaScript × IA',
    intro:
      'Los primeros puentes serios para correr machine learning en el navegador y en Node.',
  },
]

export default function Articulos() {
  return (
    <main className="relative mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <header className="border-b border-js-rule pb-12">
        <p className="font-display text-xs uppercase tracking-[0.4em] text-js-yellow">
          Archivo · Lecturas
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-gradient-js sm:text-6xl">
          Primeras notas de JavaScript e IA
        </h1>
        <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-js-muted sm:text-lg">
          Una selección de enlaces a noticias, ensayos y papers tempranos: el
          nacimiento de JS, los orígenes de la inteligencia artificial y cuando
          ambos empezaron a cruzarse en la web.
        </p>
      </header>

      <div className="mt-4 space-y-16 pt-12">
        {grupos.map((grupo) => {
          const items = articulosHistoricos.filter((a) => a.tema === grupo.id)
          return (
            <section key={grupo.id} aria-labelledby={`grupo-${grupo.id}`}>
              <p className="font-display text-[10px] uppercase tracking-[0.35em] text-js-yellow">
                {temaLabel[grupo.id]}
              </p>
              <h2
                id={`grupo-${grupo.id}`}
                className="mt-3 font-display text-2xl font-bold tracking-tight text-js-ink sm:text-3xl"
              >
                {grupo.titulo}
              </h2>
              <p className="mt-3 max-w-2xl text-sm font-light leading-relaxed text-js-muted sm:text-base">
                {grupo.intro}
              </p>

              <ul className="mt-8 border-t border-js-rule">
                {items.map((item) => (
                  <li key={item.id} className="border-b border-js-rule">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col gap-3 py-8 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-10"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="font-display text-[11px] uppercase tracking-[0.25em] text-js-yellow">
                            {item.año}
                          </span>
                          <span className="text-xs text-js-muted">
                            {item.fuente}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-js-ink transition-colors group-hover:text-js-yellow sm:text-2xl">
                          {item.titulo}
                        </h3>
                        <p className="mt-2 max-w-2xl text-sm font-light leading-relaxed text-js-muted">
                          {item.resumen}
                        </p>
                      </div>
                      <span
                        aria-hidden
                        className="shrink-0 font-display text-sm font-bold uppercase tracking-[0.2em] text-js-muted transition-colors group-hover:text-js-yellow"
                      >
                        Leer →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      <aside className="mt-16 border border-js-rule bg-js-surface px-6 py-8 sm:px-8">
        <p className="font-display text-[10px] uppercase tracking-[0.35em] text-js-yellow">
          En vivo
        </p>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-js-ink">
          ¿Buscas lo de hoy?
        </h2>
        <p className="mt-3 max-w-xl text-sm font-light leading-relaxed text-js-muted">
          El feed de noticias se actualiza cada 15 minutos con lo último del
          ecosistema JavaScript.
        </p>
        <Link
          href="/noticias"
          className="mt-6 inline-flex bg-js-yellow px-6 py-3 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-js-black transition-transform hover:scale-[1.02]"
        >
          Ir a noticias →
        </Link>
      </aside>
    </main>
  )
}
