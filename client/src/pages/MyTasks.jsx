import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import { STATUS_LABELS, getPriorityStyle, formatDate, isOverdue } from "../utils/constants";

export default function MyTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    API.get("/tasks/my")
      .then((res) => setTasks(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <>
      <Navbar title="My Tasks" subtitle="Issues assigned to you" />

      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex gap-2 mb-6 flex-wrap">
          {["all", "todo", "in_progress", "review", "done"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-sm capitalize ${
                filter === f
                  ? "bg-[#0052CC] text-white"
                  : "bg-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {f === "all" ? "All" : STATUS_LABELS[f]}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-slate-400 text-center py-20">No tasks assigned to you</p>
        ) : (
          <div className="space-y-2">
            {filtered.map((task) => (
              <Link
                key={task._id}
                to={`/projects/${task.project}/board`}
                className="flex items-center justify-between p-4 bg-[#1e293b] border border-slate-700/50 rounded-xl hover:border-blue-500/30 transition-colors"
              >
                <div>
                  <p className="font-medium">{task.title}</p>
                  <p className="text-xs text-slate-400 mt-1">{STATUS_LABELS[task.status]}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded border ${getPriorityStyle(task.priority)}`}>
                    {task.priority}
                  </span>
                  <span
                    className={`text-xs ${
                      isOverdue(task.deadline, task.status) ? "text-red-400" : "text-slate-500"
                    }`}
                  >
                    {formatDate(task.deadline)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
