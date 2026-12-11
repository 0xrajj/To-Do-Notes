import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Edit3, Heart, Pin, X } from 'lucide-react';
import {
  CATEGORY_MAP,
  getWordStats,
  resolveNoteColor,
} from '../../constants/notes';

export default function NoteViewModal({
  isOpen,
  note,
  onClose,
  onEdit,
  onToggleFavorite,
  onTogglePin,
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleCopy = async () => {
    if (!note) return;
    try {
      await navigator.clipboard.writeText(`${note.title}\n\n${note.content}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <AnimatePresence>
      {isOpen && note && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          {(() => {
            const colorCfg = resolveNoteColor(note.color);
            const catCfg = CATEGORY_MAP[note.category] || CATEGORY_MAP.General;
            const CatIcon = catCfg.icon;
            const { words, readMins } = getWordStats(note.content);

            return (
              <motion.section
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="view-note-title"
                className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-black/10 bg-[var(--bg-surface)] shadow-2xl dark:border-white/10"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1.5 ${colorCfg.accentBar}`}
                />

                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${catCfg.badgeClass}`}
                      >
                        <CatIcon size={13} />
                        <span>{catCfg.label}</span>
                      </span>
                      <span className="font-mono-label text-[11px] text-[var(--fg-muted)]">
                        {words} words • ~{readMins} min read
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handleCopy}
                        title="Copy note to clipboard"
                        className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-black/8 px-3 py-1.5 text-xs font-medium text-[var(--fg-muted)] transition hover:text-[var(--fg-primary)] dark:border-white/10"
                      >
                        {copied ? <Check size={13} className="text-teal-500" /> : <Copy size={13} />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="cursor-pointer rounded-full p-2 text-[var(--fg-muted)] transition hover:bg-black/5 hover:text-[var(--fg-primary)] dark:hover:bg-white/8"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>

                  <h2
                    id="view-note-title"
                    className="mt-5 text-2xl font-semibold tracking-tight text-[var(--fg-primary)] sm:text-3xl"
                  >
                    {note.title}
                  </h2>

                  <div className="mt-4 max-h-[50vh] overflow-y-auto pr-2">
                    <p className="whitespace-pre-wrap text-sm leading-7 text-[var(--fg-secondary)] sm:text-base">
                      {note.content}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-4 dark:border-white/8">
                    <span className="font-mono-label text-[11px] text-[var(--fg-muted)]">
                      Updated {new Date(note.updatedAt || note.createdAt).toLocaleString()}
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(note.id)}
                        className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                          note.isFavorite
                            ? 'border-rose-500/40 bg-rose-500/12 text-rose-600 dark:text-rose-400'
                            : 'border-black/10 text-[var(--fg-secondary)] hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/8'
                        }`}
                      >
                        <Heart size={14} className={note.isFavorite ? 'fill-current' : ''} />
                        <span>{note.isFavorite ? 'Favorited' : 'Favorite'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onTogglePin(note.id)}
                        className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                          note.isPinned
                            ? 'border-amber-500/40 bg-amber-500/12 text-amber-600 dark:text-amber-400'
                            : 'border-black/10 text-[var(--fg-secondary)] hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/8'
                        }`}
                      >
                        <Pin size={14} />
                        <span>{note.isPinned ? 'Pinned' : 'Pin'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onEdit(note)}
                        className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-500"
                      >
                        <Edit3 size={14} />
                        <span>Edit Note</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.section>
            );
          })()}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
