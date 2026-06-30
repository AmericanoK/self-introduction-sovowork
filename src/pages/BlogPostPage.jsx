import { useParams, Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft, Calendar } from 'lucide-react'
import { posts } from '../data/posts'
import { formatDate } from '../utils/formatDate'
import Tag from '../components/Tag'
import ReadingProgress from '../components/ReadingProgress'
import { useSEO } from '../utils/useSEO'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)

  useSEO({
    title: post?.title,
    description: post?.summary,
  })

  if (!post) {
    return <Navigate to="/404" replace />
  }

  return (
    <>
      <ReadingProgress />
      <div className="py-12 md:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 text-sm text-stone-500 dark:text-stone-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors mb-8"
            >
              <ArrowLeft size={16} />
              返回博客列表
            </Link>

            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag) => (
                <Tag key={tag} name={tag} variant="brand" />
              ))}
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-stone-900 dark:text-stone-50 mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex items-center gap-2 text-stone-500 dark:text-stone-400 mb-10">
              <Calendar size={16} />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </div>

            <div className="p-6 md:p-10 rounded-3xl bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 shadow-sm">
              <article className="markdown-body">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {post.content}
                </ReactMarkdown>
              </article>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  )
}
