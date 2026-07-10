import { BrowserWindow, app } from "electron";
//#region src/main/index.ts
app.whenReady().then(() => {
	new BrowserWindow({
		width: 1e3,
		height: 700
	}).loadURL(process.env["VITE_DEV_SERVER_URL"]);
});
//#endregion
export {};
