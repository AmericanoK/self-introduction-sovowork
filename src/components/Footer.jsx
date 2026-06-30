import { Github, Linkedin, Mail, Heart } from 'lucide-react'
import { profile } from '../data/profile'

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
}

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-200/60 dark:border-stone-800/60 bg-white/50 dark:bg-stone-900/50">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-bold text-stone-800 dark:text-stone-100">{profile.name}</p>
            <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">{profile.title}</p>
          </div>

          <div className="flex items-center gap-3">
            {profile.social.map((link) => {
              const Icon = iconMap[link.icon]
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-brand-100 dark:hover:bg-brand-900 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                  aria-label={link.name}
                >
                  <Icon size={18} />
                </a>
              )
            })}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-stone-200/60 dark:border-stone-800/60 text-center text-sm text-stone-400 dark:text-stone-500 flex items-center justify-center gap-1">
          <span>用</span>
          <Heart size={14} className="text-rose-400 fill-rose-400" />
          <span>和 React + Vite 搭建 · 2026</span>
        </div>
      </div>
    </footer>
  )
}
