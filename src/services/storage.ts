export interface SubjectData {
  name: string
  style: string
  prompts: string
  color?: string
  createdAt?: number
  archived?: boolean
}

export const storageService = {
  async saveSubject(data: SubjectData): Promise<void> {
    console.log('Storage: Attempting to save subject:', data.name)
    if (!window.ipcRenderer) {
      console.error('Storage ERROR: window.ipcRenderer is UNDEFINED.')
      return
    }
    try {
      console.log('Storage: Invoking save-subject via IPC...')
      const result = await window.ipcRenderer.invoke('save-subject', data)
      console.log('Storage: IPC save-subject response:', result)
    } catch (err) {
      console.error('Storage ERROR during IPC save-subject:', err)
      throw err
    }
  },

  async getSubjects(): Promise<SubjectData[]> {
    console.log('Storage: Requesting subjects...')
    if (!window.ipcRenderer) {
      console.warn('Storage: window.ipcRenderer not available, returning empty list.')
      return []
    }
    try {
      const subjects = await window.ipcRenderer.invoke('get-subjects')
      console.log('Storage: Received subjects count:', subjects?.length || 0)
      return subjects || []
    } catch (err) {
      console.error('Storage ERROR during IPC get-subjects:', err)
      return []
    }
  },

  async deleteSubject(name: string): Promise<void> {
    if (!window.ipcRenderer) {
      console.warn('window.ipcRenderer not available.')
      return
    }
    await window.ipcRenderer.invoke('delete-subject', name)
  },

  async openDataFolder(): Promise<void> {
    if (!window.ipcRenderer) {
      console.warn('window.ipcRenderer not available.')
      return
    }
    await window.ipcRenderer.invoke('open-data-folder')
  },

  getUiSetting<T>(key: string, defaultValue: T): T {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : defaultValue;
  },

  setUiSetting(key: string, value: any): void {
    localStorage.setItem(key, JSON.stringify(value));
  },

  removeUiSetting(key: string): void {
    localStorage.removeItem(key);
  }
};
