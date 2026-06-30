import { motion } from 'framer-motion'
import { User, MapPin, Mail, Zap, Clock4 } from 'lucide-react'
import { profile } from '../data/profile'
import AnimatedBlob from '../components/AnimatedBlob'
import { useSEO } from '../utils/useSEO'

export default function AboutPage() {
  useSEO({
    title: '关于我',
    description: `了解${profile.name} —— ${profile.title}。${profile.bio.slice(0, 80)}`,
  })
  return (
    <div className="relative py-16 md:py-24">
      <AnimatedBlob className="top-20 -right-20 w-80 h-80 bg-gradient-to-br from-mint-200 to-sky-200 dark:from-mint-800 dark:to-sky-800 opacity-50 dark:opacity-25" />
      <AnimatedBlob className="bottom-20 -left-20 w-72 h-72 bg-gradient-to-br from-brand-200 to-lavender-200 dark:from-brand-800 dark:to-lavender-800 opacity-50 dark:opacity-25" delay={3} />

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-[1fr_2fr] gap-12 items-start"
        >
          {/* Left: profile card */}
          <div className="p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 shadow-sm text-center">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-gradient-to-br from-brand-200 to-sky-200 dark:from-brand-600 dark:to-sky-600">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-50 mb-2">{profile.name}</h1>
            <p className="text-stone-500 dark:text-stone-400 mb-6">{profile.title}</p>

            <div className="space-y-3 text-sm text-stone-600 dark:text-stone-400 text-left">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-brand-500 dark:text-brand-400" />
                {profile.location}
              </div>
              {profile.email && (
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-sky-500 dark:text-sky-400" />
                  <a href={`mailto:${profile.email}`} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    {profile.email}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right: details */}
          <div className="space-y-12">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-brand-100 dark:bg-brand-900 text-brand-600 dark:text-brand-400">
                  <User size={20} />
                </div>
                <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-50">关于我</h2>
              </div>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed text-lg">{profile.bio}</p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-sky-100 dark:bg-sky-900 text-sky-600 dark:text-sky-400">
                  <Zap size={20} />
                </div>
                <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-50">技能与兴趣</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {profile.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="px-4 py-2 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-sm"
                  >
                    <span className="font-medium text-stone-800 dark:text-stone-200">{skill.name}</span>
                    <span className="text-stone-400 dark:text-stone-500 mx-2">·</span>
                    <span className="text-sm text-stone-500 dark:text-stone-400">{skill.level}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-lavender-100 dark:bg-lavender-900 text-lavender-600 dark:text-lavender-400">
                  <Clock4 size={20} />
                </div>
                <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-50">时间线</h2>
              </div>
              <div className="space-y-6">
                {profile.timeline.map((item, index) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full bg-brand-400" />
                      {index !== profile.timeline.length - 1 && (
                        <div className="w-0.5 flex-1 bg-stone-200 dark:bg-stone-700 my-1" />
                      )}
                    </div>
                    <div className="pb-6">
                      <span className="inline-block px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 text-xs font-medium mb-1">
                        {item.year}
                      </span>
                      <h3 className="font-bold text-stone-900 dark:text-stone-50">{item.title}</h3>
                      <p className="text-stone-600 dark:text-stone-400">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
