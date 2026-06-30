import { Router } from 'express'
import { v4 as uuid } from 'uuid'
import { all, get, run } from '../db'
import { authMiddleware } from '../middleware/auth'
import type { Task } from '../types'

const router = Router()

const VALID_STATUSES = ['To Do', 'In Progress', 'Done']
const VALID_PRIORITIES = ['Low', 'Medium', 'High']

function r(row: Record<string, unknown>): Task {
  return {
    id: row.id as string,
    title: row.title as string,
    description: (row.description as string) || '',
    priority: row.priority as Task['priority'],
    assignee: (row.assignee as string) || '',
    dueDate: (row.due_date as string) || '',
    status: row.status as Task['status'],
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  }
}

router.get('/', (req, res) => {
  const { status } = req.query
  let rows: Record<string, unknown>[]

  if (status && typeof status === 'string' && VALID_STATUSES.includes(status)) {
    rows = all('SELECT * FROM tasks WHERE status = ? ORDER BY created_at DESC', [status])
  } else {
    rows = all('SELECT * FROM tasks ORDER BY created_at DESC')
  }

  res.json(rows.map(r))
})

router.get('/:id', (req, res) => {
  const row = get('SELECT * FROM tasks WHERE id = ?', [req.params.id])
  if (!row) {
    res.status(404).json({ error: 'Task not found', status: 404 })
    return
  }
  res.json(r(row))
})

router.post('/', authMiddleware, (req, res) => {
  const { title, description, priority, assignee, dueDate, status } = req.body

  const errors: string[] = []
  if (!title || typeof title !== 'string' || !title.trim()) errors.push('Title is required')
  if (priority && !VALID_PRIORITIES.includes(priority)) errors.push(`Priority must be one of: ${VALID_PRIORITIES.join(', ')}`)
  if (status && !VALID_STATUSES.includes(status)) errors.push(`Status must be one of: ${VALID_STATUSES.join(', ')}`)

  if (errors.length > 0) {
    res.status(400).json({ error: 'Validation failed', details: errors, status: 400 })
    return
  }

  const now = new Date().toISOString()
  const id = uuid()

  run(
    `INSERT INTO tasks (id, title, description, priority, assignee, due_date, status, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, title.trim(), (description || '').trim(), priority || 'Medium', (assignee || '').trim(), dueDate || '', status || 'To Do', now, now],
  )

  const row = get('SELECT * FROM tasks WHERE id = ?', [id])!
  res.status(201).json(r(row))
})

router.put('/:id', authMiddleware, (req, res) => {
  const existing = get('SELECT * FROM tasks WHERE id = ?', [req.params.id])
  if (!existing) {
    res.status(404).json({ error: 'Task not found', status: 404 })
    return
  }

  const { title, description, priority, assignee, dueDate, status } = req.body

  const errors: string[] = []
  if (title !== undefined && (!title || typeof title !== 'string' || !title.trim())) errors.push('Title cannot be empty')
  if (priority && !VALID_PRIORITIES.includes(priority)) errors.push(`Priority must be one of: ${VALID_PRIORITIES.join(', ')}`)
  if (status && !VALID_STATUSES.includes(status)) errors.push(`Status must be one of: ${VALID_STATUSES.join(', ')}`)

  if (errors.length > 0) {
    res.status(400).json({ error: 'Validation failed', details: errors, status: 400 })
    return
  }

  const now = new Date().toISOString()

  run(
    `UPDATE tasks SET title=?, description=?, priority=?, assignee=?, due_date=?, status=?, updated_at=? WHERE id=?`,
    [
      title?.trim() ?? existing.title,
      (description ?? existing.description).toString().trim(),
      priority ?? existing.priority,
      (assignee ?? existing.assignee).toString().trim(),
      dueDate ?? existing.due_date,
      status ?? existing.status,
      now,
      req.params.id,
    ],
  )

  const row = get('SELECT * FROM tasks WHERE id = ?', [req.params.id])!
  res.json(r(row))
})

router.delete('/:id', authMiddleware, (req, res) => {
  const existing = get('SELECT * FROM tasks WHERE id = ?', [req.params.id])
  if (!existing) {
    res.status(404).json({ error: 'Task not found', status: 404 })
    return
  }

  run('DELETE FROM tasks WHERE id = ?', [req.params.id])
  res.status(204).send()
})

export default router
