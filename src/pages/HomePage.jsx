import { motion } from 'framer-motion'
import { Sparkles, PenTool } from 'lucide-react'
import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import ProjectCard from '../components/ProjectCard'
import BlogCard from '../components/BlogCard'
import { projects } from '../data/projects'
import { posts } from '../data/posts'
import { useSEO } from '../utils/useSEO'

export default function HomePage() {
  useSEO({
    title: '首页',
    description: '龙科霖的数字花园 —— 记录项目、笔记和成长轨迹。一个软件工程学生的个人网站。',
  })
  const recentPosts = posts.slice(0, 3)

  return (
    <div>
      <HeroSection />

      {/* Projects section */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-10"
          >
            <div className="p-2.5 rounded-2xl bg-brand-100 dark:bg-brand-900 text-brand-600 dark:text-brand-400">
              <Sparkles size={24} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-stone-50">精选项目</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Blog preview section */}
      <section className="py-16 md:py-24 bg-white/50 dark:bg-stone-900/50">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-10"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-sky-100 dark:bg-sky-900 text-sky-600 dark:text-sky-400">
                <PenTool size={24} />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-stone-50">最新文章</h2>
            </div>
            <Link
              to="/blog"
              className="text-sm font-medium text-stone-500 dark:text-stone-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
            >
              查看全部 →
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post, index) => (
              <BlogCard key={post.slug} post={post} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
