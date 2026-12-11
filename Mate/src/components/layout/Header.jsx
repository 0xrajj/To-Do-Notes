import {
  ArrowDownUp,
  Command,
  LayoutGrid,
  List,
  Menu,
  Plus,
  Search,
  X,
} from 'lucide-react';
import Magnet from '../reactbits/Magnet';
import StarBorder from '../reactbits/StarBorder';

const VIEW_TITLES = {
  all: 'All Notes',
  favorites: 'Favorites',
  trash: 'Trash',
};

export default function Header({
  currentView,
  selectedCategory,
  searchText,
  totalCount,
  sortBy,
  viewMode,
  theme,
  onSearchChange,
  onSortChange,
  onViewModeChange,
  onOpenCommandPalette,
  onOpenAddModal,
  onToggleMobile,
}) {
  const heading =
    currentView === 'category'
      ? selectedCategory
      : VIEW_TITLES[currentView] || 'All Notes';

  return (
    <header className="sticky top-0 z-30 border-b border-black/8 bg-[var(--bg-canvas)]/80 backdrop-blur-xl dark:border-white/8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Dynamic Title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMobile}
            aria-label="Open navigation menu"
            className="cursor-pointer rounded-xl border border-black/8 bg-[var(--bg-surface)] p-2 text-[var(--fg-primary)] transition hover:bg-black/5 dark:border-white/8 dark:hover:bg-white/8 lg:hidden"
          >
            <Menu size={19} />
          </button>

          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                {heading}
              </h1>
              <span className="rounded-full border border-black/10 bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono-label text-xs text-[var(--fg-muted)] dark:border-white/10">
                {totalCount}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Search, Controls, Command Palette, New Note */}
        <div className="flex flex-1 flex-wrap items-center justify-end gap-2 sm:flex-initial sm:gap-2.5">
          {/* Search Input */}
          <div className="relative min-w-[180px] flex-1 sm:w-60 sm:flex-initial">
            <Search
              size={15}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--fg-muted)]"
            />
            <input
              type="search"
              value={searchText}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search notes..."
              aria-label="Search notes"
              className="w-full rounded-full border border-black/10 bg-[var(--bg-surface)] py-2 pr-8 pl-9 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-white/10"
            />
            {searchText && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="cursor-pointer absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Sort Select */}
          <div className="relative hidden sm:block">
            <ArrowDownUp
              size={14}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--fg-muted)]"
            />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="Sort notes"
              className="cursor-target cursor-pointer appearance-none rounded-full border border-black/10 bg-[var(--bg-surface)] py-2 pr-7 pl-8 text-xs font-medium text-[var(--fg-secondary)] transition hover:border-teal-500/40 focus:border-teal-500 focus:outline-none dark:border-white/10"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="title">Title A–Z</option>
            </select>
          </div>

          {/* Grid / List Toggle */}
          <div className="hidden items-center rounded-full border border-black/10 bg-[var(--bg-surface)] p-0.5 dark:border-white/10 md:flex">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-label="Grid view"
              title="Grid view"
              className={`cursor-pointer rounded-full p-1.5 transition ${
                viewMode === 'grid'
                  ? 'bg-teal-500/15 text-teal-600 dark:text-teal-400'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg-primary)]'
              }`}
            >
              <LayoutGrid size={15} />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              aria-label="List view"
              title="List view"
              className={`cursor-pointer rounded-full p-1.5 transition ${
                viewMode === 'list'
                  ? 'bg-teal-500/15 text-teal-600 dark:text-teal-400'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg-primary)]'
              }`}
            >
              <List size={15} />
            </button>
          </div>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            title="Open Command Palette (Ctrl+K)"
            className="cursor-target cursor-pointer hidden items-center gap-1.5 rounded-full border border-black/10 bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--fg-muted)] transition hover:border-teal-500/40 hover:text-[var(--fg-primary)] dark:border-white/10 md:flex"
          >
            <Command size={13} />
            <span className="font-mono-label text-[11px]">Ctrl K</span>
          </button>

          {/* Primary CTA with Magnet + StarBorder */}
          <Magnet magnetStrength={2.5} padding={36}>
            <StarBorder
              as="button"
              type="button"
              onClick={onOpenAddModal}
              theme={theme === 'dark' ? 'dark' : 'light'}
              color="#14b8a6"
              trailColor="#ea580c"
              backgroundColor={theme === 'dark' ? '#14b8a6' : '#0d9488'}
              textColor="#ffffff"
              radius={9999}
              thickness={1.5}
              className="cursor-target cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold shadow-sm transition active:scale-97"
            >
              <Plus size={16} />
              <span>New Note</span>
            </StarBorder>
          </Magnet>
        </div>
      </div>
    </header>
  );
}
