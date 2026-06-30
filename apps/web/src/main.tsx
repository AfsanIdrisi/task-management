import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import customTheme from './theme'
import './index.css'
import BoardPage from './pages/BoardPage'
import TaskDetailPage from './pages/TaskDetailPage'
import CreateTaskPage from './pages/CreateTaskPage'

createRoot(document.getElementById('root')!).render(
  <ThemeProvider theme={customTheme}>
    <CssBaseline />
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<BoardPage />} />
          <Route path="task/new" element={<CreateTaskPage />} />
          <Route path="task/:id" element={<TaskDetailPage />} />
      </Routes>
    </BrowserRouter>
  </ThemeProvider>
)
