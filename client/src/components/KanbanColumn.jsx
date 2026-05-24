import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";

export default function KanbanColumn({ status, label, color, tasks, projectKey, onTaskClick }) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div
      className={`flex flex-col w-72 shrink-0 rounded-xl bg-[#1e293b]/80 border ${
        isOver ? "border-blue-500/60" : "border-slate-700/50"
      }`}
    >
      <div className={`px-4 py-3 border-b border-slate-700/50 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${color}`} />
          <h3 className="font-medium text-sm">{label}</h3>
        </div>
        <span className="text-xs bg-slate-800 px-2 py-0.5 rounded-full text-slate-400">
          {tasks.length}
        </span>
      </div>

      <div ref={setNodeRef} className="flex-1 p-3 space-y-2 min-h-[200px] overflow-y-auto max-h-[calc(100vh-220px)]">
        <SortableContext items={tasks.map((t) => t._id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              projectKey={projectKey}
              onClick={onTaskClick}
            />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}
