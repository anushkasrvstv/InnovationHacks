# Pulse.dev — Developer Productivity Dashboard

A developer-focused productivity dashboard built as **Task 1** of the Innovation Hacks Full Stack Development Internship. Pulse.dev gives engineering teams a real-time, IDE-themed workspace to track projects, tasks, team velocity, and activity metrics — all in one place.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS v4 (design tokens via CSS custom properties) |
| Charts | Recharts 3 |
| Icons | Lucide React |
| Language | JavaScript (JSX) |
| Build | Vite |
| Linting | ESLint |

---

## Features

- **Dashboard / Home** — primary landing view with live focus-session timer, activity chart (commits vs tasks, weekly/monthly), GitHub-style contribution heatmap, and interactive terminal log
- **Navigation** — persistent sidebar with collapsible project tree (desktop), bottom tab bar (mobile), `aria-current` accessible wayfinding, and global `⌘K` command palette
- **User / Profile** — header profile dropdown with name, role, SSH key actions, and notification inbox with read/unread filtering
- **Project Cards** — responsive card grid (`ProjectCard`) showing repo name, branch, status badge, diff-style progress bar, tech stack tags, assignee avatars, and target date; click to open slide-over detail panel
- **Task Cards** — responsive card grid (`TaskCard`) showing commit ID, interactive status icon (click to cycle), project tag, description, priority badge, and assignee; supports sort by ID / priority / project / date
- **Consistent Visual System** — shared `Card.jsx` base with a single `Badge` component covering all 8 status/priority variants; same border-radius, shadow, spacing, and typography throughout
- **Progress Indicators** — per-project progress bar, team velocity ring (SVG), daily focus-hours progress bar in the status strip
- **Search & Filter** — header search bar (live, `/` shortcut), status filter chips on Projects and Tasks, result counter
- **Responsive Design** — mobile (bottom tabs, single-column cards), tablet (2-column grids), desktop (3-column project grid, sidebar + main layout)
- **Loading States** — animated skeleton cards for Dashboard, Projects, Tasks, and Team views (toggle via the Source Selector in the header)
- **Empty States** — contextual empty states with icons and CLI-style help text for all dynamic views (Dashboard, Projects, Tasks, Team) and for filter results with zero matches
- **Reusable Component Architecture** — `Card`, `Badge`, `Avatar`, `ProjectCard`, `TaskCard` all exported from a single `Card.jsx`; no duplicated badge or card markup
- **Interactive Terminal** — `LiveLog` component with a real shell interface (`help`, `ls`, `whoami`, `status`, `focus start/stop`, `clear`)
- **Focus Session** — start/pause/resume/stop a timed focus session on any task; completion auto-commits and updates heatmap + chart metrics

---

## Installation & Setup

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Steps

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd task1

# 2. Install dependencies
npm install

# 3. (Optional) Configure environment variables
cp .env.example .env
# Edit .env as needed

# 4. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Other Scripts

```bash
npm run build    # Production build → dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

---

## Project Structure

```
src/
├── components/
│   ├── Card.jsx              # Shared card system (Card, Badge, Avatar, ProjectCard, TaskCard)
│   ├── Header.jsx            # Top navigation bar with search, notifications, profile
│   ├── Sidebar.jsx           # Desktop sidebar + mobile bottom tab bar
│   ├── ActivityChart.jsx     # Recharts commits vs tasks area chart
│   ├── Heatmap.jsx           # GitHub-style contribution heatmap
│   ├── LiveLog.jsx           # Interactive terminal log component
│   ├── SessionLine.jsx       # Focus session timer banner
│   ├── StatusStrip.jsx       # Animated metric cards strip
│   ├── CommandPalette.jsx    # ⌘K fuzzy command palette
│   └── ProjectDetailsModal.jsx # Slide-over project detail panel
├── views/
│   ├── Dashboard.jsx         # Home view (charts, heatmap, terminal, status)
│   ├── Projects.jsx          # Project card grid with filters
│   ├── Tasks.jsx             # Task card grid with filters + sort
│   ├── Team.jsx              # Team roster with velocity rings
│   └── Settings.jsx          # Workspace configuration panel
├── data/
│   └── mockData.js           # All mock projects, tasks, team, chart data
├── App.jsx                   # Root component, state management, routing
├── main.jsx                  # React entry point
└── index.css                 # Global styles and design tokens
```

---

## Environment Variables

See `.env.example` for all available variables. No variables are required to run the app — defaults are used if the file is absent.

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_WORKSPACE_ROOT` | `/workspace/pulse-dev` | Workspace root path shown in Settings |

---

## Screenshots

_Screenshots will be added here after deployment._

<!-- 
| View | Screenshot |
|------|-----------|
| Dashboard | ![dashboard](./screenshots/dashboard.png) |
| Projects | ![projects](./screenshots/projects.png) |
| Tasks | ![tasks](./screenshots/tasks.png) |
| Team | ![team](./screenshots/team.png) |
-->

---

## Loading & Empty States

Switch between states using the **Source Selector** dropdown in the header (`[local_repo]` → `[indexing_db]` / `[empty_git_ref]` / `[daemon_offline]`) to see:

- **Loading** — animated skeleton cards across all views
- **Empty** — contextual empty state with icon, description, and CLI command hint
- **Error** — error state with retry button

---

## License

MIT
