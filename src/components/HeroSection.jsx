import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowDown } from 'lucide-react'
import { profile } from '../data/profile'
import AnimatedBlob from './AnimatedBlob'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Background blobs */}
      <AnimatedBlob className="top-10 -left-20 w-72 h-72 bg-gradient-to-br from-brand-200 to-rose-200 dark:from-brand-800 dark:to-rose-800 opacity-60 dark:opacity-30" />
      <AnimatedBlob className="bottom-10 right-0 w-96 h-96 bg-gradient-to-br from-sky-200 to-mint-200 dark:from-sky-800 dark:to-mint-800 opacity-50 dark:opacity-25" delay={2} />
      <AnimatedBlob className="top-1/2 left-1/3 w-64 h-64 bg-gradient-to-br from-lavender-200 to-brand-200 dark:from-lavender-800 dark:to-brand-800 opacity-40 dark:opacity-20" delay={4} />

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 dark:bg-stone-800/70 border border-stone-200/60 dark:border-stone-700/60 shadow-sm text-sm text-stone-600 dark:text-stone-400 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-mint-400 animate-pulse" />
            欢迎来到我的数字花园
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-stone-900 dark:text-stone-50 leading-tight mb-6">
            我是{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-lavender-500 to-sky-500 dark:from-brand-400 dark:via-lavender-400 dark:to-sky-400">
              {profile.name}
            </span>
            <br />
            {profile.title}
          </h1>

          <p className="text-lg md:text-xl text-stone-600 dark:text-stone-400 leading-relaxed mb-4">
            {profile.bio}
          </p>

          {profile.quote && (
            <p className="text-lg font-medium text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-lavender-500 dark:from-brand-400 dark:to-lavender-400 mb-10">
              “{profile.quote}”
            </p>
          )}

          <div className="flex flex-wrap gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-medium hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors shadow-lg shadow-stone-900/20 dark:shadow-stone-900/40"
            >
              阅读博客
              <ArrowDown size={18} className="rotate-[-90deg]" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-stone-800 text-stone-800 dark:text-stone-200 font-medium border border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-700 transition-colors"
            >
              了解更多
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
