import { getJavascriptNews } from '../../lib/mediastack'
import { proyectos } from '../../data/proyectos'
import FooterInterno from './FooterInterno'
import NewsBand from './NewsBand'
import ShellFrame from './ShellFrame'
import Ticker from './Ticker'

// Shared chrome for every page: always-visible sidebar menu, vertical tape,
// top bar with the breaking ticker, content, newsletter-style band, footer.
export default async function SiteShell({
  children,
}: {
  children: React.ReactNode
}) {
  // Same cached request the pages and ticker use, so no extra API calls.
  const { noticias } = await getJavascriptNews()
  const counts = {
    '/noticias': noticias.length,
    '/proyectos': proyectos.length,
  }

  return (
    <ShellFrame ticker={<Ticker />} counts={counts}>
      <div className="relative z-10 flex-1">{children}</div>
      <NewsBand />
      <FooterInterno />
    </ShellFrame>
  )
}
