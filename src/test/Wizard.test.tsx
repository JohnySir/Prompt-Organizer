import { render, screen, fireEvent } from '@testing-library/react'
import Wizard from '../components/Wizard'
import { ThemeProvider, createTheme } from '@mui/material/styles'

const theme = createTheme({ palette: { mode: 'dark' } })

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>)
}

describe('Wizard Component', () => {
  it('renders Step 1 (Style) initially', () => {
    renderWithTheme(<Wizard onSave={vi.fn()} onCancel={vi.fn()} />)
    expect(screen.getByText(/Step 1: Style/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Enter Style Details/i)).toBeInTheDocument()
  })

  it('navigates through steps correctly', () => {
    renderWithTheme(<Wizard onSave={vi.fn()} onCancel={vi.fn()} />)
    
    // Step 1 -> Step 2
    fireEvent.change(screen.getByPlaceholderText(/Enter Style Details/i), { target: { value: 'Modern Style' } })
    fireEvent.click(screen.getByText(/Next/i))
    
    expect(screen.getByText(/Step 2: Prompts/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Enter Prompts/i)).toBeInTheDocument()

    // Step 2 -> Step 3
    fireEvent.change(screen.getByPlaceholderText(/Enter Prompts/i), { target: { value: 'Test Prompts' } })
    fireEvent.click(screen.getByText(/Next/i))
    
    expect(screen.getByText(/Step 3: Subject Name/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Enter Subject Name/i)).toBeInTheDocument()
  })

  it('calls onSave with correct data on final step', () => {
    const onSave = vi.fn()
    renderWithTheme(<Wizard onSave={onSave} onCancel={vi.fn()} />)
    
    // Step 1
    fireEvent.change(screen.getByPlaceholderText(/Enter Style Details/i), { target: { value: 'S' } })
    fireEvent.click(screen.getByText(/Next/i))
    
    // Step 2
    fireEvent.change(screen.getByPlaceholderText(/Enter Prompts/i), { target: { value: 'P' } })
    fireEvent.click(screen.getByText(/Next/i))
    
    // Step 3
    fireEvent.change(screen.getByPlaceholderText(/Enter Subject Name/i), { target: { value: 'N' } })
    fireEvent.click(screen.getByText(/Save/i))
    
    expect(onSave).toHaveBeenCalledWith({
      style: 'S',
      prompts: 'P',
      name: 'N',
      color: ''
    })
  })
})
