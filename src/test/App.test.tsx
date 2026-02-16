import { render, screen } from '@testing-library/react'
import App from '../App'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#121212',
    },
  },
})

describe('App Smoke Test', () => {
  it('renders the Home header', () => {
    render(
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    )
    expect(screen.getByRole('heading', { name: /Home/i, level: 4 })).toBeInTheDocument()
  })

  it('has the correct background color', () => {
    const { container } = render(
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    )
    // The background is usually on the body or a wrapper Box. 
    // App.tsx uses a Box with sx={{ bgcolor: 'background.default' }}
    const box = container.firstChild as HTMLElement
    // Happy-dom returns hex, but we should be robust
    const style = window.getComputedStyle(box)
    expect(style.backgroundColor).toBe('#121212')
  })
})
