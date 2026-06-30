import { create } from 'zustand'
import { v4 as uuid } from 'uuid'

export type Priority = 'Low' | 'Medium' | 'High'
export type Status = 'To Do' | 'In Progress' | 'Done'

export interface Task {
  id: string
  title: string
  description: string
  priority: Priority
  assignee: string
  dueDate: string
  status: Status
  createdAt: string
  updatedAt: string
}

export interface TaskFormData {
  title: string
  description: string
  priority: Priority
  assignee: string
  dueDate: string
  status: Status
}

interface FilterState {
  priority: Priority | ''
  assignee: string
}

interface TaskStore {
  tasks: Task[]
  filter: FilterState
  addTask: (task: TaskFormData) => Task
  removeTask: (id: string) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  changeTaskStatus: (id: string, status: Status) => void
  setFilter: (filter: Partial<FilterState>) => void
}

const seedTasks: Task[] = [
  { id: uuid(), title: 'Design landing page', description: 'Create wireframes and mockups for the new landing page', priority: 'High', assignee: 'Alice', dueDate: '2026-07-10', status: 'To Do', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uuid(), title: 'Set up CI/CD pipeline', description: 'Configure GitHub Actions for automated testing and deployment', priority: 'Medium', assignee: 'Bob', dueDate: '2026-07-15', status: 'To Do', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uuid(), title: 'Write unit tests for auth module', description: 'Cover login, register, and token refresh flows', priority: 'Low', assignee: 'Charlie', dueDate: '2026-07-22', status: 'To Do', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uuid(), title: 'Research WebSocket library', description: 'Compare socket.io, ws, and uWebSockets', priority: 'Medium', assignee: '', dueDate: '2026-07-18', status: 'To Do', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uuid(), title: 'Implement user auth', description: 'Add JWT-based authentication with login and register', priority: 'High', assignee: 'Alice', dueDate: '2026-07-08', status: 'In Progress', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uuid(), title: 'Build notification system', description: 'Email and in-app notifications for task assignments', priority: 'Medium', assignee: 'Bob', dueDate: '2026-07-12', status: 'In Progress', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uuid(), title: 'Refactor API error handling', description: 'Standardise error response format across all endpoints', priority: 'Low', assignee: 'Charlie', dueDate: '2026-07-14', status: 'In Progress', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uuid(), title: 'Fix mobile nav bug', description: 'Navigation menu does not close on mobile after selecting an item', priority: 'Medium', assignee: 'Bob', dueDate: '2026-07-05', status: 'Done', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uuid(), title: 'Database schema design', description: 'Design and document the PostgreSQL schema for the new feature', priority: 'High', assignee: 'Charlie', dueDate: '2026-07-03', status: 'Done', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: uuid(), title: 'Set up ESLint config', description: 'Standardise linting rules across the monorepo', priority: 'Low', assignee: 'Alice', dueDate: '2026-06-28', status: 'Done', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
]

const useTasks = create<TaskStore>((set) => ({
  tasks: seedTasks,
  filter: { priority: '', assignee: '' },

  addTask: (data) => {
    const now = new Date().toISOString()
    const task: Task = { id: uuid(), ...data, createdAt: now, updatedAt: now }
    set((state) => ({ tasks: [...state.tasks, task] }))
    return task
  },

  removeTask: (id) =>
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),

  updateTask: (id, updates) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      ),
    })),

  changeTaskStatus: (id, status) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t
      ),
    })),

  setFilter: (filter) =>
    set((state) => ({ filter: { ...state.filter, ...filter } })),
}))

export default useTasks
