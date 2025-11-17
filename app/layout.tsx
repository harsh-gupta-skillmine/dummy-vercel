import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Image Gallery App',
  description: 'Upload and manage images',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

