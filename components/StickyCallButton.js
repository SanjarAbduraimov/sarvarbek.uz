'use client'

import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'

export default function StickyCallButton({ phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '+998901234567' }) {
  return (
    <motion.a
      href={`tel:${phoneNumber}`}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 sm:hidden z-50 p-4 rounded-full shadow-2xl flex items-center justify-center text-white"
      style={{
        backgroundColor: '#588B8B',
        boxShadow: '0 4px 20px rgba(88, 139, 139, 0.4)'
      }}
      aria-label="Call"
    >
      <Phone className="w-6 h-6" />
    </motion.a>
  )
}