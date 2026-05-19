import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, Plus } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';
import KanbanBoard from '../components/KanbanBoard.jsx';
import TaskModal from '../components/TaskModal.jsx';
import EmptyState from '../components/EmptyState.jsx';
import LoadingScreen from '../components/LoadingScreen.jsx';

const defaultTaskForm = (columnId = 'todo') => ({
  title: '',
  description: '',
  assignedTo: '',
  priority: 'medium',
  dueDate: '',
  labels: '',
  columnId
});

export default function ProjectBoardPage() {
  const { projectId } = useParams();
  const { currentProject, currentWorkspace, board, tasks, loadProject, loadTasks, moveTask, createTask, updateTask, loadComments, postComment, loadWorkspace } = useData();
  const [taskForm, setTaskForm] = useState(defaultTaskForm());
  const [selectedTask, setSelectedTask] = useState(null);
  const [comments, setComments] = useState([]);
  const [filters, setFilters] = useState({ query: '', status: 'all', priority: 'all' });
  const [dragTask, setDragTask] = useState(null);

  useEffect(() => {
    const bootstrap = async () => {
      const data = await loadProject(projectId);
      await loadTasks({ projectId });
      if (data.project?.workspaceId) {
        await loadWorkspace(data.project.workspaceId);
      }
    };

    bootstrap();
  }, [projectId]);

  useEffect(() => {
    if (selectedTask) {
      loadComments(selectedTask._id).then(setComments);
    }
  }, [selectedTask]);

  useEffect(() => {
    if (board?.columns?.[0] && taskForm.columnId === 'todo') {
      setTaskForm((current) => ({ ...current, columnId: board.columns[0].id }));
    }
  }, [board]);

  const workspaceMembers = currentWorkspace?.members?.map((member) => member.user).filter(Boolean) || [];

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filters.status !== 'all' && task.status !== filters.status) return false;
      if (filters.priority !== 'all' && task.priority !== filters.priority) return false;
      if (filters.query) {
        const haystack = `${task.title} ${task.description} ${(task.labels || []).join(' ')}`.toLowerCase();
        if (!haystack.includes(filters.query.toLowerCase())) return false;
      }
      return true;
    });
  }, [tasks, filters]);

  if (!currentProject || !board) {
    return <LoadingScreen label="Loading project board..." />;
  }

  const submitTask = async (event) => {
    event.preventDefault();

    if (!taskForm.title.trim()) return;

    await createTask({
      title: taskForm.title,
      description: taskForm.description,
      assignedTo: taskForm.assignedTo || null,
      priority: taskForm.priority,
      dueDate: taskForm.dueDate || null,
      labels: taskForm.labels.split(',').map((label) => label.trim()).filter(Boolean),
      columnId: taskForm.columnId,
      status: taskForm.columnId,
      workspaceId: currentProject.workspaceId,
      projectId: currentProject._id,
      boardId: board._id
    });

    setTaskForm(defaultTaskForm(board.columns[0]?.id || 'todo'));
    await loadTasks({ projectId });
  };

  const handleDrop = async (_event, status) => {
    if (!dragTask) return;
    await moveTask(dragTask._id, status, board._id);
    setDragTask(null);
    await loadTasks({ projectId });
  };

  const openTask = async (task) => {
    setSelectedTask(task);
    setComments(await loadComments(task._id));
  };

  const handleComment = async (text) => {
    if (!selectedTask) return;
    const comment = await postComment({ taskId: selectedTask._id, text });
    setComments((current) => [comment, ...current]);
  };

  const toggleChecklist = async (itemId) => {
    if (!selectedTask) return;
    const checklist = (selectedTask.checklist || []).map((item) => (item.id === itemId ? { ...item, done: !item.done } : item));
    const nextTask = await updateTask(selectedTask._id, { checklist });
    setSelectedTask(nextTask);
    setComments(await loadComments(selectedTask._id));
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="scrollbar-thin h-full overflow-y-auto px-4 py-4 md:px-6">
      <div className="glass rounded-[28px] p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/60">Project board</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">{currentProject.title}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300">{currentProject.description || 'A focused kanban board for collaborative delivery.'}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[520px]">
            <input value={filters.query} onChange={(event) => setFilters((current) => ({ ...current, query: event.target.value }))} placeholder="Search tasks" className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none placeholder:text-slate-500" />
            <select value={filters.status} onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none">
              <option value="all">All statuses</option>
              {board.columns.map((column) => <option key={column.id} value={column.id}>{column.name}</option>)}
            </select>
            <select value={filters.priority} onChange={(event) => setFilters((current) => ({ ...current, priority: event.target.value }))} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none">
              <option value="all">All priorities</option>
              {['low', 'medium', 'high', 'critical'].map((priority) => <option key={priority} value={priority}>{priority}</option>)}
            </select>
          </div>
        </div>

        <form onSubmit={submitTask} className="mt-5 grid gap-3 rounded-[28px] border border-white/10 bg-white/5 p-4 xl:grid-cols-6">
          <input value={taskForm.title} onChange={(event) => setTaskForm((current) => ({ ...current, title: event.target.value }))} placeholder="Task title" className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none xl:col-span-2" />
          <input value={taskForm.description} onChange={(event) => setTaskForm((current) => ({ ...current, description: event.target.value }))} placeholder="Description" className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none xl:col-span-2" />
          <select value={taskForm.assignedTo} onChange={(event) => setTaskForm((current) => ({ ...current, assignedTo: event.target.value }))} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none">
            <option value="">Unassigned</option>
            {workspaceMembers.map((member) => <option key={member._id} value={member._id}>{member.name}</option>)}
          </select>
          <div className="flex gap-3">
            <select value={taskForm.priority} onChange={(event) => setTaskForm((current) => ({ ...current, priority: event.target.value }))} className="flex-1 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none">
              {['low', 'medium', 'high', 'critical'].map((priority) => <option key={priority} value={priority}>{priority}</option>)}
            </select>
            <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">
              <Plus className="h-4 w-4" /> Add
            </button>
          </div>
          <input value={taskForm.dueDate} onChange={(event) => setTaskForm((current) => ({ ...current, dueDate: event.target.value }))} type="date" className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none xl:col-span-2" />
          <input value={taskForm.labels} onChange={(event) => setTaskForm((current) => ({ ...current, labels: event.target.value }))} placeholder="Labels separated by commas" className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none xl:col-span-2" />
        </form>
      </div>

      <div className="mt-4">
        {filteredTasks.length ? (
          <KanbanBoard
            board={board}
            tasks={filteredTasks}
            onOpenTask={openTask}
            onDragStart={(_event, task) => setDragTask(task)}
            onDropTask={handleDrop}
          />
        ) : (
          <EmptyState title="No tasks match" description="Adjust your filters or create a new task to populate the board." />
        )}
      </div>

      {selectedTask ? (
        <TaskModal
          task={selectedTask}
          comments={comments}
          onClose={() => setSelectedTask(null)}
          onSubmitComment={handleComment}
          onToggleChecklist={toggleChecklist}
        />
      ) : null}
    </motion.div>
  );
}
