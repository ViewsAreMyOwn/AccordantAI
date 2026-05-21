import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://accordantai.co.uk'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Accordant AI Advisory — AI Strategy, Governance & Adoption for UK Organisations',
    template: '%s | Accordant AI Advisory',
  },
  description:
    'Independent AI advisory for UK organisations. We help boards, leadership teams and operations professionals procure, govern and adopt AI tools with confidence, measurable ROI and controlled risk.',
  keywords: [
    'AI consultancy UK',
    'AI governance consultancy',
    'AI strategy UK',
    'Microsoft Copilot readiness',
    'AI procurement advisory',
    'AI adoption strategy',
    'board AI advisory',
    'enterprise AI consultancy',
    'AI risk management UK',
    'generative AI governance',
  ],
  authors: [{ name: 'Accordant AI Advisory' }],
  creator: 'Accordant AI Advisory',
  publisher: 'Accordant AI Advisory',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: SITE_URL,
    siteName: 'Accordant AI Advisory',
    title: 'Accordant AI Advisory — AI Strategy, Governance & Adoption',
    description:
      'Independent AI advisory for UK organisations. Board-level strategy, practical governance, and measurable adoption.',
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Accordant AI Advisory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Accordant AI Advisory — AI Strategy, Governance & Adoption',
    description: 'Independent AI advisory for UK organisations.',
    images: ['/og-default.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: { canonical: SITE_URL },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-mist">
        <Nav />
        <main className="flex-1 bg-mist">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
