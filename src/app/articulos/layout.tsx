import SiteShell from '../components/SiteShell'

export const metadata = {
  title: 'Artículos — JavaScript México',
  description:
    'Artículos y guías de JavaScript en español para aprender, crear y dominar el ecosistema.',
  icons: {
    icon: '/favicon.png',
  },
}

export default function ArticulosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <SiteShell>{children}</SiteShell>
}
