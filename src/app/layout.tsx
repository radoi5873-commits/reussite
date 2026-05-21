import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-family' })

export const metadata: Metadata = {
  title: 'École La Réussite',
  description: "Une éducation d'excellence pour votre enfant. Discipline, réussite et accompagnement personnalisé.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={outfit.variable}>
      <body suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
