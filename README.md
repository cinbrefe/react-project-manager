# React Project Manager

A project management app built with React that lets you create, organize, and track projects along with per-project task lists.

## Features

- Create projects with a title, description, and due date
- View and switch between projects from a sidebar
- Edit a project's title, description and due date
- Confirm before deleting a project
- Add and delete tasks within each project
- Projects and tasks are saved in the browser, so they survive a page reload
- Clean, responsive UI with Tailwind CSS and custom design
- Icons via Lucide React

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| [React](https://react.dev/) | 19 | UI library |
| [TypeScript](https://www.typescriptlang.org/) | 6 | Type checking (all source files are `.ts` / `.tsx`) |
| [Vite](https://vitejs.dev/) | 4 | Build tool and dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 3 | Utility-first styling |
| [PostCSS](https://postcss.org/) | 8 | CSS processing |
| [ESLint](https://eslint.org/) | 9 | Linting (flat config in `eslint.config.js`) |
| [Prettier](https://prettier.io/) | 3 | Code formatting |
| [Lucide React](https://lucide.dev/) | latest | Icon library |
| [@fontsource-variable/inter](https://fontsource.org/fonts/inter) | latest | Self-hosted Inter variable font |

## Project Structure

```
src/
├── assets/              # Images
├── components/ui/       # Reusable UI components, one folder each
│   ├── Button/
│   ├── ContentPanel/
│   ├── Input/
│   └── Modal/
├── features/
│   ├── projects/        # Project creation, display, and sidebar
│   └── tasks/           # Task list management
├── hooks/
│   ├── useLocalStorage.ts  # Typed state that is saved to localStorage
│   └── useProjectState.ts  # Custom hook for app state
├── App.tsx
├── main.tsx
└── types.ts             # Shared types (Project, Task, ...)
```

Imports use the `@/` alias, which points to `src/` (configured in `vite.config.js` and `tsconfig.json`):

```js
import Button from '@/components/ui/Button/Button';
```

## Data Storage

There is no backend. Projects and their tasks are saved in the browser's `localStorage` under the key `projects`, through the `useLocalStorage` hook. This means:

- Data stays on the browser and device where you created it; it is not synced anywhere.
- The selected project is not saved, so after a reload no project is open.
- To start fresh, clear the site's data in your browser's DevTools (Application → Local Storage).

## Installation

**Prerequisites:** Node.js 18+

```bash
# 1. Clone the repository
git clone https://github.com/cinbrefe/react-project-manager.git
cd react-project-manager

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Fonts

This project uses the [Inter](https://rsms.me/inter/) variable font served locally via `@fontsource-variable/inter` — no CDN or internet connection required at runtime. The font files are installed automatically with `npm install` and imported in `src/index.css`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check with TypeScript (no output files) |
| `npm run format` | Format all files with Prettier |

## Contributing

Before every commit, run:

```bash
npm run format
```

This makes sure new files are formatted too, not just the ones you edited. It's also worth running `npm run lint` and `npm run typecheck` before you push.
