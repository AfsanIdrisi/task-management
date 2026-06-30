import initSqlJs, { type Database as SqlJsDatabase } from 'sql.js'
import fs from 'node:fs'
import path from 'node:path'

const DB_PATH = process.env.DATABASE_PATH === ':memory:' ? ':memory:' : path.resolve(process.env.DATABASE_PATH || './data.db')

let db: SqlJsDatabase
let isMemoryDb = false

type SqlValue = number | string | Uint8Array | null
type Row = Record<string, unknown>

export async function initDb(): Promise<void> {
  const SQL = await initSqlJs()
  isMemoryDb = DB_PATH === ':memory:'

  if (!isMemoryDb && fs.existsSync(DB_PATH)) {
    const buffer = fs.readFileSync(DB_PATH)
    db = new SQL.Database(buffer)
  } else {
    db = new SQL.Database()
  }

  db.run('PRAGMA journal_mode=WAL')
  db.run('PRAGMA foreign_keys=ON')

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL
    )
  `)

  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      priority TEXT NOT NULL DEFAULT 'Medium',
      assignee TEXT DEFAULT '',
      due_date TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'To Do',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `)

  if (!isMemoryDb) save()
}

function save(): void {
  if (isMemoryDb) return
  const data = db.export()
  fs.writeFileSync(DB_PATH, Buffer.from(data))
}

export function all(sql: string, params: SqlValue[] = []): Row[] {
  const stmt = db.prepare(sql)
  if (params.length > 0) stmt.bind(params)
  const rows: Row[] = []
  while (stmt.step()) {
    rows.push(stmt.getAsObject() as Row)
  }
  stmt.free()
  return rows
}

export function get(sql: string, params: SqlValue[] = []): Row | undefined {
  const stmt = db.prepare(sql)
  if (params.length > 0) stmt.bind(params)
  let row: Row | undefined
  if (stmt.step()) {
    row = stmt.getAsObject() as Row
  }
  stmt.free()
  return row
}

export function run(sql: string, params: SqlValue[] = []): void {
  const stmt = db.prepare(sql)
  if (params.length > 0) stmt.bind(params)
  stmt.step()
  stmt.free()
  save()
}
