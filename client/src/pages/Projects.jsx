import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiFolder, FiUsers, FiCalendar } from "react-icons/fi";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import Modal from "../components/Modal";
import { formatDate } from "../utils/constants";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const canCreate = true;

  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
    priority: "medium",
    members: [],
  });

  const fetchProjects = () => {
    API.get("/projects")
      .then((res) => setProjects(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProjects();
    API.get("/auth/users").then((res) => setUsers(res.data)).catch(console.error);
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await API.post("/projects", form);
      setShowModal(false);
      setForm({ title: "", description: "", deadline: "", priority: "medium", members: [] });
      fetchProjects();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create project");
    }
  };

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.key.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar
        title="Projects"
        subtitle={`${projects.length} active workspaces`}
        onCreate={canCreate ? () => setShowModal(true) : undefined}
      />

      <div className="flex-1 overflow-y-auto p-6">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <FiFolder className="mx-auto text-slate-600 mb-4" size={48} />
            <h3 className="text-lg font-medium mb-2">No projects yet</h3>
            <p className="text-slate-400 mb-4">Create your first project to start tracking work</p>
            <button
              onClick={() => setShowModal(true)}
              className="px-6 py-2 bg-[#0052CC] rounded-lg"
            >
              Create Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((project) => (
              <Link
                key={project._id}
                to={`/projects/${project._id}/board`}
                className="bg-[#1e293b] border border-slate-700/50 rounded-xl p-5 hover:border-blue-500/40 transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-mono bg-[#0052CC]/20 text-blue-400 px-2 py-1 rounded">
                    {project.key}
                  </span>
                  <span className="text-xs text-slate-400 capitalize">{project.priority}</span>
                </div>
                <h3 className="font-semibold text-lg mb-1 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-400 line-clamp-2 mb-4">
                  {project.description || "No description"}
                </p>

                <div className="mb-4">
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0052CC] rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <FiUsers size={14} /> {project.members?.length || 0} members
                  </span>
                  <span className="flex items-center gap-1">
                    <FiCalendar size={14} /> {formatDate(project.deadline)}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  {project.completedCount}/{project.taskCount} tasks done
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create Project" wide>
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Project name</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="E-commerce Website"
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
              <label className="block text-sm text-slate-400 mb-1">Deadline</label>
              <input
                type="date"
                value={form.deadline}
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Priority</label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Team members</label>
            <select
              multiple
              value={form.members}
              onChange={(e) =>
                setForm({
                  ...form,
                  members: Array.from(e.target.selectedOptions, (o) => o.value),
                })
              }
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500 h-24"
            >
              {users.map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name} ({u.role})
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="w-full py-2.5 bg-[#0052CC] rounded-lg font-medium">
            Create Project
          </button>
        </form>
      </Modal>
    </>
  );
}
