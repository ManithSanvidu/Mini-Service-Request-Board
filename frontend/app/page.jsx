"use client";

import { useEffect, useState } from "react";
import API from "../lib/api";
import Link from "next/link";
import Navbar from "../components/Navbar";
import JobCard from "../components/JobCard";

export default function HomePage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce search input to avoid hitting backend on every keystroke
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  useEffect(() => {
    fetchJobs();
  }, [category, status, debouncedSearch]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      let url = "/jobs?";
      const params = [];
      
      if (category) params.push(`category=${encodeURIComponent(category)}`);
      if (status) params.push(`status=${encodeURIComponent(status)}`);
      if (debouncedSearch) params.push(`search=${encodeURIComponent(debouncedSearch)}`);
      
      url += params.join("&");
      
      const res = await API.get(url);
      setJobs(res.data);
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  // Quick categories
  const categories = ["Plumbing", "Electrical", "Painting", "General"];
  const statuses = ["Open", "In Progress", "Closed"];

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-indigo-950">
        {/* Decorative subtle ambient lights */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-4 animate-fade-in">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            Reliable Service Management
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent mb-4 leading-tight">
            Service Request Board
          </h1>
          <p className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg font-medium leading-relaxed">
            Create, track, and dispatch service jobs seamlessly. Organize your local maintenance tasks in real-time.
          </p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Search, Filter, and Controls Bar */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            
            {/* Live Search */}
            <div className="md:col-span-6 relative">
              <label className="sr-only">Search requests</label>
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5 text-slate-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21-21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.604 10.604Z" />
                </svg>
              </div>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, description or details..."
                className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100/50 transition-all duration-200 outline-hidden font-medium"
              />
            </div>

            {/* Category Select */}
            <div className="md:col-span-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3.5 px-4 text-sm text-slate-700 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100/50 transition-all duration-200 outline-hidden font-semibold cursor-pointer"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Status Select */}
            <div className="md:col-span-3">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3.5 px-4 text-sm text-slate-700 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100/50 transition-all duration-200 outline-hidden font-semibold cursor-pointer"
              >
                <option value="">All Statuses</option>
                {statuses.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Quick Filter Pill Buttons */}
          <div className="flex flex-wrap gap-2 items-center mt-4 pt-4 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Quick Filter:</span>
            <button
              onClick={() => setCategory("")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                category === ""
                  ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                  category === cat
                    ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Content Grid */}
        {loading ? (
          /* SKELETON LOADING LOADER GRID */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse bg-white border border-slate-200 rounded-2xl p-6 h-60 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div className="h-5 bg-slate-200 rounded-lg w-20" />
                    <div className="h-5 bg-slate-200 rounded-full w-16" />
                  </div>
                  <div className="h-6 bg-slate-200 rounded-md w-3/4 mb-3" />
                  <div className="space-y-2">
                    <div className="h-4 bg-slate-200 rounded-md w-full" />
                    <div className="h-4 bg-slate-200 rounded-md w-5/6" />
                  </div>
                </div>
                <div className="h-4 bg-slate-200 rounded-md w-1/2 pt-4 border-t border-slate-100" />
              </div>
            ))}
          </div>
        ) : jobs.length > 0 ? (
          /* ACTUAL JOBS CARDS GRID */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="text-center bg-white border border-slate-200/80 rounded-2xl p-12 max-w-lg mx-auto shadow-xs">
            <div className="w-16 h-16 bg-slate-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xs">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-.621-.504-1.125-1.125-1.125H9.75M8.25 21h8.25c.621 0 1.125-.504 1.125-1.125V7.5a3 3 0 0 0-3-3h-1.5m-3 0H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25h1.5m3 0V5.25" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">No Service Requests Found</h3>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">
              We couldn't find any job requests matching your filters or search. Try adjusting them or create a brand new service request.
            </p>
            <Link
              href="/jobs/new"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-500 transition-all duration-200"
            >
              Create First Request
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
