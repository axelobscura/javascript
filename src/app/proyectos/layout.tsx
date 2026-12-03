import SiteShell from '../components/SiteShell'

export const metadata = {
  title: 'Proyectos — JavaScript México',
  description:
    'Showroom de diseño web: hubs, SaaS, fintech, portfolios y plataformas developer con estética futurista yellow/black.',
  icons: {
    icon: '/favicon.png',
  },
}

export default function ProyectosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <SiteShell>{children}</SiteShell>
}
