import localFont from 'next/font/local'

/** Self-hosted, so pages never wait on Google Fonts. */
export const bigShoulders = localFont({
  src: './fonts/big-shoulders.woff2',
  weight: '100 900',
  variable: '--font-big-shoulders',
  fallback: ['Impact', 'sans-serif'],
})

export const barlow = localFont({
  src: [
    { path: './fonts/barlow-400.woff2', weight: '400' },
    { path: './fonts/barlow-500.woff2', weight: '500' },
    { path: './fonts/barlow-600.woff2', weight: '600' },
    { path: './fonts/barlow-700.woff2', weight: '700' },
  ],
  variable: '--font-barlow',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
})

export const mrDafoe = localFont({
  src: './fonts/mr-dafoe.woff2',
  weight: '400',
  variable: '--font-dafoe',
  fallback: ['Brush Script MT', 'cursive'],
})
