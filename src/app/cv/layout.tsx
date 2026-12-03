import SiteShell from '../components/SiteShell'

export const metadata = {
  title: 'CV — Axel Laurent Obscura Sarzotti | JavaScript México',
  description:
    'Currículum de Axel Laurent Obscura Sarzotti — Desarrollador Full Stack Senior con 22+ años en GraphQL, Node.js, React, Next.js y cloud. Disponible en español e inglés.',
  icons: {
    icon: '/favicon.png',
  },
}

export default function CVLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <SiteShell>{children}</SiteShell>
}
