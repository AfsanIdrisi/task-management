import app from './app'
import { initDb } from './db'

const PORT = process.env.PORT || 3001

async function start() {
  await initDb()
  app.listen(PORT, () => {
    console.log(`API server running on http://localhost:${PORT}`)
  })
}

start()
