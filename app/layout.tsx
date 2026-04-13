import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'SOS Benguela — Ajuda a Trazer Crianças para Casa',
    template: '%s | SOS Benguela',
  },
  description:
    'Plataforma segura dedicada à reunificação de crianças desaparecidas com as suas famílias em Benguela, Angola. Reporte crianças desaparecidas ou encontradas e ajude-nos a reunir famílias.',
  keywords: [
    'crianças desaparecidas',
    'crianças encontradas',
    'reunificação familiar',
    'Benguela',
    'Angola',
    'segurança infantil',
    'denúncia de desaparecimento',
    'SOS Benguela',
  ],
  authors: [{ name: 'devtest.co.ao', url: 'https://devtest.co.ao' }],
  creator: 'devtest.co.ao',
  publisher: 'SOS Benguela',
  generator: 'Next.js',
  metadataBase: new URL('https://sosbenguela.co.ao'),
  alternates: {
    canonical: '/',
    languages: {
      'pt-AO': '/',
      'pt-PT': '/',
    },
  },
  openGraph: {
    title: 'SOS Benguela — Ajuda a Trazer Crianças para Casa',
    description:
      'Plataforma segura dedicada à reunificação de crianças desaparecidas com as suas famílias em Benguela, Angola.',
    url: 'https://sosbenguela.co.ao',
    siteName: 'SOS Benguela',
    locale: 'pt_AO',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SOS Benguela — Reunificação de Crianças Desaparecidas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SOS Benguela — Ajuda a Trazer Crianças para Casa',
    description:
      'Reporte crianças desaparecidas ou encontradas e ajude-nos a reunir famílias em Benguela, Angola.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  category: 'segurança infantil',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#1e3a8a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-AO" className="bg-background">
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}