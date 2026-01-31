'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { getTranslations } from '@/lib/i18n'
import Image from 'next/image'

export default function BlogSection() {
  const { lang } = useLanguage()
  const t = getTranslations(lang)

  const articles = [
    { 
      title: t.blog.article1,
      image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=300&fit=crop',
      category: lang === 'uz' ? 'Gripp mavsumi' : 'Сезон гриппа'
    },
    { 
      title: t.blog.article2,
      image: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400&h=300&fit=crop',
      category: lang === 'uz' ? "To'g'ri ovqat" : 'Правильное питание'
    },
    { 
      title: t.blog.article3,
      image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400&h=300&fit=crop',
      category: lang === 'uz' ? 'Vitaminlar' : 'Витамины'
    },
  ]

  return (
    <section id="blog" className="section-wrapper bg-white">
      <div className="section-container">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          {t.blog.title}
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {articles.map((article, index) => (
            <motion.a
              key={index}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="blog-card group"
            >
              {/* Image */}
              <div className="relative h-32 sm:h-36 lg:h-40 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.category}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-3 sm:p-4">
                <span className="text-[10px] sm:text-xs font-bold text-[#A2D2FF] uppercase tracking-wide">
                  {article.category}
                </span>
                <p 
                  className="text-gray-700 text-xs sm:text-sm mt-1.5 sm:mt-2 line-clamp-2" 
                  style={{ fontFamily: 'Quicksand, sans-serif' }}
                >
                  {article.title}
                </p>
                <div className="mt-2 sm:mt-3 flex items-center text-[#FFAFCC] text-xs sm:text-sm font-bold group-hover:text-[#FF8FA3] transition-colors">
                  <span>{t.blog.readMore}</span>
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
