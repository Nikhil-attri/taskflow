export default function StatCard({ label, value, icon: Icon, color = "blue", trend }) {
  const colors = {
    blue: "from-blue-600/20 to-blue-900/10 border-blue-500/30 text-blue-400",
    green: "from-emerald-600/20 to-emerald-900/10 border-emerald-500/30 text-emerald-400",
    amber: "from-amber-600/20 to-amber-900/10 border-amber-500/30 text-amber-400",
    red: "from-red-600/20 to-red-900/10 border-red-500/30 text-red-400",
    purple: "from-purple-600/20 to-purple-900/10 border-purple-500/30 text-purple-400",
  };

  return (
    <div className={`rounded-xl border bg-gradient-to-br p-5 ${colors[color]}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-400 text-sm">{label}</p>
          <p className="text-3xl font-bold mt-1 text-white">{value}</p>
          {trend && <p className="text-xs mt-2 text-slate-400">{trend}</p>}
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-lg bg-slate-800/50 ${colors[color].split(" ").pop()}`}>
            <Icon size={22} />
          </div>
        )}
      </div>
    </div>
  );
}
