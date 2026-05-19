import crypto from 'crypto';
import bcrypt from 'bcryptjs';

const state = {
  users: [],
  workspaces: [],
  projects: [],
  boards: [],
  tasks: [],
  notifications: []
};

let seeded = false;

const now = () => new Date().toISOString();
const clone = (value) => JSON.parse(JSON.stringify(value));
const id = (prefix) => `${prefix}_${crypto.randomUUID().slice(0, 8)}`;

const publicUser = (user) => {
  if (!user) return null;
  const { passwordHash, ...safeUser } = user;
  return safeUser;
};

const hydrateTask = (task) => ({
  ...clone(task),
  assignedToUser: task.assignedTo ? publicUser(state.users.find((user) => user._id === task.assignedTo)) : null,
  comments: (task.comments || []).map((comment) => ({
    ...comment,
    user: publicUser(state.users.find((user) => user._id === comment.userId))
  }))
});

export async function seedDemoData() {
  if (seeded) return state;

  const admin = {
    _id: id('user'),
    name: 'Ava Patel',
    email: 'ava@flowsync.dev',
    passwordHash: await bcrypt.hash('Admin123!', 10),
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Ava%20Patel',
    role: 'admin',
    createdAt: now()
  };

  const manager = {
    _id: id('user'),
    name: 'Noah Chen',
    email: 'noah@flowsync.dev',
    passwordHash: await bcrypt.hash('Manager123!', 10),
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Noah%20Chen',
    role: 'manager',
    createdAt: now()
  };

  const member = {
    _id: id('user'),
    name: 'Maya Singh',
    email: 'maya@flowsync.dev',
    passwordHash: await bcrypt.hash('Member123!', 10),
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Maya%20Singh',
    role: 'member',
    createdAt: now()
  };

  const designer = {
    _id: id('user'),
    name: 'Liam Brooks',
    email: 'liam@flowsync.dev',
    passwordHash: await bcrypt.hash('Designer123!', 10),
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Liam%20Brooks',
    role: 'member',
    createdAt: now()
  };

  const analyst = {
    _id: id('user'),
    name: 'Sarah Khan',
    email: 'sarah@flowsync.dev',
    passwordHash: await bcrypt.hash('Analyst123!', 10),
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Sarah%20Khan',
    role: 'manager',
    createdAt: now()
  };

  state.users.push(admin, manager, member, designer, analyst);

  const workspace = {
    _id: id('workspace'),
    name: 'FlowSync HQ',
    description: 'Primary workspace for product, engineering, and launch operations.',
    createdBy: admin._id,
    members: [
      { userId: admin._id, role: 'admin' },
      { userId: manager._id, role: 'manager' },
      { userId: member._id, role: 'member' }
    ],
    createdAt: now(),
    activity: [
      {
        _id: id('activity'),
        type: 'workspace_created',
        message: 'FlowSync HQ workspace was created',
        createdAt: now(),
        userId: admin._id
      }
    ]
  };

  state.workspaces.push(workspace);

  const project = {
    _id: id('project'),
    title: 'Q3 Product Launch',
    description: 'Launch planning, execution, and tracking for the Q3 platform release.',
    workspaceId: workspace._id,
    createdBy: admin._id,
    members: [admin._id, manager._id, member._id],
    labels: ['launch', 'priority'],
    createdAt: now(),
    updatedAt: now()
  };

  state.projects.push(project);

  const board = {
    _id: id('board'),
    projectId: project._id,
    columns: [
      { id: 'todo', name: 'Todo', order: 0 },
      { id: 'in_progress', name: 'In Progress', order: 1 },
      { id: 'review', name: 'Review', order: 2 },
      { id: 'completed', name: 'Completed', order: 3 }
    ],
    createdAt: now(),
    updatedAt: now()
  };

  state.boards.push(board);

  state.tasks.push(
    {
      _id: id('task'),
      workspaceId: workspace._id,
      projectId: project._id,
      boardId: board._id,
      columnId: 'todo',
      title: 'Design onboarding dashboard',
      description: 'Build the hero metrics, recent activity, and collaboration surfaces.',
      assignedTo: manager._id,
      priority: 'high',
      status: 'todo',
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 4).toISOString(),
      labels: ['dashboard', 'frontend'],
      checklist: [
        { id: id('check'), title: 'Wireframe layout', done: true },
        { id: id('check'), title: 'Implement charts', done: false },
        { id: id('check'), title: 'Add responsive states', done: false }
      ],
      attachments: [
        { id: id('file'), name: 'dashboard-spec.md', url: 'https://example.com/dashboard-spec.md' }
      ],
      comments: [
        {
          _id: id('comment'),
          userId: admin._id,
          text: 'Kickoff approved. Ship the first version with metrics and activity stream.',
          createdAt: now()
        }
      ],
      activityLogs: [
        { _id: id('log'), type: 'created', message: 'Task created', userId: admin._id, createdAt: now() }
      ],
      createdBy: admin._id,
      createdAt: now(),
      updatedAt: now()
    },
    {
      _id: id('task'),
      workspaceId: workspace._id,
      projectId: project._id,
      boardId: board._id,
      columnId: 'in_progress',
      title: 'Realtime notifications',
      description: 'Emit live updates for comments, assignments, and due dates.',
      assignedTo: member._id,
      priority: 'critical',
      status: 'in_progress',
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString(),
      labels: ['socket.io', 'backend'],
      checklist: [
        { id: id('check'), title: 'Socket room join', done: true },
        { id: id('check'), title: 'Board sync event', done: true },
        { id: id('check'), title: 'Toast delivery', done: false }
      ],
      attachments: [],
      comments: [],
      activityLogs: [
        { _id: id('log'), type: 'status_changed', message: 'Moved to In Progress', userId: manager._id, createdAt: now() }
      ],
      createdBy: manager._id,
      createdAt: now(),
      updatedAt: now()
    }
  );

  state.notifications.push(
    {
      _id: id('notification'),
      userId: manager._id,
      message: 'You were assigned to Design onboarding dashboard',
      type: 'assignment',
      isRead: false,
      createdAt: now()
    },
    {
      _id: id('notification'),
      userId: member._id,
      message: 'Realtime notifications was moved to In Progress',
      type: 'activity',
      isRead: false,
      createdAt: now()
    },
    {
      _id: id('notification'),
      userId: analyst._id,
      message: 'You have been invited to FlowSync HQ',
      type: 'invite',
      isRead: false,
      createdAt: now()
    }
  );

  const workspace2 = {
    _id: id('workspace'),
    name: 'Client Delivery Lab',
    description: 'A workspace for external delivery, QA, and launch coordination.',
    createdBy: analyst._id,
    members: [
      { userId: admin._id, role: 'admin' },
      { userId: analyst._id, role: 'manager' },
      { userId: designer._id, role: 'member' }
    ],
    createdAt: now(),
    activity: [
      {
        _id: id('activity'),
        type: 'workspace_created',
        message: 'Client Delivery Lab workspace was created',
        createdAt: now(),
        userId: analyst._id
      },
      {
        _id: id('activity'),
        type: 'member_added',
        message: 'Liam Brooks joined the workspace',
        createdAt: now(),
        userId: designer._id
      }
    ]
  };

  state.workspaces.push(workspace2);

  const project2 = {
    _id: id('project'),
    title: 'Enterprise Dashboard Revamp',
    description: 'Revamp the client-facing dashboard with analytics, issue tracking, and support flows.',
    workspaceId: workspace2._id,
    createdBy: analyst._id,
    members: [analyst._id, designer._id, admin._id],
    labels: ['client', 'dashboard', 'release'],
    createdAt: now(),
    updatedAt: now()
  };

  state.projects.push(project2);

  const board2 = {
    _id: id('board'),
    projectId: project2._id,
    columns: [
      { id: 'todo', name: 'Todo', order: 0 },
      { id: 'in_progress', name: 'In Progress', order: 1 },
      { id: 'review', name: 'Review', order: 2 },
      { id: 'completed', name: 'Completed', order: 3 }
    ],
    createdAt: now(),
    updatedAt: now()
  };

  state.boards.push(board2);

  state.tasks.push(
    {
      _id: id('task'),
      workspaceId: workspace2._id,
      projectId: project2._id,
      boardId: board2._id,
      columnId: 'todo',
      title: 'Create client analytics overview',
      description: 'Show revenue trends, account health, and support activity.',
      assignedTo: analyst._id,
      priority: 'high',
      status: 'todo',
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 6).toISOString(),
      labels: ['analytics', 'client'],
      checklist: [
        { id: id('check'), title: 'Define KPI cards', done: true },
        { id: id('check'), title: 'Connect revenue chart', done: false },
        { id: id('check'), title: 'Add support feed', done: false }
      ],
      attachments: [],
      comments: [
        {
          _id: id('comment'),
          userId: analyst._id,
          text: 'Client wants the new overview to feel lighter and faster than the current portal.',
          createdAt: now()
        }
      ],
      activityLogs: [
        { _id: id('log'), type: 'created', message: 'Task created', userId: analyst._id, createdAt: now() }
      ],
      createdBy: analyst._id,
      createdAt: now(),
      updatedAt: now()
    },
    {
      _id: id('task'),
      workspaceId: workspace2._id,
      projectId: project2._id,
      boardId: board2._id,
      columnId: 'review',
      title: 'Finalize design system tokens',
      description: 'Lock colors, spacing, typography, and component behavior for the client portal.',
      assignedTo: designer._id,
      priority: 'medium',
      status: 'review',
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString(),
      labels: ['design', 'system'],
      checklist: [
        { id: id('check'), title: 'Audit existing tokens', done: true },
        { id: id('check'), title: 'Document usage rules', done: false }
      ],
      attachments: [],
      comments: [],
      activityLogs: [
        { _id: id('log'), type: 'status_changed', message: 'Moved to Review', userId: analyst._id, createdAt: now() }
      ],
      createdBy: analyst._id,
      createdAt: now(),
      updatedAt: now()
    },
    {
      _id: id('task'),
      workspaceId: workspace2._id,
      projectId: project2._id,
      boardId: board2._id,
      columnId: 'completed',
      title: 'QA release checklist',
      description: 'Verify the final build against responsiveness, permissions, and empty states.',
      assignedTo: admin._id,
      priority: 'critical',
      status: 'completed',
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 1).toISOString(),
      labels: ['qa', 'release'],
      checklist: [
        { id: id('check'), title: 'Cross-browser smoke test', done: true },
        { id: id('check'), title: 'Permission audit', done: true },
        { id: id('check'), title: 'Deployment notes', done: true }
      ],
      attachments: [],
      comments: [
        {
          _id: id('comment'),
          userId: admin._id,
          text: 'Release gate cleared. Ready for stakeholder review.',
          createdAt: now()
        }
      ],
      activityLogs: [
        { _id: id('log'), type: 'status_changed', message: 'Moved to Completed', userId: admin._id, createdAt: now() }
      ],
      createdBy: admin._id,
      createdAt: now(),
      updatedAt: now()
    }
  );

  state.notifications.push(
    {
      _id: id('notification'),
      userId: analyst._id,
      message: 'Create client analytics overview is due in 6 days',
      type: 'deadline',
      isRead: false,
      createdAt: now()
    },
    {
      _id: id('notification'),
      userId: designer._id,
      message: 'Finalize design system tokens is waiting in Review',
      type: 'review',
      isRead: false,
      createdAt: now()
    }
  );

  seeded = true;
  return state;
}

