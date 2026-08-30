// Mock data for Pulse.dev Productivity Dashboard

export const mockProjects = [
  {
    id: "pulse-core",
    name: "pulse-core",
    status: "done", // done, in-progress, review, blocked
    branch: "main",
    progress: 100,
    stack: ["React", "Vite", "Recharts"],
    dueDate: "2026-09-15",
    description: "Core UI workspace shell, file-tree explorer, and real-time visualization widgets.",
    activity: "+412 -187 lines",
    avatars: ["Alice", "Bob"]
  },
  {
    id: "query-engine",
    name: "query-engine",
    status: "in-progress",
    branch: "feature/indexing",
    progress: 68,
    stack: ["Rust", "WASM", "SQLite"],
    dueDate: "2026-09-30",
    description: "High-performance client-side database search, parsing index, and AST tokenization.",
    activity: "+1,204 -311 lines",
    avatars: ["Charlie", "Alice"]
  },
  {
    id: "auth-service",
    name: "auth-service",
    status: "review",
    branch: "hotfix/session-expiry",
    progress: 85,
    stack: ["Go", "Redis", "OAuth2"],
    dueDate: "2026-09-10",
    description: "Token rotation security layers, session replication, and OAuth provider bridges.",
    activity: "+92 -15 lines",
    avatars: ["Bob"]
  },
  {
    id: "infra-deploy",
    name: "infra-deploy",
    status: "blocked",
    branch: "infra/k8s-ingress",
    progress: 42,
    stack: ["Terraform", "K8s", "AWS"],
    dueDate: "2026-09-05",
    description: "ALB Multi-cluster ingress controller and Helm chart declarative deployments.",
    activity: "+0 -0 (blocked)",
    avatars: ["Dave", "Charlie"]
  },
  {
    id: "design-system",
    name: "design-system",
    status: "done",
    branch: "release/v2.1",
    progress: 100,
    stack: ["Tailwind", "CSS", "Figma"],
    dueDate: "2026-08-25",
    description: "Figma baseline styles, typography tokens, status indicators, and editor chrome assets.",
    activity: "+340 -12 lines",
    avatars: ["Alice", "Dave"]
  }
];

export const mockTasks = [
  {
    id: "f8e3c1d",
    status: "done",
    title: "Refactor sidebar layout to use CSS grid instead of flexbox for better terminal alignment",
    priority: "high",
    assignee: "Alice",
    dueDate: "2026-08-28",
    projectId: "pulse-core"
  },
  {
    id: "b1a7d6e",
    status: "in-progress",
    title: "Implement index-range queries in SQLite search index for search results list",
    priority: "high",
    assignee: "Charlie",
    dueDate: "2026-09-02",
    projectId: "query-engine"
  },
  {
    id: "e9c5f2a",
    status: "review",
    title: "Fix JWT refresh token rotation race condition during parallel multi-tab load requests",
    priority: "critical",
    assignee: "Bob",
    dueDate: "2026-08-30",
    projectId: "auth-service"
  },
  {
    id: "d3b8a4f",
    status: "blocked",
    title: "Configure ALB ingress controller SSL certificates mapping for beta environment domains",
    priority: "medium",
    assignee: "Dave",
    dueDate: "2026-09-01",
    projectId: "infra-deploy"
  },
  {
    id: "c4a2e6b",
    status: "done",
    title: "Export JetBrains Mono font-weights as CSS variables for secondary panels",
    priority: "low",
    assignee: "Alice",
    dueDate: "2026-08-24",
    projectId: "design-system"
  },
  {
    id: "a1b2c3d",
    status: "in-progress",
    title: "Add keyboard shortcut bindings for global workspace command bar (⌘K)",
    priority: "medium",
    assignee: "Alice",
    dueDate: "2026-09-05",
    projectId: "pulse-core"
  },
  {
    id: "8f7e6d5",
    status: "done",
    title: "Setup automated ESLint checking workflow with Github Actions pre-commit script",
    priority: "medium",
    assignee: "Bob",
    dueDate: "2026-08-26",
    projectId: "pulse-core"
  },
  {
    id: "9c3d4f1",
    status: "in-progress",
    title: "Draft performance benchmark reports comparing client WASM indexer vs server query API",
    priority: "low",
    assignee: "Charlie",
    dueDate: "2026-09-08",
    projectId: "query-engine"
  }
];

