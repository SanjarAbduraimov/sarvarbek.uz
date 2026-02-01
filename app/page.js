'use client'

import { LanguageProvider } from '@/contexts/LanguageContext'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Gallery from '@/components/Gallery'
import BookingForm from '@/components/BookingForm'
import Reviews from '@/components/Reviews'
import BlogSection from '@/components/BlogSection'
import Footer from '@/components/Footer'
import StickyCallButton from '@/components/StickyCallButton'

export default function Home() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <BookingForm />
        <Reviews />
        <BlogSection />
        <StickyCallButton />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
