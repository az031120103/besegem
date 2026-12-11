import { Analytics } from '@vercel/analytics/next'
import { AnalyticsClickTracker } from '@/components/analytics-click-tracker'
import { CurrencyProvider } from '@/components/currency-provider'
import { CartProvider } from '@/components/cart-provider'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const bricolage = Geist({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.besegem.com'),
  title: 'BESEGEM Aquarium Lid & Fish Tank Cover | Magnetic Mesh Cover',
  description:
    'Shop the BESEGEM aquarium lid, fish tank lid and aquarium cover with soft anti-jump mesh, magnetic strips and an optional feeding window. A cut-to-fit aquarium mesh cover for a range of fish tanks.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/favicon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ff6900',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        <CurrencyProvider>
          <CartProvider>{children}</CartProvider>
        </CurrencyProvider>
        {process.env.NODE_ENV === 'production' && (
          <>
            <Analytics />
            <AnalyticsClickTracker />
          </>
        )}
      </body>
    </html>
  )
}
