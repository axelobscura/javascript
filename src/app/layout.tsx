import './globals.css'
import { Archivo, Big_Shoulders_Display, Literata } from 'next/font/google'
import GoogleAnalytics from './components/GoogleAnalytics'
import RevealOnScroll from './components/RevealOnScroll'

const bigShoulders = Big_Shoulders_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-display',
})

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-body',
})

const literata = Literata({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
})

export const metadata = {
  title: 'JavaScript México — Hub de noticias JavaScript en español',
  description:
    'El hub de noticias, artículos y proyectos JavaScript en español. Mantente al día con frameworks, herramientas y tendencias del ecosistema JS desde México.',
  icons: {
    icon: '/favicon.png',
  },
}

// Runs before first paint: applies the saved theme (default: dark) and marks
// the document as JS-enabled so scroll-reveal content stays visible without JS.
const themeInit = `(function(){try{var t=localStorage.getItem('jsm-theme');if(t==='light'){document.documentElement.setAttribute('data-theme','light');}}catch(e){}document.documentElement.classList.add('js');})();`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${bigShoulders.variable} ${archivo.variable} ${literata.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <GoogleAnalytics />
      <body className="font-body antialiased">
        <RevealOnScroll />
        {children}
      </body>
    </html>
  )
}
