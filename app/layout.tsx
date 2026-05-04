import type { Metadata } from 'next'
import { Inter, Merriweather } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const merriweather = Merriweather({ 
  subsets: ["latin"],
  weight: ['400', '700'],
  variable: '--font-merriweather'
})

export const metadata: Metadata = {
  title: 'CommSkill Pro - Improve Your Communication Skills',
  description: 'Master communication skills with expert tips on speaking, listening, writing, vocabulary building, and language translation. Take quizzes and watch video tutorials.',
  keywords: 'communication skills, speaking skills, listening skills, writing skills, vocabulary, translation, English learning',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${merriweather.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
