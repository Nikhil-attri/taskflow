import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiLayout } from "react-icons/fi";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import Modal from "../components/Modal";
import KanbanBoard from "../components/KanbanBoard";
import TaskModal from "../components/TaskModal";

export default function Board() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    status: "todo",
    assignedTo: "",
    deadline: "",
  });

  const fetchProject = () => {
    API.get(`/projects/${id}`)
      .then((res) => {
        setProject(res.data);
        setTasks(res.data.tasks || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProject();
    API.get("/auth/users").then((res) => setUsers(res.data)).catch(console.error);
  }, [id]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/tasks", {
        ...form,
        project: id,
        assignedTo: form.assignedTo || undefined,
      });
      setTasks([...tasks, data]);
      setShowCreate(false);
      setForm({ title: "", description: "", priority: "medium", status: "todo", assignedTo: "", deadline: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create task");
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      <Navbar
        title={
          <span className="flex items-center gap-2">
            <Link to="/projects" className="text-slate-400 hover:text-white">
              <FiArrowLeft size={18} />
            </Link>
            <span className="font-mono text-blue-400 text-sm">{project?.key}</span>
            {project?.title}
          </span>
        }
        subtitle="Kanban board"
        onCreate={() => setShowCreate(true)}
      />

      <div className="px-6 py-3 border-b border-slate-700/50 flex items-center gap-4 text-sm">
        <Link
          to={`/projects/${id}`}
          className="text-slate-400 hover:text-white flex items-center gap-1"
        >
          Overview
        </Link>
        <span className="flex items-center gap-1 text-blue-400 font-medium">
          <FiLayout size={14} /> Board
        </span>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-slate-400">Progress:</span>
          <div className="w-32 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${project?.progress || 0}%` }}
            />
          </div>
          <span className="text-slate-400">{project?.progress}%</span>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto p-6">
        <KanbanBoard
          project={project}
          tasks={tasks}
          setTasks={setTasks}
          onTaskClick={setSelectedTask}
        />
      </div>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Issue" wide>
        <form onSubmit={handleCreateTask} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Title</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="Implement user authentication"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Priority</label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Assignee</label>
              <select
                value={form.assignedTo}
                onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg"
              >
                <option value="">Unassigned</option>
                {users.map((u) => (
                  <option key={u._id} value={u._id}>{u.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Deadline</label>
              <input
                type="date"
                value={form.deadline}
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg"
              />
            </div>
          </div>
          <button type="submit" className="w-full py-2.5 bg-[#0052CC] rounded-lg font-medium">
            Create Issue
          </button>
        </form>
      </Modal>

      <TaskModal
        task={selectedTask}
        project={project}
        users={users}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        onUpdate={(updated) => {
          if (!updated) {
            setTasks(tasks.filter((t) => t._id !== selectedTask?._id));
            setSelectedTask(null);
          } else {
            setTasks(tasks.map((t) => (t._id === updated._id ? updated : t)));
            setSelectedTask(updated);
          }
        }}
      />
    </>
  );
}
