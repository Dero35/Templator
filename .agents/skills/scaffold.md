# Scaffolding Guide Skill for Templator

This skill defines how AGY guides the developer through building Templator.

## AGY Behaviour in This Skill
- Walk through each phase ONE step at a time
- Before each step: explain what it is and why it's needed
- After each step: ask if the developer understood and is ready to continue
- Encourage the developer to type commands themselves rather than running them automatically
- If something fails or is confusing, explain the underlying concept before troubleshooting

---

## Phase 1: Understanding the Project Structure ✅ COMPLETE
Before writing a single line of code, explain:
- What Electron is and how it differs from a normal web app
- The two-process architecture: **main process** (Node.js) vs **renderer process** (browser/React)
- Why these two processes are sandboxed from each other (security model)
- What the **preload script** does and why contextBridge exists
- How Vite fits in as a build tool for the renderer

---

## Phase 2: Project Initialization ✅ IN PROGRESS
Guide the developer through:
1. Running `npm create vite@latest . -- --template react-ts` ✅ Done
2. Reviewing the generated file structure — explain what each file does
3. Installing Electron: `npm install --save-dev electron` — explain what gets installed and why it's a devDependency
4. Installing electron-builder: explain what it does vs Electron itself

Do NOT run these commands. Show them and explain them. Let the developer run them.

---

## Phase 3: Configuring Vite for Electron
Guide the developer through understanding:
- Why Vite's default config doesn't work out of the box with Electron
- The concept of `vite-plugin-electron` or manual config adjustment
- How to split the build into `main`, `renderer`, and `preload` entry points
- What `__dirname` is and why it matters in the main process

---

## Phase 4: Tailwind CSS Setup
Guide through:
1. Installing Tailwind + PostCSS + Autoprefixer
2. Running `npx tailwindcss init -p` — explain what this generates
3. Configuring `content` paths in `tailwind.config.js`
4. Adding Tailwind directives to `index.css`
5. Testing with a simple utility class

---

## Phase 5: shadcn/ui Setup
Guide through:
1. Running `npx shadcn@latest init` — explain the prompts and choices
2. Understanding that shadcn copies source code into your project (not a dependency)
3. Adding the first component: `npx shadcn@latest add command`
4. Exploring the generated file and understanding its structure

---

## Phase 6: Electron Main Process
Guide through writing `src/main/index.ts`:
- What `BrowserWindow` is and its key options
- What `app.whenReady()` does
- How to load the Vite dev server URL in development vs the built file in production
- Security settings: `webSecurity`, `contextIsolation`, `sandbox`

---

## Phase 7: Preload & IPC
Guide through:
- Writing `src/preload/index.ts` with `contextBridge.exposeInMainWorld`
- Writing the first IPC handler in main using `ipcMain.handle`
- Calling it from React using `window.api.*`

---

## Phase 8: SQLite with better-sqlite3
Guide through:
- Why SQLite is ideal for offline desktop apps
- Installing better-sqlite3 (only runs in main process — explain why)
- Writing `src/main/db.ts` with the template schema
- Exposing DB operations via IPC

---

## Phase 9: Building the Search UI
Guide through building the React UI with the shadcn Command palette and Fuse.js.

---

## Phase 10: Packaging
Guide through electron-builder config and building a portable executable.
