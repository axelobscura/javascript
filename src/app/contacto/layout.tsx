import SiteShell from '../components/SiteShell'

export const metadata = {
  title: 'Contacto — JavaScript México',
  description:
    'Contacta a JavaScript México: noticias, colaboraciones, tips de comunidad y oportunidades full-stack senior en CDMX.',
  icons: {
    icon: '/favicon.png',
  },
}

export default function ContactoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <SiteShell>{children}</SiteShell>
}
