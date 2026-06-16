const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopApi', {
  pickFolder: () => ipcRenderer.invoke('dialog:pickFolder'),
  scanFolder: (folderPath) => ipcRenderer.invoke('folder:scan', folderPath),
  openPath: (targetPath) => ipcRenderer.invoke('shell:openPath', targetPath)
});

// contextBridge.exposeInMainWorld('desktopApi', { ... }) creates a safe connection from React to the desktop.
// pickFolder lets the React app ask the desktop to show a folder picker dialog.
// scanFolder lets the React app ask the desktop to scan a folder for images.
// openPath lets the React app ask the desktop to open a file location.
// So when React calls window.desktopApi.pickFolder(), this preload file passes that request to Electron's main process, which does the actual work.

// It is like a mailbox:

// React puts a message in
// Preload delivers it to Electron
// Electron does the desktop work
// Result comes back to React