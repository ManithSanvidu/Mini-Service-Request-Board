export default function StatusBadge({ status }) {
  const getStatusStyles = () => {
    switch (status) {
      case "Open":
        return "bg-emerald-50 text-emerald-700 ring-emerald-600/20 shadow-emerald-500/5";
      case "In Progress":
        return "bg-amber-50 text-amber-700 ring-amber-600/20 shadow-amber-500/5";
      case "Closed":
        return "bg-slate-100 text-slate-700 ring-slate-600/10 shadow-slate-500/5";
      default:
        return "bg-slate-50 text-slate-600 ring-slate-500/10";
    }
  };

  const getDotStyles = () => {
    switch (status) {
      case "Open":
        return "bg-emerald-500 animate-pulse";
      case "In Progress":
        return "bg-amber-500 animate-pulse";
      case "Closed":
        return "bg-slate-400";
      default:
        return "bg-slate-400";
    }
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ring-1 ring-inset shadow-xs transition-colors duration-300 ${getStatusStyles()}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${getDotStyles()}`} />
      {status}
    </span>
  );
}
