import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowUp, CheckCircle2 } from 'lucide-react';

import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import HeroBanner from './components/notes/HeroBanner';
import StatsStrip from './components/notes/StatsStrip';
import NoteList from './components/notes/NoteList';
import NoteFormModal from './components/modals/NoteFormModal';
import NoteViewModal from './components/modals/NoteViewModal';
import CommandPalette from './components/modals/CommandPalette';
import ConfirmModal from './components/modals/ConfirmModal';
import ClickSpark from './components/reactbits/ClickSpark';
import TargetCursor from './components/reactbits/TargetCursor';
import { createSampleNotes } from './constants/notes';

const STORAGE_KEY_NOTES = 'mynotes_v2';
const STORAGE_KEY_THEME = 'mynotes_theme';
const STORAGE_KEY_CURSOR = 'mynotes_cursor_mode';
const STORAGE_KEY_HERO = 'mynotes_hero_dismissed';

export default function App() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_NOTES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (err) {
      console.error('Error loading notes:', err);
    }
    return [];
  });

  const [currentView, setCurrentView] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('General');
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');
  const [theme, setTheme] = useState(() => localStorage.getItem(STORAGE_KEY_THEME) || 'dark');
  const [cursorMode, setCursorMode] = useState(
    () => localStorage.getItem(STORAGE_KEY_CURSOR) || 'target'
  );
  const [heroDismissed, setHeroDismissed] = useState(
    () => localStorage.getItem(STORAGE_KEY_HERO) === 'true'
  );

  const [formModal, setFormModal] = useState({ isOpen: false, note: null });
  const [viewingNote, setViewingNote] = useState(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [toast, setToast] = useState('');

  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  const mainViewportRef = useRef(null);
  const fileInputRef = useRef(null);

  // Detect desktop fine pointer so custom cursor effects stay off on touch devices
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(notes));
    } catch (err) {
      console.error('Error saving notes:', err);
    }
  }, [notes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch (err) {
      console.error('Error saving theme:', err);
    }
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CURSOR, cursorMode);
    } catch {
      // ignore storage errors
    }
  }, [cursorMode]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  // Global keyboard shortcuts: Ctrl/Cmd+K (Command Palette), N (New Note)
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((open) => !open);
        return;
      }

      const tag = document.activeElement?.tagName?.toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';
      if (
        !isTyping &&
        !formModal.isOpen &&
        !viewingNote &&
        !commandOpen &&
        e.key.toLowerCase() === 'n' &&
        !e.ctrlKey &&
        !e.metaKey
      ) {
        e.preventDefault();
        setFormModal({ isOpen: true, note: null });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [formModal.isOpen, viewingNote, commandOpen]);

  const showToast = (msg) => setToast(msg);

  const handlePointerMove = (e) => {
    if (cursorMode === 'standard') return;
    document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
    document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
  };

  const handleScroll = (e) => {
    const el = e.currentTarget;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    const total = scrollHeight - clientHeight;
    setScrollProgress(total > 0 ? (scrollTop / total) * 100 : 0);
    setShowBackToTop(scrollTop > 180);
  };

  const scrollToTop = () => {
    mainViewportRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { counts, pinnedCount, displayedNotes } = useMemo(() => {
    const activeNotes = [];
    const trashNotes = [];
    const catCounts = { General: 0, Study: 0, Personal: 0, Work: 0, Important: 0 };
    let favorites = 0;
    let pinned = 0;

    for (const note of notes) {
      if (note.isDeleted) {
        trashNotes.push(note);
      } else {
        activeNotes.push(note);
        if (note.isFavorite) favorites++;
        if (note.isPinned) pinned++;
        if (catCounts[note.category] !== undefined) catCounts[note.category]++;
      }
    }

    let list = activeNotes;
    if (currentView === 'trash') list = trashNotes;
    else if (currentView === 'favorites') list = activeNotes.filter((n) => n.isFavorite);
    else if (currentView === 'category')
      list = activeNotes.filter((n) => n.category === selectedCategory);

    const query = searchText.trim().toLowerCase();
    if (query) {
      list = list.filter(
        (n) =>
          n.title.toLowerCase().includes(query) ||
          n.content.toLowerCase().includes(query) ||
          (n.category || '').toLowerCase().includes(query)
      );
    }

    const sorted = [...list].sort((a, b) => {
      if (Boolean(a.isPinned) !== Boolean(b.isPinned)) {
        return a.isPinned ? -1 : 1;
      }
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      const timeA = new Date(a.updatedAt || a.createdAt || 0).getTime();
      const timeB = new Date(b.updatedAt || b.createdAt || 0).getTime();
      return sortBy === 'oldest' ? timeA - timeB : timeB - timeA;
    });

    return {
      counts: {
        all: activeNotes.length,
        favorites,
        trash: trashNotes.length,
        categories: catCounts,
      },
      pinnedCount: pinned,
      displayedNotes: sorted,
    };
  }, [notes, currentView, selectedCategory, searchText, sortBy]);

  const addNote = ({ title, content, category, color, isPinned }) => {
    const now = new Date().toISOString();
    const newNote = {
      id: `note_${Date.now()}`,
      title,
      content,
      category: category || 'General',
      color: color || 'default',
      isPinned: Boolean(isPinned),
      isFavorite: false,
      isDeleted: false,
      createdAt: now,
      updatedAt: now,
    };
    setNotes((prev) => [newNote, ...prev]);
    setFormModal({ isOpen: false, note: null });
    showToast(newNote.isPinned ? 'Note saved and pinned' : 'Note created');
  };

  const updateNote = ({ title, content, category, color, isPinned }) => {
    const targetNote = formModal.note;
    if (!targetNote) return;
    const targetId = targetNote.id;
    const updatedNote = {
      ...targetNote,
      title,
      content,
      category,
      color: color || 'default',
      isPinned: Boolean(isPinned),
      updatedAt: new Date().toISOString(),
    };
    setNotes((prev) =>
      prev.map((n) => (n.id === targetId ? updatedNote : n))
    );
    setFormModal({ isOpen: false, note: null });
    if (viewingNote?.id === updatedNote.id) setViewingNote(updatedNote);
    showToast('Note updated');
  };

  const deleteNote = (id) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isDeleted: true } : n))
    );
    if (viewingNote?.id === id) setViewingNote(null);
    showToast('Moved to Trash');
  };

  const restoreNote = (id) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isDeleted: false } : n))
    );
    showToast('Note restored');
  };

  const permanentlyDeleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    setDeleteConfirm(null);
    if (viewingNote?.id === id) setViewingNote(null);
    showToast('Note permanently deleted');
  };

  const toggleFavorite = (id) => {
    setNotes((prev) =>
      prev.map((n) => {
        if (n.id !== id) return n;
        const updated = { ...n, isFavorite: !n.isFavorite };
        showToast(updated.isFavorite ? 'Added to favorites' : 'Removed from favorites');
        if (viewingNote?.id === id) setViewingNote(updated);
        return updated;
      })
    );
  };

  const togglePin = (id) => {
    setNotes((prev) =>
      prev.map((n) => {
        if (n.id !== id) return n;
        const updated = { ...n, isPinned: !n.isPinned };
        showToast(updated.isPinned ? 'Pinned to top' : 'Unpinned');
        if (viewingNote?.id === id) setViewingNote(updated);
        return updated;
      })
    );
  };

  const seedSampleNotes = () => {
    const samples = createSampleNotes();
    setNotes((prev) => [...samples, ...prev]);
    setCurrentView('all');
    showToast('Loaded 5 sample notes');
  };

  const resetAllData = () => {
    localStorage.removeItem('mynotes_data');
    localStorage.removeItem('mynotes_v1');
    localStorage.setItem(STORAGE_KEY_NOTES, '[]');
    localStorage.removeItem(STORAGE_KEY_HERO);
    setNotes([]);
    setHeroDismissed(false);
    setSearchText('');
    setCurrentView('all');
    setSelectedCategory('General');
    setViewingNote(null);
    setResetConfirmOpen(false);
    setIsMobileOpen(false);
    showToast('Workspace reset');
  };

  const exportNotesBackup = () => {
    try {
      const dataStr =
        'data:text/json;charset=utf-8,' +
        encodeURIComponent(JSON.stringify(notes, null, 2));
      const anchor = document.createElement('a');
      anchor.setAttribute('href', dataStr);
      anchor.setAttribute(
        'download',
        `NoteMates_Backup_${new Date().toISOString().slice(0, 10)}.json`
      );
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      showToast('JSON backup downloaded');
    } catch (err) {
      console.error('Export failed:', err);
      showToast('Failed to export backup');
    }
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (Array.isArray(parsed)) {
          setNotes((prev) => {
            const map = new Map(prev.map((n) => [n.id, n]));
            parsed.forEach((item) => {
              if (item?.id && item?.title) map.set(item.id, item);
            });
            return Array.from(map.values());
          });
          showToast(`Imported ${parsed.length} notes`);
        } else {
          showToast('Invalid JSON backup format');
        }
      } catch {
        showToast('Could not parse backup file');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  };

  const showHero =
    currentView === 'all' && !searchText && (!heroDismissed || counts.all === 0);

  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark
        sparkColor={['#14b8a6', '#5eead4', '#f97316']}
        sparkSize={9}
        sparkRadius={22}
        sparkCount={8}
        duration={420}
        disabled={cursorMode === 'standard' || !isFinePointer}
        className="min-h-dvh w-full"
      >
        <div
          onPointerMove={handlePointerMove}
          className="relative flex h-dvh w-full overflow-hidden bg-[var(--bg-canvas)] text-[var(--fg-primary)]"
        >
          {/* Ambient Cursor Effects & Subtle Film Grain */}
          {cursorMode !== 'standard' && isFinePointer && (
            <div className="ambient-cursor-glow" aria-hidden="true" />
          )}
          <div className="noise-overlay" aria-hidden="true" />

          {cursorMode === 'target' && isFinePointer && (
            <TargetCursor
              targetSelector=".cursor-target"
              cursorColor={theme === 'dark' ? '#14b8a6' : '#0d9488'}
              cursorColorOnTarget="#f97316"
              spinDuration={3}
              hoverDuration={0.2}
              size={30}
              cornerSize={10}
              thickness={2}
              padding={6}
              dotSize={4}
              blendMode="normal"
              showLabel={false}
              hideDefaultCursor
            />
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={handleImportFile}
          />

          <Sidebar
            currentView={currentView}
            selectedCategory={selectedCategory}
            counts={counts}
            theme={theme}
            cursorMode={cursorMode}
            isMobileOpen={isMobileOpen}
            onViewChange={(view) => {
              setCurrentView(view);
              setIsMobileOpen(false);
            }}
            onCategorySelect={(cat) => {
              setSelectedCategory(cat);
              setCurrentView('category');
              setIsMobileOpen(false);
            }}
            onToggleTheme={() =>
              setTheme((t) => (t === 'light' ? 'dark' : 'light'))
            }
            onCursorModeChange={setCursorMode}
            onExportBackup={exportNotesBackup}
            onImportBackup={() => fileInputRef.current?.click()}
            onSeedSamples={seedSampleNotes}
            onRequestReset={() => setResetConfirmOpen(true)}
            onCloseMobile={() => setIsMobileOpen(false)}
          />

          <main
            ref={mainViewportRef}
            onScroll={handleScroll}
            className="relative z-10 flex-1 overflow-y-auto"
          >
            {/* Scroll Progress Indicator */}
            <div
              className="fixed top-0 right-0 left-0 z-40 h-0.5 bg-teal-500 transition-[width] duration-75 lg:left-72"
              style={{ width: `${scrollProgress}%` }}
            />

            <Header
              currentView={currentView}
              selectedCategory={selectedCategory}
              searchText={searchText}
              totalCount={displayedNotes.length}
              sortBy={sortBy}
              viewMode={viewMode}
              theme={theme}
              onSearchChange={setSearchText}
              onSortChange={setSortBy}
              onViewModeChange={setViewMode}
              onOpenCommandPalette={() => setCommandOpen(true)}
              onOpenAddModal={() => setFormModal({ isOpen: true, note: null })}
              onToggleMobile={() => setIsMobileOpen((o) => !o)}
            />

            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
              <AnimatePresence>
                {showHero && (
                  <HeroBanner
                    hasNotes={counts.all > 0}
                    theme={theme}
                    onOpenAddModal={() =>
                      setFormModal({ isOpen: true, note: null })
                    }
                    onSeedSamples={seedSampleNotes}
                    onDismiss={() => {
                      setHeroDismissed(true);
                      localStorage.setItem(STORAGE_KEY_HERO, 'true');
                    }}
                  />
                )}
              </AnimatePresence>

              {currentView !== 'trash' && !searchText && (
                <StatsStrip
                  counts={counts}
                  pinnedCount={pinnedCount}
                  currentView={currentView}
                  selectedCategory={selectedCategory}
                  onViewChange={setCurrentView}
                  onCategorySelect={(cat) => {
                    setSelectedCategory(cat);
                    setCurrentView('category');
                  }}
                />
              )}

              <NoteList
                notes={displayedNotes}
                currentView={currentView}
                selectedCategory={selectedCategory}
                searchText={searchText}
                viewMode={viewMode}
                isTrash={currentView === 'trash'}
                onViewNote={(note) => setViewingNote(note)}
                onEditNote={(note) => setFormModal({ isOpen: true, note })}
                onDeleteNote={deleteNote}
                onRestoreNote={restoreNote}
                onPermanentDeleteNote={(id) => {
                  const found = notes.find((n) => n.id === id);
                  setDeleteConfirm(found || { id, title: 'this note' });
                }}
                onToggleFavorite={toggleFavorite}
                onTogglePin={togglePin}
                onOpenAddModal={() =>
                  setFormModal({ isOpen: true, note: null })
                }
              />
            </div>

            {/* Back to Top FAB */}
            <AnimatePresence>
              {showBackToTop && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 14, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 14, scale: 0.9 }}
                  onClick={scrollToTop}
                  aria-label="Back to top"
                  className="cursor-target cursor-pointer fixed right-6 bottom-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-[var(--bg-surface)] text-[var(--fg-primary)] shadow-lg backdrop-blur-md transition hover:border-teal-500/40 hover:text-teal-500 dark:border-white/12"
                >
                  <ArrowUp size={18} />
                </motion.button>
              )}
            </AnimatePresence>
          </main>

          {/* Modals */}
          <NoteFormModal
            isOpen={formModal.isOpen}
            editingNote={formModal.note}
            defaultCategory={
              currentView === 'category' ? selectedCategory : 'General'
            }
            onSave={formModal.note ? updateNote : addNote}
            onClose={() => setFormModal({ isOpen: false, note: null })}
          />

          <NoteViewModal
            isOpen={Boolean(viewingNote)}
            note={viewingNote}
            onClose={() => setViewingNote(null)}
            onEdit={(note) => {
              setViewingNote(null);
              setFormModal({ isOpen: true, note });
            }}
            onToggleFavorite={toggleFavorite}
            onTogglePin={togglePin}
          />

          <CommandPalette
            isOpen={commandOpen}
            notes={notes}
            theme={theme}
            onClose={() => setCommandOpen(false)}
            onOpenAddModal={() => setFormModal({ isOpen: true, note: null })}
            onSelectNote={(note) => setViewingNote(note)}
            onViewChange={setCurrentView}
            onCategorySelect={(cat) => {
              setSelectedCategory(cat);
              setCurrentView('category');
            }}
            onToggleTheme={() =>
              setTheme((t) => (t === 'light' ? 'dark' : 'light'))
            }
            onSeedSamples={seedSampleNotes}
          />

          <ConfirmModal
            isOpen={Boolean(deleteConfirm)}
            title="Delete Permanently?"
            message={`Are you sure you want to permanently delete "${
              deleteConfirm?.title || 'this note'
            }"? This action cannot be undone.`}
            confirmLabel="Delete Permanently"
            onConfirm={() => {
              const targetId = deleteConfirm?.id;
              if (targetId) permanentlyDeleteNote(targetId);
            }}
            onCancel={() => setDeleteConfirm(null)}
          />

          <ConfirmModal
            isOpen={resetConfirmOpen}
            title="Reset Entire Workspace?"
            message="This will permanently clear all your notes, favorites, and trash from local storage. Consider exporting a JSON backup first."
            confirmLabel="Reset Everything"
            onConfirm={resetAllData}
            onCancel={() => setResetConfirmOpen(false)}
          />

          {/* Toast Feedback */}
          <AnimatePresence>
            {toast && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.96 }}
                className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-teal-500/30 bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium shadow-xl backdrop-blur-xl"
              >
                <CheckCircle2 size={16} className="text-teal-500" />
                <span>{toast}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ClickSpark>
    </MotionConfig>
  );
}
