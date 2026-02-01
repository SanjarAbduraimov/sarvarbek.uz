'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import { getTranslations } from '@/lib/i18n'
import { Phone, Menu, X, Instagram, Send } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Header() {
  const { lang, changeLanguage } = useLanguage()
  const t = getTranslations(lang)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="section-container flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-[#588B8B] flex items-center justify-center text-white transition-transform group-hover:scale-110">
            <span className="font-bold text-xl">D</span>
          </div>
          <div className="leading-tight">
            <h1 className="font-bold text-gray-800 text-lg">Dr. Sarvarbek</h1>
            <p className="text-xs text-[#588B8B] font-medium">Pediatr</p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 bg-white/50 px-8 py-2.5 rounded-full backdrop-blur-sm border border-white/40">
          {[
            { id: 'services', label: t.header.services },
            { id: 'gallery', label: lang === 'uz' ? 'Galereya' : 'Галерея' },
            { id: 'reviews', label: t.header.reviews },
            { id: 'contacts', label: lang === 'uz' ? 'Kontakt' : 'Контакты' },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-gray-600 hover:text-[#588B8B] font-medium text-sm transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#588B8B] transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Socials Desktop */}
          <div className="hidden md:flex items-center gap-2 mr-2">
            <a href="https://instagram.com/doctor" target="_blank" className="p-2 rounded-full bg-white hover:bg-[#FFE5D9] text-gray-600 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://t.me/doctor" target="_blank" className="p-2 rounded-full bg-white hover:bg-[#E0F2F1] text-gray-600 transition-colors">
              <Send className="w-4 h-4" />
            </a>
          </div>

          <div className="flex items-center gap-2 bg-white/50 rounded-full p-1 pl-3 border border-white/40">
            <div className="flex gap-1 text-xs font-bold text-gray-500">
              <button onClick={() => changeLanguage('uz')} className={`${lang === 'uz' ? 'text-[#588B8B]' : 'hover:text-gray-800'}`}>UZ</button>
              <span>/</span>
              <button onClick={() => changeLanguage('ru')} className={`${lang === 'ru' ? 'text-[#588B8B]' : 'hover:text-gray-800'}`}>RU</button>
            </div>
            <a
              href="tel:+998901234567"
              className="bg-[#588B8B] text-white p-2 rounded-full hover:bg-[#4A7A7A] transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>

          <button onClick={() => setIsMenuOpen(true)} className="lg:hidden p-2 text-gray-700">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-[#FAFAFA] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-[#588B8B]">Menu</h2>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-white rounded-full shadow-sm">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="p-4 bg-white rounded-xl font-bold text-gray-700 shadow-sm">{t.header.services}</a>
              <a href="#gallery" onClick={() => setIsMenuOpen(false)} className="p-4 bg-white rounded-xl font-bold text-gray-700 shadow-sm">{lang === 'uz' ? 'Galereya' : 'Галерея'}</a>
              <a href="#reviews" onClick={() => setIsMenuOpen(false)} className="p-4 bg-white rounded-xl font-bold text-gray-700 shadow-sm">{t.header.reviews}</a>
              <a href="#contacts" onClick={() => setIsMenuOpen(false)} className="p-4 bg-white rounded-xl font-bold text-gray-700 shadow-sm">{lang === 'uz' ? 'Kontakt' : 'Контакты'}</a>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4 text-center">Ijtimoiy tarmoqlar</p>
              <div className="flex justify-center gap-4">
                <a href="https://instagram.com/doctor" className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-[#E1306C]">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="https://t.me/doctor" className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-[#0088cc]">
                  <Send className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.header>
  )
}