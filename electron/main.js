const { app, BrowserWindow, dialog, ipcMain, shell } = require('electron');
const fs = require('fs/promises');
const path = require('path');

const imageExtensions = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.bmp'];


// toFileUrl(filePath) - Converts file paths like C:\folder\image.png into 
// URLs like file://C:/folder/image.png so React can display the image.

// React needs URLs, not file paths.

// In main.js:6, the toFileUrl() function converts:

// C:\Users\yashs\Desktop\image.png (file path)
// into file:///C:/Users/yashs/Desktop/image.png (file URL)



// createWindow() - Creates the app window. Without this, there's nothing to display React in.

// app.whenReady().then(() => { ... }) - Sets up the app when it starts. This is where all the handlers are registered, so React can call them.

// ipcMain.handle('dialog:pickFolder', ...) - Handles the folder picker. React cannot open the folder dialog, so Electron does it and returns the path.

// ipcMain.handle('folder:scan', ...) - Handles the folder scanning. React asks for this, Electron does the actual file reading.

// ipcMain.handle('shell:openPath', ...) - Handles opening file locations. React cannot open Windows Explorer, so Electron does it.

// So the code is needed because React has no access to the desktop. It can only:

// Draw the UI
// Ask Electron for data












function toFileUrl(filePath) {
  return `file://${filePath.replace(/\\/g, '/')}`;
}

async function readFolder(folderPath) {
  const items = [];
  
// readFolder(folderPath) - Scans the folder for all image files. React cannot access your hard drive directly, so Electron has to do this. It walks through the folder, 
// finds PNG, JPG, etc., and returns their info.

  async function walk(currentPath) {
    const entries = await fs.readdir(currentPath, { withFileTypes: true });

    for (const entry of entries) {
      const entryPath = path.join(currentPath, entry.name);

      if (entry.isDirectory()) {
        await walk(entryPath);
        continue;
      }

      const extension = path.extname(entry.name).toLowerCase();

      // Skip if not an image file
      if (!imageExtensions.includes(extension)) {
        continue;
      }

      const stat = await fs.stat(entryPath);

      items.push({
        name: entry.name,
        path: entryPath,
        url: toFileUrl(entryPath),
        modifiedTime: stat.mtime.toISOString(),
        size: stat.size
      });
    }
  }

  await walk(folderPath);
  return items.sort((left, right) => right.modifiedTime.localeCompare(left.modifiedTime));
}

function createWindow() {
  const window = new BrowserWindow({
    width: 1280,
    height: 860,
    backgroundColor: '#0f172a',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  if (process.env.VITE_DEV_SERVER_URL) {
    window.loadURL(process.env.VITE_DEV_SERVER_URL);
    window.webContents.openDevTools({ mode: 'detach' });
    return;
  }

  window.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
}

app.whenReady().then(() => {
  ipcMain.handle('dialog:pickFolder', async () => {
    const result = await dialog.showOpenDialog({ properties: ['openDirectory'] });

    if (result.canceled || result.filePaths.length === 0) {
      return null;
    }

    return result.filePaths[0];
  });

  ipcMain.handle('folder:scan', async (_event, folderPath) => readFolder(folderPath));
  ipcMain.handle('shell:openPath', async (_event, targetPath) => shell.openPath(targetPath));

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
