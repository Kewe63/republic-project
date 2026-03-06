import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Republic Explorer',
  description: 'Republic Blockchain Ecosystem Explorer',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  )
}