export const mockTeam = [
  {
    name: "Alice",
    role: "Lead Frontend",
    completedTasks: 12,
    activeTasks: 3,
    velocity: 94,
    avatarColor: "bg-[#c87a53]",
    activity: "Active in pulse-core, design-system"
  },
  {
    name: "Bob",
    role: "Security & Backend",
    completedTasks: 8,
    activeTasks: 1,
    velocity: 88,
    avatarColor: "bg-emerald-600",
    activity: "Reviewing auth-service hotfixes"
  },
  {
    name: "Charlie",
    role: "Core Engine Architect",
    completedTasks: 6,
    activeTasks: 4,
    velocity: 76,
    avatarColor: "bg-blue-600",
    activity: "Profiling WASM queries in query-engine"
  },
  {
    name: "Dave",
    role: "DevOps & Platform",
    completedTasks: 4,
    activeTasks: 2,
    velocity: 62,
    avatarColor: "bg-purple-600",
    activity: "Waiting on AWS credential access"
  }
];

export const mockChartData = {
  weekly: [
    { name: "Mon", commits: 14, tasks: 8 },
    { name: "Tue", commits: 22, tasks: 12 },
    { name: "Wed", commits: 18, tasks: 15 },
    { name: "Thu", commits: 29, tasks: 18 },
    { name: "Fri", commits: 25, tasks: 21 },
    { name: "Sat", commits: 8, tasks: 5 },
    { name: "Sun", commits: 4, tasks: 3 }
  ],
  monthly: [
    { name: "Wk 1", commits: 78, tasks: 48 },
    { name: "Wk 2", commits: 92, tasks: 58 },
    { name: "Wk 3", commits: 115, tasks: 72 },
    { name: "Wk 4", commits: 142, tasks: 92 }
  ]
};

// Generate a year's worth of GitHub contribution data for the heatmap (approx 371 cells: 53 weeks * 7 days)
// We will generate this deterministically based on date starting from a year ago
export const getHeatmapData = () => {
  const data = [];
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const totalDays = 53 * 7;
  const baseDate = new Date(2026, 7, 29); // Current mock context Date
  baseDate.setDate(baseDate.getDate() - totalDays);

  for (let i = 0; i < totalDays; i++) {
    const currentDate = new Date(baseDate);
    currentDate.setDate(baseDate.getDate() + i);
    const dayOfWeek = days[currentDate.getDay()];
    
    // Create organic-looking active vs inactive days
    // Weekends have lower activity, certain days have higher activity
    const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
    let count = 0;
    const random = Math.sin(i * 0.15) + Math.cos(i * 0.05); // deterministic waves
    
    if (!isWeekend) {
      if (random > 0.8) count = Math.floor(Math.random() * 8) + 6;
      else if (random > -0.2) count = Math.floor(Math.random() * 5) + 1;
      else count = 0;
    } else {
      if (random > 1.2) count = Math.floor(Math.random() * 3);
    }
    
    data.push({
      date: currentDate.toISOString().split("T")[0],
      day: dayOfWeek,
      count
    });
  }
  return data;
};

export const mockNotifications = [
  { id: 1, text: "Bob assigned you to: PR #182 Code Audit", timestamp: "10m ago", read: false },
  { id: 2, text: "Infrastructure pipeline failed on branch master", timestamp: "1h ago", read: false },
  { id: 3, text: "Weekly productivity report compiled successfully", timestamp: "1d ago", read: true }
];

export const mockLiveStream = [
  { time: "09:12", content: "$ pulse system-init --verbose" },
  { time: "09:13", content: "✓ core: loaded configuration mapping from .pulsedev.json" },
  { time: "10:24", content: "$ git checkout -b feature/indexing" },
  { time: "10:30", content: "✓ query-engine: indexing 4,812 source files in sqlite db" },
  { time: "11:45", content: "$ focus start --task e9c5f2a" },
  { time: "12:30", content: "☕ focus pause (30m elapsed for break)" },
  { time: "13:00", content: "$ focus resume" },
  { time: "14:02", content: "✓ auth-service: PR #182 merged by Bob (hotfix/session-expiry)" },
  { time: "15:15", content: "$ pulse metrics --publish" },
  { time: "15:16", content: "✓ pulse: uploaded metrics report (14.2kb, hash: 9d8f3a)" },
  { time: "16:04", content: "$ focus stop --completed" },
  { time: "16:05", content: "✓ tasks: status set to [DONE] for task f8e3c1d" },
  { time: "17:12", content: "$ git push origin feature/indexing" },
  { time: "17:30", content: "[STREAM] listening for remote webhook activities..." }
];
