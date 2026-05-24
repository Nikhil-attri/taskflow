import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiLayout, FiUsers } from "react-icons/fi";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import { formatDate, STATUS_LABELS, getPriorityStyle } from "../utils/constants";

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/projects/${id}`)
      .then((res) => setProject(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!project) {
    return <div className="p-6">Project not found</div>;
  }

  return (
    <>
      <Navbar
        title={
          <span className="flex items-center gap-2">
            <Link to="/projects" className="text-slate-400 hover:text-white">
              <FiArrowLeft size={18} />
            </Link>
            <span className="font-mono text-blue-400 text-sm">{project.key}</span>
            {project.title}
          </span>
        }
        subtitle="Project overview"
      />

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex gap-3">
          <Link
            to={`/projects/${id}/board`}
            className="flex items-center gap-2 px-4 py-2 bg-[#0052CC] rounded-lg text-sm font-medium"
          >
            <FiLayout size={16} /> Open Board
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#1e293b] rounded-xl border border-slate-700/50 p-6">
            <h3 className="font-semibold mb-2">About</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {project.description || "No description provided."}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-400">Deadline</p>
                <p>{formatDate(project.deadline)}</p>
              </div>
              <div>
                <p className="text-slate-400">Priority</p>
                <p className="capitalize">{project.priority}</p>
              </div>
              <div>
                <p className="text-slate-400">Created by</p>
                <p>{project.createdBy?.name}</p>
              </div>
              <div>
                <p className="text-slate-400">Status</p>
                <p className="capitalize">{project.status}</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1e293b] rounded-xl border border-slate-700/50 p-6">
            <h3 className="font-semibold mb-4">Progress</h3>
            <div className="text-4xl font-bold text-blue-400 mb-2">{project.progress}%</div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-[#0052CC] rounded-full"
                style={{ width: `${project.progress}%` }}
              />
            </div>
            <p className="text-sm text-slate-400">
              {project.completedCount} of {project.taskCount} issues completed
            </p>

            <h3 className="font-semibold mt-6 mb-3 flex items-center gap-2">
              <FiUsers size={16} /> Team
            </h3>
            <div className="space-y-2">
              {(project.members || []).map((m) => (
                <div key={m._id} className="flex items-center gap-2 text-sm">
                  <div className="w-7 h-7 rounded-full bg-[#0052CC] flex items-center justify-center text-xs font-bold">
                    {m.name?.charAt(0)}
                  </div>
                  <span>{m.name}</span>
                  <span className="text-slate-500 text-xs capitalize">({m.role})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-[#1e293b] rounded-xl border border-slate-700/50 p-6">
          <h3 className="font-semibold mb-4">All issues</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-slate-400 border-b border-slate-700">
                  <th className="text-left py-2 pr-4">Key</th>
                  <th className="text-left py-2 pr-4">Title</th>
                  <th className="text-left py-2 pr-4">Status</th>
                  <th className="text-left py-2 pr-4">Priority</th>
                  <th className="text-left py-2">Assignee</th>
                </tr>
              </thead>
              <tbody>
                {(project.tasks || []).map((t) => (
                  <tr key={t._id} className="border-b border-slate-800 hover:bg-slate-800/30">
                    <td className="py-3 pr-4 font-mono text-blue-400 text-xs">
                      {project.key}-{t._id?.slice(-4).toUpperCase()}
                    </td>
                    <td className="py-3 pr-4">{t.title}</td>
                    <td className="py-3 pr-4 text-slate-400">{STATUS_LABELS[t.status]}</td>
                    <td className="py-3 pr-4">
                      <span className={`text-xs px-2 py-0.5 rounded border ${getPriorityStyle(t.priority)}`}>
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-3">{t.assignedTo?.name || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
