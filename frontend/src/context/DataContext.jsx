import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';
import api, { getApiErrorMessage } from '../api/client.js';
import { useAuth } from './AuthContext.jsx';

const DataContext = createContext(null);

const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export function DataProvider({ children }) {
  const { user, token, isAuthenticated } = useAuth();
  const socketRef = useRef(null);
  const [error, setError] = useState(null);
  const [dashboard, setDashboard] = useState(null);
  const [workspaces, setWorkspaces] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [currentWorkspace, setCurrentWorkspace] = useState(null);
  const [currentProject, setCurrentProject] = useState(null);
  const [board, setBoard] = useState(null);
  const [tasks, setTasks] = useState([]);

  const runRequest = async (request, successMessage) => {
    try {
      setError(null);
      const response = await request();
      if (successMessage) {
        toast.success(successMessage);
      }
      return response;
    } catch (requestError) {
      const message = getApiErrorMessage(requestError);
      setError(message);
      toast.error(message);
      throw requestError;
    }
  };

  const loadDashboard = async () => {
    const { data } = await runRequest(() => api.get('/dashboard'));
    setDashboard(data);
    return data;
  };

  const loadWorkspaces = async () => {
    const { data } = await runRequest(() => api.get('/workspaces'));
    setWorkspaces(data.workspaces || []);
    return data.workspaces || [];
  };

  const loadNotifications = async () => {
    const { data } = await runRequest(() => api.get('/notifications'));
    setNotifications(data.notifications || []);
    return data.notifications || [];
  };

  const loadWorkspace = async (workspaceId) => {
    const { data } = await runRequest(() => api.get(`/workspaces/${workspaceId}`));
    setCurrentWorkspace(data.workspace);
    return data.workspace;
  };

  const loadWorkspaceProjects = async (workspaceId) => {
    const { data } = await runRequest(() => api.get('/projects', { params: { workspaceId } }));
    return data.projects || [];
  };

  const createWorkspace = async (payload) => {
    const { data } = await runRequest(() => api.post('/workspaces', payload), 'Workspace created');
    setWorkspaces((current) => [data.workspace, ...current]);
    return data.workspace;
  };

  const inviteMember = async (payload) => {
    const { data } = await runRequest(() => api.post('/workspaces/invite', payload), `${payload.email} invited`);
    return data;
  };

  const loadProject = async (projectId) => {
    const { data } = await runRequest(() => api.get(`/projects/${projectId}`));
    setCurrentProject(data.project);
    setBoard(data.board);
    return data;
  };

  const createProject = async (payload) => {
    const { data } = await runRequest(() => api.post('/projects', payload), 'Project created');
    return data;
  };

  const updateProject = async (projectId, payload) => {
    const { data } = await runRequest(() => api.put(`/projects/${projectId}`, payload), 'Project updated');
    return data.project;
  };

  const deleteProject = async (projectId) => {
    await runRequest(() => api.delete(`/projects/${projectId}`), 'Project deleted');
    setWorkspaces((current) => current.map((workspace) => ({
      ...workspace,
      projects: (workspace.projects || []).filter((project) => project._id !== projectId)
    })));
  };

  const loadBoard = async (boardId) => {
    const { data } = await runRequest(() => api.get(`/boards/${boardId}`));
    setBoard(data.board);
    return data.board;
  };

  const createBoard = async (payload) => {
    const { data } = await runRequest(() => api.post('/boards', payload), 'Board created');
    setBoard(data.board);
    return data.board;
  };

  const loadTasks = async (params = {}) => {
    const { data } = await runRequest(() => api.get('/tasks', { params }));
    setTasks(data.tasks || []);
    return data.tasks || [];
  };

  const createTask = async (payload) => {
    const { data } = await runRequest(() => api.post('/tasks', payload), 'Task created');
    setTasks((current) => [data.task, ...current]);
    return data.task;
  };

  const updateTask = async (taskId, payload) => {
    const { data } = await runRequest(() => api.put(`/tasks/${taskId}`, payload), 'Task updated');
    setTasks((current) => current.map((task) => (task._id === taskId ? data.task : task)));
    return data.task;
  };

  const moveTask = async (taskId, status, boardId) => {
    const { data } = await runRequest(() => api.patch(`/tasks/${taskId}/move`, { status }), 'Task moved');
    setTasks((current) => current.map((task) => (task._id === taskId ? data.task : task)));
    setBoard((current) => (current && current._id === boardId ? current : current));
    return data.task;
  };

  const deleteTask = async (taskId) => {
    await runRequest(() => api.delete(`/tasks/${taskId}`), 'Task deleted');
    setTasks((current) => current.filter((task) => task._id !== taskId));
  };

  const postComment = async ({ taskId, text }) => {
    const { data } = await runRequest(() => api.post('/comments', { taskId, text }), 'Comment posted');
    setTasks((current) => current.map((task) => (task._id === taskId ? { ...task, comments: [data.comment, ...(task.comments || [])] } : task)));
    return data.comment;
  };

  const loadComments = async (taskId) => {
    const { data } = await runRequest(() => api.get(`/comments/${taskId}`));
    return data.comments || [];
  };

  const readNotifications = async () => {
    const { data } = await runRequest(() => api.put('/notifications/read'), 'Notifications updated');
    setNotifications(data.notifications || []);
    return data.notifications || [];
  };

  const updateProfile = async (payload) => {
    const { data } = await runRequest(() => api.put('/auth/profile', payload), 'Profile updated');
    return data.user;
  };

  useEffect(() => {
    if (!isAuthenticated || !token) {
      setDashboard(null);
      setWorkspaces([]);
      setNotifications([]);
      setTasks([]);
      setBoard(null);
      setCurrentWorkspace(null);
      setCurrentProject(null);
      socketRef.current?.disconnect();
      return undefined;
    }

    loadDashboard();
    loadWorkspaces();
    loadNotifications();

    const socket = io(socketUrl, {
      transports: ['websocket'],
      auth: { token }
    });

    socket.on('connect', () => {
      toast.success('Realtime connected', { id: 'socket-connect' });
    });

    socket.on('connect_error', () => {
      setError('Realtime connection is retrying in the background');
    });

    socket.on('task:updated', ({ task }) => {
      setTasks((current) => current.map((item) => (item._id === task._id ? task : item)));
    });

    socket.on('comment:new', ({ taskId, text, userName, createdAt, userId }) => {
      setTasks((current) => current.map((task) => (task._id === taskId ? { ...task, comments: [{ _id: `live_${createdAt}`, text, user: { _id: userId, name: userName }, createdAt }, ...(task.comments || [])] } : task)));
    });

    socket.on('notification:new', (notification) => {
      setNotifications((current) => [notification, ...current]);
      toast(notification.message, { icon: '🔔' });
    });

    socket.on('activity:new', (activity) => {
      toast.success(activity.message);
    });

    socketRef.current = socket;

    return () => socket.disconnect();
  }, [isAuthenticated, token]);

  const value = useMemo(
    () => ({
      dashboard,
      workspaces,
      notifications,
      error,
      currentWorkspace,
      currentProject,
      board,
      tasks,
      setCurrentWorkspace,
      setCurrentProject,
      loadDashboard,
      loadWorkspaces,
      loadWorkspace,
      loadWorkspaceProjects,
      createWorkspace,
      inviteMember,
      loadProject,
      createProject,
      updateProject,
      deleteProject,
      loadBoard,
      createBoard,
      loadTasks,
      createTask,
      updateTask,
      moveTask,
      deleteTask,
      postComment,
      loadComments,
      loadNotifications,
      readNotifications,
      updateProfile
    }),
    [dashboard, workspaces, notifications, error, currentWorkspace, currentProject, board, tasks]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useData = () => {
  const context = useContext(DataContext);

  if (!context) {
    throw new Error('useData must be used inside DataProvider');
  }

  return context;
};
