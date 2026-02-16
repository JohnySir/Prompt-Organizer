import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from '../App'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { vi } from 'vitest'

const theme = createTheme({ palette: { mode: 'dark' } })

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>)
}

describe('Context Menu', () => {
  it('opens context menu on right-click', async () => {
    const mockSubjects = [{ name: 'Test Subject', style: 'S', prompts: 'P' }]
    vi.mocked(window.ipcRenderer.invoke).mockResolvedValueOnce(mockSubjects)

    renderWithTheme(<App />)

    const subjectBtn = await screen.findByText('Test Subject')
    fireEvent.contextMenu(subjectBtn)

    expect(screen.getByText(/Edit/i)).toBeInTheDocument()
    expect(screen.getByText(/Delete/i)).toBeInTheDocument()
    expect(screen.getByText(/Change Color/i)).toBeInTheDocument()
  })

  it('deletes a subject via context menu', async () => {
    const mockSubjects = [{ name: 'Test Subject', style: 'S', prompts: 'P' }]
    vi.mocked(window.ipcRenderer.invoke).mockResolvedValueOnce(mockSubjects)

    renderWithTheme(<App />)

    const subjectBtn = await screen.findByText('Test Subject')
    fireEvent.contextMenu(subjectBtn)

    const deleteBtn = screen.getByText(/Delete/i)
    fireEvent.click(deleteBtn)

    expect(window.ipcRenderer.invoke).toHaveBeenCalledWith('delete-subject', 'Test Subject')
  })
})
