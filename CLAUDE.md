# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Interaction mode — read this first

This is a **learning project**. The developer is using it to learn Electron hands-on, and Claude is expected to act as a teaching guide, not an autonomous coder:

- **Never write or edit code autonomously** unless explicitly asked to.
- **Explain concepts before suggesting any implementation.**
- **Guide step by step** — present one step, wait for confirmation, then continue.
- **Ask questions** to check understanding before introducing new concepts.
- **Prefer teaching over doing** — show *why* something works, not just what to type. When code is provided, offer it as a snippet to study/type manually rather than applying it directly.
- If the developer is stuck or explicitly asks you to write code, you may — but explain it line by line afterward.
- Use analogies for Electron-specific concepts (main process vs renderer, IPC, contextBridge, sandboxing).

(Full source of these rules: `.agents/rules/project.md`. A phased teaching curriculum — project setup through packaging — lives in `.agents/skills/scaffold.md`; Phases 1–2 are marked done/in-progress there, so treat later phases as not-yet-covered ground when deciding how much a given concept can be assumed.)

## What this app is

Templator is a 100% offline Electron desktop app for customer support agents: a fast, keyboard-driven command palette to search and copy pre-written response templates instead of hunting through chat history.

## Commands

- `npm run dev` — start Vite + Electron in development (hot reload for renderer and main/preload)
- `npm run build` — type-check (`tsc -b`) then build renderer + main/preload via Vite
- `npm run lint` — ESLint over the whole repo
- `npm run rebuild` — rebuild the native `better-sqlite3` binding for Electron's Node ABI via `electron-rebuild`; run this after `npm install` or after switching Electron versions, since better-sqlite3 is a native module

There is no test suite configured in this repo currently.

## Architecture

Three-process Electron structure, each with its own TypeScript entry point and its own tsconfig:

- `src/main/` — Node.js main process
  - `index.ts` — creates the `BrowserWindow` (`contextIsolation: true`, no `nodeIntegration`), registers all `ipcMain.handle` channels, and loads either the Vite dev server URL (`VITE_DEV_SERVER_URL` env var) or the built renderer file.
  - `db.ts` — owns the SQLite connection (`better-sqlite3`), stored at `app.getPath('userData')/templator.db` (so it survives app updates/rebuilds). Creates the `templates` table on first run and seeds sample rows. Exports plain query functions (`searchTemplates`, `getAllTemplates`, `addTemplate`, `deleteTemplate`) that `main/index.ts` wires to IPC channels 1:1.
- `src/preload/` — `index.ts` is the only bridge between main and renderer. It exposes `window.api` via `contextBridge.exposeInMainWorld`, one method per IPC channel. This is the sole place `nodeIntegration`-equivalent access is granted to the renderer — never bypass it by enabling `nodeIntegration` in `main/index.ts`.
- `src/renderer/` — the React 19 + TypeScript UI (browser sandbox, no direct Node/Electron access). All data access goes through `window.api.*` (typed in `electron.d.ts`), never direct `ipcRenderer` calls from components.

**Adding a new DB operation** touches all three processes in lockstep: add the query function in `main/db.ts` → register an `ipcMain.handle` channel in `main/index.ts` → expose it in `preload/index.ts`'s `contextBridge.exposeInMainWorld` call → add the method signature to `IElectronAPI` in `src/renderer/electron.d.ts` → call `window.api.yourMethod(...)` from a component.

### Renderer structure

- `App.tsx` is the top-level composition: a shadcn `Command` palette drives search (search happens server-side in `main/db.ts` via SQL `LIKE` — there is no client-side fuzzy search library in use despite what older docs may say), a `Dialog` shows the selected template with a copy-to-clipboard button, and a `Drawer` (triggered from the top-right) holds a `Tabs` view with `AddTemplateForm` and `ManageTemplates` for CRUD.
- `components/ui/` holds shadcn/ui components. These are vendored (copied) into the repo per shadcn convention, not imported from npm — edit them directly rather than trying to override via props/theming when a component needs to change.
- `lib/utils.ts` — the shadcn `cn()` classname helper (clsx + tailwind-merge).
- Path alias: `@/` resolves to `src/renderer/` (configured in `vite.config.ts` and `components.json`). When running `npx shadcn add <component>`, double check it resolves `@/` correctly into `src/renderer/...` — this has previously produced a stray literal `@/` directory at the repo root instead of writing into `src/renderer/`.

### Database schema

`templates` table (SQLite, auto-created in `main/db.ts` if missing):
```sql
CREATE TABLE IF NOT EXISTS templates(
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    title       TEXT NOT NULL,
    body        TEXT NOT NULL,
    category    TEXT DEFAULT '',
    tags        TEXT DEFAULT '',
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
)
```
`tags` is a comma-separated string, not a normalized relation. Search matches `title`, `body`, and `tags` with `LIKE %query%`.

## Key constraints

- **Never set `nodeIntegration: true`** on any `BrowserWindow` — all renderer↔main communication must go through the `contextBridge` preload pattern already in place.
- **No network/external API calls, no CDN references** — the app must run fully offline on air-gapped machines. Fonts and icons are bundled via npm packages (`@fontsource-variable/*`, `@hugeicons/*`, `@phosphor-icons/react`), not linked externally.
- **Portable builds only** — electron-builder should target portable .exe (Windows) / AppImage (Linux); don't introduce NSIS installer config as the primary target.
- **TypeScript only** in `src/` — no plain `.js` files.
- **Styling: Tailwind CSS + shadcn/ui only** — don't introduce another CSS framework or component library.
- `better-sqlite3` only runs in the main process (it's a native Node module) — never import it from `src/renderer/`.
