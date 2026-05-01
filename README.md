# 🗺️ Agent Map — The Marauder's Monitor

> *"I solemnly swear that I am up to no good."*

A lightweight, real-time intelligent agent monitoring dashboard inspired by **Harry Potter's Marauder's Map** and **Star-Office-UI**. Monitor your OpenClaw and Hermes agents as they navigate through a Hogwarts Castle-themed multi-floor system, complete with animated footprints, live status tracking, and 3D castle visualization.

---

## ✨ Features

### 🏰 Hogwarts Castle Multi-Floor System
Seven uniquely themed floors, each representing an independent functional module:

| Floor | Name | Category | Theme |
|-------|------|----------|-------|
| 🏚️ | **Dungeons** | Data Collection | Emerald Green |
| 🏰 | **Entrance Hall** | Task Orchestration | Amber Gold |
| 🕯️ | **Great Hall** | Data Analysis | Fiery Orange |
| 📚 | **Library** | Knowledge Retrieval | Indigo Blue |
| 🔭 | **Astronomy Tower** | Model Inference | Royal Purple |
| 🚪 | **Room of Requirement** | Dynamic Tasks | Magenta Pink |
| 🦅 | **Headmaster's Office** | Monitor & Control | Golden Yellow |

### 🧭 Floor Navigation
Agents traverse floors via four magical transportation methods:
- 🪜 **Moving Staircase** — Classic floor-to-floor traversal
- 🔥 **Floo Network** — Instant teleportation between distant floors
- 🗝️ **Enchanted Portkey** — Touch-activated magical transport
- 🛗 **Gargoyle Lift** — Dignified vertical transit for senior agents

### 👣 Live Agent Tracking
- Real-time animated **footprints** showing agent movement paths
- **Avatar + name** overview for at-a-glance status checks
- Click any agent to reveal a detailed side panel

### 📋 Task Management
- Each floor hosts category-specific tasks
- Assign tasks to agents with one click
- Track task status: `pending → in_progress → completed`
- View task completion history per floor

### 🎨 Visual Design
- Dark-themed UI inspired by Star-Office-UI
- Parchment-textured map backgrounds
- Per-floor color themes with animated glows
- Smooth page transitions via Framer Motion
- 3D castle tower visualization with Three.js

### 📡 Real-Time Communication
- WebSocket-based live data streaming
- Automatic agent status cycling
- Periodic floor transitions between connected floors
- Heartbeat monitoring with auto-reconnect

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** ≥ 20
- **pnpm** ≥ 9

### Install & Run

```bash
# Clone the repository
git clone https://github.com/AsamuWWW/agent-map.git
cd agent-map/agent-map-app

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the dashboard.

### Docker Deployment

```bash
# Build and start with Docker Compose
docker compose up -d

# Or build manually
docker build -t agent-map .
docker run -p 3000:3000 agent-map
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **Language** | TypeScript |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) |
| **State** | [Zustand](https://zustand.docs.pmnd.rs/) |
| **Animation** | [Framer Motion](https://www.framer.com/motion/) |
| **3D Rendering** | [Three.js](https://threejs.org/) + [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) |
| **Testing** | [Vitest](https://vitest.dev/) |
| **Linting** | ESLint 9 |
| **Deployment** | Docker |

---

## 📁 Project Structure

```
agent-map-app/
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Main dashboard page
│   ├── components/
│   │   ├── layout/               # Header, theme toggle
│   │   ├── map/                  # Floor map, indicators, avatars, footprints
│   │   ├── panel/                # Agent detail panel, IO viewer, status badge
│   │   └── three/                # 3D castle tower scene
│   ├── hooks/                    # Custom React hooks
│   │   ├── use-agent-data.ts     # Agent simulation & floor transitions
│   │   ├── use-now.ts            # Reactive timestamp
│   │   └── use-websocket.ts      # WebSocket connection management
│   ├── lib/
│   │   ├── constants.ts          # Floor configs, mock agents, settings
│   │   ├── mock-server.ts        # Mock WebSocket server
│   │   └── types.ts              # TypeScript type definitions
│   ├── stores/                   # Zustand state stores
│   │   ├── agent-store.ts        # Agent state management
│   │   ├── floor-store.ts        # Floor navigation & tasks
│   │   └── theme-store.ts        # Theme state
│   └── __tests__/                # Test suites
├── Dockerfile
├── docker-compose.yml
├── vitest.config.mts
├── eslint.config.mjs
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Watch mode
pnpm test:watch

# With coverage
pnpm test:coverage
```

Test coverage includes:
- **Agent Store** — Status updates, position tracking, floor movement, task assignment
- **Floor Store** — Navigation, transitions, task CRUD, connection validation
- **Theme Store** — Dark/light mode toggling
- **Components** — Status badges, IO viewer rendering
- **Mock Server** — WebSocket message handling

---

## 🔧 Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | TypeScript type checking |
| `pnpm test` | Run test suite |
| `pnpm test:watch` | Run tests in watch mode |
| `pnpm test:coverage` | Run tests with coverage report |

---

## 🎯 Design Philosophy

- **Lightweight** — Minimal dependencies, fast cold starts, low memory footprint
- **Responsive** — Sub-100ms UI updates, 60fps animations
- **Self-contained** — Mock data layer enables development without external services
- **Extensible** — Zustand stores and typed interfaces make adding new agents/ floors trivial
- **Deployable** — Single Docker container, no external database required

---

## 📄 License

MIT

---

*Mischief managed.* 🪄
