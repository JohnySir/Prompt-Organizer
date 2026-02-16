import { vi } from 'vitest'
import { storageService } from '../services/storage'

describe('Storage Service', () => {
  it('saves subject data correctly', async () => {
    const mockInvoke = vi.mocked(window.ipcRenderer.invoke)
    const data = { name: 'Test Subject', style: 'Modern', prompts: 'Prompt 1' }
    
    await storageService.saveSubject(data)
    
    expect(mockInvoke).toHaveBeenCalledWith('save-subject', data)
  })

  it('loads all subjects correctly', async () => {
    const mockInvoke = vi.mocked(window.ipcRenderer.invoke)
    const mockData = [{ name: 'Test Subject' }]
    mockInvoke.mockResolvedValue(mockData)
    
    const subjects = await storageService.getSubjects()
    
    expect(mockInvoke).toHaveBeenCalledWith('get-subjects')
    expect(subjects).toEqual(mockData)
  })

  it('deletes a subject correctly', async () => {
    const mockInvoke = vi.mocked(window.ipcRenderer.invoke)
    const name = 'Test Subject'
    
    await storageService.deleteSubject(name)
    
    expect(mockInvoke).toHaveBeenCalledWith('delete-subject', name)
  })

  it('invokes open-data-folder correctly', async () => {
    const mockInvoke = vi.mocked(window.ipcRenderer.invoke)
    await storageService.openDataFolder()
    expect(mockInvoke).toHaveBeenCalledWith('open-data-folder')
  })
})
