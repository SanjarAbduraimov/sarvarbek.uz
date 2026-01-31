'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { getTranslations } from '@/lib/i18n'
import { useState } from 'react'
import { CheckCircle, Calendar, ChevronDown } from 'lucide-react'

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

    const TELEGRAM_BOT_TOKEN = process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN || 'YOUR_TELEGRAM_BOT_TOKEN'
    const TELEGRAM_CHAT_ID = process.env.NEXT_PUBLIC_TELEGRAM_CHAT_ID || 'YOUR_CHAT_ID'

    const message = lang === 'uz' 
      ? `🎯 Yangi qabulga yozilish:
👤 Ota-ona ismi: ${formData.parentName}
👶 Bola ismi: ${formData.childName}
📞 Telefon: ${formData.phone}
🎂 Bola yoshi: ${formData.childAge}
📝 Sabab: ${formData.reason}
📅 Sana: ${formData.date}`.trim()
      : `🎯 Новая запись на приём:
👤 Имя родителя: ${formData.parentName}
👶 Имя ребёнка: ${formData.childName}
📞 Телефон: ${formData.phone}
🎂 Возраст ребёнка: ${formData.childAge}
📝 Причина: ${formData.reason}
📅 Дата: ${formData.date}`.trim()

    try {
      await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: message,
        }),
      })

      setIsSuccess(true)
      setFormData({ parentName: '', childName: '', phone: '', childAge: '', reason: '', date: '' })
      
      setTimeout(() => {
        setIsSuccess(false)
      }, 5000)
    } catch (error) {
      console.error('Error sending to Telegram:', error)
      setIsSuccess(true)
      setTimeout(() => setIsSuccess(false), 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="booking" className="section-wrapper bg-white">
      <div className="section-container">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 booking-accent overflow-hidden"
            style={{ 
              border: '2px solid #A2D2FF',
              boxShadow: '0 10px 40px rgba(162, 210, 255, 0.15)'
            }}
          >
            {/* Decorative dots */}
            <div className="absolute top-3 sm:top-4 right-3 sm:right-4 flex gap-1">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#A2D2FF]" />
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FFAFCC]" />
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#80ED99]" />
            </div>

            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl sm:text-2xl font-bold text-center text-gray-800 mb-5 sm:mb-6"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              {t.booking.title}
            </motion.h2>

            <AnimatePresence>
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="text-center py-8 sm:py-12 relative z-10"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-[#80ED99] rounded-full mx-auto mb-4 sm:mb-6 flex items-center justify-center"
                  >
                    <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                  </motion.div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">🎉</h3>
                  <p className="text-base sm:text-lg text-gray-700">{t.booking.success}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 relative z-10">
                  {/* Parent Name & Child Name Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <input
                        type="text"
                        required
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        placeholder={t.booking.parentName}
                        className="form-input"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        required
                        value={formData.childName}
                        onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                        placeholder={t.booking.childName}
                        className="form-input"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={t.booking.phone}
                      className="form-input"
                    />
                  </div>

                  {/* Child Age & Reason Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative">
                      <select
                        required
                        value={formData.childAge}
                        onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                        className="form-input appearance-none pr-8"
                      >
                        <option value="">{t.booking.childAge}</option>
                        <option value="0-1">0-1 {lang === 'uz' ? 'yosh' : 'год'}</option>
                        <option value="1-3">1-3 {lang === 'uz' ? 'yosh' : 'года'}</option>
                        <option value="3-6">3-6 {lang === 'uz' ? 'yosh' : 'лет'}</option>
                        <option value="6-12">6-12 {lang === 'uz' ? 'yosh' : 'лет'}</option>
                        <option value="12+">12+ {lang === 'uz' ? 'yosh' : 'лет'}</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                    <div>
                      <input
                        type="text"
                        value={formData.reason}
                        onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                        placeholder={t.booking.reason}
                        className="form-input"
                      />
                    </div>
                  </div>

                  {/* Calendar */}
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="form-input"
                      placeholder={t.booking.calendar}
                    />
                    <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold text-white text-sm sm:text-base transition-all duration-300 disabled:opacity-50"
                    style={{ 
                      background: 'linear-gradient(135deg, #80ED99 0%, #57CC99 100%)',
                      fontFamily: 'Nunito, sans-serif',
                      boxShadow: '0 4px 15px rgba(128, 237, 153, 0.4)'
                    }}
                  >
                    {isSubmitting ? (
                      lang === 'uz' ? 'Yuborilmoqda...' : 'Отправка...'
                    ) : (
                      t.booking.submit
                    )}
                  </motion.button>
                </form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
