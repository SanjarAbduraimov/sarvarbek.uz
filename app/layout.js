import './globals.css'
import { Nunito, Quicksand } from 'next/font/google'

const nunito = Nunito({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-nunito',
})

const quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-quicksand',
})

export const metadata = {
  title: 'Dr. Sarvarbek - Pediatrician',
  description: 'Professional pediatric care for your children',
}

export default function RootLayout({ children }) {
  return (
    <html lang="uz" className="scroll-smooth">
      <body className={`${nunito.variable} ${quicksand.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}

