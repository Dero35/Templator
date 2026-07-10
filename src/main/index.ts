import {app, BrowserWindow} from 'electron'

// A promise that resolves when Electron finishes initializing 
// and is ready to create browser windows
app.whenReady().then(() => {

    const win = new BrowserWindow({
        width: 1000,
        height: 700,
    })

    // Load Vite's local server in dev mode 
    win.loadURL(process.env['VITE_DEV_SERVER_URL']!) 
})