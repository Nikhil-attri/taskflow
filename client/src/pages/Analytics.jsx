import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import API from "../api/axios";
import Navbar from "../components/Navbar";

export default function Analytics() {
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

  const { weeklyData, workload, priorityBreakdown, stats } = data || {};
  const priorityData = priorityBreakdown
    ? Object.entries(priorityBreakdown).map(([name, value]) => ({ name, value }))
    : [];

  const completionRate = stats?.totalTasks
    ? Math.round((stats.completedTasks / stats.totalTasks) * 100)
    : 0;

  return (
    <>
      <Navbar title="Analytics" subtitle="Team performance & insights" />

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#1e293b] rounded-xl border border-slate-700/50 p-5 text-center">
            <p className="text-4xl font-bold text-emerald-400">{completionRate}%</p>
            <p className="text-slate-400 text-sm mt-1">Completion rate</p>
          </div>
          <div className="bg-[#1e293b] rounded-xl border border-slate-700/50 p-5 text-center">
            <p className="text-4xl font-bold text-blue-400">{stats?.totalProjects ?? 0}</p>
            <p className="text-slate-400 text-sm mt-1">Active projects</p>
          </div>
          <div className="bg-[#1e293b] rounded-xl border border-slate-700/50 p-5 text-center">
            <p className="text-4xl font-bold text-amber-400">{stats?.pendingTasks ?? 0}</p>
            <p className="text-slate-400 text-sm mt-1">Pending tasks</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#1e293b] rounded-xl border border-slate-700/50 p-5">
            <h3 className="font-semibold mb-4">Tasks completed per week</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weeklyData || []}>
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #475569" }} />
                <Line type="monotone" dataKey="completed" stroke="#0052CC" strokeWidth={2} dot />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-[#1e293b] rounded-xl border border-slate-700/50 p-5">
            <h3 className="font-semibold mb-4">Team workload</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={workload || []} layout="vertical">
                <XAxis type="number" stroke="#64748b" fontSize={12} />
                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} width={80} />
                <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #475569" }} />
                <Bar dataKey="tasks" fill="#0052CC" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-[#1e293b] rounded-xl border border-slate-700/50 p-5 lg:col-span-2">
            <h3 className="font-semibold mb-4">Priority distribution</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={priorityData}>
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ background: "#1e293b", border: "1px solid #475569" }} />
                <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
}
