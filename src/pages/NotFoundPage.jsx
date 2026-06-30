import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Ghost, Home } from 'lucide-react'
import { useSEO } from '../utils/useSEO'

export default function NotFoundPage() {
  useSEO({ title: '页面不存在' })
  return (
    <div className="flex-1 flex items-center justify-center py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center px-6"
      >
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-400 dark:text-stone-500 mb-6">
          <Ghost size={48} />
        </div>
        <h1 className="text-6xl md:text-8xl font-extrabold text-stone-900 dark:text-stone-50 mb-4">404</h1>
        <p className="text-xl text-stone-500 dark:text-stone-400 mb-8">哎呀，这个页面走丢啦～</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-medium hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors"
        >
          <Home size={18} />
          回到首页
        </Link>
      </motion.div>
    </div>
  )
}
