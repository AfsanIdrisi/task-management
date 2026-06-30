import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { v4 as uuid } from 'uuid'
import { get, run } from '../db'
import { generateToken } from '../middleware/auth'

const router = Router()

router.post('/register', (req, res) => {
  const { username, password } = req.body

  if (!username || !password) {
    res.status(400).json({ error: 'Username and password are required', status: 400 })
    return
  }

  if (typeof username !== 'string' || typeof password !== 'string') {
    res.status(400).json({ error: 'Username and password must be strings', status: 400 })
    return
  }

  const existing = get('SELECT id FROM users WHERE username = ?', [username])
  if (existing) {
    res.status(400).json({ error: 'Username already taken', status: 400 })
    return
  }

  const passwordHash = bcrypt.hashSync(password, 10)
  const id = uuid()
  run('INSERT INTO users (id, username, password_hash) VALUES (?, ?, ?)', [id, username, passwordHash])

  const token = generateToken({ userId: id, username })
  res.status(201).json({ token, user: { id, username } })
})

router.post('/login', (req, res) => {
  const { username, password } = req.body

  if (!username || !password) {
    res.status(400).json({ error: 'Username and password are required', status: 400 })
    return
  }

  const user = get('SELECT * FROM users WHERE username = ?', [username]) as { id: string; username: string; password_hash: string } | undefined
  if (!user) {
    res.status(401).json({ error: 'Invalid username or password', status: 401 })
    return
  }

  const valid = bcrypt.compareSync(password, user.password_hash)
  if (!valid) {
    res.status(401).json({ error: 'Invalid username or password', status: 401 })
    return
  }

  const token = generateToken({ userId: user.id, username: user.username })
  res.json({ token, user: { id: user.id, username: user.username } })
})

export default router