export async function getUserById(userId) {
  return publicUser(state.users.find((user) => user._id === userId) || null);
}

export async function getUserByEmail(email) {
  return state.users.find((user) => user.email.toLowerCase() === String(email || '').toLowerCase()) || null;
}

export function sanitizeUser(user) {
  return publicUser(user);
}

export function listWorkspaceMembers(workspace) {
  return (workspace.members || []).map((member) => ({
    ...member,
    user: publicUser(state.users.find((user) => user._id === member.userId))
  }));
}

export function listWorkspacesForUser(userId) {
  return state.workspaces.filter((workspace) => workspace.members.some((member) => member.userId === userId)).map((workspace) => ({
    ...clone(workspace),
    members: listWorkspaceMembers(workspace)
  }));
}

export function createWorkspace(payload, creator) {
  const workspace = {
    _id: id('workspace'),
    name: payload.name,
    description: payload.description || '',
    createdBy: creator._id,
    members: [{ userId: creator._id, role: 'admin' }],
    createdAt: now(),
    activity: [
      {
        _id: id('activity'),
        type: 'workspace_created',
        message: `${payload.name} workspace created`,
        createdAt: now(),
        userId: creator._id
      }
    ]
  };

  state.workspaces.unshift(workspace);
  return clone({ ...workspace, members: listWorkspaceMembers(workspace) });
}

