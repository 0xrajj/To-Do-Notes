import { AnimatePresence, motion } from 'motion/react';
import {
  Edit3,
  FolderOpen,
  Heart,
  Pin,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  CATEGORY_MAP,
  getWordStats,
  resolveNoteColor,
} from '../../constants/notes';
import GlareHover from '../reactbits/GlareHover';

function formatDate(date) {
  const value = new Date(date);
  return Number.isNaN(value.getTime())
    ? 'Recently'
    : value.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
}

export default function NoteList({
  notes,
  currentView,
  selectedCategory,
  searchText,
  viewMode,
  isTrash,
  onViewNote,
  onEditNote,
  onDeleteNote,
  onRestoreNote,
  onPermanentDeleteNote,
  onToggleFavorite,
  onTogglePin,
  onOpenAddModal,
}) {
  if (!notes.length) {
    const title = searchText
      ? 'No matching notes'
      : isTrash
      ? 'Trash is clean'
      : 'Your canvas is empty';
    const subtitle = searchText
      ? `Nothing matched "${searchText}". Try a different keyword or clear the search.`
      : isTrash
      ? 'Notes you move to trash will appear here before permanent deletion.'
      : 'Capture your first idea, lecture summary, or code snippet to get started.';

    return (
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-black/12 bg-[var(--bg-surface)]/50 px-6 py-16 text-center dark:border-white/12"
      >
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-500/12 text-teal-600 ring-1 ring-teal-500/25 dark:text-teal-400">
          <FolderOpen size={26} />
        </div>
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <p className="mt-1.5 max-w-md text-sm text-[var(--fg-muted)]">{subtitle}</p>
        {!searchText && !isTrash && (
          <button
            type="button"
            onClick={onOpenAddModal}
            className="cursor-target cursor-pointer mt-5 inline-flex items-center gap-2 rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-500 active:scale-97"
          >
            <Plus size={16} />
            <span>Create a Note</span>
          </button>
        )}
      </motion.section>
    );
  }

  const sectionTitle = searchText
    ? 'Search results'
    : currentView === 'category'
    ? `${selectedCategory} notes`
    : currentView === 'favorites'
    ? 'Favorite notes'
    : isTrash
    ? 'Recently deleted'
    : 'All notes';

  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--fg-muted)] font-mono-label">
          {sectionTitle}
        </h2>
        <span className="font-mono-label text-xs text-[var(--fg-muted)]">
          {notes.length} {notes.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      <motion.div
        layout
        className={
          viewMode === 'list'
            ? 'flex flex-col gap-3'
            : 'grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3'
        }
      >
        <AnimatePresence mode="popLayout">
          {notes.map((note, idx) => {
            const colorCfg = resolveNoteColor(note.color);
            const catCfg = CATEGORY_MAP[note.category] || CATEGORY_MAP.General;
            const CatIcon = catCfg.icon;
            const { words } = getWordStats(note.content);

            return (
              <motion.article
                key={note.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.03, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="group h-full"
              >
                <GlareHover
                  width="100%"
                  height="100%"
                  borderRadius="20px"
                  background="transparent"
                  borderColor="transparent"
                  glareColor={colorCfg.glare}
                  glareOpacity={0.14}
                  mode="hover"
                  className="h-full"
                >
                  <div
                    className={`cursor-target relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-black/8 bg-[var(--bg-surface)] p-5 transition-colors hover:border-teal-500/35 dark:border-white/8 dark:hover:border-teal-500/35 ${
                      colorCfg.surfaceTint
                    } ${isTrash ? 'opacity-80' : ''}`}
                  >
                    {/* Top color accent line */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-1 ${colorCfg.accentBar}`}
                    />

                    <div>
                      {/* Card Header */}
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${catCfg.badgeClass}`}
                        >
                          <CatIcon size={11} />
                          <span>{catCfg.label}</span>
                        </span>

                        <div className="flex items-center gap-1.5">
                          {note.isPinned && !isTrash && (
                            <span
                              title="Pinned"
                              className="rounded-full bg-amber-500/15 p-1 text-amber-600 dark:text-amber-400"
                            >
                              <Pin size={12} />
                            </span>
                          )}
                          {note.isFavorite && !isTrash && (
                            <span
                              title="Favorite"
                              className="rounded-full bg-rose-500/15 p-1 text-rose-600 dark:text-rose-400"
                            >
                              <Heart size={12} className="fill-current" />
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Clickable Note Content */}
                      <button
                        type="button"
                        onClick={() => onViewNote(note)}
                        className="cursor-pointer block w-full text-left focus:outline-none"
                      >
                        <h3 className="line-clamp-2 text-base font-semibold tracking-tight text-[var(--fg-primary)] transition-colors group-hover:text-teal-600 dark:group-hover:text-teal-400">
                          {note.title}
                        </h3>
                        <p
                          className={`mt-2 whitespace-pre-line text-sm leading-relaxed text-[var(--fg-muted)] ${
                            viewMode === 'list' ? 'line-clamp-2' : 'line-clamp-4'
                          }`}
                        >
                          {note.content}
                        </p>
                      </button>
                    </div>

                    {/* Card Footer */}
                    <div className="mt-5 flex items-center justify-between border-t border-black/6 pt-3 dark:border-white/6">
                      <div className="flex items-center gap-2 font-mono-label text-[11px] text-[var(--fg-muted)]">
                        <time dateTime={note.updatedAt || note.createdAt}>
                          {formatDate(note.updatedAt || note.createdAt)}
                        </time>
                        <span aria-hidden="true">•</span>
                        <span>{words}w</span>
                      </div>

                      <div className="flex items-center gap-1">
                        {isTrash ? (
                          <>
                            <ActionIconButton
                              label={`Restore ${note.title}`}
                              title="Restore note"
                              onClick={() => onRestoreNote(note.id)}
                            >
                              <RotateCcw size={15} />
                            </ActionIconButton>
                            <ActionIconButton
                              label={`Delete ${note.title} permanently`}
                              title="Delete permanently"
                              danger
                              onClick={() => onPermanentDeleteNote(note.id)}
                            >
                              <Trash2 size={15} />
                            </ActionIconButton>
                          </>
                        ) : (
                          <>
                            <ActionIconButton
                              label={`${note.isFavorite ? 'Remove from' : 'Add to'} favorites`}
                              title="Toggle favorite"
                              active={note.isFavorite}
                              activeClass="text-rose-500 bg-rose-500/10"
                              onClick={() => onToggleFavorite(note.id)}
                            >
                              <Heart size={15} className={note.isFavorite ? 'fill-current' : ''} />
                            </ActionIconButton>
                            <ActionIconButton
                              label={`${note.isPinned ? 'Unpin' : 'Pin'} note`}
                              title="Toggle pin"
                              active={note.isPinned}
                              activeClass="text-amber-500 bg-amber-500/10"
                              onClick={() => onTogglePin(note.id)}
                            >
                              <Pin size={15} />
                            </ActionIconButton>
                            <ActionIconButton
                              label={`Edit ${note.title}`}
                              title="Edit note"
                              onClick={() => onEditNote(note)}
                            >
                              <Edit3 size={15} />
                            </ActionIconButton>
                            <ActionIconButton
                              label={`Move ${note.title} to trash`}
                              title="Move to trash"
                              danger
                              onClick={() => onDeleteNote(note.id)}
                            >
                              <Trash2 size={15} />
                            </ActionIconButton>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </GlareHover>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function ActionIconButton({
  children,
  label,
  title,
  onClick,
  active = false,
  activeClass = '',
  danger = false,
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={title}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`cursor-pointer rounded-lg p-1.5 transition ${
        active
          ? activeClass
          : danger
          ? 'text-[var(--fg-muted)] hover:bg-rose-500/12 hover:text-rose-500'
          : 'text-[var(--fg-muted)] hover:bg-black/6 hover:text-[var(--fg-primary)] dark:hover:bg-white/8'
      }`}
    >
      {children}
    </button>
  );
}
