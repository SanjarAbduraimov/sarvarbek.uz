'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { getTranslations } from '@/lib/i18n'
import Image from 'next/image'
import { ArrowRight, Star } from 'lucide-react'

export default function Hero() {
  const { lang } = useLanguage()
  const t = getTranslations(lang)

  return (
    <section className="relative pt-32 pb-16 overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#C5E0DC]/20 rounded-l-[100px] -z-10 blur-3xl opacity-60" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-[#FCD5CE]/30 rounded-tr-[100px] -z-10 blur-3xl opacity-60" />

      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6 border border-gray-100">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white overflow-hidden relative">
                     <Image 
                        src={`https://images.unsplash.com/photo-${i === 1 ? '1544005313-94ddf0286df2' : i === 2 ? '1506794778202-cad84cf45f1d' : '1500648767791-00dcc994a43e'}?w=100&h=100&fit=crop`} 
                        alt="user" 
                        fill 
                        className="object-cover" 
                     /> 
                  </div>
                ))}
              </div>
              <span className="text-xs font-bold text-gray-600">500+ {lang === 'uz' ? 'mamnun onalar' : 'довольных мам'}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-800 leading-[1.15] mb-6">
              {lang === 'uz' ? (
                <>
                  Farzandingiz <span className="text-[#588B8B]">sog'lig'i</span> <br/>
                  ishonchli qo'llarda
                </>
              ) : (
                <>
                  Здоровье вашего <br/>
                  <span className="text-[#588B8B]">ребёнка</span> в надежных руках
                </>
              )}
            </h1>
            
            <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-lg">
              {t.hero.subtitle}. {lang === 'uz' 
                ? "Zamonaviy diagnostika, individual yondashuv va g'amxo'rlik bilan."
                : "Современная диагностика, индивидуальный подход и забота."}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="#booking"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary flex items-center justify-center gap-2"
              >
                {t.hero.cta}
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#services"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary flex items-center justify-center"
              >
                {lang === 'uz' ? 'Xizmatlar haqida' : 'Об услугах'}
              </motion.a>
            </div>

            <div className="mt-12 flex items-center gap-8 text-gray-400 grayscale opacity-70">
                {/* Placeholders for partner logos or medical icons */}
                <Star className="w-6 h-6" />
                <Star className="w-6 h-6" />
                <Star className="w-6 h-6" />
                <Star className="w-6 h-6" />
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&h=900&fit=crop"
                alt="Doctor examining child"
                width={600}
                height={700}
                className="w-full h-auto object-cover"
                priority
              />
              
              {/* Floating Card */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50 flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-[#C5E0DC] rounded-full flex items-center justify-center text-[#588B8B]">
                  <Star className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <p className="font-bold text-gray-800">{lang === 'uz' ? '15 yil tajriba' : '15 лет опыта'}</p>
                  <p className="text-xs text-gray-500">{lang === 'uz' ? 'Professional shifokor' : 'Профессиональный врач'}</p>
                </div>
              </motion.div>
            </div>
            
            {/* Decorative Dots */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[url('https://www.transparenttextures.com/patterns/dot-grid.png')] opacity-30"></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}