import SiteShell from '../components/SiteShell'

export const metadata = {
  title: 'Noticias — JavaScript México',
  description:
    'Noticias de JavaScript en español: frameworks, runtimes, herramientas y comunidad desde México.',
  icons: {
    icon: '/favicon.png',
  },
}

export default function NoticiasLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <SiteShell>{children}</SiteShell>
}
