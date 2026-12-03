// News feed from the Currents API (free tier: 250 requests/day, attribution and
// a link to the original article are required). Currents forbids keeping
// permanent copies of article content, so nothing is stored: results live only
// in Next's fetch cache, refreshed every 15 minutes and on the Hostinger cron.

export type CurrentsArticle = {
  id: string
  title: string
  description: string | null
  url: string
  author: string | null
  image: string | null
  language: string
  category: string[]
  published: string
}

type CurrentsResponse = {
  status?: string
  news?: CurrentsArticle[]
  msg?: string
  message?: string
}

export type Noticia = {
  id: string
  slug: string
  categoria: string
  titulo: string
  resumen: string
  fecha: string
  fechaIso: string
  url: string
  fuente: string
  idioma: string
  imagen: string | null
  autor: string | null
  pais: string | null
}

// Currents' v1 categories (legacy names), translated for the UI.
const CATEGORIA_ES: Record<string, string> = {
  general: 'General',
  business: 'Negocios',
  economy_business_finance: 'Negocios',
  entertainment: 'Entretenimiento',
  arts_culture_entertainment: 'Entretenimiento',
  health: 'Salud',
  science: 'Ciencia',
  technology: 'Tecnología',
  science_technology: 'Tecnología',
  sports: 'Deportes',
  sport: 'Deportes',
  education: 'Educación',
}

const JS_STRONG =
  /\b(javascript|typescript|ecmascript|node\.?js|nodejs|deno\b|bun\b|pnpm|yarn\b|react(?:\.?js)?|vue(?:\.?js)?|angular(?:\.?js)?|next\.?js|nuxt|svelte|remix|nestjs|express(?:\.?js)?|webpack|vite\b|esbuild|jquery|tc39|webassembly|\bwasm\b|tanstack|axios)\b/i

const NPM_CONTEXT =
  /\b(npm)\b.*\b(package|packages|registry|supply[-\s]?chain|malware|attack|compromise|worm|vuln)|(\b(package|packages|registry|supply[-\s]?chain|malware|attack|compromise|worm)\b.*\b(npm)\b)/i

const NOISE =
  /\bnational product magazine\b|\bmid-year awards\b|\bclassic (song|fight) of the day\b|\bmovie trailer\b/i

const REVALIDATE_SECONDS = 900

function decodeEntities(text: string) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCharCode(parseInt(hex, 16))
    )
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
}

function formatFecha(iso: string) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

function shortHash(input: string) {
  let hash = 0
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0
  }
  return hash.toString(36)
}

function slugify(title: string, url: string) {
  const base = decodeEntities(title)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72)

  return `${base || 'noticia'}-${shortHash(url)}`
}

// Currents does not return a source name, so use the publisher's domain.
function sourceFromUrl(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return 'Fuente original'
  }
}

function isJsRelevant(article: CurrentsArticle) {
  const haystack = decodeEntities(
    `${article.title ?? ''} ${article.description ?? ''}`
  )
  if (NOISE.test(haystack)) return false
  return JS_STRONG.test(haystack) || NPM_CONTEXT.test(haystack)
}

function categoriaDe(article: CurrentsArticle) {
  const first = article.category?.[0] ?? ''
  return CATEGORIA_ES[first] ?? (first ? first.charAt(0).toUpperCase() + first.slice(1) : 'Noticia')
}

function toNoticia(article: CurrentsArticle, index: number): Noticia {
  const titulo = decodeEntities(article.title?.trim() || 'Sin título')
  const fuente = sourceFromUrl(article.url)
  const resumen = decodeEntities(
    article.description?.trim() ||
      `Fuente: ${fuente}. Abre el enlace para leer la nota completa.`
  )

  return {
    id: `${article.id || article.url}-${index}`,
    slug: slugify(titulo, article.url),
    categoria: categoriaDe(article),
    titulo,
    resumen,
    fecha: formatFecha(article.published ?? ''),
    fechaIso: article.published ?? '',
    url: article.url,
    fuente,
    idioma: article.language,
    imagen: article.image || null,
    autor: article.author ? decodeEntities(article.author) : null,
    pais: null,
  }
}

function rankArticles(articles: CurrentsArticle[]) {
  return [...articles].sort((a, b) => {
    const aEs = a.language === 'es' ? 1 : 0
    const bEs = b.language === 'es' ? 1 : 0
    if (aEs !== bEs) return bEs - aEs

    return (
      new Date(b.published ?? 0).getTime() - new Date(a.published ?? 0).getTime()
    )
  })
}

// Keep only unique URLs; Currents can return the same story more than once.
function uniqueByUrl(articles: CurrentsArticle[]) {
  const seen = new Set<string>()
  return articles.filter((article) => {
    if (seen.has(article.url)) return false
    seen.add(article.url)
    return true
  })
}

async function requestNews(keywords: string) {
  const apiKey = process.env.CURRENTS_API_KEY
  if (!apiKey) {
    return {
      articles: [] as CurrentsArticle[],
      error: 'Falta CURRENTS_API_KEY en .env.local',
    }
  }

  // Currents' search returns up to 20 results per request on the free plan.
  // Language is not filtered: JS news in Spanish is scarce, so Spanish items are
  // ranked first instead (see rankArticles).
  const search = new URLSearchParams({
    keywords,
    page_size: '20',
  })
  const url = `https://api.currentsapi.services/v1/search?${search.toString()}`

  try {
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: 'application/json',
      },
      next: { revalidate: REVALIDATE_SECONDS, tags: ['noticias'] },
    })

    const json = (await res.json().catch(() => ({}))) as CurrentsResponse

    if (!res.ok) {
      const detail = json.msg ?? json.message
      return {
        articles: [] as CurrentsArticle[],
        error:
          res.status === 429
            ? 'Límite diario de Currents alcanzado. Se reintentará en el próximo ciclo.'
            : res.status === 401
              ? 'Clave de Currents inválida. Revisa CURRENTS_API_KEY.'
              : detail ?? `Currents respondió ${res.status}`,
      }
    }

    return {
      articles: (json.news ?? []).filter(isJsRelevant),
      error: null as string | null,
    }
  } catch (err) {
    return {
      articles: [] as CurrentsArticle[],
      error: err instanceof Error ? err.message : 'Error al consultar Currents',
    }
  }
}

export async function getJavascriptNews(): Promise<{
  noticias: Noticia[]
  error: string | null
  sourceNote: string | null
}> {
  // One request per refresh keeps us far under the 250/day free cap.
  const { articles, error } = await requestNews('javascript')

  const ranked = rankArticles(uniqueByUrl(articles))
  const hasEnglish = ranked.some((a) => a.language === 'en')
  const hasSpanish = ranked.some((a) => a.language === 'es')

  const sourceNote =
    hasEnglish && !hasSpanish
      ? 'Incluye notas en inglés cuando hay poca cobertura en español.'
      : hasEnglish && hasSpanish
        ? 'Prioriza español y completa con inglés del ecosistema JS.'
        : null

  return {
    noticias: ranked.map(toNoticia),
    error: ranked.length ? null : error,
    sourceNote,
  }
}

export async function getNoticiaBySlug(slug: string): Promise<Noticia | null> {
  const { noticias } = await getJavascriptNews()
  return noticias.find((item) => item.slug === slug) ?? null
}
