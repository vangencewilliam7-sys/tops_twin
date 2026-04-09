// ============================================================
// DUMMY DATA — All in-memory data for the Digital Twin Demo
// ============================================================

export const PROJECT = {
  name: 'TalentOps Platform v2.0',
  description: 'Complete platform rebuild with AI-powered task management and digital twin integration.',
  deadline: '2026-04-25',
  budget: 150000,
  budgetRemaining: 45000,
  status: 'active',
  startDate: '2026-04-01',
};

export const TEAM_MEMBERS = [
  {
    id: 'emp-001',
    name: 'Manyala Vardhan',
    role: 'Full Stack Developer',
    avatar: 'https://ui-avatars.com/api/?name=Manyala+Vardhan&background=6366f1&color=fff',
    skills: ['React', 'Node.js', 'PostgreSQL', 'System Design'],
    capacityHours: 8,
    usedHours: 5,
    performanceScore: 92,
    tasksCompleted: 14,
    avgCompletionTime: 4.2,
    status: 'occupied',
  },
  {
    id: 'emp-002',
    name: 'Kosana Harshitha',
    role: 'Frontend Developer',
    avatar: 'https://ui-avatars.com/api/?name=Kosana+Harshitha&background=ec4899&color=fff',
    skills: ['React', 'CSS', 'UI/UX', 'Testing'],
    capacityHours: 8,
    usedHours: 7.5,
    performanceScore: 88,
    tasksCompleted: 11,
    avgCompletionTime: 5.1,
    status: 'overloaded',
  },
  {
    id: 'emp-003',
    name: 'Ravi Kumar',
    role: 'Backend Developer',
    avatar: 'https://ui-avatars.com/api/?name=Ravi+Kumar&background=10b981&color=fff',
    skills: ['Node.js', 'Python', 'API Design', 'DevOps', 'Infrastructure'],
    capacityHours: 8,
    usedHours: 2,
    performanceScore: 95,
    tasksCompleted: 18,
    avgCompletionTime: 3.8,
    status: 'available',
  },
  {
    id: 'emp-004',
    name: 'Priya Sharma',
    role: 'QA Engineer',
    avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=f59e0b&color=fff',
    skills: ['Testing', 'Automation', 'CI/CD', 'Documentation'],
    capacityHours: 8,
    usedHours: 3,
    performanceScore: 90,
    tasksCompleted: 22,
    avgCompletionTime: 2.5,
    status: 'available',
  },
];

export const TASKS = [
  {
    id: 'task-001',
    title: 'API Integration Module',
    description: 'Build REST API integration layer for third-party services.',
    assignee: 'emp-002',
    priority: 'high',
    allocatedHours: 8,
    usedHours: 12,
    status: 'delayed',
    deadline: '2026-04-12',
    progress: 60,
  },
  {
    id: 'task-002',
    title: 'Dashboard UI Redesign',
    description: 'Complete overhaul of the manager dashboard with new design system.',
    assignee: 'emp-002',
    priority: 'medium',
    allocatedHours: 6,
    usedHours: 4,
    status: 'in_progress',
    deadline: '2026-04-14',
    progress: 65,
  },
  {
    id: 'task-003',
    title: 'Authentication System',
    description: 'Implement JWT-based authentication with role-based access control.',
    assignee: 'emp-001',
    priority: 'high',
    allocatedHours: 10,
    usedHours: 5,
    status: 'in_progress',
    deadline: '2026-04-15',
    progress: 50,
  },
  {
    id: 'task-004',
    title: 'UI Polish & Animations',
    description: 'Add micro-animations, transitions, and final visual polish.',
    assignee: 'emp-002',
    priority: 'low',
    allocatedHours: 4,
    usedHours: 0,
    status: 'pending',
    deadline: '2026-04-20',
    progress: 0,
  },
  {
    id: 'task-005',
    title: 'Integration Test Suite',
    description: 'Write comprehensive integration tests for all API endpoints.',
    assignee: 'emp-004',
    priority: 'medium',
    allocatedHours: 6,
    usedHours: 3,
    status: 'in_progress',
    deadline: '2026-04-18',
    progress: 50,
  },
  {
    id: 'task-006',
    title: 'Database Schema Migration',
    description: 'Migrate legacy schema to new normalized structure.',
    assignee: 'emp-003',
    priority: 'medium',
    allocatedHours: 5,
    usedHours: 2,
    status: 'in_progress',
    deadline: '2026-04-16',
    progress: 40,
  },
];

export const MASTER_CASES = [
  {
    id: 'mc-001',
    title: 'API Sprint Q3 — Performance Optimization',
    type: 'Master Case',
    summary: 'Reduced API response times by 40% through query optimization and caching. Team of 4, completed 2 days early.',
    relevance: 94,
  },
  {
    id: 'mc-002',
    title: 'Code Review Standards v2.1',
    type: 'Specification',
    summary: 'All PRs must have 2 approvals. No direct merges to main. Test coverage must be >85%.',
    relevance: 89,
  },
  {
    id: 'mc-003',
    title: 'Deployment Checklist — Production',
    type: 'Specification',
    summary: 'Pre-deploy: run full test suite, check env vars, verify rollback plan. Post-deploy: smoke test all critical paths within 15 mins.',
    relevance: 76,
  },
];

export const MANAGER_STYLE = `
You are emulating a Project Manager named Manyala Vardhan. Here is how he communicates:
- Direct and concise. No fluff.
- Always provides reasoning behind decisions ("I'm doing X because Y")
- Uses data and numbers to back up claims
- Empathetic but firm — acknowledges difficulties but holds standards
- Prefers internal solutions before external hires
- Budget-conscious — always considers cost implications
- Believes in breaking large tasks into smaller deliverables
- Communication style: professional but approachable, uses "we" over "you"
`;

export const DEMO_EVENTS = [
  {
    id: 'evt-001',
    type: 'overload',
    severity: 'warning',
    timestamp: new Date().toISOString(),
    title: 'Overload Report',
    message: 'Kosana Harshitha reported: "I am having a lot of tasks and feeling overloaded. I cannot manage all three assignments simultaneously."',
    employee: 'emp-002',
    resolved: false,
  },
  {
    id: 'evt-002',
    type: 'deadline',
    severity: 'critical',
    timestamp: new Date(Date.now() + 30000).toISOString(),
    title: 'Deadline Breach Detected',
    message: 'Task "API Integration Module" has exceeded allocated time — 12h used of 8h allocated. Current delay may impact final project deadline.',
    taskId: 'task-001',
    resolved: false,
  },
  {
    id: 'evt-003',
    type: 'reallocation',
    severity: 'info',
    timestamp: new Date(Date.now() + 60000).toISOString(),
    title: 'Autonomous Re-allocation',
    message: 'Twin has analyzed team capacity and is executing resource re-allocation to prevent deadline breach.',
    resolved: false,
  },
  {
    id: 'evt-004',
    type: 'conflict',
    severity: 'escalation',
    timestamp: new Date(Date.now() + 90000).toISOString(),
    title: '🚨 Interpersonal Conflict Detected',
    message: 'Severe conflict detected between Kosana Harshitha and Ravi Kumar regarding the task re-assignment. Team dynamics at risk.',
    resolved: false,
  },
];
