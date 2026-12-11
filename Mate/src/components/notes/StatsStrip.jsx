import { motion } from 'motion/react';
import { FileText, Heart, Pin } from 'lucide-react';
import { CATEGORIES } from '../../constants/notes';
import GlareHover from '../reactbits/GlareHover';

export default function StatsStrip({
  counts,
  pinnedCount,
  currentView,
  selectedCategory,
  onViewChange,
  onCategorySelect,
}) {
  const primaryStats = [
    {
      id: 'all',
      label: 'Total Notes',
      value: counts.all,
      icon: FileText,
      accent: 'text-teal-600 dark:text-teal-400',
      active: currentView === 'all',
      onClick: () => onViewChange('all'),
    },
    {
      id: 'pinned',
      label: 'Pinned',
      value: pinnedCount,
      icon: Pin,
      accent: 'text-amber-600 dark:text-amber-400',
      active: false,
      onClick: () => onViewChange('all'),
    },
    {
      id: 'favorites',
      label: 'Favorites',
      value: counts.favorites,
      icon: Heart,
      accent: 'text-rose-600 dark:text-rose-400',
      active: currentView === 'favorites',
      onClick: () => onViewChange('favorites'),
    },
  ];

  return (
    <section aria-label="Workspace statistics" className="mb-7 space-y-3">
      {/* Primary Bento Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {primaryStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <GlareHover
                width="100%"
                height="auto"
                borderRadius="18px"
                background="transparent"
                borderColor="transparent"
                glareColor="#14b8a6"
                glareOpacity={0.14}
                mode="hover"
                className="block"
              >
                <button
                  type="button"
                  onClick={stat.onClick}
                  className={`cursor-target cursor-pointer flex w-full items-center justify-between rounded-[18px] border px-4 py-3.5 text-left transition ${
                    stat.active
                      ? 'border-teal-500/40 bg-teal-500/8'
                      : 'border-black/8 bg-[var(--bg-surface)] hover:border-black/15 dark:border-white/8 dark:hover:border-white/15'
                  }`}
                >
                  <div>
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`rounded-xl bg-black/4 p-2.5 dark:bg-white/5 ${stat.accent}`}>
                    <Icon size={18} />
                  </div>
                </button>
              </GlareHover>
            </motion.div>
          );
        })}
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
          Filter:
        </span>
        <button
          type="button"
          onClick={() => onViewChange('all')}
          className={`cursor-target cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition ${
            currentView === 'all'
              ? 'border-teal-500/40 bg-teal-500/12 text-teal-700 dark:text-teal-300'
              : 'border-black/8 bg-[var(--bg-surface)] text-[var(--fg-muted)] hover:text-[var(--fg-primary)] dark:border-white/8'
          }`}
        >
          All ({counts.all})
        </button>
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const active = currentView === 'category' && selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategorySelect(cat.id)}
              className={`cursor-target cursor-pointer inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                active
                  ? 'border-teal-500/40 bg-teal-500/12 text-teal-700 dark:text-teal-300'
                  : 'border-black/8 bg-[var(--bg-surface)] text-[var(--fg-muted)] hover:text-[var(--fg-primary)] dark:border-white/8'
              }`}
            >
              <Icon size={12} />
              <span>{cat.label}</span>
              <span className="font-mono-label text-[10px] opacity-70">
                {counts.categories[cat.id] || 0}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
