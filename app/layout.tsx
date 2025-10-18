import './globals.css'
import { Inter } from 'next/font/google'
import Header from '../app/components/Header'
import Footer from '../app/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Damilola Yekinni – Portfolio',
  description: 'Creative Developer crafting useful digital experiences.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-neutral-50 text-neutral-900`}>
        <Header />
        <main className="px-6 md:px-16">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
