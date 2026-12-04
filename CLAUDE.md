# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Follow the `frontend-house-style` skill for code style, accessibility and how to work with me. Where this file disagrees with it, this file wins.

## Commands

```bash
npm run dev        # Vite dev server at http://localhost:5173
npm run build      # Production build to dist/
npm run typecheck  # tsc --noEmit (Vite does not type-check; run this separately)
npm run lint       # ESLint (flat config, includes jsx-a11y)
npm run format     # Prettier --write . — run before every commit
```

There is no test suite. Verify changes with `typecheck`, `lint`, and by running the app in the browser.

## Architecture

React 19 + TypeScript (strict) + Vite 4 + Tailwind 3. No router, no backend, no state library.

**State lives in one hook.** `src/hooks/useProjectState.ts` owns all app state and every handler; `App.tsx` calls it and passes data and callbacks down as props. Feature components (`src/features/`) are presentational: they hold only local UI state (e.g. whether a modal is open), never project data.

Two pieces of state, kept separate on purpose:

- `projects: Project[]` — persisted via `useLocalStorage` under the localStorage key `projects`.
- `selectedProjectId: string | null | undefined` — plain `useState`, not persisted. It doubles as the view switch in `App.tsx`:
  - `null` → `ProjectForm` in create mode
  - `undefined` → `NoProjectSelected` empty state
  - a string → `Project` view

`useLocalStorage<T>` (`src/hooks/useLocalStorage.ts`) has the same `[value, setValue]` API as `useState`. Stored JSON is cast with `as T` and not validated, so changing the `Project`/`Task` shape in `src/types.ts` can break data already saved in users' browsers.

**Modals** render through a portal into `#modal-root` in `index.html`, using a native `<dialog>`. `Modal` takes a required close button (`buttonCaption`) and an optional `action` node rendered after it. `Button` defaults to `type='button'`, so buttons inside the dialog's `<form method='dialog'>` do not close it; callers must set `isOpen` to false themselves.

## Conventions

- Import from `src/` with the `@/` alias (configured in both `vite.config.js` and `tsconfig.json`).
- Hooks use named exports; components use default exports.
- Shared types live in `src/types.ts`.
- Reusable UI goes in `src/components/ui/<Name>/<Name>.tsx`; feature code in `src/features/<feature>/`.
- Styling: Tailwind only. Colors are semantic tokens (`bg-card`, `text-ink-soft`, `border-line`, …) backed by CSS variables in `src/index.css`, which also defines the text styles (`text-page-title`, `text-heading`, `text-body`, `text-error`, …). Use these rather than raw Tailwind colors or font sizes.
- Prettier: tabs, single quotes (including JSX), semicolons, print width 120.
- Commit messages are one short line, with one concern per commit.
