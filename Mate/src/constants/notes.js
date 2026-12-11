import {
  AlertCircle,
  BookOpen,
  Briefcase,
  Folder,
  User,
} from 'lucide-react';

export const CATEGORIES = [
  { id: 'General', label: 'General', icon: Folder, badgeClass: 'text-zinc-600 dark:text-zinc-300 bg-zinc-500/10 border-zinc-500/20' },
  { id: 'Study', label: 'Study', icon: BookOpen, badgeClass: 'text-teal-700 dark:text-teal-300 bg-teal-500/10 border-teal-500/25' },
  { id: 'Personal', label: 'Personal', icon: User, badgeClass: 'text-sky-700 dark:text-sky-300 bg-sky-500/10 border-sky-500/25' },
  { id: 'Work', label: 'Work', icon: Briefcase, badgeClass: 'text-amber-700 dark:text-amber-300 bg-amber-500/10 border-amber-500/25' },
  { id: 'Important', label: 'Important', icon: AlertCircle, badgeClass: 'text-rose-700 dark:text-rose-300 bg-rose-500/10 border-rose-500/25' },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

export const NOTE_COLORS = {
  default: {
    label: 'Obsidian',
    swatch: 'bg-zinc-400 dark:bg-zinc-500',
    accentBar: 'bg-zinc-400/50 dark:bg-zinc-600/60',
    surfaceTint: '',
    glare: '#a1a1aa',
  },
  teal: {
    label: 'Teal',
    swatch: 'bg-teal-500',
    accentBar: 'bg-teal-500',
    surfaceTint: 'dark:bg-teal-950/20 bg-teal-50/70 border-teal-500/20',
    glare: '#14b8a6',
  },
  amber: {
    label: 'Amber',
    swatch: 'bg-amber-500',
    accentBar: 'bg-amber-500',
    surfaceTint: 'dark:bg-amber-950/20 bg-amber-50/70 border-amber-500/20',
    glare: '#f59e0b',
  },
  rose: {
    label: 'Rose',
    swatch: 'bg-rose-500',
    accentBar: 'bg-rose-500',
    surfaceTint: 'dark:bg-rose-950/20 bg-rose-50/70 border-rose-500/20',
    glare: '#f43f5e',
  },
  emerald: {
    label: 'Emerald',
    swatch: 'bg-emerald-500',
    accentBar: 'bg-emerald-500',
    surfaceTint: 'dark:bg-emerald-950/20 bg-emerald-50/70 border-emerald-500/20',
    glare: '#10b981',
  },
  indigo: {
    label: 'Indigo',
    swatch: 'bg-indigo-500',
    accentBar: 'bg-indigo-500',
    surfaceTint: 'dark:bg-indigo-950/20 bg-indigo-50/70 border-indigo-500/20',
    glare: '#6366f1',
  },
};

// Backward compatibility for notes created in earlier versions
const LEGACY_COLOR_ALIAS = {
  blue: 'teal',
  yellow: 'amber',
  green: 'emerald',
  purple: 'indigo',
};

export function resolveNoteColor(color) {
  const mapped = LEGACY_COLOR_ALIAS[color] || color || 'default';
  return NOTE_COLORS[mapped] || NOTE_COLORS.default;
}

export function getWordStats(text = '') {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = text.length;
  const readMins = Math.max(1, Math.ceil(words / 200));
  return { words, chars, readMins };
}

export function createSampleNotes() {
  const now = Date.now();
  return [
    {
      id: `note_sample_${now}_1`,
      title: 'System Design & React Architecture Notes',
      content:
        'Key principles for scalable frontend apps:\n\n1. Keep state co-located where possible and lift only shared workspace state.\n2. Respect prefers-reduced-motion on all GPU-accelerated animations.\n3. Use semantic HTML (<button>, <nav>, <main>) and keyboard shortcuts (Ctrl+K) for power users.\n4. Persist user data reliably with schema-safe localStorage + JSON export/import.',
      category: 'Study',
      color: 'teal',
      isPinned: true,
      isFavorite: true,
      isDeleted: false,
      createdAt: new Date(now - 3600 * 1000 * 2).toISOString(),
      updatedAt: new Date(now - 3600 * 1000 * 1).toISOString(),
    },
    {
      id: `note_sample_${now}_2`,
      title: 'Final Year Portfolio & GitHub Release Checklist',
      content:
        'Before pushing to GitHub:\n- Run production build (npm run build) and verify zero lint warnings.\n- Add a crisp README with screenshots, live demo link, and tech stack badges.\n- Include MIT License and clean .gitignore.\n- Test responsive layout across 375px mobile, 768px tablet, and 1440px desktop.',
      category: 'Important',
      color: 'rose',
      isPinned: true,
      isFavorite: false,
      isDeleted: false,
      createdAt: new Date(now - 3600 * 1000 * 5).toISOString(),
      updatedAt: new Date(now - 3600 * 1000 * 4).toISOString(),
    },
    {
      id: `note_sample_${now}_3`,
      title: 'DBMS Normalization Quick Reference (1NF → BCNF)',
      content:
        '• 1NF: Atomic values, no repeating groups.\n• 2NF: In 1NF + no partial dependency on a composite primary key.\n• 3NF: In 2NF + no transitive dependency (non-prime → non-prime).\n• BCNF: Every determinant is a candidate key.',
      category: 'Study',
      color: 'indigo',
      isPinned: false,
      isFavorite: true,
      isDeleted: false,
      createdAt: new Date(now - 3600 * 1000 * 24).toISOString(),
      updatedAt: new Date(now - 3600 * 1000 * 20).toISOString(),
    },
    {
      id: `note_sample_${now}_4`,
      title: 'Sprint Goals — UI Polish & Cursor Interactions',
      content:
        'Implemented React Bits TargetCursor reticle snapping, ClickSpark click feedback, GlareHover card sheen, and Magnet CTA physics. Users can switch cursor modes anytime from the sidebar.',
      category: 'Work',
      color: 'amber',
      isPinned: false,
      isFavorite: false,
      isDeleted: false,
      createdAt: new Date(now - 3600 * 1000 * 48).toISOString(),
      updatedAt: new Date(now - 3600 * 1000 * 36).toISOString(),
    },
    {
      id: `note_sample_${now}_5`,
      title: 'Weekend Reading List & Ideas',
      content:
        '• Refactoring UI — visual hierarchy & spacing scales\n• The Design of Everyday Things — affordances & feedback\n• Build a custom CLI tool for automating project scaffolding',
      category: 'Personal',
      color: 'emerald',
      isPinned: false,
      isFavorite: false,
      isDeleted: false,
      createdAt: new Date(now - 3600 * 1000 * 72).toISOString(),
      updatedAt: new Date(now - 3600 * 1000 * 72).toISOString(),
    },
  ];
}
