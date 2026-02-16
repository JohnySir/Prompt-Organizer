import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock Electron module
vi.mock('electron', () => ({
  ipcRenderer: {
    on: vi.fn(),
    off: vi.fn(),
    send: vi.fn(),
    invoke: vi.fn(),
  },
  contextBridge: {
    exposeInMainWorld: vi.fn(),
  }
}))

// Mock Electron ipcRenderer on window for backward compatibility or contextBridge tests
Object.defineProperty(window, 'ipcRenderer', {
  value: {
    on: vi.fn(),
    off: vi.fn(),
    send: vi.fn(),
    invoke: vi.fn(),
  },
})
