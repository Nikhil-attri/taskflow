import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiFolder, FiCheckSquare, FiClock, FiAlertCircle } from "react-icons/fi";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import { formatDate } from "../utils/constants";

const PIE_COLORS = ["#64748b", "#2563eb", "#d97706", "#10b981"];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/analytics/dashboard")
      .then((res) => setData(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const { stats, weeklyData, statusBreakdown, activities, upcoming } = data || {};
  const pieData = statusBreakdown
    ? Object.entries(statusBreakdown).map(([name, value]) => ({
        name: name.replace("_", " "),
        value,
      }))
    : [];

  return (
    <>
      <Navbar title="Dashboard" subtitle="Overview of your workspace" />
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard label="Projects" value={stats?.totalProjects ?? 0} icon={FiFolder} color="blue" />
          <StatCard label="Total Tasks" value={stats?.totalTasks ?? 0} icon={FiCheckSquare} color="purple" />
          <StatCard label="Completed" value={stats?.completedTasks ?? 0} icon={FiCheckSquare} color="green" trend="Tasks marked done" />
          <StatCard label="Overdue" value={stats?.overdueTasks ?? 0} icon={FiAlertCircle} color="red" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#1e293b] rounded-xl border border-slate-700/50 p-5">
            <h3 className="font-semibold mb-4">Weekly productivity</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weeklyData || []}>
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{ background: "#1e293b", border: "1px solid #475569", borderRadius: 8 }}
                />
                <Bar dataKey="completed" fill="#0052CC" name="Completed" radius={[4, 4, 0, 0]} />
                <Bar dataKey="created" fill="#475569" name="Created" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-[#1e293b] rounded-xl border border-slate-700/50 p-5">
            <h3 className="font-semibold mb-4">Task status</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #475569" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#1e293b] rounded-xl border border-slate-700/50 p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <FiClock className="text-blue-400" /> Recent activity
            </h3>
            <div className="space-y-3">
              {(activities || []).length === 0 ? (
                <p className="text-slate-400 text-sm">No activity yet. Create a project to get started.</p>
              ) : (
                activities.map((a) => (
                  <div key={a._id} className="flex gap-3 text-sm">
                    <div className="w-8 h-8 rounded-full bg-[#0052CC]/30 flex items-center justify-center shrink-0 text-xs font-bold">
                      {a.user?.name?.charAt(0)}
                    </div>
                    <div>
                      <p>
                        <span className="font-medium">{a.user?.name}</span>{" "}
                        <span className="text-slate-400">{a.action}</span>
                      </p>
                      <p className="text-xs text-slate-500">{formatDate(a.createdAt)}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-[#1e293b] rounded-xl border border-slate-700/50 p-5">
            <h3 className="font-semibold mb-4">Upcoming deadlines</h3>
            <div className="space-y-2">
              {(upcoming || []).length === 0 ? (
                <p className="text-slate-400 text-sm">No upcoming deadlines</p>
              ) : (
                upcoming.map((t) => (
                  <Link
                    key={t._id}
                    to={`/projects/${t.project?._id}/board`}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-800/50 border border-slate-700/30"
                  >
                    <div>
                      <p className="text-sm font-medium">{t.title}</p>
                      <p className="text-xs text-slate-400">
                        {t.project?.key} · {t.assignedTo?.name || "Unassigned"}
                      </p>
                    </div>
                    <span className="text-xs text-amber-400">{formatDate(t.deadline)}</span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
