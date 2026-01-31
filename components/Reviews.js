'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { getTranslations } from '@/lib/i18n'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function Reviews() {
  const { lang } = useLanguage()
  const t = getTranslations(lang)

  const reviews = [
    {
      name: 'Madina',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      text: lang === 'uz' 
        ? '"Ajoyib shifokor! Bolam endi shifokorlardan qo\'rqmaydi. Juda e\'tiborli va professional yondashuv."'
        : '"Отличный доктор! Мой ребёнок больше не боится врачей. Очень внимательный и профессиональный подход."',
    },
    {
      name: 'Dilnoza',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
      text: lang === 'uz'
        ? '"Barcha ota-onalarga tavsiya qilaman! Shifokor doimo aloqada, barcha savollarga javob beradi."'
        : '"Рекомендую всем родителям! Врач всегда на связи, отвечает на все вопросы."',
    },
    {
      name: 'Shahlo',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      text: lang === 'uz'
        ? '"Professionallik va bolalarga mehribon munosabat uchun rahmat!"'
        : '"Спасибо за профессионализм и доброе отношение к детям!"',
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [reviews.length])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  return (
    <section id="reviews" className="section-wrapper bg-[#F8F9FA]">
      <div className="section-container">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          {t.reviews.title}
        </motion.h2>

        <div className="relative">
          {/* Navigation Arrows - Desktop */}
          <button
            onClick={prevSlide}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 rounded-full bg-white shadow-md items-center justify-center hover:bg-gray-50 transition-colors z-10"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>

          <button
            onClick={nextSlide}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 rounded-full bg-white shadow-md items-center justify-center hover:bg-gray-50 transition-colors z-10"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>

          {/* Cards Container */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`review-card transition-all duration-300 ${
                  index === currentIndex ? 'md:opacity-100' : 'hidden md:block md:opacity-70'
                }`}
              >
                {/* Avatar */}
                <div className="flex justify-center mb-3 sm:mb-4">
                  <div className="relative">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-[#A2D2FF]">
                      <Image
                        src={review.avatar}
                        alt={review.name}
                        width={64}
                        height={64}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-[#80ED99] rounded-full flex items-center justify-center">
                      <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Name */}
                <h3 
                  className="text-center font-bold text-gray-800 mb-2 sm:mb-3 text-sm sm:text-base" 
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  {review.name}
                </h3>

                {/* Review Text */}
                <p 
                  className="text-gray-600 text-xs sm:text-sm text-center italic leading-relaxed" 
                  style={{ fontFamily: 'Quicksand, sans-serif' }}
                >
                  {review.text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Dots - Mobile */}
          <div className="flex md:hidden justify-center gap-2 mt-4 sm:mt-6">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? 'bg-[#A2D2FF] w-6' : 'bg-gray-300 w-2'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
