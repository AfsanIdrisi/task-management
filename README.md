# Task Dashboard — Full Stack Technical Assignment
Monorepo with Turborepo containing a React frontend (Step 1) and Express API (Step 2).

## Repo Structure

We have 3 readme's for setup see the internal readme in web and api folder 
```
├── apps/
│   ├── web/         
│   │   ├── README.md
│   │   └── ...
│   └── api/          
│       ├── README.md
│       └── ...
├── README.md  
├── package.json
└── turbo.json
```

## Quick Start (If fails go for Individual Start see the next step)

```bash
pnpm install
pnpm dev
```

## Start Apps Individually

```bash
cd apps/web
pnpm install
pnpm dev

cd apps/api
pnpm install
pnpm dev

```


This starts both apps in parallel:
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:3001

See per-step READMEs for detailed setup and testing.

## State Management Choice

**Zustand over React Context.** The board has frequent state updates (drag-and-drop, filtering). Context re-renders all subscribers on any change. Zustand's selector-based subscriptions ensure only components consuming changed slices re-render — critical for drag-and-drop performance with many task cards. Zustand is also simpler to test (no provider wrapper needed) and requires less boilerplate.

## AI Usage

**Tools used:** Deepseek Free Model via opencode CLI for — scaffolding, MUI components, Testing Environment setup.

**Example where AI was suboptimal:**
AI initially suggested using React Context for global state because it's simpler to set up. I chose Zustand instead — Context would cause every column to re-render on every drag operation because the entire tasks array changes. With Zustand, only the column that received the dropped task re-renders.

**Where AI accelerated work:**
- **Step 1:** Generated the MUI theme setup and the filter bar component — saved ~45 min of boilerplate.
- **Step 2:** Wrote the JWT middleware, bcrypt integration, and SQLite schema/migration correctly on first pass — saved ~30 min. The initial `better-sqlite3` choice failed on Windows (needs C++ build tools), and AI suggested `sql.js` as a zero-dependency alternative.

