'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { getTranslations } from '@/lib/i18n'
import { useState } from 'react'
import { CheckCircle, Calendar, ChevronDown, User, Phone, Baby } from 'lucide-react'

export default function BookingForm() {
  const { lang } = useLanguage()
  const t = getTranslations(lang)
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    phone: '',
    childAge: '',
    reason: '',
    date: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
      setFormData({ parentName: '', childName: '', phone: '', childAge: '', reason: '', date: '' })
      setTimeout(() => setIsSuccess(false), 5000)
    }, 1500)
  }

  return (
    <section id="booking" className="section-wrapper relative">
      <div className="absolute inset-0 bg-[#588B8B] -skew-y-3 transform origin-top-left -z-10 translate-y-20 h-full w-full" />
      
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Side */}
          <div className="text-white">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-nunito">
              {t.booking.title}
            </h2>
            <p className="text-lg text-white/90 mb-8 font-quicksand max-w-md">
              {lang === 'uz' 
                ? "Navbatda kutishni unuting. Hoziroq onlayn yoziling va o'zingizga qulay vaqtni belgilang."
                : "Забудьте об очередях. Запишитесь онлайн прямо сейчас и выберите удобное время."}
            </p>
            
            <div className="flex flex-col gap-4 text-white/80 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <span>{lang === 'uz' ? 'Tezkor tasdiqlash' : 'Быстрое подтверждение'}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <span>{lang === 'uz' ? '24/7 onlayn yozilish' : 'Онлайн запись 24/7'}</span>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[2rem] p-6 sm:p-8 lg:p-10 shadow-2xl"
          >
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {lang === 'uz' ? 'Qabul qilindi!' : 'Принято!'}
                  </h3>
                  <p className="text-gray-500">
                    {t.booking.success}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#588B8B] transition-colors" />
                      <input
                        type="text"
                        required
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        placeholder={t.booking.parentName}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#588B8B]/20 transition-all font-quicksand"
                      />
                    </div>
                    <div className="relative group">
                      <Baby className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#588B8B] transition-colors" />
                      <input
                        type="text"
                        required
                        value={formData.childName}
                        onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                        placeholder={t.booking.childName}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#588B8B]/20 transition-all font-quicksand"
                      />
                    </div>
                  </div>

                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#588B8B] transition-colors" />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={t.booking.phone}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#588B8B]/20 transition-all font-quicksand"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <select
                        required
                        value={formData.childAge}
                        onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                        className="w-full px-4 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#588B8B]/20 transition-all appearance-none font-quicksand text-gray-600"
                      >
                        <option value="">{t.booking.childAge}</option>
                        <option value="0-1">0-1 {lang === 'uz' ? 'yosh' : 'год'}</option>
                        <option value="1-3">1-3 {lang === 'uz' ? 'yosh' : 'года'}</option>
                        <option value="3-6">3-6 {lang === 'uz' ? 'yosh' : 'лет'}</option>
                        <option value="6+">6+ {lang === 'uz' ? 'yosh' : 'лет'}</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    </div>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-4 py-4 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#588B8B]/20 transition-all font-quicksand text-gray-600"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#588B8B] text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:bg-[#4A7A7A] transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                  >
                    {isSubmitting ? '...' : t.booking.submit}
                  </button>
                </form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}