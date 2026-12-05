export type Proyecto = {
  id: string
  name: string
  tag: string
  year: string
  description: string
  stack: string[]
  href: string
  external?: boolean
  visual: 'mesh' | 'stripes' | 'orbit' | 'terminal' | 'editorial' | 'signal'
}

export type TrendingSite = {
  id: string
  name: string
  trend: string
  year: string
  note: string
  href: string
  /** Local preview under /public/proyectos — real site captures, not CSS moods. */
  image: string
  /** Brand accent shown as a color bar under the screenshot. */
  accent: string
  mood: 'neon-brand' | 'bento' | 'type' | 'dark-glow' | 'world-3d' | 'product'
}

export const proyectos: Proyecto[] = [
  {
    id: 'js-mexico',
    name: 'JavaScript México',
    tag: 'News hub',
    year: '2026',
    description:
      'Hub futurista de noticias JS en español: feed en vivo, detalle de artículos y currículum bilingüe con identidad yellow/black.',
    stack: ['Next.js', 'TypeScript', 'Currents API', 'Tailwind'],
    href: '/',
    visual: 'mesh',
  },
  {
    id: 'linear-inspired',
    name: 'Pulseboard',
    tag: 'SaaS UI',
    year: '2025',
    description:
      'Interfaz de product ops con tipografía densa, estados en tiempo real y navegación tipo command palette — inspirada en Linear.',
    stack: ['React', 'Framer Motion', 'GraphQL', 'Radix'],
    href: 'https://linear.app',
    external: true,
    visual: 'signal',
  },
  {
    id: 'stripe-press',
    name: 'Volt Pay',
    tag: 'Fintech',
    year: '2025',
    description:
      'Landing de pagos con hero full-bleed, gradientes atmosféricos y storytelling de producto al estilo Stripe Press.',
    stack: ['Next.js', 'Three.js', 'CSS', 'Vercel'],
    href: 'https://stripe.com',
    external: true,
    visual: 'stripes',
  },
  {
    id: 'awwwards-folio',
    name: 'Obscura Studio',
    tag: 'Portfolio',
    year: '2024',
    description:
      'Portfolio de estudio con scroll cinematográfico, tipografía display y transiciones de sección — vibes Awwwards.',
    stack: ['GSAP', 'WebGL', 'Nuxt', 'Lenis'],
    href: 'https://www.awwwards.com',
    external: true,
    visual: 'editorial',
  },
  {
    id: 'vercel-ship',
    name: 'Shipyard',
    tag: 'Developer platform',
    year: '2024',
    description:
      'Marketing + docs de plataforma edge: grid técnico, dark UI y CTAs de alto contraste al estilo Vercel.',
    stack: ['Next.js', 'MDX', 'Turborepo', 'Edge'],
    href: 'https://vercel.com',
    external: true,
    visual: 'terminal',
  },
  {
    id: 'raycast-ext',
    name: 'Command Ring',
    tag: 'Productivity',
    year: '2023',
    description:
      'Experiencia tipo launcher con búsqueda fuzzy, atajos y paneles flotantes — referencia Raycast / Arc.',
    stack: ['Electron', 'React', 'TypeScript', 'SQLite'],
    href: 'https://www.raycast.com',
    external: true,
    visual: 'orbit',
  },
]

/** Galería de sitios con diseño web en tendencia (referencias externas vivas). */
export const trendingGallery: TrendingSite[] = [
  {
    id: 'lando-norris',
    name: 'Lando Norris',
    trend: 'Brand athlete',
    year: '2025',
    note: 'Awwwards Site of the Year: paleta fluorescente, WebGL y storytelling on/off track.',
    href: 'https://landonorris.com',
    image: '/proyectos/lando-norris.jpg',
    accent: '#C8FF00',
    mood: 'neon-brand',
  },
  {
    id: 'messenger-abeto',
    name: 'Messenger',
    trend: 'WebGL world',
    year: '2025',
    note: 'Juego 3D en el navegador de abeto — Developer Site of the Year en Awwwards.',
    href: 'https://messenger.abeto.co',
    image: '/proyectos/messenger-abeto.jpg',
    accent: '#7C5CFF',
    mood: 'world-3d',
  },
  {
    id: 'dropbox-brand',
    name: 'Dropbox Brand',
    trend: 'Type system',
    year: '2025',
    note: 'Guidelines que se leen como producto: jerarquía clara, tipografía variable, cero ruido.',
    href: 'https://brand.dropbox.com',
    image: '/proyectos/dropbox-brand.jpg',
    accent: '#0061FF',
    mood: 'type',
  },
  {
    id: 'linear',
    name: 'Linear',
    trend: 'Dark SaaS',
    year: '2026',
    note: 'Dark by default, densidad editorial y microinteracciones que se sienten nativas.',
    href: 'https://linear.app',
    image: '/proyectos/linear.jpg',
    accent: '#5E6AD2',
    mood: 'product',
  },
  {
    id: 'stripe',
    name: 'Stripe',
    trend: 'Bento grid',
    year: '2026',
    note: 'El estándar de bento + prueba con cifras fechadas y un CTA que no se pierde.',
    href: 'https://stripe.com',
    image: '/proyectos/stripe.jpg',
    accent: '#635BFF',
    mood: 'bento',
  },
  {
    id: 'huly',
    name: 'Huly',
    trend: 'Glow / shaders',
    year: '2025',
    note: 'Atmósfera con luz y materiales sobre negro — la línea que evoluciona el glow de 2025.',
    href: 'https://huly.io',
    image: '/proyectos/huly.jpg',
    accent: '#F97316',
    mood: 'dark-glow',
  },
  {
    id: 'figma',
    name: 'Figma',
    trend: 'Product narrative',
    year: '2026',
    note: 'Marketing de producto con ritmo, demos embebidas y tipografía que carga la marca.',
    href: 'https://www.figma.com',
    image: '/proyectos/figma.jpg',
    accent: '#A259FF',
    mood: 'product',
  },
  {
    id: 'bruno-simon',
    name: 'Bruno Simon',
    trend: 'Creative portfolio',
    year: '2024',
    note: 'Portfolio jugable en 3D: el clasicazo de creative developer que sigue inspirando.',
    href: 'https://bruno-simon.com',
    image: '/proyectos/bruno-simon.jpg',
    accent: '#FF5E3A',
    mood: 'world-3d',
  },
]
