import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import './skin-stories.css'

export const metadata: Metadata = {
  title: 'SkinBox | Your Skin, Your Needs, Your Box',
  description: 'Discover personalised skincare for women in Algeria. Share your skin type, concerns and budget to find a thoughtfully curated SkinBox and routine guide.',
  generator: 'Next.js',
  openGraph: {
    title: 'SkinBox | Your Skin, Your Needs, Your Box',
    description: 'Personalised skincare, thoughtfully curated for women in Algeria.',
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

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fffaf8',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
