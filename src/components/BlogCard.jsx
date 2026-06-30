import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '../utils/formatDate'
import Tag from './Tag'

export default function BlogCard({ post, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group"
    >
      <Link
        to={`/blog/${post.slug}`}
        className="block h-full p-6 md:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 shadow-sm hover:shadow-xl dark:hover:shadow-stone-950/50 hover:-translate-y-1 transition-all duration-300"
      >
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <Tag key={tag} name={tag} />
          ))}
        </div>

        <h3 className="text-xl md:text-2xl font-bold text-stone-900 dark:text-stone-50 mb-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
          {post.title}
        </h3>

        <p className="text-stone-600 dark:text-stone-400 mb-6 line-clamp-2">
          {post.summary}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <span className="inline-flex items-center gap-1.5 text-sm text-stone-400 dark:text-stone-500">
            <Calendar size={14} />
            {formatDate(post.date)}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 dark:text-brand-400 group-hover:translate-x-1 transition-transform">
            阅读全文
            <ArrowRight size={16} />
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
