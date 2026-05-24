export const STATUSES = [
  { id: "todo", label: "To Do", color: "bg-slate-600" },
  { id: "in_progress", label: "In Progress", color: "bg-blue-600" },
  { id: "review", label: "In Review", color: "bg-amber-600" },
  { id: "done", label: "Done", color: "bg-emerald-600" },
];

export const PRIORITIES = [
  { id: "high", label: "High", color: "text-red-400 border-red-500/50 bg-red-500/10" },
  { id: "medium", label: "Medium", color: "text-amber-400 border-amber-500/50 bg-amber-500/10" },
  { id: "low", label: "Low", color: "text-emerald-400 border-emerald-500/50 bg-emerald-500/10" },
];

export const STATUS_LABELS = {
  todo: "To Do",
  in_progress: "In Progress",
  review: "In Review",
  done: "Done",
};

export const getPriorityStyle = (priority) =>
  PRIORITIES.find((p) => p.id === priority)?.color || PRIORITIES[1].color;

export const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export const isOverdue = (deadline, status) => {
  if (!deadline || status === "done") return false;
  return new Date(deadline) < new Date();
};

export const getInitials = (name = "") =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
