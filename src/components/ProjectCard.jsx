import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import Tag from './Tag'

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      className="group"
    >
      <a
        href={project.link}
        target="_blank"
        rel="noreferrer"
        className="block h-full rounded-3xl overflow-hidden bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 shadow-sm hover:shadow-xl dark:hover:shadow-stone-950/50 transition-all duration-300"
      >
        <div className={`h-32 md:h-40 bg-gradient-to-br ${project.color}`} />
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="text-xl font-bold text-stone-900 dark:text-stone-50 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
              {project.title}
            </h3>
            <ExternalLink size={18} className="text-stone-400 dark:text-stone-500 group-hover:text-brand-500 dark:group-hover:text-brand-400 transition-colors shrink-0" />
          </div>

          <p className="text-stone-600 dark:text-stone-400 mb-5">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Tag key={tag} name={tag} variant="outline" />
            ))}
          </div>
        </div>
      </a>
    </motion.article>
  )
}
