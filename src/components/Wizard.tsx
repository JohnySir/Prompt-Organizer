import React, { useState, useEffect, useRef } from 'react'
import { Box, Button, TextField, Typography, Paper, Stepper, Step, StepLabel } from '@mui/material'
import { SubjectData, storageService } from '../services/storage'

interface WizardProps {
  initialData?: SubjectData
  onSave: (data: SubjectData) => void
  onCancel: () => void
}

const steps = ['Style', 'Prompts', 'Subject Name']

const Wizard: React.FC<WizardProps> = ({ initialData, onSave, onCancel }) => {
  const [activeStep, setActiveStep] = useState(0)
  const [formData, setFormData] = useState<SubjectData>({
    style: '',
    prompts: '',
    name: '',
    color: ''
  })

  const styleTextareaRef = useRef<HTMLTextAreaElement>(null)
  const promptTextareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    // One-time reset of the stored sizes.
    if (!localStorage.getItem('size-reset-v2-done')) {
      storageService.removeUiSetting('wizardStyleBoxSize')
      storageService.removeUiSetting('wizardPromptBoxSize')
      localStorage.setItem('size-reset-v2-done', 'true')
    }

    const styleHeight = storageService.getUiSetting('wizardStyleBoxHeight', '120px')
    if (styleHeight && styleTextareaRef.current) {
      styleTextareaRef.current.style.height = styleHeight
    }

    const promptHeight = storageService.getUiSetting('wizardPromptBoxHeight', '120px')
    if (promptHeight && promptTextareaRef.current) {
      promptTextareaRef.current.style.height = promptHeight
    }
  }, [])

  useEffect(() => {
    if (initialData) {
      setFormData(initialData)
    }
  }, [initialData])

  const handleResize = (ref: React.RefObject<HTMLTextAreaElement>, key: string) => {
    if (ref.current && ref.current.style.height) {
      storageService.setUiSetting(key, ref.current.style.height)
    }
  }

  const handlePaste = (ref: React.RefObject<HTMLTextAreaElement>) => {
    // Reset scroll to beginning after paste
    setTimeout(() => {
      if (ref.current) {
        ref.current.scrollLeft = 0
        ref.current.scrollTop = 0
      }
    }, 0)
  }

  const handleNext = () => {
    console.log('Wizard: handleNext called. activeStep:', activeStep)
    if (activeStep === steps.length - 1) {
      console.log('Wizard: Triggering onSave with data:', formData)
      onSave(formData)
    } else {
      setActiveStep((prev) => prev + 1)
    }
  }

  const handleBack = () => {
    setActiveStep((prev) => prev - 1)
  }

  const handleChange = (field: keyof SubjectData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [field]: e.target.value })
  }

  return (
    <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 4, bgcolor: 'background.paper', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
          <Typography variant="h5" gutterBottom align="center">
            {initialData ? 'Edit Subject' : 'Create New Subject'}
          </Typography>
    
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
    
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
            <Button onClick={activeStep === 0 ? onCancel : handleBack} color="inherit">
              {activeStep === 0 ? 'Cancel' : 'Back'}
            </Button>
            <Button variant="contained" onClick={handleNext}>
              {activeStep === steps.length - 1 ? (initialData ? 'Update' : 'Save') : 'Next'}
            </Button>
          </Box>
    
          <Box sx={{ minHeight: 200, overflowY: 'auto', p: 2 }}>
            {activeStep === 0 && (
              <Box>
                <Typography variant="h6" gutterBottom>Step 1: Style</Typography>
                <TextField
                  fullWidth
                  multiline
                  variant="outlined"
                  placeholder="Enter Style Details"
                  value={formData.style}
                  onChange={handleChange('style')}
                  onPaste={() => handlePaste(styleTextareaRef)}
                  onMouseUp={() => handleResize(styleTextareaRef, 'wizardStyleBoxHeight')}
                  inputRef={styleTextareaRef}
                  inputProps={{
                    style: {
                      resize: 'vertical',
                      overflow: 'auto',
                      whiteSpace: 'pre'
                    }
                  }}
                  sx={{ bgcolor: 'background.default' }}
                />
              </Box>
            )}
    
            {activeStep === 1 && (
              <Box>
                <Typography variant="h6" gutterBottom>Step 2: Prompts</Typography>
                <TextField
                  fullWidth
                  multiline
                  variant="outlined"
                  placeholder="Enter Prompts"
                  value={formData.prompts}
                  onChange={handleChange('prompts')}
                  onPaste={() => handlePaste(promptTextareaRef)}
                  onMouseUp={() => handleResize(promptTextareaRef, 'wizardPromptBoxHeight')}
                  inputRef={promptTextareaRef}
                  inputProps={{
                    style: {
                      resize: 'vertical',
                      overflow: 'auto',
                      whiteSpace: 'pre'
                    }
                  }}
                  sx={{ bgcolor: 'background.default' }}
                />
              </Box>
            )}
    
            {activeStep === 2 && (
              <Box>
                <Typography variant="h6" gutterBottom>Step 3: Subject Name</Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  placeholder="Enter Subject Name"
                  value={formData.name}
                  onChange={handleChange('name')}
                  sx={{ bgcolor: 'background.default' }}
                />
              </Box>
            )}
          </Box>
        </Paper>

        )

      }

      

      export default Wizard
