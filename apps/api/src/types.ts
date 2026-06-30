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

export interface User {
  id: string
  username: string
  passwordHash: string
}

export interface JwtPayload {
  userId: string
  username: string
}
