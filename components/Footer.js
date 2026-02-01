'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { getTranslations } from '@/lib/i18n'
import { Phone, Mail, MapPin, Clock, Instagram, Send } from 'lucide-react'

export default function Footer() {
  const { lang } = useLanguage()
  const t = getTranslations(lang)

  return (
    <footer id="contacts" className="bg-white pt-16 pb-8 border-t border-gray-100">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[#588B8B] flex items-center justify-center text-white font-bold text-xl">D</div>
              <div>
                <h3 className="font-bold text-xl text-gray-800">Dr. Sarvarbek</h3>
                <p className="text-xs text-[#588B8B] font-bold tracking-widest uppercase">Pediatr</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              {lang === 'uz' 
                ? "Farzandingiz sog'lig'i uchun zamonaviy tibbiyot va g'amxo'rlik."
                : "Современная медицина и забота о здоровье вашего ребенка."}
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#FFE5D9] hover:text-[#E1306C] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://t.me" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#E0F2F1] hover:text-[#0088cc] transition-colors">
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-gray-800 mb-6 text-lg">{lang === 'uz' ? 'Bog\'lanish' : 'Контакты'}</h4>
            <div className="space-y-4">
              <a href="tel:+998901234567" className="flex items-start gap-3 group">
                <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-[#588B8B] group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase">{lang === 'uz' ? 'Telefon' : 'Телефон'}</p>
                  <p className="text-gray-700 font-bold group-hover:text-[#588B8B] transition-colors">+998 90 123 45 67</p>
                </div>
              </a>
              
              <div className="flex items-start gap-3 group">
                <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-[#588B8B] group-hover:text-white transition-colors">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase">{lang === 'uz' ? 'Ish vaqti' : 'Режим работы'}</p>
                  <p className="text-gray-700 font-medium">Du-Shan: 09:00 - 18:00</p>
                  <p className="text-gray-500 text-sm">Yak: Dam olish</p>
                </div>
              </div>

              <div className="flex items-start gap-3 group">
                <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-[#588B8B] group-hover:text-white transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase">{lang === 'uz' ? 'Manzil' : 'Адрес'}</p>
                  <p className="text-gray-700 font-medium">Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi, 42-uy</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-800 mb-6 text-lg">{lang === 'uz' ? 'Menyu' : 'Меню'}</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-gray-600 hover:text-[#588B8B] transition-colors">{t.header.services}</a></li>
              <li><a href="#gallery" className="text-gray-600 hover:text-[#588B8B] transition-colors">{lang === 'uz' ? 'Galereya' : 'Галерея'}</a></li>
              <li><a href="#reviews" className="text-gray-600 hover:text-[#588B8B] transition-colors">{t.header.reviews}</a></li>
              <li><a href="#booking" className="text-gray-600 hover:text-[#588B8B] transition-colors">{lang === 'uz' ? 'Qabulga yozilish' : 'Запись на прием'}</a></li>
            </ul>
          </div>

          {/* Map Preview */}
          <div className="h-48 rounded-2xl overflow-hidden bg-gray-100 relative">
             <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d191885.50264869498!2d69.1393397!3d41.2994958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc379e9c3%3A0xa5a9323b4aa5cb98!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1703752800000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm text-center sm:text-left">
            &copy; {new Date().getFullYear()} Dr. Sarvarbek Abduraimov. {lang === 'uz' ? 'Barcha huquqlar himoyalangan.' : 'Все права защищены.'}
          </p>
          <p className="text-gray-300 text-sm">
            Designed with <span className="text-red-300">♥</span> for Kids
          </p>
        </div>
      </div>
    </footer>
  )
}