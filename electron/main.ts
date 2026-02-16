import { app, BrowserWindow, ipcMain, shell } from 'electron'
import path from 'node:path'
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// The built directory structure
process.env.DIST = path.join(__dirname, '../dist')
process.env.VITE_PUBLIC = app.isPackaged ? process.env.DIST : path.join(process.env.DIST, '../public')

let win: BrowserWindow | null

const DATA_DIR = path.join(app.getPath('userData'), 'subjects')
const LOG_FILE = path.join(app.getPath('userData'), 'app.log')

async function logToFile(message: string) {
  const logEntry = `[${new Date().toISOString()}] ${message}\n`
  await fs.appendFile(LOG_FILE, logEntry, 'utf-8').catch(console.error)
}

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
  } catch (err) {
    console.error('Main: Failed to create data directory', err)
  }
}

ipcMain.handle('open-data-folder', async () => {
  await logToFile('Received open-data-folder request')
  await ensureDataDir()
  await shell.openPath(DATA_DIR)
  return { success: true }
})

ipcMain.handle('save-subject', async (_event, data) => {
  await logToFile(`Received save-subject request for: ${data.name}`)
  try {
    await ensureDataDir()
    const filePath = path.join(DATA_DIR, `${data.name}.json`)
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8')
    await logToFile('File write successful')
    return { success: true }
  } catch (err) {
    await logToFile(`Error during save-subject: ${err}`)
    throw err
  }
})

ipcMain.handle('get-subjects', async () => {
  await logToFile('Received get-subjects request')
  await ensureDataDir()
  const files = await fs.readdir(DATA_DIR)
  const subjects = []
  for (const file of files) {
    if (file.endsWith('.json')) {
      const content = await fs.readFile(path.join(DATA_DIR, file), 'utf-8')
      subjects.push(JSON.parse(content))
    }
  }
  return subjects
})

ipcMain.handle('delete-subject', async (_event, name) => {
  await logToFile(`Received delete-subject request for: ${name}`)
  try {
    const filePath = path.join(DATA_DIR, `${name}.json`)
    await fs.unlink(filePath)
    await logToFile(`Deleted subject: ${name}`)
    return { success: true }
  } catch (err) {
    await logToFile(`Error during delete-subject: ${err}`)
    throw err
  }
})

function createWindow() {
  win = new BrowserWindow({
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
    backgroundColor: '#121212',
    width: 1000,
    height: 800,
    autoHideMenuBar: true, // Hide the menu bar
    menu: null, // Ensure no menu is shown
  })

  if (process.env.VITE_DEV_SERVER_URL) {
    win.loadURL(process.env.VITE_DEV_SERVER_URL)
    // win.webContents.openDevTools() // Disabled for cleaner UX
  } else {
    win.loadFile(path.join(process.env.DIST, 'index.html'))
  }
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
    win = null
  }
})

app.whenReady().then(createWindow)
