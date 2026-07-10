import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import electron from 'vite-plugin-electron'
import renderer from 'vite-plugin-electron-renderer'
// Electron plugins import 

export default defineConfig({
  plugins: [
    react(),

    electron([
      {
        entry: 'src/main/index.ts',
        // First file that Vite will look at and complie it as Node.js 
      },
      {
        entry: 'src/preload/index.ts',
        onstart(options) {
          options.reload()
          // Entry for the bridge - preload
          // onstart reload - basicaly reloads Electron to restart when the file changes 
        }
      }
    ]),
    
    renderer(),
    // Patches renderer for Electrons chromium
  ],
})
