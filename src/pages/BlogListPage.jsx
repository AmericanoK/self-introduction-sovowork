import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, X } from 'lucide-react'
import BlogCard from '../components/BlogCard'
import Tag from '../components/Tag'
import { posts } from '../data/posts'
import { useSEO } from '../utils/useSEO'

export default function BlogListPage() {
  useSEO({
    title: '博客',
    description: '技术笔记、学习心得和生活观察。记录一个软件工程学生的思考与成长。',
  })
  const [selectedTag, setSelectedTag] = useState(null)

  const allTags = useMemo(() => {
    const tags = new Set()
    posts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)))
    return Array.from(tags)
  }, [])

  const filteredPosts = useMemo(() => {
    if (!selectedTag) return posts
    return posts.filter((post) => post.tags.includes(selectedTag))
  }, [selectedTag])

  return (
    <div className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-2xl bg-lavender-100 dark:bg-lavender-900 text-lavender-600 dark:text-lavender-400">
              <BookOpen size={24} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-stone-900 dark:text-stone-50">博客</h1>
          </div>
          <p className="text-stone-600 dark:text-stone-400">
            这里记录我的想法、学习笔记和生活观察。共 {posts.length} 篇文章。
          </p>
        </motion.div>

        {/* Tag filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          <span className="text-sm text-stone-500 dark:text-stone-400 mr-2">筛选：</span>
          {allTags.map((tag) => (
            <Tag
              key={tag}
              name={tag}
              variant={selectedTag === tag ? 'active' : 'default'}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
            />
          ))}
          {selectedTag && (
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium text-stone-500 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors"
            >
              清除
              <X size={12} />
            </button>
          )}
        </motion.div>

        {/* Posts grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} />
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-stone-500 dark:text-stone-400">没有找到相关文章，换个标签试试～</p>
          </div>
        )}
      </div>
    </div>
  )
}
