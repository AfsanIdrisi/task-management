import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import type { TaskFormData, Priority, Status, Task } from '../store/tasks'

const priorities: Priority[] = ['Low', 'Medium', 'High']
const statuses: Status[] = ['To Do', 'In Progress', 'Done']

interface Props {
  initialData?: Task
  onSave: (data: TaskFormData) => void
  onDelete?: () => void
  isEditing?: boolean
}

function toDateInput(iso: string) {
  return iso ? iso.split('T')[0] : ''
}

export default function TaskForm({ initialData, onSave, onDelete, isEditing }: Props) {
  const navigate = useNavigate()
  const [title, setTitle] = useState(initialData?.title ?? '')
  const [description, setDescription] = useState(initialData?.description ?? '')
  const [priority, setPriority] = useState<Priority>(initialData?.priority ?? 'Medium')
  const [assignee, setAssignee] = useState(initialData?.assignee ?? '')
  const [dueDate, setDueDate] = useState(initialData?.dueDate ? toDateInput(initialData.dueDate) : '')
  const [status, setStatus] = useState<Status>(initialData?.status ?? 'To Do')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title)
      setDescription(initialData.description)
      setPriority(initialData.priority)
      setAssignee(initialData.assignee)
      setDueDate(toDateInput(initialData.dueDate))
      setStatus(initialData.status)
    }
  }, [initialData])

  function validate() {
    const errs: Record<string, string> = {}
    if (!title.trim()) errs.title = 'Title is required'
    if (dueDate) {
      const d = new Date(dueDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (d < today) errs.dueDate = 'Due date cannot be in the past'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    onSave({
      title: title.trim(),
      description: description.trim(),
      priority,
      assignee: assignee.trim(),
      dueDate: dueDate || '',
      status,
    })
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Stack spacing={3}>
        <TextField
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={!!errors.title}
          helperText={errors.title}
          required
          fullWidth
        />

        <TextField
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          multiline
          rows={3}
          fullWidth
        />

        <TextField
          select
          label="Priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          fullWidth
        >
          {priorities.map((p) => (
            <MenuItem key={p} value={p}>{p}</MenuItem>
          ))}
        </TextField>

        <TextField
          label="Assignee"
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
          fullWidth
        />

        <TextField
          label="Due Date"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          error={!!errors.dueDate}
          helperText={errors.dueDate}
          InputLabelProps={{ shrink: true }}
          fullWidth
        />

        <TextField
          select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value as Status)}
          fullWidth
        >
          {statuses.map((s) => (
            <MenuItem key={s} value={s}>{s}</MenuItem>
          ))}
        </TextField>

        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button variant="outlined" onClick={() => navigate('/')}>
            Cancel
          </Button>
          {isEditing && onDelete && (
            <Button variant="outlined" color="error" onClick={onDelete}>
              Delete
            </Button>
          )}
          <Button type="submit" variant="contained">
            {isEditing ? 'Save Changes' : 'Create Task'}
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}
