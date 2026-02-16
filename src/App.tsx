import { useState, useEffect, MouseEvent, useMemo } from 'react'
import { Box, Typography, Button, Grid, Container, Menu, MenuItem, Select, FormControl, InputLabel } from '@mui/material'
import Wizard from './components/Wizard'
import SubjectDetail from './components/SubjectDetail'
import ColorPicker from './components/ColorPicker'
import { storageService, SubjectData } from './services/storage'

interface ContextMenuState {
  mouseX: number
  mouseY: number
  subject: SubjectData
}

function App() {
  const [subjects, setSubjects] = useState<SubjectData[]>([])
  const [isWizardOpen, setIsWizardOpen] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState<SubjectData | null>(null)
  const [editingSubject, setEditingSubject] = useState<SubjectData | null>(null)
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null)
  const [isColorPickerOpen, setIsColorPickerOpen] = useState(false)
  const [isDefaultColorPickerOpen, setIsDefaultColorPickerOpen] = useState(false)
  const [subjectForColor, setSubjectForColor] = useState<SubjectData | null>(null)
  const [selectedNames, setSelectedNames] = useState<string[]>([])
  const [defaultButtonColor, setDefaultButtonColor] = useState('#1976d2')
  const [sortOrder, setSortOrder] = useState(() => storageService.getUiSetting('sortOrder', 'newest-first'))
  const [view, setView] = useState<'home' | 'archives'>('home')

  useEffect(() => {
    console.log('App: Mounted. window.ipcRenderer available?', !!window.ipcRenderer)
    loadSubjects()
    const savedColor = storageService.getUiSetting('defaultButtonColor', '#1976d2');
    setDefaultButtonColor(savedColor);
  }, [])

  const loadSubjects = async () => {
    const data = await storageService.getSubjects()
    setSubjects(data || [])
  }

  const handleSave = async (data: SubjectData) => {
    console.log('App: Received save request for subject:', data.name)
    try {
      let dataToSave = { ...data };
      if (!dataToSave.createdAt) {
        dataToSave.createdAt = Date.now();
      }

      if (editingSubject && editingSubject.name !== data.name) {
        await storageService.deleteSubject(editingSubject.name)
      }
      await storageService.saveSubject(dataToSave)
      console.log('App: Save successful')
      setIsWizardOpen(false)
      setEditingSubject(null)
      loadSubjects()
    } catch (error) {
      console.error('App: Failed to save subject:', error)
      alert(`Failed to save subject: ${error}`)
    }
  }

  const handleContextMenu = (event: MouseEvent, subject: SubjectData) => {
    event.preventDefault()
    setContextMenu({
      mouseX: event.clientX + 2,
      mouseY: event.clientY - 6,
      subject
    })
  }

  const handleCloseContextMenu = () => {
    setContextMenu(null)
  }

  const handleDelete = async () => {
    if (contextMenu) {
      await storageService.deleteSubject(contextMenu.subject.name)
      handleCloseContextMenu()
      loadSubjects()
    }
  }

  const handleEdit = () => {
    if (contextMenu) {
      setEditingSubject(contextMenu.subject)
      setIsWizardOpen(true)
      handleCloseContextMenu()
    }
  }

  const handleChangeColor = () => {
    if (contextMenu) {
      setSubjectForColor(contextMenu.subject)
      setIsColorPickerOpen(true)
      handleCloseContextMenu()
    }
  }

  const handleToggleArchive = async () => {
    if (contextMenu) {
      const updated = { ...contextMenu.subject, archived: !contextMenu.subject.archived }
      await storageService.saveSubject(updated)
      handleCloseContextMenu()
      loadSubjects()
    }
  }

  const handleColorSelect = async (color: string) => {
    if (subjectForColor) {
      const updated = { ...subjectForColor, color }
      await storageService.saveSubject(updated)
      setIsColorPickerOpen(false)
      setSubjectForColor(null)
      loadSubjects()
    }
  }

  const handleDefaultColorSelect = (color: string) => {
    setDefaultButtonColor(color);
    storageService.setUiSetting('defaultButtonColor', color);
    setIsDefaultColorPickerOpen(false);
  };

  const handleSortChange = (newOrder: string) => {
    setSortOrder(newOrder);
    storageService.setUiSetting('sortOrder', newOrder);
  };

  const handleSubjectClick = (event: MouseEvent, subject: SubjectData) => {
    if (event.ctrlKey) {
      setSelectedNames((prev) =>
        prev.includes(subject.name)
          ? prev.filter(n => n !== subject.name)
          : [...prev, subject.name]
      )
    } else {
      setSelectedSubject(subject)
    }
  }

  const handleBulkDelete = async () => {
    if (confirm(`Delete ${selectedNames.length} subjects?`)) {
      for (const name of selectedNames) {
        await storageService.deleteSubject(name)
      }
      setSelectedNames([])
      loadSubjects()
    }
  }

  const sortedSubjects = useMemo(() => {
    const filtered = subjects.filter(s => view === 'archives' ? s.archived : !s.archived);
    return [...filtered].sort((a, b) => {
      switch (sortOrder) {
        case 'oldest-first':
          return (a.createdAt || 0) - (b.createdAt || 0);
        case 'a-z':
          return a.name.localeCompare(b.name);
        case 'z-a':
          return b.name.localeCompare(a.name);
        case 'newest-first':
        default:
          return (b.createdAt || 0) - (a.createdAt || 0);
      }
    });
  }, [subjects, sortOrder, view]);


  const renderMainContent = () => {
    if (isWizardOpen) {
      return (
        <Wizard
          initialData={editingSubject || undefined}
          onSave={handleSave}
          onCancel={() => {
            setIsWizardOpen(false)
            setEditingSubject(null)
          }}
        />
      );
    }
    if (selectedSubject) {
      return (
        <SubjectDetail
          subject={selectedSubject}
          onBack={() => setSelectedSubject(null)}
        />
      );
    }
    if (isColorPickerOpen) {
      return (
        <ColorPicker
          initialColor={subjectForColor?.color}
          onConfirm={handleColorSelect}
          onClose={() => setIsColorPickerOpen(false)}
        />
      );
    }
    if (isDefaultColorPickerOpen) {
      return (
        <ColorPicker
          initialColor={defaultButtonColor}
          onConfirm={handleDefaultColorSelect}
          onClose={() => setIsDefaultColorPickerOpen(false)}
        />
      );
    }

    return (
      <>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h4" fontWeight="bold">
            {view === 'archives' ? 'Archives' : 'Home'} {selectedNames.length > 0 && `(${selectedNames.length} selected)`}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {selectedNames.length > 0 && (
              <Button
                variant="contained"
                color="error"
                onClick={handleBulkDelete}
                sx={{ mr: 2 }}
              >
                Delete Selected ({selectedNames.length})
              </Button>
            )}
            <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortOrder}
                label="Sort By"
                onChange={(e) => handleSortChange(e.target.value)}
              >
                <MenuItem value="newest-first">Newest</MenuItem>
                <MenuItem value="oldest-first">Oldest</MenuItem>
                <MenuItem value="a-z">A-Z</MenuItem>
                <MenuItem value="z-a">Z-A</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="outlined"
              onClick={() => storageService.openDataFolder()}
              sx={{ mr: 2 }}
            >
              Open Folder
            </Button>
            <Button
              variant="outlined"
              onClick={() => setIsDefaultColorPickerOpen(true)}
              sx={{ mr: 2 }}
            >
              Default Color
            </Button>
            {view === 'home' ? (
              <Button
                variant="outlined"
                onClick={() => setView('archives')}
                sx={{ mr: 2 }}
              >
                Archives
              </Button>
            ) : (
              <Button
                variant="outlined"
                onClick={() => setView('home')}
                sx={{ mr: 2 }}
              >
                Back to Home
              </Button>
            )}
            <Button
              variant="contained"
              onClick={() => setIsWizardOpen(true)}
              sx={{ px: 4 }}
            >
              New
            </Button>
          </Box>
        </Box>

        <Grid container spacing={2}>
          {sortedSubjects.map((subject) => {
            const isSelected = selectedNames.includes(subject.name)
            return (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={subject.name}>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={(e) => handleSubjectClick(e, subject)}
                  onContextMenu={(e) => handleContextMenu(e, subject)}
                  sx={{
                    height: 100,
                    bgcolor: subject.color || defaultButtonColor,
                    color: 'white',
                    fontSize: '1.1rem',
                    textTransform: 'none',
                    border: isSelected ? '4px solid white' : 'none',
                    '&:hover': {
                      filter: 'brightness(0.9)',
                      bgcolor: subject.color || defaultButtonColor,
                    }
                  }}
                >
                  {subject.name}
                </Button>
              </Grid>
            )
          })}
        </Grid>

        {sortedSubjects.length === 0 && (
          <Box sx={{ textAlign: 'center', mt: 10, color: 'text.secondary' }}>
            <Typography variant="h6">
              {view === 'archives' 
                ? 'No archived subjects found.' 
                : 'No subjects found. Click "New" to create one.'}
            </Typography>
          </Box>
        )}

        <Menu
          open={contextMenu !== null}
          onClose={handleCloseContextMenu}
          anchorReference="anchorPosition"
          anchorPosition={
            contextMenu !== null
              ? { top: contextMenu.mouseY, left: contextMenu.mouseX }
              : undefined
          }
        >
          <MenuItem onClick={handleEdit}>Edit</MenuItem>
          <MenuItem onClick={handleChangeColor}>Change Color</MenuItem>
          <MenuItem onClick={handleToggleArchive}>
            {contextMenu?.subject.archived ? 'Unarchive' : 'Archive'}
          </MenuItem>
          <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>Delete</MenuItem>
        </Menu>
      </>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4, minHeight: '100vh', bgcolor: 'background.default' }}>
      {renderMainContent()}
    </Container>
  )
}

export default App
