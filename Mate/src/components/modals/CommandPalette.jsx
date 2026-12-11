import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FileText,
  Heart,
  Moon,
  Plus,
  Search,
  Sun,
  Trash2,
  Wand2,
} from 'lucide-react';
import { CATEGORIES } from '../../constants/notes';

export default function CommandPalette({
  isOpen,
  notes,
  theme,
  onClose,
  onOpenAddModal,
  onSelectNote,
  onViewChange,
  onCategorySelect,
  onToggleTheme,
  onSeedSamples,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <CommandPaletteDialog
          notes={notes}
          theme={theme}
          onClose={onClose}
          onOpenAddModal={onOpenAddModal}
          onSelectNote={onSelectNote}
          onViewChange={onViewChange}
          onCategorySelect={onCategorySelect}
          onToggleTheme={onToggleTheme}
          onSeedSamples={onSeedSamples}
        />
      )}
    </AnimatePresence>
  );
}

function CommandPaletteDialog({
  notes,
  theme,
  onClose,
  onOpenAddModal,
  onSelectNote,
  onViewChange,
  onCategorySelect,
  onToggleTheme,
  onSeedSamples,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const q = query.trim().toLowerCase();

  const matchingNotes = notes
    .filter((n) => !n.isDeleted)
    .filter(
      (n) =>
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q)
    )
    .slice(0, 5);

  const actions = [
    {
      id: 'new',
      label: 'Create new note',
      icon: Plus,
      run: () => {
        onClose();
        onOpenAddModal();
      },
    },
    {
      id: 'all',
      label: 'Go to All Notes',
      icon: FileText,
      run: () => {
        onViewChange('all');
        onClose();
      },
    },
    {
      id: 'favorites',
      label: 'Go to Favorites',
      icon: Heart,
      run: () => {
        onViewChange('favorites');
        onClose();
      },
    },
    {
      id: 'trash',
      label: 'Go to Trash',
      icon: Trash2,
      run: () => {
        onViewChange('trash');
        onClose();
      },
    },
    {
      id: 'theme',
      label: theme === 'dark' ? 'Switch to Light Paper theme' : 'Switch to Obsidian Dark theme',
      icon: theme === 'dark' ? Sun : Moon,
      run: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: 'seed',
      label: 'Load sample notes',
      icon: Wand2,
      run: () => {
        onSeedSamples();
        onClose();
      },
    },
    ...CATEGORIES.map((cat) => ({
      id: `cat_${cat.id}`,
      label: `Filter by ${cat.label}`,
      icon: cat.icon,
      run: () => {
        onCategorySelect(cat.id);
        onClose();
      },
    })),
  ].filter((a) => !q || a.label.toLowerCase().includes(q));

  return (
    <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <motion.section
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-black/10 bg-[var(--bg-surface)] shadow-2xl dark:border-white/12"
          >
            <div className="flex items-center gap-3 border-b border-black/8 px-4 py-3.5 dark:border-white/8">
              <Search size={17} className="text-teal-500" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search notes..."
                className="w-full bg-transparent text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:outline-none"
              />
              <kbd className="font-mono-label rounded-md border border-black/10 px-1.5 py-0.5 text-[10px] text-[var(--fg-muted)] dark:border-white/10">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {matchingNotes.length > 0 && (
                <div className="mb-2">
                  <p className="px-2.5 py-1 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                    Notes
                  </p>
                  {matchingNotes.map((note) => (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => {
                        onSelectNote(note);
                        onClose();
                      }}
                      className="cursor-pointer flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition hover:bg-teal-500/10"
                    >
                      <span className="truncate font-medium">{note.title}</span>
                      <span className="ml-2 shrink-0 font-mono-label text-[10px] text-[var(--fg-muted)]">
                        {note.category}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              <div>
                <p className="px-2.5 py-1 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                  Quick Actions
                </p>
                {actions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onClick={action.run}
                      className="cursor-pointer flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm text-[var(--fg-secondary)] transition hover:bg-teal-500/10 hover:text-[var(--fg-primary)]"
                    >
                      <Icon size={15} className="text-teal-500" />
                      <span>{action.label}</span>
                    </button>
                  );
                })}
                {actions.length === 0 && matchingNotes.length === 0 && (
                  <p className="px-3 py-6 text-center text-sm text-[var(--fg-muted)]">
                    No commands or notes found.
                  </p>
                )}
              </div>
            </div>
          </motion.section>
        </motion.div>
  );
}
