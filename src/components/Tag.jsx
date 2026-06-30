const variants = {
  default: 'bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700',
  outline: 'bg-white border border-stone-200 text-stone-600 hover:border-brand-300 hover:text-brand-600 dark:bg-stone-900 dark:border-stone-700 dark:text-stone-400 dark:hover:border-brand-500 dark:hover:text-brand-400',
  active: 'bg-stone-900 text-white hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200',
  brand: 'bg-brand-100 text-brand-700 hover:bg-brand-200 dark:bg-brand-900 dark:text-brand-300 dark:hover:bg-brand-800',
}

export default function Tag({ name, onClick, variant = 'default', className = '' }) {
  const base = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-default'

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${base} ${variants[variant]} ${className} cursor-pointer`}
      >
        {name}
      </button>
    )
  }

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      {name}
    </span>
  )
}
