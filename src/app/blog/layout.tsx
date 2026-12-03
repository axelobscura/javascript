import SiteShell from '../components/SiteShell'

export const metadata = {
  title: 'Blog — JavaScript México',
  description:
    'Blog de JavaScript en español: tutoriales, noticias y tendencias del ecosistema.',
  icons: {
    icon: '/favicon.png',
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <SiteShell>{children}</SiteShell>
}
