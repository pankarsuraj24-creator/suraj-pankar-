
const { app, BrowserWindow } = require('electron');
function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 700
  });
  win.loadURL('data:text/html,<h2>1fcode Compliance Software</h2><p>Ready-made Installer Build</p>');
}
app.whenReady().then(createWindow);
