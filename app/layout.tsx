import type { Metadata } from 'next'
import { Nunito } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const nunito = Nunito({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'CRM Pro - Gestiona tus Clientes',
  description: 'CRM moderno para pequeñas empresas. Pipeline visual, gestión de contactos y seguimiento de actividades.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${nunito.variable} font-sans antialiased`}>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  )
}
