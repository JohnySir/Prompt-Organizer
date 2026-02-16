import React from 'react'
import { Box, Typography, Button, Paper, Divider } from '@mui/material'
import { SubjectData } from '../services/storage'

interface SubjectDetailProps {
  subject: SubjectData
  onBack: () => void
}

const SubjectDetail: React.FC<SubjectDetailProps> = ({ subject, onBack }) => {
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  return (
    <Paper sx={{ p: 4, bgcolor: 'background.paper' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" fontWeight="bold">
          {subject.name}
        </Typography>
        <Button variant="outlined" onClick={onBack}>
          Back
        </Button>
      </Box>

      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography variant="h6" color="primary">
            Style
          </Typography>
          <Button variant="contained" onClick={() => copyToClipboard(subject.style)}>
            Copy Style
          </Button>
        </Box>
        <Paper 
          variant="outlined" 
          sx={{ 
            p: 2, 
            bgcolor: 'background.default', 
            minHeight: 100, 
            maxHeight: 250,
            overflowY: 'auto',
            whiteSpace: 'pre-wrap',
          }}
        >
          {subject.style}
        </Paper>
      </Box>

      <Divider sx={{ my: 4 }} />

      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography variant="h6" color="primary">
            Prompts
          </Typography>
          <Button variant="contained" onClick={() => copyToClipboard(subject.prompts)}>
            Copy Prompts
          </Button>
        </Box>
        <Paper 
          variant="outlined" 
          sx={{ 
            p: 2, 
            bgcolor: 'background.default', 
            minHeight: 100, 
            maxHeight: 250,
            overflowY: 'auto',
            whiteSpace: 'pre-wrap',
          }}
        >
          {subject.prompts}
        </Paper>
      </Box>
    </Paper>
  )
}

export default SubjectDetail
