import React, { useState } from 'react'
import { Box, Typography, Button, Grid, Paper, Divider } from '@mui/material'
import { SketchPicker, ColorResult } from 'react-color'

const PRESET_COLORS = [
  '#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5',
  '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50',
  '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800',
  '#ff5722', '#795548', '#9e9e9e', '#607d8b'
]

interface ColorPickerProps {
  initialColor?: string
  onConfirm: (color: string) => void
  onClose: () => void
}

const ColorPicker: React.FC<ColorPickerProps> = ({ initialColor, onConfirm, onClose }) => {
  const [color, setColor] = useState(initialColor || '#90caf9')

  const handleColorChange = (colorResult: ColorResult) => {
    setColor(colorResult.hex)
  }

  const handlePresetSelect = (presetColor: string) => {
    setColor(presetColor)
  }

  return (
    <Paper sx={{ p: 3, maxWidth: 400, mx: 'auto', mt: 4, bgcolor: 'background.paper' }}>
      <Typography variant="h6" gutterBottom align="center">
        Select Color
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button onClick={() => onConfirm(color)} variant="contained">
          Done
        </Button>
      </Box>

      <Divider sx={{ mb: 2 }} />
      
      <Box sx={{ mb: 2 }}>
        <SketchPicker
          color={color}
          onChange={handleColorChange}
          disableAlpha
          styles={{
            default: {
              picker: {
                width: '100%',
                boxShadow: 'none',
                background: '#333',
              },
            },
          }}
        />
      </Box>

      <Divider sx={{ my: 2 }} />

      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" gutterBottom>Presets</Typography>
        <Grid container spacing={1}>
          {PRESET_COLORS.map((preset) => (
            <Grid size={{ xs: 2.4 }} key={preset}>
              <Box
                onClick={() => handlePresetSelect(preset)}
                data-testid={`color-preset-${preset}`}
                sx={{
                  width: '100%',
                  pt: '100%',
                  bgcolor: preset,
                  borderRadius: 1,
                  cursor: 'pointer',
                  border: color === preset ? '2px solid white' : 'none',
                  '&:hover': {
                    transform: 'scale(1.1)',
                    transition: 'transform 0.1s'
                  }
                }}
              />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Paper>
  )
}

export default ColorPicker
