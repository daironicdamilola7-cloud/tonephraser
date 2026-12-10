import type { Metadata, Viewport } from 'next'
import { Hanken_Grotesk, Instrument_Serif } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import './globals.css'

const hankenGrotesk = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-hanken' })
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

export const metadata: Metadata = {
  title: {
    default: 'Tonephraser, the AI tone and voice rewriting tool',
    template: '%s | Tonephraser',
  },
  description:
    'Rewrite any text in a chosen tone, or match your own writing voice. Try the free demo, bring your own Anthropic API key, or join the Pro waitlist.',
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

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f6f5f0',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${hankenGrotesk.variable} ${instrumentSerif.variable} bg-background`}>
      <body className="font-sans text-foreground antialiased">
        <SiteHeader />
        {children}
      </body>
    </html>
  )
}
