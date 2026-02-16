import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from '../App'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { vi } from 'vitest'

const theme = createTheme({ palette: { mode: 'dark' } })

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>)
}

describe('Home Dashboard', () => {
  it('renders "New" button and handles click', async () => {
    renderWithTheme(<App />)
    const newBtn = screen.getByRole('button', { name: /New/i })
    expect(newBtn).toBeInTheDocument()
    
    fireEvent.click(newBtn)
    expect(screen.getByText(/Create New Subject/i)).toBeInTheDocument()
  })

  it('renders subjects from storage', async () => {
    const mockSubjects = [
      { name: 'Subject A', style: 'S', prompts: 'P' },
      { name: 'Subject B', style: 'S', prompts: 'P' }
    ]
    vi.mocked(window.ipcRenderer.invoke).mockResolvedValueOnce(mockSubjects)

    renderWithTheme(<App />)

    await waitFor(() => {
      expect(screen.getByText('Subject A')).toBeInTheDocument()
      expect(screen.getByText('Subject B')).toBeInTheDocument()
    })
  })
})
