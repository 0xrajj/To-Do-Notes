import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Pin, X } from 'lucide-react';
import {
  CATEGORIES,
  NOTE_COLORS,
  getWordStats,
  resolveNoteColor,
} from '../../constants/notes';

export default function NoteFormModal({
  isOpen,
  editingNote,
  defaultCategory,
  onSave,
  onClose,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <NoteFormDialog
          key={editingNote?.id || 'new'}
          editingNote={editingNote}
          defaultCategory={defaultCategory}
          onSave={onSave}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

function NoteFormDialog({ editingNote, defaultCategory, onSave, onClose }) {
  const initialColorKey =
    Object.keys(NOTE_COLORS).find(
      (k) => NOTE_COLORS[k] === resolveNoteColor(editingNote?.color)
    ) || 'default';

  const [title, setTitle] = useState(editingNote?.title || '');
  const [content, setContent] = useState(editingNote?.content || '');
  const [category, setCategory] = useState(
    editingNote?.category || defaultCategory || 'General'
  );
  const [color, setColor] = useState(initialColorKey);
  const [isPinned, setIsPinned] = useState(Boolean(editingNote?.isPinned));

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const { words, chars } = getWordStats(content);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle || !cleanContent) return;
    onSave({
      title: cleanTitle,
      content: cleanContent,
      category,
      color,
      isPinned,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
    >
      <motion.section
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-form-title"
        className="w-full max-w-xl overflow-hidden rounded-3xl border border-black/10 bg-[var(--bg-surface)] shadow-2xl dark:border-white/10"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-black/8 px-6 py-4 dark:border-white/8">
          <div>
            <h2 id="note-form-title" className="text-lg font-semibold tracking-tight">
              {editingNote ? 'Edit note' : 'Create a new note'}
            </h2>
            <p className="text-xs text-[var(--fg-muted)]">
              Press <kbd className="font-mono-label rounded bg-black/6 px-1.5 py-0.5 dark:bg-white/8">Ctrl + Enter</kbd> to save quickly
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-full p-2 text-[var(--fg-muted)] transition hover:bg-black/5 hover:text-[var(--fg-primary)] dark:hover:bg-white/8"
          >
            <X size={18} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              handleSubmit(e);
            }
          }}
          className="space-y-4 p-6"
        >
          {/* Title */}
          <div>
            <label htmlFor="note-title-input" className="mb-1.5 block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
              Title
            </label>
            <input
              id="note-title-input"
              autoFocus
              required
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your note a clear title..."
              className="w-full rounded-xl border border-black/10 bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm font-medium text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-white/10"
            />
          </div>

          {/* Content */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="note-content-input" className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                Content
              </label>
              <span className="font-mono-label text-[11px] text-[var(--fg-muted)]">
                {words} words • {chars} chars
              </span>
            </div>
            <textarea
              id="note-content-input"
              required
              rows={7}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your thoughts, code notes, or checklist..."
              className="w-full resize-y rounded-xl border border-black/10 bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-white/10"
            />
          </div>

          {/* Category Pills */}
          <div>
            <p className="mb-2 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
              Collection
            </p>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'border-teal-500 bg-teal-500/15 text-teal-700 dark:text-teal-300'
                        : 'border-black/8 bg-[var(--bg-canvas)] text-[var(--fg-muted)] hover:text-[var(--fg-primary)] dark:border-white/8'
                    }`}
                  >
                    <Icon size={12} />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Swatches & Pin Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div>
              <p className="mb-2 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                Accent Tone
              </p>
              <div className="flex items-center gap-2">
                {Object.entries(NOTE_COLORS).map(([key, cfg]) => {
                  const selected = color === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      title={cfg.label}
                      aria-label={`Select ${cfg.label} color`}
                      onClick={() => setColor(key)}
                      className={`cursor-pointer flex h-7 w-7 items-center justify-center rounded-full transition ${cfg.swatch} ${
                        selected
                          ? 'ring-2 ring-teal-500 ring-offset-2 ring-offset-[var(--bg-surface)] scale-110'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      {selected && <Check size={13} className="text-white" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsPinned((p) => !p)}
              className={`cursor-pointer inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                isPinned
                  ? 'border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                  : 'border-black/10 bg-[var(--bg-canvas)] text-[var(--fg-muted)] hover:text-[var(--fg-primary)] dark:border-white/10'
              }`}
            >
              <Pin size={14} />
              <span>{isPinned ? 'Pinned to top' : 'Pin to top'}</span>
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 border-t border-black/8 pt-4 dark:border-white/8">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-[var(--fg-secondary)] transition hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/8"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-teal-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-teal-500 active:scale-97"
            >
              {editingNote ? 'Save changes' : 'Create note'}
            </button>
          </div>
        </form>
      </motion.section>
    </motion.div>
  );
}
