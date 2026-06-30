import { useNavigate } from 'react-router-dom'
import { DragDropContext, Droppable, Draggable, type DropResult } from '@hello-pangea/dnd'
import useTasks from '../store/tasks'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import AddIcon from '@mui/icons-material/Add'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import TaskCard from '../components/TaskCard'
import type { Status, Priority } from '../store/tasks'

const statuses: Status[] = ['To Do', 'In Progress', 'Done']

function uniqueAssignees(tasks: { assignee: string }[]) {
  return [...new Set(tasks.map((t) => t.assignee).filter(Boolean))]
}

export default function BoardPage() {
  const navigate = useNavigate()
  const tasks = useTasks((s) => s.tasks)
  const filter = useTasks((s) => s.filter)
  const setFilter = useTasks((s) => s.setFilter)
  const changeTaskStatus = useTasks((s) => s.changeTaskStatus)

  const filtered = tasks.filter((t) => {
    if (filter.priority && t.priority !== filter.priority) return false
    if (filter.assignee && t.assignee !== filter.assignee) return false
    return true
  })

  function onDragEnd(result: DropResult) {
    if (!result.destination) return
    const destStatus = result.destination.droppableId as Status
    changeTaskStatus(result.draggableId, destStatus)
  }

  const assignees = uniqueAssignees(tasks)

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'grey.50' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, pt: 3, pb: 2, gap: 2, flexWrap: 'wrap' }}>
        <Typography variant="h4" sx={{ fontWeight: 700, fontSize: '1.5rem' }}>
          Task Dashboard
        </Typography>

        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', flexWrap: 'wrap' }}>
          <TextField
            select
            size="small"
            label="Priority"
            value={filter.priority}
            onChange={(e) => setFilter({ priority: e.target.value as Priority | '' })}
            sx={{ minWidth: 120 }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Low">Low</MenuItem>
            <MenuItem value="Medium">Medium</MenuItem>
            <MenuItem value="High">High</MenuItem>
          </TextField>

          <TextField
            select
            size="small"
            label="Assignee"
            value={filter.assignee}
            onChange={(e) => setFilter({ assignee: e.target.value })}
            sx={{ minWidth: 130 }}
          >
            <MenuItem value="">All</MenuItem>
            {assignees.map((a) => (
              <MenuItem key={a} value={a}>{a}</MenuItem>
            ))}
          </TextField>

          <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/task/new')}>
            New Task
          </Button>
        </Box>
      </Box>

      <DragDropContext onDragEnd={onDragEnd}>
        <Box sx={{ display: 'flex', gap: 2, px: 3, pb: 3, flex: 1, overflow: 'auto' }}>
          {statuses.map((status) => {
            const columnTasks = filtered.filter((t) => t.status === status)
            return (
              <Droppable droppableId={status} key={status}>
                {(provided, snapshot) => (
                  <Box
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    sx={{
                      flex: 1,
                      minWidth: 280,
                      bgcolor: snapshot.isDraggingOver ? 'grey.100' : 'background.paper',
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'grey.200',
                      p: 2,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 1.5,
                      transition: 'background-color 0.2s',
                    }}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, px: 0.5 }}>
                      {status}{' '}
                      <Typography component="span" variant="body2" color="text.secondary">
                        ({columnTasks.length})
                      </Typography>
                    </Typography>

                    {columnTasks.map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={{
                              ...provided.draggableProps.style,
                              opacity: snapshot.isDragging ? 0.85 : 1,
                            }}
                          >
                            <TaskCard
                              task={task}
                              onClick={() => navigate(`/task/${task.id}`)}
                            />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </Box>
                )}
              </Droppable>
            )
          })}
        </Box>
      </DragDropContext>
      
    </Box>
  )
}
