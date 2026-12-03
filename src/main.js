// BYOND Blades — standalone Windows app (Electron main process)
const { app, BrowserWindow, ipcMain, shell, protocol, net, Menu, nativeImage } = require('electron')
const path = require('path')
const { exec } = require('child_process')

const WEB = path.join(__dirname, 'web')

// app://blades/... serves the bundled page, so fetch('data.json') works like it does on the web
protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } },
])

if (!app.requestSingleInstanceLock()) app.quit()

let win = null

function createWindow() {
  win = new BrowserWindow({
    title: 'BYOND Blades',
    icon: nativeImage.createFromPath(path.join(WEB, 'icon.png')),
    backgroundColor: '#000000',
    frame: false,
    fullscreen: true,
    width: 1280,
    height: 760,
    minWidth: 720,
    minHeight: 460,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })
  win.once('ready-to-show', () => win.show())
  win.on('enter-full-screen', () => win.webContents.send('fs', true))
  win.on('leave-full-screen', () => win.webContents.send('fs', false))

  // Links: web pages open in the default browser, nothing navigates the app away
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//i.test(url)) shell.openExternal(url)
    return { action: 'deny' }
  })
  win.webContents.on('will-navigate', (e, url) => {
    if (url.startsWith('app://')) return
    e.preventDefault()
    if (/^https:\/\//i.test(url)) shell.openExternal(url)
    else if (/^byond:\/\/[A-Za-z0-9._:-]+$/i.test(url)) shell.openExternal(url)
  })
  win.loadURL('app://blades/index.html')
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null)
  protocol.handle('app', (req) => {
    const u = new URL(req.url)
    const rel = decodeURIComponent(u.pathname).replace(/^\/+/, '') || 'index.html'
    const file = path.normalize(path.join(WEB, rel))
    if (!file.startsWith(WEB)) return new Response('Not found', { status: 404 })
    return net.fetch('file:///' + file.replace(/\\/g, '/'))
  })
  createWindow()
})
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus() } })
app.on('window-all-closed', () => app.quit())

// ---- bridge for the page ----
const fromApp = (e) => e.senderFrame && e.senderFrame.url.startsWith('app://')

ipcMain.handle('win', (e, action) => {
  if (!fromApp(e) || !win) return
  if (action === 'minimize') win.minimize()
  else if (action === 'close') win.close()
  else if (action === 'toggle-fs') win.setFullScreen(!win.isFullScreen())
})
ipcMain.on('is-fs', (e) => { e.returnValue = !!(win && win.isFullScreen()) })

ipcMain.handle('open-external', async (e, url) => {
  if (!fromApp(e) || !/^byond:\/\/[A-Za-z0-9._:-]+$/i.test(url)) return false
  try { await shell.openExternal(url); return true } catch { return false }
})

ipcMain.handle('hub', async (e, p) => {
  if (!fromApp(e) || !/^[A-Za-z0-9_]+\/[A-Za-z0-9_]+$/.test(p)) return ''
  try {
    const r = await net.fetch(`https://www.byond.com/games/${p}?format=text`, { signal: AbortSignal.timeout(15000) })
    return r.ok ? await r.text() : ''
  } catch { return '' }
})

ipcMain.handle('probe', async (e) => {
  if (!fromApp(e)) return false
  if (!net.isOnline()) return false
  try {
    const r = await net.fetch('https://www.byond.com/', { method: 'HEAD', signal: AbortSignal.timeout(8000) })
    return r.status > 0
  } catch { return false }
})

// The page's BYOND tools (Dream Maker, Dream Daemon, the pager, Open file) run PowerShell, as in the artifact
ipcMain.handle('exec', (e, cmd, timeout) => new Promise((resolve) => {
  if (!fromApp(e) || typeof cmd !== 'string') return resolve({ stdout: '', stderr: 'denied', code: 1 })
  exec(cmd, { timeout: Math.min(Number(timeout) || 20000, 600000), windowsHide: true, maxBuffer: 8 * 1024 * 1024 },
    (err, stdout, stderr) => resolve({ stdout: String(stdout || ''), stderr: String(stderr || ''), code: err ? (err.code ?? 1) : 0, signal: null, truncated: false }))
}))
