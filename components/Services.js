'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { getTranslations } from '@/lib/i18n'
import { Stethoscope, Thermometer, Syringe, TrendingUp } from 'lucide-react'

export default function Services() {
  const { lang } = useLanguage()
  const t = getTranslations(lang)

  const services = [
    {
      icon: Stethoscope,
      title: t.services.generalCheck,
      color: 'bg-[#FFAFCC]',
      iconColor: 'text-[#FF6B8A]',
    },
    {
      icon: Thermometer,
      title: t.services.cold,
      color: 'bg-[#A2D2FF]',
      iconColor: 'text-[#5BA3E0]',
    },
    {
      icon: Syringe,
      title: t.services.vaccination,
      color: 'bg-[#FFD6A5]',
      iconColor: 'text-[#E8A54B]',
    },
    {
      icon: TrendingUp,
      title: t.services.development,
      color: 'bg-[#CAFFBF]',
      iconColor: 'text-[#4CAF50]',
    },
  ]

  return (
    <section id="services" className="section-wrapper bg-white">
      <div className="section-container">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          {t.services.title}
        </motion.h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="service-card text-center"
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 ${service.color} rounded-xl sm:rounded-2xl mx-auto mb-3 sm:mb-4 flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 ${service.iconColor}`} />
                </div>
                <h3 
                  className="text-sm sm:text-base lg:text-lg font-bold text-gray-800" 
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  {service.title}
                </h3>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-8 sm:mt-10 lg:mt-12"
        >
          <motion.a
            href="#all-services"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary inline-block"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            {t.services.viewAll}
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
