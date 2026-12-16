import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Macraverso — produtos artesanais',
  description:
    'Catálogo de produtos artesanais do Macraverso, com vitrine interativa e contato direto por WhatsApp.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
