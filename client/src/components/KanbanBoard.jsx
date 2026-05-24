import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import API from "../api/axios";
import { STATUSES } from "../utils/constants";
import KanbanColumn from "./KanbanColumn";
import TaskCard from "./TaskCard";

export default function KanbanBoard({ project, tasks, setTasks, onTaskClick }) {
  const [activeTask, setActiveTask] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const getTasksByStatus = (status) =>
    tasks.filter((t) => t.status === status).sort((a, b) => a.order - b.order);

  const handleDragStart = (event) => {
    const task = tasks.find((t) => t._id === event.active.id);
    setActiveTask(task);
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    setActiveTask(null);
    if (!over) return;

    const taskId = active.id;
    const task = tasks.find((t) => t._id === taskId);
    if (!task) return;

    let newStatus = task.status;
    const overId = over.id;

    if (STATUSES.some((s) => s.id === overId)) {
      newStatus = overId;
    } else {
      const overTask = tasks.find((t) => t._id === overId);
      if (overTask) newStatus = overTask.status;
    }

    if (newStatus === task.status && overId === taskId) return;

    const updated = tasks.map((t) =>
      t._id === taskId ? { ...t, status: newStatus } : t
    );
    setTasks(updated);

    try {
      await API.patch(`/tasks/${taskId}/status`, { status: newStatus });
    } catch (err) {
      console.error(err);
      setTasks(tasks);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4">
        {STATUSES.map((col) => (
          <KanbanColumn
            key={col.id}
            status={col.id}
            label={col.label}
            color={col.color}
            tasks={getTasksByStatus(col.id)}
            projectKey={project?.key}
            onTaskClick={onTaskClick}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? (
          <div className="w-72 opacity-90 rotate-2">
            <TaskCard task={activeTask} projectKey={project?.key} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
