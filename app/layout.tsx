import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/lib/language-context'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'SERA - ROSE BOON Ltd | Premium Ugandan Agricultural Products',
  description: 'Premium vanilla, moringa, and cocoa from Uganda. SERA - ROSE BOON Ltd specializes in cultivation, processing, and export of natural agricultural products.',
  keywords: 'Uganda Vanilla Exporter, Premium Vanilla Uganda, Organic Moringa Uganda, Cocoa Supplier Uganda, Vanilla Beans Export, Natural Agricultural Products Uganda',
  authors: [{ name: 'SERA - ROSE BOON Ltd' }],
  openGraph: {
    title: 'SERA - ROSE BOON Ltd | Premium Ugandan Agricultural Products',
    description: 'Premium vanilla, moringa, and cocoa from Uganda.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
