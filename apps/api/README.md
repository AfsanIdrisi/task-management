# Step 2 — REST API (Backend)

## Setup

```bash

pnpm install
copy .env.example .env    
pnpm dev                
```

## Testing

```bash
pnpm test               
```

## Test Cases
- Register new user
- user login
- Reject request without token
- Create task with valid auth
- Checking validation with task title
- get all tasks
- failure testing of get tasks by id
- get tasks by id
- update task
- delete task

## Endpoints

### Auth
| Method | Path | Body | Response |
|---|---|---|---|
| POST | /api/auth/register | `{ username, password }` | `{ token, user }` — 201 |
| POST | /api/auth/login | `{ username, password }` | `{ token, user }` — 200 |

### Tasks
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | /api/tasks | No | List all tasks |
| POST | /api/tasks | JWT | Creates a task |
| GET | /api/tasks/:id | No | Get all tasks by id |
| PUT | /api/tasks/:id | JWT | to update task |
| DELETE | /api/tasks/:id | JWT | To delete task — 204 |

## Decisions

- **sql.js over better-sqlite3** — sqlite needed c++ drivers and installation thus used sql.js.
- **JWT with 24h expiry** — Token contains only `userId` and `username`. bcrypt for password hashing.
- **Auto-migration** — Schema created on first startup. No manual DB setup needed.

## AI Usage
- **DB Setup** - Used AI to setup the database as  i have more experience with MONGO and Postgres setup prisma
- **Testing Environment Setup** - Used AI and documentation to setup the testing environment
- **Finding Test Cases** - Used AI to get important test cases and then use that as reference to write test case code 
