import { motion } from 'framer-motion'

export default function AnimatedBlob({ className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -20, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        opacity: { duration: 1, delay },
        scale: { duration: 1, delay },
        y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        rotate: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
      }}
      className={`absolute blob blur-3xl pointer-events-none ${className}`}
    />
  )
}
