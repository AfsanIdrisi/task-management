# Step 1 — Task Dashboard (Frontend)

## Setup

```bash
pnpm install
pnpm dev
```

## Testing

```bash
pnpm test
```
## Test Cases
- Add task to store
- Task appearing in correct column
- Filtering with priority
- Filtering with priority for all
- Filtering with status
- remove tasks
- update tasks

## Decisions

- **Zustand** — To avoid full re-renders on drag and drop
- **MUI** — consistent theming via `theme.ts`, no raw CSS
- **@hello-pangea/dnd** — For drag and drop
- **Same form for create/edit** — Same component for edit and create

## Routes

| Route | Page |
|---|---|
| `/` | Board view (3 Columns, drag and drop, filter) |
| `/task/new` | Create task form |
| `/task/:id` | Edit / delete task form |


## AI Usage
- **MUI components** - Used AI to write boilerplate codes for mui components  like inputs of the form
- **Testing Environment Setup** - Used AI and documentation to setup the testing environment
- **Finding Test Cases** - Used AI to get important test cases and then use that as reference to write test case code
- **Seed Tasks** - Used AI to generate seed tasks to verify frontend working 