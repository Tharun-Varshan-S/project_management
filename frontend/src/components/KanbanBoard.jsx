import { Plus } from 'lucide-react';
import TaskCard from './TaskCard.jsx';

export default function KanbanBoard({ board, tasks = [], onOpenTask, onDropTask, onDragStart, onCreateTask }) {
  if (!board) {
    return null;
  }

  return (
    <div className="grid gap-4 xl:grid-cols-4">
      {board.columns.map((column) => {
        const columnTasks = tasks.filter((task) => (task.status || task.columnId) === column.id);

        return (
          <div
            key={column.id}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => onDropTask?.(event, column.id)}
            className="glass flex min-h-[560px] flex-col rounded-[28px] p-4"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h3 className="font-display text-lg font-bold text-white">{column.name}</h3>
                <p className="text-xs text-slate-400">{columnTasks.length} tasks</p>
              </div>
              <button onClick={() => onCreateTask?.(column.id)} className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-200 transition hover:bg-cyan-400/25">
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <div className="scrollbar-thin mt-4 flex flex-1 flex-col gap-3 overflow-y-auto pr-1">
              {columnTasks.length ? columnTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onOpen={onOpenTask}
                  onDragStart={onDragStart}
                />
              )) : (
                <div className="flex flex-1 items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.03] p-6 text-center text-sm text-slate-400">
                  Drop a task here or create a new one.
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
