'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { getTranslations } from '@/lib/i18n'
import Image from 'next/image'

export default function Hero() {
  const { lang } = useLanguage()
  const t = getTranslations(lang)

  return (
    <section className="section-wrapper pt-16 sm:pt-20 min-h-screen relative overflow-hidden bg-white">
      {/* Wave Background Shape */}
      <div className="absolute top-0 right-0 w-full md:w-[65%] h-full z-0 opacity-50 md:opacity-100">
        <svg viewBox="0 0 500 500" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(162, 210, 255, 0.4)" />
              <stop offset="100%" stopColor="rgba(162, 210, 255, 0.1)" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 Q100,50 150,100 T300,200 T400,350 T500,500 L500,0 Z"
            fill="url(#waveGradient)"
          />
        </svg>
      </div>

      <div className="section-container pt-8 sm:pt-12 lg:pt-16 pb-6 sm:pb-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 text-center lg:text-left"
          >
            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-3 sm:mb-4 leading-tight"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              {t.hero.title}
            </h1>
            <p
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-[#A2D2FF] font-bold mb-6 sm:mb-8"
              style={{ fontFamily: 'Quicksand, sans-serif' }}
            >
              {t.hero.subtitle}
            </p>
            <motion.a
              href="#booking"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary inline-block"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              {t.hero.cta}
            </motion.a>
          </motion.div>

          {/* Right Image - Blob Shape */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Blob Background */}
              <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-br from-[#A2D2FF]/30 to-[#80ED99]/20 blob-shape" />

              {/* Doctor Image */}
              <div className="relative blob-shape overflow-hidden w-[250px] h-[280px] sm:w-[300px] sm:h-[340px] md:w-[350px] md:h-[400px] lg:w-[400px] lg:h-[450px]">
                <Image
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&h=700&fit=crop"
                  alt="Doctor with child"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-bg py-8 sm:py-10 lg:py-12 relative z-10">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="flex items-center justify-center mb-1 sm:mb-2">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-[#A2D2FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">10+</div>
              <div className="text-gray-600 text-xs sm:text-sm">{t.stats.experience}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="flex items-center justify-center mb-1 sm:mb-2">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-[#FFAFCC]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">15+</div>
              <div className="text-gray-600 text-xs sm:text-sm">{t.stats.certificates}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="flex items-center justify-center mb-1 sm:mb-2">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-[#80ED99]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div className="text-sm sm:text-base lg:text-lg font-bold text-gray-800 leading-tight px-2">{t.stats.academy}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <div className="flex items-center justify-center mb-1 sm:mb-2">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-[#A2D2FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">5000+</div>
              <div className="text-gray-600 text-xs sm:text-sm">{t.stats.patients}</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
