import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiBell, FiLogOut, FiPlus } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ title, subtitle, onCreate }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/projects?search=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <header className="h-16 border-b border-slate-700/50 bg-[#0f172a]/80 backdrop-blur flex items-center justify-between px-6 shrink-0">
      <div>
        <div className="text-lg font-semibold">{title}</div>
        {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <form onSubmit={handleSearch} className="relative hidden md:block">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 w-64 bg-slate-800 border border-slate-700 rounded-lg text-sm focus:outline-none focus:border-blue-500"
          />
        </form>

        {onCreate && (
          <button
            onClick={onCreate}
            className="flex items-center gap-2 px-4 py-2 bg-[#0052CC] hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors"
          >
            <FiPlus size={16} />
            Create
          </button>
        )}

        <button className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 relative">
          <FiBell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="p-2 rounded-lg hover:bg-slate-800 text-slate-400"
          title="Logout"
        >
          <FiLogOut size={18} />
        </button>

        <div className="w-8 h-8 rounded-full bg-[#0052CC] flex items-center justify-center text-xs font-bold ml-1">
          {user?.name?.charAt(0)?.toUpperCase()}
        </div>
      </div>
    </header>
  );
}
