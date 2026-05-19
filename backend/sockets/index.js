import { getTaskById, createNotification, updateTask } from '../services/dataService.js';

export function registerSocketHandlers(io) {
  io.on('connection', (socket) => {
    socket.on('workspace:join', ({ workspaceId }) => {
      socket.join(`workspace:${workspaceId}`);
    });

    socket.on('board:join', ({ boardId }) => {
      socket.join(`board:${boardId}`);
    });

    socket.on('task:move', (payload) => {
      const task = updateTask(payload.taskId, { status: payload.status, columnId: payload.status }, { _id: payload.userId, name: payload.userName });
      if (!task) return;
      io.to(`board:${payload.boardId}`).emit('task:updated', { task });
      io.to(`workspace:${payload.workspaceId}`).emit('activity:new', {
        type: 'task_move',
        message: `${task.title} moved to ${task.status}`,
        taskId: task._id
      });
    });

    socket.on('comment:create', ({ taskId, workspaceId, boardId, userId, userName, text }) => {
      const task = getTaskById(taskId);
      if (!task) return;
      const notification = createNotification({
        userId: task.assignedToUser?._id || userId,
        message: `${userName} commented on ${task.title}`,
        type: 'comment'
      });

      io.to(`board:${boardId}`).emit('comment:new', { taskId, text, userId, userName, createdAt: new Date().toISOString() });
      io.to(`workspace:${workspaceId}`).emit('notification:new', notification);
    });
  });
}
