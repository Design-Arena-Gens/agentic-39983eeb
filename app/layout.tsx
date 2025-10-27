import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Local Service - Customer Support',
  description: 'Chat with our AI customer service agent',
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
