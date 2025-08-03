import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Akash Sikarwar - Portfolio',
  description: 'Full Stack Developer & Cloud Engineer Portfolio',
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