export function getWorkspaceById(workspaceId) {
  const workspace = state.workspaces.find((item) => item._id === workspaceId);
  return workspace ? { ...clone(workspace), members: listWorkspaceMembers(workspace) } : null;
}

export function addWorkspaceMember(workspaceId, user, role = 'member') {
  const workspace = state.workspaces.find((item) => item._id === workspaceId);
  if (!workspace) return null;

  const exists = workspace.members.some((member) => member.userId === user._id);
  if (!exists) {
    workspace.members.push({ userId: user._id, role });
    workspace.activity.unshift({
      _id: id('activity'),
      type: 'member_added',
      message: `${user.name} joined the workspace`,
      createdAt: now(),
      userId: user._id
    });
  }

  return getWorkspaceById(workspaceId);
}

export function createProject(payload, creator) {
  const project = {
    _id: id('project'),
    title: payload.title,
    description: payload.description || '',
    workspaceId: payload.workspaceId,
    createdBy: creator._id,
    members: payload.members?.length ? payload.members : [creator._id],
    labels: payload.labels || [],
    createdAt: now(),
    updatedAt: now()
  };

  state.projects.unshift(project);
  ensureBoardForProject(project._id);
  return clone(project);
}

export function updateProject(projectId, patch) {
  const project = state.projects.find((item) => item._id === projectId);
  if (!project) return null;
  Object.assign(project, patch, { updatedAt: now() });
  return clone(project);
}

