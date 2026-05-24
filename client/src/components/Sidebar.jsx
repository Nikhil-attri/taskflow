import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiFolder,
  FiCheckSquare,
  FiBarChart2,
  FiUsers,
  FiSettings,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/dashboard", icon: FiGrid, label: "Dashboard" },
  { to: "/projects", icon: FiFolder, label: "Projects" },
  { to: "/tasks", icon: FiCheckSquare, label: "My Tasks" },
  { to: "/analytics", icon: FiBarChart2, label: "Analytics" },
  { to: "/team", icon: FiUsers, label: "Team" },
  { to: "/settings", icon: FiSettings, label: "Settings" },
];

export default function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="w-60 min-h-screen bg-[#161a2e] border-r border-slate-700/50 flex flex-col shrink-0">
      <div className="p-5 border-b border-slate-700/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-[#0052CC] flex items-center justify-center font-bold text-sm">
            TF
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">TaskFlow</h1>
            <p className="text-xs text-slate-400">Jira-style workspace</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#0052CC]/20 text-blue-400 border border-[#0052CC]/30"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#0052CC] flex items-center justify-center text-xs font-bold">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-slate-400 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
