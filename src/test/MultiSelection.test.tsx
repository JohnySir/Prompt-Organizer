import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from '../App'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { vi } from 'vitest'

const theme = createTheme({ palette: { mode: 'dark' } })

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>)
}

describe('Multi-Selection', () => {
  it('selects multiple subjects with CTRL+Click', async () => {
    const mockSubjects = [
      { name: 'Subject A', style: 'S', prompts: 'P' },
      { name: 'Subject B', style: 'S', prompts: 'P' }
    ]
    vi.mocked(window.ipcRenderer.invoke).mockResolvedValueOnce(mockSubjects)

    renderWithTheme(<App />)

    const btnA = await screen.findByText('Subject A')
    const btnB = await screen.findByText('Subject B')

    // CTRL+Click A
    fireEvent.click(btnA, { ctrlKey: true })
    // CTRL+Click B
    fireEvent.click(btnB, { ctrlKey: true })

    expect(screen.getByText(/Delete Selected \(2\)/i)).toBeInTheDocument()
  })

  it('deletes multiple selected subjects', async () => {
    const mockSubjects = [
      { name: 'Subject A', style: 'S', prompts: 'P' },
      { name: 'Subject B', style: 'S', prompts: 'P' }
    ]
    vi.mocked(window.ipcRenderer.invoke).mockResolvedValueOnce(mockSubjects)

    renderWithTheme(<App />)

    const btnA = await screen.findByText('Subject A')
    const btnB = await screen.findByText('Subject B')

    fireEvent.click(btnA, { ctrlKey: true })
    fireEvent.click(btnB, { ctrlKey: true })

    vi.spyOn(window, 'confirm').mockReturnValue(true)

    const bulkDeleteBtn = screen.getByText(/Delete Selected \(2\)/i)
    fireEvent.click(bulkDeleteBtn)

    await waitFor(() => {
      expect(window.ipcRenderer.invoke).toHaveBeenCalledWith('delete-subject', 'Subject A')
      expect(window.ipcRenderer.invoke).toHaveBeenCalledWith('delete-subject', 'Subject B')
    })
  })
})
