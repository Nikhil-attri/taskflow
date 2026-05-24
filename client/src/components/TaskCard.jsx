import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { getPriorityStyle, formatDate, isOverdue, getInitials } from "../utils/constants";

export default function TaskCard({ task, projectKey, onClick }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => onClick?.(task)}
      className="bg-[#0f172a] border border-slate-700/60 rounded-lg p-3 cursor-grab active:cursor-grabbing hover:border-blue-500/40 transition-colors shadow-sm"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="text-xs text-slate-500 font-mono">
          {projectKey}-{task._id?.slice(-4).toUpperCase()}
        </span>
        <span className={`text-xs px-1.5 py-0.5 rounded border ${getPriorityStyle(task.priority)}`}>
          {task.priority}
        </span>
      </div>
      <p className="text-sm font-medium mb-2 leading-snug">{task.title}</p>
      <div className="flex items-center justify-between">
        {task.assignedTo ? (
          <div
            className="w-6 h-6 rounded-full bg-[#0052CC] flex items-center justify-center text-[10px] font-bold"
            title={task.assignedTo.name}
          >
            {getInitials(task.assignedTo.name)}
          </div>
        ) : (
          <span className="text-xs text-slate-500">Unassigned</span>
        )}
        {task.deadline && (
          <span
            className={`text-xs ${
              isOverdue(task.deadline, task.status) ? "text-red-400" : "text-slate-500"
            }`}
          >
            {formatDate(task.deadline)}
          </span>
        )}
      </div>
    </div>
  );
}
