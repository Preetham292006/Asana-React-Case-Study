# Asana React Case Study

A responsive React project and task management prototype featuring multi-view workflows, Kanban drag-and-drop, LocalStorage persistence, and real-time cross-tab sync.

**Live Demo:** [https://asana-react-case-study.vercel.app](https://asana-react-case-study.vercel.app)

> **Note:** Built independently as an educational Full Stack Development case study. Not affiliated with or endorsed by Asana.

---

## Key Features

- **Dashboard (`/`)** — Overview of task totals, completion progress, active projects, activity feed, and upcoming deadlines.
- **My Tasks & List View (`/my-tasks`, `/list-view`)** — Full task CRUD (create, edit, delete, complete) with search and filters for status, priority, assignee, and project.
- **Projects (`/projects`, `/projects/:projectId`)** — Project cards and dedicated detail pages with full project CRUD, team assignments, deadlines, and task-derived completion progress. Deleting a project preserves its tasks while clearing their project association.
- **Kanban Board (`/board`)** — Three-column board (`To do`, `In progress`, `Done`) supporting drag-and-drop movement as well as accessible status dropdown selectors.
- **Team Directory (`/team`)** — Searchable workspace member directory showing assigned and completed task counts derived from live workspace state.
- **Settings (`/settings`)** — Browser-persisted notification preferences (`asana.preferences`) and a one-click option to restore starter sample tasks.
- **Persistence & Real-Time Tab Sync** — Workspace state is saved to `localStorage` (`asana.workspace`) and synchronized across open browser tabs via `BroadcastChannel` with a `storage` event listener fallback.
- **Defensive UI & UX Feedback** — Normalized text/search helpers (`toText`, `normalizeSearch`, `matchesSearch`), confirmation prompts for destructive actions, toast notices, and responsive layout across screen sizes.

*Scope note: All team members, projects, tasks, and initial activity use client-side sample data. There is no backend server, authentication, or cross-device sync.*

---

## Tech Stack

- **Framework:** React 19 (JSX, Hooks, Context API)
- **Routing:** React Router v7
- **Build Tool:** Vite 8
- **Icons:** Lucide React
- **Styling:** Standard CSS3 (`App.css`, `index.css`)
- **State Persistence & Sync:** `localStorage`, `BroadcastChannel`, `storage` event
- **Linting:** Oxlint

---

## Architecture & Folder Structure

State is managed centrally in `TasksContext` / `TasksProvider` via the `useTasks` hook and persisted through `src/utils/storage.js`. Page views share a shell layout (`AppLayout` + `Sidebar`) with route-driven navigation defined in `src/App.jsx`.

```text
.
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── ActivityFeed.jsx      # Recent workspace activity stream
│   │   ├── AppLayout.jsx         # Shared shell layout and header/search state
│   │   ├── BoardTaskCard.jsx     # Draggable Kanban task card with quick actions
│   │   ├── ProjectCard.jsx       # Project summary card with progress bar
│   │   ├── ProjectDialog.jsx     # Create/edit project modal
│   │   ├── Sidebar.jsx           # Responsive navigation sidebar
│   │   ├── TaskCard.jsx          # List/detail task card with inline status toggle
│   │   └── TaskDialog.jsx        # Create/edit task modal
│   ├── context/
│   │   ├── TasksContext.js       # React context definition
│   │   └── TasksProvider.jsx     # Context provider wrapping useTasks
│   ├── hooks/
│   │   ├── useTasks.js           # Workspace state, CRUD actions, persistence & tab sync
│   │   ├── useTasksContext.js    # Safe context consumer hook
│   │   └── useWorkspace.js       # Outlet/workspace UI helper hook
│   ├── pages/
│   │   ├── BoardPage.jsx         # Kanban board view
│   │   ├── Dashboard.jsx         # Executive overview & deadlines
│   │   ├── MyTasksPage.jsx       # My Tasks & List View with filtering
│   │   ├── ProjectsPage.jsx      # Project directory & project detail view
│   │   ├── SettingsPage.jsx      # Notification preferences & data reset
│   │   └── TeamPage.jsx          # Searchable team directory
│   ├── utils/
│   │   ├── sampleData.js         # Seed data, date formatting & safe text/search helpers
│   │   └── storage.js            # LocalStorage schema, loading & starter tasks
│   ├── App.css
│   ├── App.jsx                   # Route definitions
│   ├── index.css
│   └── main.jsx                  # Entry point
├── CASE_STUDY_NOTES.md           # Detailed architecture notes & manual test checklist
├── index.html
├── package.json
└── vite.config.js
```

---

## Local Setup

Requires Node.js and npm compatible with Vite 8.

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

Additional useful commands:

```bash
# Preview the production build locally
npm run preview

# Run linter
npm run lint
```

### Verify Real-Time Tab Sync

1. Run `npm run dev` and open the local URL in two browser tabs in the same profile.
2. Create, edit, move, complete, or delete a task in one tab.
3. Confirm the second tab updates immediately without refreshing, and changes persist after reload.

For deeper design notes and the manual testing checklist, see [CASE_STUDY_NOTES.md](./CASE_STUDY_NOTES.md).
