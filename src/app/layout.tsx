import type { Metadata } from 'next'
import { Rajdhani, Noto_Sans_SC, Noto_Sans_JP, Noto_Sans_KR } from 'next/font/google'
import './globals.css'

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
})

const notoSansSC = Noto_Sans_SC({
  weight: ['400', '500', '700'],
  variable: '--font-noto-sc',
  display: 'swap',
  preload: false,
})

const notoSansJP = Noto_Sans_JP({
  weight: ['400', '500', '700'],
  variable: '--font-noto-jp',
  display: 'swap',
  preload: false,
})

const notoSansKR = Noto_Sans_KR({
  weight: ['400', '500', '700'],
  variable: '--font-noto-kr',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  title: 'TIBURN',
  description: 'Premium IP Licensed Products',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html suppressHydrationWarning className={`${rajdhani.variable} ${notoSansSC.variable} ${notoSansJP.variable} ${notoSansKR.variable}`}>
      <body>{children}</body>
    </html>
  )
}
