import { render, screen, fireEvent } from '@testing-library/react'
import ColorPicker from '../components/ColorPicker'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { vi } from 'vitest'

const theme = createTheme({ palette: { mode: 'dark' } })

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>)
}

describe('ColorPicker Component', () => {
  it('renders correctly', () => {
    renderWithTheme(<ColorPicker onConfirm={vi.fn()} onClose={vi.fn()} />)
    expect(screen.getByText(/Select Color/i)).toBeInTheDocument()
    expect(screen.getByText(/Presets/i)).toBeInTheDocument()
  })

  it('calls onConfirm with the new color when Done is clicked', () => {
    const onConfirm = vi.fn()
    renderWithTheme(<ColorPicker initialColor="#ff0000" onConfirm={onConfirm} onClose={vi.fn()} />)
    
    // Simulate selecting a preset
    const preset = screen.getByTestId('color-preset-#f44336')
    fireEvent.click(preset)
    
    // Click Done
    fireEvent.click(screen.getByRole('button', { name: /Done/i }))
    
    expect(onConfirm).toHaveBeenCalledWith('#f44336')
  })

  it('calls onClose when cancel is clicked', () => {
    const onClose = vi.fn()
    renderWithTheme(<ColorPicker onConfirm={vi.fn()} onClose={onClose} />)
    fireEvent.click(screen.getByRole('button', { name: /Cancel/i }))
    expect(onClose).toHaveBeenCalled()
  })
})
