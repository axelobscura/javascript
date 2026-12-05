import SiteShell from '../components/SiteShell'

export const metadata = {
  title: 'Artículos — JavaScript México',
  description:
    'Lecturas tempranas sobre JavaScript e inteligencia artificial: ensayos, anuncios y papers fundacionales.',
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