export function deleteProject(projectId) {
  const index = state.projects.findIndex((item) => item._id === projectId);
  if (index === -1) return false;
  state.projects.splice(index, 1);
  state.boards = state.boards.filter((board) => board.projectId !== projectId);
  state.tasks = state.tasks.filter((task) => task.projectId !== projectId);
  return true;
}

export function getProjectById(projectId) {
  const project = state.projects.find((item) => item._id === projectId);
  return project ? clone(project) : null;
}

export function listProjectsByWorkspace(workspaceId) {
  return state.projects.filter((project) => project.workspaceId === workspaceId).map(clone);
}

export function ensureBoardForProject(projectId) {
  let board = state.boards.find((item) => item.projectId === projectId);
  if (board) return board;

  board = {
    _id: id('board'),
    projectId,
    columns: [
      { id: 'todo', name: 'Todo', order: 0 },
      { id: 'in_progress', name: 'In Progress', order: 1 },
      { id: 'review', name: 'Review', order: 2 },
      { id: 'completed', name: 'Completed', order: 3 }
    ],
    createdAt: now(),
    updatedAt: now()
  };

  state.boards.push(board);
  return board;
}

export function getBoardById(boardId) {
  const board = state.boards.find((item) => item._id === boardId);
  return board ? clone(board) : null;
}

export function getBoardByProjectId(projectId) {
  const board = state.boards.find((item) => item.projectId === projectId) || ensureBoardForProject(projectId);
  return clone(board);
}

export function listTasks(filters = {}) {
  return state.tasks.filter((task) => {
    if (filters.workspaceId && task.workspaceId !== filters.workspaceId) return false;
    if (filters.projectId && task.projectId !== filters.projectId) return false;
    if (filters.boardId && task.boardId !== filters.boardId) return false;
    if (filters.status && task.status !== filters.status) return false;
    if (filters.priority && task.priority !== filters.priority) return false;
    if (filters.assignedTo && task.assignedTo !== filters.assignedTo) return false;
    if (filters.query) {
      const haystack = `${task.title} ${task.description} ${(task.labels || []).join(' ')}`.toLowerCase();
      if (!haystack.includes(filters.query.toLowerCase())) return false;
    }
    return true;
  }).map(hydrateTask);
}

export function getTaskById(taskId) {
  const task = state.tasks.find((item) => item._id === taskId);
  return task ? hydrateTask(task) : null;
}

export function createTask(payload, creator) {
  const task = {
    _id: id('task'),
    workspaceId: payload.workspaceId,
    projectId: payload.projectId,
    boardId: payload.boardId,
    columnId: payload.columnId || 'todo',
    title: payload.title,
    description: payload.description || '',
    assignedTo: payload.assignedTo || null,
    priority: payload.priority || 'medium',
    status: payload.status || payload.columnId || 'todo',
    dueDate: payload.dueDate || null,
    labels: payload.labels || [],
    checklist: payload.checklist || [],
    attachments: payload.attachments || [],
    comments: [],
    activityLogs: [
      { _id: id('log'), type: 'created', message: 'Task created', userId: creator._id, createdAt: now() }
    ],
    createdBy: creator._id,
    createdAt: now(),
    updatedAt: now()
  };

  state.tasks.unshift(task);
  return hydrateTask(task);
}

