'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/contexts/LanguageContext'
import Image from 'next/image'

export default function Gallery() {
  const { lang } = useLanguage()

  const images = [
    'https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=800&h=600&fit=crop', // Doctor checking baby
    'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800&h=800&fit=crop', // Smiling baby
    'https://images.unsplash.com/photo-1584820927498-cfe5211fd63d?w=800&h=1000&fit=crop', // Doctor writing prescription or talking
    'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&h=600&fit=crop', // Another angle
    'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=800&fit=crop', // Medical equipment or toy
    'https://images.unsplash.com/photo-1512466699224-9d8217244131?w=800&h=600&fit=crop', // Happy mom and baby
  ]

  return (
    <section id="gallery" className="section-wrapper bg-white/50">
      <div className="section-container">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            {lang === 'uz' ? 'Jarayondan fotolavhalar' : 'Фотографии процесса'}
          </motion.h2>
          <p className="section-subtitle">
            {lang === 'uz' ? 'Bizning kichik bemorlarimiz va ularning tabassumi' : 'Наши маленькие пациенты и их улыбки'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, zIndex: 10 }}
              className={`relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              } ${index === 2 ? 'lg:row-span-2' : ''}`}
            >
              <Image
                src={src}
                alt={`Gallery image ${index + 1}`}
                fill
                className="object-cover hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
