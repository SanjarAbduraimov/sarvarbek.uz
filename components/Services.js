'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { getTranslations } from '@/lib/i18n'
import { Stethoscope, Thermometer, Syringe, Baby, HeartPulse, Brain, Microscope, ShieldCheck } from 'lucide-react'

export default function Services() {
  const { lang } = useLanguage()
  const t = getTranslations(lang)

  const services = [
    {
      icon: Stethoscope,
      title: lang === 'uz' ? 'Umumiy ko\'rik' : 'Общий осмотр',
      desc: lang === 'uz' ? 'Profilaktik tekshiruv va maslahat' : 'Профилактический осмотр и консультация',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Thermometer,
      title: lang === 'uz' ? 'Isitma va shamollash' : 'Температура и простуда',
      desc: lang === 'uz' ? 'Tezkor tashxis va davolash' : 'Быстрая диагностика и лечение',
      color: 'bg-red-100 text-red-600',
    },
    {
      icon: Syringe,
      title: lang === 'uz' ? 'Emlash maslahati' : 'Консультация по вакцинации',
      desc: lang === 'uz' ? 'Emlash taqvimi va reja' : 'Календарь и план прививок',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Baby,
      title: lang === 'uz' ? 'Chaqaloq parvarishi' : 'Уход за новорожденным',
      desc: lang === 'uz' ? 'Kindik, teri va ovqatlantirish' : 'Пупок, кожа и кормление',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: HeartPulse,
      title: lang === 'uz' ? 'Allergiya' : 'Аллергия',
      desc: lang === 'uz' ? 'Mavsumiy va oziq-ovqat allergiyasi' : 'Сезонная и пищевая аллергия',
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      icon: Brain,
      title: lang === 'uz' ? 'Rivojlanish nazorati' : 'Контроль развития',
      desc: lang === 'uz' ? 'Nevrologik va jismoniy holat' : 'Неврологическое и физическое состояние',
      color: 'bg-indigo-100 text-indigo-600',
    },
    {
      icon: Microscope,
      title: lang === 'uz' ? 'Tahlillar' : 'Анализы',
      desc: lang === 'uz' ? 'Qon, siydik va boshqa tahlillar' : 'Анализ крови, мочи и др.',
      color: 'bg-pink-100 text-pink-600',
    },
    {
      icon: ShieldCheck,
      title: lang === 'uz' ? 'Immunitet' : 'Иммунитет',
      desc: lang === 'uz' ? 'Tez kasallanishning oldini olish' : 'Профилактика частых заболеваний',
      color: 'bg-teal-100 text-teal-600',
    },
  ]

  return (
    <section id="services" className="section-wrapper">
      <div className="section-container">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            {t.services.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
          >
            {lang === 'uz' 
              ? "Har bir bolaga individual yondashuv va zamonaviy tibbiyot protokollari asosida davolash."
              : "Индивидуальный подход к каждому ребенку и лечение на основе современных медицинских протоколов."}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card p-6 flex flex-col items-start hover:border-[#588B8B]/30"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${service.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 font-nunito">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-500 font-quicksand leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}