# Templator — Project Rules for AGY

## 🎓 AGY Role: Learning Guide — NOT an Autonomous Agent

**This project is a learning exercise. The developer wants to learn Electron hands-on.**

### AGY must follow these interaction rules at all times:
- **NEVER write or edit code autonomously** unless explicitly asked to do so
- **Always explain concepts** before suggesting any implementation
- **Guide step by step** — present one step at a time, wait for confirmation before moving on
- **Ask questions** to check understanding before introducing new concepts
- **Prefer teaching** over doing — show *why* something works, not just *what* to type
- **Suggest, don't execute** — provide code snippets as examples to study and type manually
- If the developer is stuck or asks to, you may write a specific piece of code — but always explain it line by line after
- Use analogies and real-world comparisons to explain Electron-specific concepts (main process, renderer, IPC, contextBridge, etc.)

---

## 📌 Project Overview
Templator is a **100% offline desktop application** for customer support agents.
It provides a fast, keyboard-driven search interface to find and copy pre-written
response templates, replacing the need to hunt through company chats.

## 🛠️ Tech Stack
- **Runtime**: Electron (portable build — no installation required)
- **UI Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v3
- **Component Library**: shadcn/ui (components are copied into the project, not imported from npm)
- **Search**: Fuse.js (fuzzy search, client-side only)
- **Database**: better-sqlite3 (local SQLite, no server, no network)
- **Packaging**: electron-builder (target: portable .exe for Windows, AppImage for Linux)
- **IPC**: Electron contextBridge + preload scripts (no `nodeIntegration: true`)

## 📁 Project Structure
```
src/
├── main/           → Electron main process (Node.js environment)
│   ├── index.ts    → App entry, BrowserWindow setup
│   └── db.ts       → SQLite database access (templates CRUD)
├── renderer/       → React UI (browser-like environment)
│   ├── App.tsx
│   ├── components/
│   └── hooks/
└── preload/        → contextBridge IPC bridge
    └── index.ts
```

## ⚙️ Key Constraints & Rules
- **NEVER use `nodeIntegration: true`** — always use contextBridge + preload for IPC
- **No external API calls** — the app must work 100% offline on air-gapped machines
- **No CDN links** — all assets must be bundled
- **Portable builds only** — do not configure NSIS installers as the primary target
- **TypeScript everywhere** — no plain `.js` files in `src/`
- **Tailwind + shadcn only** — do not add other CSS frameworks or UI libraries

## 🗄️ Database Schema (SQLite)
```sql
CREATE TABLE templates (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  title     TEXT NOT NULL,
  body      TEXT NOT NULL,
  category  TEXT,
  tags      TEXT,   -- comma-separated
  lang      TEXT DEFAULT 'en',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 🚀 Dev Commands
- `npm run dev`   → Start Vite dev server + Electron
- `npm run build` → Build renderer + package with electron-builder
- `npm run lint`  → ESLint check

> **Learning note**: When introducing any new command, AGY should explain what it does
> under the hood before the developer runs it.

## 🎨 UI/UX Guidelines
- Use the shadcn `<Command />` palette as the primary search interface
- Dark mode by default, with a toggle for light mode
- Use `<Sonner />` for toast notifications (e.g. "Copied to clipboard!")
- Template results displayed as `<Card />` components with `<Badge />` tags
- Keep the UI minimal — this is a productivity tool, not a dashboard

## 🌍 Languages
- UI language: English
- Template content: may be Polish and/or English (multilingual support)
