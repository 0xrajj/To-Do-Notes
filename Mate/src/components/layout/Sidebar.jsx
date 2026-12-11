import { motion, AnimatePresence } from 'motion/react';
import {
  Crosshair,
  Download,
  FileText,
  Heart,
  Moon,
  MousePointer,
  RotateCcw,
  Sparkles,
  Sun,
  Trash2,
  Upload,
  Wand2,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../../constants/notes';

const CURSOR_MODES = [
  { id: 'target', label: 'Reticle', icon: Crosshair },
  { id: 'glow', label: 'Sparks', icon: Sparkles },
  { id: 'standard', label: 'Minimal', icon: MousePointer },
];

export default function Sidebar({
  currentView,
  selectedCategory,
  counts,
  theme,
  cursorMode,
  isMobileOpen,
  onViewChange,
  onCategorySelect,
  onToggleTheme,
  onCursorModeChange,
  onExportBackup,
  onImportBackup,
  onSeedSamples,
  onRequestReset,
  onCloseMobile,
}) {
  const selectView = (view) => {
    onViewChange(view);
    onCloseMobile();
  };

  return (
    <>
      <AnimatePresence>
        {isMobileOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-black/8 bg-[var(--bg-surface)]/95 backdrop-blur-xl transition-transform duration-300 ease-out dark:border-white/8 lg:static lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between border-b border-black/8 px-5 py-4 dark:border-white/8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/12 ring-1 ring-teal-500/30">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 4H14L19 9V19C19 20.1046 18.1046 21 17 21H6C4.89543 21 4 20.1046 4 19V6C4 4.89543 4.89543 4 6 4Z"
                  stroke="#14B8A6"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path d="M14 4V9H19" stroke="#14B8A6" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M8 13H15M8 17H12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-semibold tracking-tight">NoteMates</span>
                <span className="rounded-full bg-teal-500/15 px-1.5 py-0.5 font-mono-label text-[10px] font-medium text-teal-600 dark:text-teal-400">
                  PRO
                </span>
              </div>
              <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                Studio Workspace
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close menu"
            className="cursor-pointer rounded-lg p-1.5 text-[var(--fg-muted)] transition hover:bg-black/5 hover:text-[var(--fg-primary)] dark:hover:bg-white/8 lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-3.5 py-5" aria-label="Workspace navigation">
          {/* Primary Views */}
          <div>
            <p className="mb-2 px-2.5 font-mono-label text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--fg-muted)]">
              Workspace
            </p>
            <div className="space-y-1">
              <NavButton
                active={currentView === 'all'}
                icon={FileText}
                label="All Notes"
                count={counts.all}
                onClick={() => selectView('all')}
              />
              <NavButton
                active={currentView === 'favorites'}
                icon={Heart}
                label="Favorites"
                count={counts.favorites}
                onClick={() => selectView('favorites')}
              />
              <NavButton
                active={currentView === 'trash'}
                icon={Trash2}
                label="Trash"
                count={counts.trash}
                onClick={() => selectView('trash')}
                danger={counts.trash > 0}
              />
            </div>
          </div>

          {/* Categories */}
          <div>
            <p className="mb-2 px-2.5 font-mono-label text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--fg-muted)]">
              Collections
            </p>
            <div className="space-y-1">
              {CATEGORIES.map((cat) => (
                <NavButton
                  key={cat.id}
                  active={currentView === 'category' && selectedCategory === cat.id}
                  icon={cat.icon}
                  label={cat.label}
                  count={counts.categories[cat.id] || 0}
                  onClick={() => {
                    onCategorySelect(cat.id);
                    onCloseMobile();
                  }}
                />
              ))}
            </div>
          </div>

          {/* Data & Backup */}
          <div>
            <p className="mb-2 px-2.5 font-mono-label text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--fg-muted)]">
              Data &amp; Backup
            </p>
            <div className="space-y-1">
              <button
                type="button"
                onClick={onSeedSamples}
                className="cursor-target cursor-pointer flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-[var(--fg-secondary)] transition hover:bg-black/5 hover:text-[var(--fg-primary)] dark:hover:bg-white/6"
              >
                <Wand2 size={16} className="text-teal-500" />
                <span>Load Sample Notes</span>
              </button>
              <button
                type="button"
                onClick={onExportBackup}
                className="cursor-target cursor-pointer flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-[var(--fg-secondary)] transition hover:bg-black/5 hover:text-[var(--fg-primary)] dark:hover:bg-white/6"
              >
                <Download size={16} className="text-[var(--fg-muted)]" />
                <span>Export JSON</span>
              </button>
              <button
                type="button"
                onClick={onImportBackup}
                className="cursor-target cursor-pointer flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-[var(--fg-secondary)] transition hover:bg-black/5 hover:text-[var(--fg-primary)] dark:hover:bg-white/6"
              >
                <Upload size={16} className="text-[var(--fg-muted)]" />
                <span>Import JSON</span>
              </button>
              <button
                type="button"
                onClick={onRequestReset}
                className="cursor-target cursor-pointer flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-rose-600 transition hover:bg-rose-500/10 dark:text-rose-400"
              >
                <RotateCcw size={16} />
                <span>Reset Workspace</span>
              </button>
            </div>
          </div>
        </nav>

        {/* Footer Controls: Cursor Effect & Theme */}
        <div className="space-y-3 border-t border-black/8 p-3.5 dark:border-white/8">
          <div className="hidden lg:block">
            <p className="mb-1.5 px-1 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              Cursor Effect
            </p>
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-black/5 p-1 dark:bg-white/5">
              {CURSOR_MODES.map((mode) => {
                const Icon = mode.icon;
                const active = cursorMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => onCursorModeChange(mode.id)}
                    className={`cursor-pointer flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-[var(--bg-surface)] text-[var(--fg-primary)] shadow-xs ring-1 ring-black/8 dark:ring-white/10'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg-primary)]'
                    }`}
                  >
                    <Icon size={12} />
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="cursor-target cursor-pointer flex w-full items-center justify-between rounded-xl border border-black/8 bg-black/[0.02] px-3 py-2 text-sm font-medium transition hover:bg-black/5 dark:border-white/8 dark:bg-white/[0.03] dark:hover:bg-white/8"
          >
            <span className="flex items-center gap-2">
              {theme === 'dark' ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-teal-600" />}
              <span>{theme === 'dark' ? 'Light Paper' : 'Obsidian Dark'}</span>
            </span>
            <span className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
              Theme
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}

function NavButton({ active, icon: Icon, label, count, onClick, danger = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-target cursor-pointer relative flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-sm font-medium transition-colors ${
        active
          ? 'text-[var(--fg-primary)]'
          : 'text-[var(--fg-muted)] hover:bg-black/4 hover:text-[var(--fg-primary)] dark:hover:bg-white/5'
      }`}
    >
      {active && (
        <motion.span
          layoutId="sidebar-active-pill"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          className="absolute inset-0 rounded-xl bg-teal-500/12 ring-1 ring-teal-500/25"
        />
      )}
      <span className="relative z-10 flex items-center gap-2.5">
        <Icon
          size={16}
          className={
            active
              ? 'text-teal-600 dark:text-teal-400'
              : danger
              ? 'text-rose-500'
              : 'text-[var(--fg-muted)]'
          }
        />
        <span>{label}</span>
      </span>
      <span
        className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono-label text-[11px] ${
          active
            ? 'bg-teal-500/20 text-teal-700 dark:text-teal-300'
            : 'text-[var(--fg-muted)]'
        }`}
      >
        {count}
      </span>
    </button>
  );
}
