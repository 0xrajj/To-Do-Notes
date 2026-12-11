# NoteMates

A fast, keyboard-first notes and study workspace built with React, Vite, Tailwind CSS, and Motion.

## Features

- **Organized Collections:** Filter notes by `General`, `Study`, `Personal`, `Work`, `Important`, `Favorites`, or `Trash`.
- **Command Palette (`Ctrl + K`):** Jump between views, search notes, or toggle themes without leaving the keyboard.
- **Custom Cursor & Motion:** Switchable pointer effects (`Reticle`, `Sparks`, or `Minimal`), magnetic primary actions, and card hover glare.
- **Grid & List Views:** Sort by newest, oldest, or title, with live word counts and reading-time estimates.
- **Offline Persistence & Backup:** Saves automatically to `localStorage` with full JSON export and import.
- **Dual Theme:** Switch between dark and light modes with `prefers-reduced-motion` support.

## Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl + K` / `⌘ + K` | Open command palette |
| `N` | Create a new note |
| `Ctrl + Enter` | Save note in editor |
| `Esc` | Close active modal |

## Local Setup

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Build production bundle
- `npm run lint` — Run Oxlint
- `npm run preview` — Preview production build

## License

[MIT](LICENSE)