export function updateTask(taskId, patch, actor) {
  const task = state.tasks.find((item) => item._id === taskId);
  if (!task) return null;

  const previousStatus = task.status;
  const previousAssignee = task.assignedTo;
  Object.assign(task, patch, { updatedAt: now() });

  if (patch.status && patch.status !== previousStatus) {
    task.columnId = patch.status;
    task.activityLogs.unshift({
      _id: id('log'),
      type: 'status_changed',
      message: `Task moved to ${patch.status}`,
      userId: actor._id,
      createdAt: now()
    });
  }

  if (patch.assignedTo && patch.assignedTo !== previousAssignee) {
    task.activityLogs.unshift({
      _id: id('log'),
      type: 'assignment_changed',
      message: 'Task assignee updated',
      userId: actor._id,
      createdAt: now()
    });
  }

  return hydrateTask(task);
}

export function deleteTask(taskId) {
  const index = state.tasks.findIndex((item) => item._id === taskId);
  if (index === -1) return false;
  state.tasks.splice(index, 1);
  return true;
}

export function addComment(taskId, actor, text) {
  const task = state.tasks.find((item) => item._id === taskId);
  if (!task) return null;

  const comment = {
    _id: id('comment'),
    userId: actor._id,
    text,
    createdAt: now()
  };

  task.comments.unshift(comment);
  task.activityLogs.unshift({
    _id: id('log'),
    type: 'comment_added',
    message: 'Comment added',
    userId: actor._id,
    createdAt: now()
  });
  task.updatedAt = now();

  return {
    ...comment,
    user: publicUser(actor)
  };
}

export function listComments(taskId) {
  const task = state.tasks.find((item) => item._id === taskId);
  if (!task) return [];
  return task.comments.map((comment) => ({
    ...comment,
    user: publicUser(state.users.find((user) => user._id === comment.userId))
  }));
}

export function createNotification(payload) {
  const notification = {
    _id: id('notification'),
    userId: payload.userId,
    message: payload.message,
    type: payload.type || 'activity',
    isRead: false,
    createdAt: now()
  };

  state.notifications.unshift(notification);
  return clone(notification);
}

export function listNotifications(userId) {
  return state.notifications.filter((notification) => notification.userId === userId).map(clone);
}

export function markNotificationsRead(userId) {
  state.notifications.forEach((notification) => {
    if (notification.userId === userId) {
      notification.isRead = true;
    }
  });

  return listNotifications(userId);
}

export function createUser(payload) {
  const user = {
    _id: id('user'),
    name: payload.name,
    email: payload.email,
    passwordHash: payload.passwordHash,
    avatar: payload.avatar || `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(payload.name)}`,
    role: payload.role || 'member',
    createdAt: now()
  };

  state.users.push(user);
  return publicUser(user);
}

export function updateUser(userId, patch) {
  const user = state.users.find((item) => item._id === userId);
  if (!user) return null;
  Object.assign(user, patch);
  return publicUser(user);
}

export function getWorkspaceStatsForUser(userId) {
  const workspaces = listWorkspacesForUser(userId);
  const projectIds = state.projects.filter((project) => workspaces.some((workspace) => workspace._id === project.workspaceId)).map((project) => project._id);
  const tasks = state.tasks.filter((task) => projectIds.includes(task.projectId));
  const completed = tasks.filter((task) => task.status === 'completed').length;
  const overdue = tasks.filter((task) => task.dueDate && new Date(task.dueDate).getTime() < Date.now() && task.status !== 'completed').length;

  return {
    workspaces: workspaces.length,
    projects: projectIds.length,
    tasks: tasks.length,
    completed,
    overdue,
    progress: tasks.length ? Math.round((completed / tasks.length) * 100) : 0
  };
}

export function getDashboardForUser(userId) {
  const workspaces = listWorkspacesForUser(userId);
  const projectIds = state.projects.filter((project) => workspaces.some((workspace) => workspace._id === project.workspaceId)).map((project) => project._id);
  const tasks = state.tasks.filter((task) => projectIds.includes(task.projectId));
  const recentTasks = tasks.slice(0, 5).map(hydrateTask);
  const upcoming = tasks.filter((task) => task.dueDate && new Date(task.dueDate).getTime() > Date.now()).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).slice(0, 5).map(hydrateTask);

  const byStatus = ['todo', 'in_progress', 'review', 'completed'].map((status) => ({
    name: status.replace('_', ' '),
    value: tasks.filter((task) => task.status === status).length
  }));

  return {
    stats: getWorkspaceStatsForUser(userId),
    recentTasks,
    upcoming,
    byStatus,
    activity: [
      ...(workspaces[0]?.activity || []).slice(0, 5),
      ...tasks.flatMap((task) => task.activityLogs || []).slice(0, 5)
    ]
  };
}
