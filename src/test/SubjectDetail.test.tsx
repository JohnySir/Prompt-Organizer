import { render, screen, fireEvent } from '@testing-library/react'
import SubjectDetail from '../components/SubjectDetail'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { vi } from 'vitest'

const theme = createTheme({ palette: { mode: 'dark' } })

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>)
}

describe('SubjectDetail Component', () => {
  const mockSubject = {
    name: 'Test Subject',
    style: 'Modern Style',
    prompts: 'Test Prompts'
  }

  it('renders subject details correctly', () => {
    renderWithTheme(<SubjectDetail subject={mockSubject} onBack={vi.fn()} />)
    expect(screen.getByText('Test Subject')).toBeInTheDocument()
    expect(screen.getByText('Modern Style')).toBeInTheDocument()
    expect(screen.getByText('Test Prompts')).toBeInTheDocument()
  })

  it('calls onBack when back button is clicked', () => {
    const onBack = vi.fn()
    renderWithTheme(<SubjectDetail subject={mockSubject} onBack={onBack} />)
    fireEvent.click(screen.getByRole('button', { name: /Back/i }))
    expect(onBack).toHaveBeenCalled()
  })

  it('copies style to clipboard', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    })

    renderWithTheme(<SubjectDetail subject={mockSubject} onBack={vi.fn()} />)
    fireEvent.click(screen.getByText(/Copy Style/i))
    
    expect(writeText).toHaveBeenCalledWith('Modern Style')
  })

  it('copies prompts to clipboard', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    })

    renderWithTheme(<SubjectDetail subject={mockSubject} onBack={vi.fn()} />)
    fireEvent.click(screen.getByText(/Copy Prompts/i))
    
    expect(writeText).toHaveBeenCalledWith('Test Prompts')
  })
})
