import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Campus Plate | Campus food ordering',
  description: 'Pre-order meals, pay with M-Pesa, and get served faster at Campus Plate.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/campus-plate-mark.png',
    shortcut: '/campus-plate-mark.png',
    apple: '/campus-plate-mark.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0F4F2C',
  colorScheme: 'light dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body>{children}</body></html>
}
