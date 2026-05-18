"use client";

import { useEffect, useState } from "react";
import API from "../../../lib/api";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import StatusBadge from "../../../components/StatusBadge";

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();

  const [job, setJob] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {
    try {
      const res = await API.get(`/jobs/${params.id}`);
      setJob(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch job details. The job request may no longer exist.");
    }
  };

  const updateStatus = async (status) => {
    setUpdating(true);
    setError("");
    try {
      const res = await API.patch(`/jobs/${params.id}`, { status });
      setJob(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to update status. Please try again.");
    } finally {
      setUpdating(false);
    }
  };

  const deleteJob = async () => {
    if (!window.confirm("Are you sure you want to permanently delete this service request?")) {
      return;
    }
    
    setDeleting(true);
    setError("");
    try {
      await API.delete(`/jobs/${params.id}`);
      router.push("/");
    } catch (err) {
      console.error(err);
      setError("Failed to delete request. Please try again.");
      setDeleting(false);
    }
  };

  if (error && !job) {
    return (
      <div className="min-h-screen bg-slate-50/50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-rose-50 border border-rose-200 text-rose-700 p-6 rounded-2xl max-w-md shadow-xs">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-10 h-10 mx-auto mb-4 text-rose-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
            </svg>
            <h3 className="text-lg font-bold mb-2">Error Loading Job</h3>
            <p className="text-sm font-medium mb-4">{error}</p>
            <Link href="/" className="inline-flex items-center gap-1 text-sm font-bold text-indigo-600 hover:text-indigo-800">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50/50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-600 border-t-transparent shadow-xs"></div>
          <span className="mt-4 text-sm font-semibold text-slate-500">Loading details...</span>
        </div>
      </div>
    );
  }

  // Format creation date elegantly
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case "plumbing": return "bg-sky-50 text-sky-700 border-sky-100";
      case "electrical": return "bg-violet-50 text-violet-700 border-violet-100";
      case "painting": return "bg-rose-50 text-rose-700 border-rose-100";
      default: return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back Link */}
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors mb-6 group">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.2} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          Back to Dashboard
        </Link>

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium px-4 py-3 rounded-xl mb-6 flex items-start gap-2">
            <span>{error}</span>
          </div>
        )}

        {/* 2-Column Responsive Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Details Panel (Left Column) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md shadow-slate-100/50 p-6 sm:p-8 relative overflow-hidden">
              {/* Accent top gradient decoration */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
              
              {/* Header metadata row */}
              <div className="flex flex-wrap gap-2 items-center justify-between border-b border-slate-100 pb-6 mb-6 mt-2">
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-xl text-xs font-extrabold border uppercase tracking-wider ${getCategoryColor(job.category)}`}>
                    {job.category || "General"}
                  </span>
                  <StatusBadge status={job.status} />
                </div>
                <div className="text-xs text-slate-400 font-semibold">
                  Submitted: {formatDate(job.createdAt)}
                </div>
              </div>

              {/* Title & Description */}
              <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight mb-4 leading-snug">
                {job.title}
              </h1>

              <div className="prose max-w-none text-slate-600 leading-relaxed text-base whitespace-pre-line bg-slate-50/50 rounded-2xl border border-slate-100 p-6">
                {job.description}
              </div>
            </div>

            {/* Timeline or details info */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-6">
                Activity & Updates
              </h3>
              <div className="relative border-l-2 border-slate-100 ml-3 space-y-8">
                {/* Submitted milestone */}
                <div className="relative pl-6">
                  <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-slate-400 shadow-sm" />
                  <h4 className="text-sm font-bold text-slate-800">Service Request Created</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{formatDate(job.createdAt)}</p>
                </div>
                {/* In Progress/Closed milestone based on state */}
                {job.status !== "Open" && (
                  <div className="relative pl-6">
                    <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-indigo-500 shadow-sm animate-pulse" />
                    <h4 className="text-sm font-bold text-slate-800">
                      Status Marked as: <span className="text-indigo-600 font-extrabold">{job.status}</span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">Updated: {formatDate(job.updatedAt)}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Control Panel & Contact Info (Right Column) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Action Box */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md shadow-slate-100/50 p-6">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
                Update Status
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="statusSelect" className="sr-only">Change status</label>
                  <select
                    id="statusSelect"
                    className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3.5 px-4 text-sm text-slate-700 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100/50 transition-all outline-hidden font-semibold cursor-pointer"
                    value={job.status}
                    disabled={updating}
                    onChange={(e) => updateStatus(e.target.value)}
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>

                <div className="border-t border-slate-100 my-4" />

                {/* Delete button */}
                <button
                  onClick={deleteJob}
                  disabled={deleting}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-rose-600 hover:text-white border border-rose-200 hover:border-rose-600 bg-rose-50/30 hover:bg-rose-600 focus:ring-4 focus:ring-rose-100 disabled:opacity-50 transition-all duration-200 cursor-pointer"
                >
                  {deleting ? (
                    "Deleting Request..."
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                      </svg>
                      Delete Request
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Address & Details Box */}
            {job.location && (
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6">
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-3">
                  Service Location
                </h3>
                <div className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed font-semibold">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                  <span>{job.location}</span>
                </div>
              </div>
            )}

            {/* Contact Card Box */}
            {(job.contactName || job.contactEmail) && (
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6">
                <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
                  Requesting Client
                </h3>
                <div className="space-y-3.5">
                  {job.contactName && (
                    <div className="flex items-center gap-2.5 text-sm text-slate-600">
                      <div className="h-8 w-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4 text-indigo-600">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                        </svg>
                      </div>
                      <span className="font-semibold text-slate-800">{job.contactName}</span>
                    </div>
                  )}
                  {job.contactEmail && (
                    <div className="flex items-center gap-2.5 text-sm text-slate-600">
                      <div className="h-8 w-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4 text-indigo-600">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                        </svg>
                      </div>
                      <a href={`mailto:${job.contactEmail}`} className="font-semibold text-indigo-600 hover:underline break-all">
                        {job.contactEmail}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>

        </div>
      </main>
    </div>
  );
}
