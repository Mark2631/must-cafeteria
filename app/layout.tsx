import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MUST Cafeteria | Campus Dining',
  description: 'Browse the demonstration menu, place a campus food order and test the demo wallet for Meru University of Science and Technology.',
  applicationName: 'MUST Cafeteria',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/must-official-logo.png',
    shortcut: '/must-official-logo.png',
    apple: '/must-official-logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#145b3c',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
