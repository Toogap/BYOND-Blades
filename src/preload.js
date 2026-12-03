// Exposes the small bridge the BYOND Blades page uses when it runs as a standalone app
const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('bladesHost', {
  platform: process.platform,
  minimize: () => ipcRenderer.invoke('win', 'minimize'),
  close: () => ipcRenderer.invoke('win', 'close'),
  toggleFullscreen: () => ipcRenderer.invoke('win', 'toggle-fs'),
  isFS: () => ipcRenderer.sendSync('is-fs'),
  onFullscreen: (fn) => ipcRenderer.on('fs', (_e, v) => fn(!!v)),
  openExternal: (url) => ipcRenderer.invoke('open-external', String(url)),
  hub: (p) => ipcRenderer.invoke('hub', String(p)),
  probe: () => ipcRenderer.invoke('probe'),
  exec: (cmd, timeout) => ipcRenderer.invoke('exec', String(cmd), Number(timeout) || 20000),
})
