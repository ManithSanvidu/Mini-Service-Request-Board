import Link from "next/link";
import StatusBadge from "./StatusBadge";

export default function JobCard({ job }) {
  // Format creation date elegantly
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Helper for category indicator styling or icons
  const getCategoryStyles = (category) => {
    switch (category?.toLowerCase()) {
      case "plumbing":
        return "bg-sky-50 text-sky-700 border-sky-100";
      case "electrical":
        return "bg-violet-50 text-violet-700 border-violet-100";
      case "painting":
        return "bg-rose-50 text-rose-700 border-rose-100";
      default:
        return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  return (
    <Link href={`/jobs/${job._id}`} className="group block">
      <div className="relative overflow-hidden bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-lg hover:border-slate-300/80 transition-all duration-300 p-6 flex flex-col justify-between h-full hover:-translate-y-1">
        {/* Subtle top hover gradient line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div>
          {/* Card Header: Category & Status */}
          <div className="flex justify-between items-center gap-2 mb-4">
            <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold border ${getCategoryStyles(job.category)}`}>
              {job.category || "General"}
            </span>
            <StatusBadge status={job.status} />
          </div>

          {/* Job Title */}
          <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors duration-200 mb-2 line-clamp-1">
            {job.title}
          </h3>

          {/* Job Description */}
          <p className="text-sm text-slate-500 line-clamp-3 mb-6 leading-relaxed">
            {job.description}
          </p>
        </div>

        {/* Card Footer: Metadata & Contacts */}
        <div className="border-t border-slate-100 pt-4 mt-auto">
          <div className="flex flex-wrap gap-y-2 items-center justify-between text-xs text-slate-400">
            {/* Location */}
            {job.location && (
              <span className="flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5 text-slate-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
                {job.location}
              </span>
            )}
            
            {/* Date */}
            <span>{formatDate(job.createdAt)}</span>
          </div>

          {/* Contact brief if provided */}
          {job.contactName && (
            <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              <span>Contact: {job.contactName}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
