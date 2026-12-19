import type { Metadata } from 'next'
import { bricolage, dmSans } from '@/styles/fonts'
import './globals.css'

export const metadata: Metadata = {
  title: 'Meyky Ajmariadi - Digital Product Builder',
  description:
    'Portfolio of Meyky Ajmariadi, a Computer Science undergraduate building mobile applications, interactive web experiences, and automation workflows.',
  keywords: ['portfolio', 'Meyky Ajmariadi', 'digital product builder', 'mobile development', 'web development', 'product prototyping', 'automation'],
  icons: {
    icon: '/favicon.png',
  },
  openGraph: {
    title: 'Meyky Ajmariadi - Digital Product Builder',
    description: 'Mobile applications, interactive web experiences, and automation workflows built from original ideas.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${bricolage.variable} ${dmSans.variable}`}>
      <body className="font-sans font-medium text-ink antialiased">{children}</body>
    </html>
  )
}
