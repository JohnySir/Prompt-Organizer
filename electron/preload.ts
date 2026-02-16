const { contextBridge, ipcRenderer } = require('electron')

console.log('Preload script (CJS) is running...')

contextBridge.exposeInMainWorld('ipcRenderer', {
  on: (channel, listener) => {
    ipcRenderer.on(channel, (event, ...args) => listener(...args))
  },
  off: (channel, ...omit) => {
    ipcRenderer.off(channel, ...omit)
  },
  send: (channel, ...args) => {
    ipcRenderer.send(channel, ...args)
  },
  invoke: (channel, ...args) => {
    return ipcRenderer.invoke(channel, ...args)
  },
})
