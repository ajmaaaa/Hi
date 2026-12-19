import localFont from 'next/font/local'

export const bricolage = localFont({
  src: '../public/fonts/bricolage-grotesque-800.woff2',
  weight: '800',
  variable: '--font-bricolage',
  display: 'swap',
})

export const fredoka = localFont({
  src: '../public/fonts/fredoka-700.woff2',
  weight: '700',
  display: 'swap',
  preload: false,
})

export const dmSans = localFont({
  src: [
    { path: '../public/fonts/dm-sans-500.woff2', weight: '500' },
    { path: '../public/fonts/dm-sans-600.woff2', weight: '600' },
    { path: '../public/fonts/dm-sans-700.woff2', weight: '700' },
  ],
  variable: '--font-dm-sans',
  display: 'swap',
})
