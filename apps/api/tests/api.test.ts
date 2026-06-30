process.env.DATABASE_PATH = ':memory:'

import request from 'supertest'
import app from '../src/app'
import { initDb } from '../src/db'

let token = ''
let taskId = ''

beforeAll(async () => {
  await initDb()
})

describe('Auth', () => {
  it('registers a new user and returns a JWT', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ username: 'testuser', password: 'password123' })

    expect(res.status).toBe(201)
    expect(res.body.token).toBeTruthy()
    expect(res.body.user.username).toBe('testuser')

    token = res.body.token
  })

  it('rejects duplicate username', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ username: 'testuser', password: 'password123' })

    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Username already taken')
  })

  it('logs in and returns a JWT', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: 'testuser', password: 'password123' })

    expect(res.status).toBe(200)
    expect(res.body.token).toBeTruthy()
  })
})

describe('Tasks CRUD', () => {
  it('rejects POST without auth token (401)', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Unauthorized task' })

    expect(res.status).toBe(401)
  })

  it('creates a task with valid auth', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Test task',
        description: 'A test task',
        priority: 'High',
        assignee: 'Alice',
        dueDate: '2026-08-01',
        status: 'To Do',
      })

    expect(res.status).toBe(201)
    expect(res.body.title).toBe('Test task')
    expect(res.body.priority).toBe('High')
    expect(res.body.status).toBe('To Do')
    expect(res.body.id).toBeTruthy()

    taskId = res.body.id
  })

  it('returns 400 when creating a task without title', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ priority: 'Low' })

    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Validation failed')
  })

  it('GET /api/tasks returns list of tasks', async () => {
    const res = await request(app).get('/api/tasks')

    expect(res.status).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
    expect(res.body.length).toBeGreaterThanOrEqual(1)
  })

  it('GET /api/tasks/:id with non-existent ID returns 404', async () => {
    const res = await request(app).get('/api/tasks/non-existent-id')

    expect(res.status).toBe(404)
    expect(res.body.error).toBe('Task not found')
  })

  it('GET /api/tasks/:id returns the task', async () => {
    const res = await request(app).get(`/api/tasks/${taskId}`)

    expect(res.status).toBe(200)
    expect(res.body.id).toBe(taskId)
    expect(res.body.title).toBe('Test task')
  })

  it('updates a task with PUT', async () => {
    const res = await request(app)
      .put(`/api/tasks/${taskId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Updated task', status: 'Done' })

    expect(res.status).toBe(200)
    expect(res.body.title).toBe('Updated task')
    expect(res.body.status).toBe('Done')
  })

  it('deletes a task', async () => {
    const res = await request(app)
      .delete(`/api/tasks/${taskId}`)
      .set('Authorization', `Bearer ${token}`)

    expect(res.status).toBe(204)
  })

  it('GET deleted task returns 404', async () => {
    const res = await request(app).get(`/api/tasks/${taskId}`)
    expect(res.status).toBe(404)
  })
})
