import type { Metadata } from 'next'
import { Zen_Maru_Gothic, Pacifico } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const zenMaruGothic = Zen_Maru_Gothic({ 
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-zen-maru"
});
const pacifico = Pacifico({ 
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pacifico"
});

export const metadata: Metadata = {
  title: 'Sakura Portfolio',
  description: 'Welcome to my kawaii world!',
  generator: 'v0.app',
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
    <html lang="ja" className={`${zenMaruGothic.variable} ${pacifico.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
