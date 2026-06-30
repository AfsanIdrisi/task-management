import { useNavigate } from 'react-router-dom'
import useTasks from '../store/tasks'
import TaskForm from '../components/TaskForm'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

export default function CreateTaskPage() {
  const navigate = useNavigate()
  const addTask = useTasks((s) => s.addTask)

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
        Create New Task
      </Typography>

      <TaskForm
        onSave={(data) => {
          addTask(data)
          navigate('/')
        }}
      />
    </Box>
  )
}
