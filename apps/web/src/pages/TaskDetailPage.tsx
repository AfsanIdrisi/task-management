import { useParams, useNavigate } from 'react-router-dom'
import useTasks from '../store/tasks'
import TaskForm from '../components/TaskForm'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import { useState } from 'react'

export default function TaskDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const tasks = useTasks((s) => s.tasks)
  const updateTask = useTasks((s) => s.updateTask)
  const deleteTask = useTasks((s) => s.removeTask)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const task = tasks.find((t) => t.id === id)

  if (!task) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6">Task not found</Typography>
        <Button sx={{ mt: 2 }} variant="outlined" onClick={() => navigate('/')}>
          Back to Board
        </Button>
      </Box>
    )
  }

  function handleDelete() {
    deleteTask(task.id)
    navigate('/')
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
        Edit Task
      </Typography>

      <TaskForm
        initialData={task}
        isEditing
        onSave={(data) => {
          updateTask(task.id, data)
          navigate('/')
        }}
        onDelete={() => setConfirmOpen(true)}
      />

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Delete Task</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete "{task.title}"? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button color="error" onClick={handleDelete}>Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
