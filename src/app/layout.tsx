import type { Metadata } from 'next'
import { DM_Sans, Syne } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Giant Tech Academy — Tech Skills for Africa',
  description:
    'Learn Coding, Robotics, AI, Graphic Design, and Digital Skills in Port Harcourt, Nigeria. Hands-on training with real projects and certification.',
  keywords: ['tech academy', 'coding Nigeria', 'web development Port Harcourt', 'learn programming'],
  openGraph: {
    title: 'Giant Tech Academy',
    description: 'Build future tech skills today — Port Harcourt, Nigeria',
    url: 'https://gianttechacademy.com',
    siteName: 'Giant Tech Academy',
    locale: 'en_NG',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${syne.variable}`}>
      <body className="font-sans bg-[#F7F9FC] text-[#1C2A40] antialiased">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '14px',
              borderRadius: '10px',
            },
          }}
        />
      </body>
    </html>
  )
}
