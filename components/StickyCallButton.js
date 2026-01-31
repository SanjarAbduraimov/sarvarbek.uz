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
      className="fixed bottom-4 right-4 sm:hidden z-50 p-3 rounded-full shadow-2xl flex items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #80ED99 0%, #57CC99 100%)',
        boxShadow: '0 4px 20px rgba(128, 237, 153, 0.5)'
      }}
      aria-label="Call"
    >
      <Phone className="w-5 h-5 text-white" />
    </motion.a>
  )
}
