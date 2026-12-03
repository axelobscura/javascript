import Link from 'next/link'

// Inverted band (ink background, paper text) in both themes, with film grain.
export default function NewsBand() {
  return (
    <section className="grain mt-24 overflow-hidden bg-js-ink text-js-void">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:items-end md:px-8 md:py-24">
        <div data-r>
          <p className="font-display text-xs uppercase tracking-[0.35em] opacity-70">
            Ecosistema JS en español
          </p>
          <h2 className="mt-4 font-display text-6xl font-black uppercase leading-[0.88] tracking-tight sm:text-8xl">
            Mantente
            <br />
            al día
          </h2>
        </div>
        <div data-r style={{ '--d': '0.1s' } as React.CSSProperties}>
          <p className="max-w-md text-lg font-light leading-relaxed opacity-80">
            Frameworks, runtimes y herramientas del ecosistema JavaScript, con
            notas curadas cada hora para la comunidad hispanohablante.
          </p>
          <Link
            href="/contacto"
            className="mt-8 inline-flex bg-js-yellow px-8 py-3.5 font-display text-sm font-bold uppercase tracking-widest text-js-black transition-transform hover:scale-[1.02]"
          >
            Escríbenos
          </Link>
        </div>
      </div>
    </section>
  )
}
