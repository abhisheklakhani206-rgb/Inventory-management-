import React from "react";
import { Search, SlidersHorizontal, ChevronDown, Sparkles } from "lucide-react";

function SearchFilter({
  search = "",
  setSearch = () => {},
  filter = "All",
  setFilter = () => {}
}) {
  return (
    <div className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl mb-10">
      
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-100/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-52 h-52 bg-indigo-100/40 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 p-7 lg:p-8">
        
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
              <Sparkles className="w-4 h-4 animate-spin-slow" />
              Smart ERP Search
            </div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Search & Filters</h2>
            <p className="text-slate-500 text-lg mt-3 leading-relaxed max-w-2xl">
              Instantly search bills, customers, payments and delivery records using advanced ERP filters.
            </p>
          </div>

          <div className="flex items-center gap-4 select-none">
            <div className="bg-emerald-50 border border-emerald-100 px-5 py-4 rounded-2xl min-w-[140px]">
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-600">Status</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <h3 className="font-bold text-slate-800 text-sm">Live Search</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-5">
          {/* Search Input */}
          <div className="relative group">
            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors duration-200 z-10 pointer-events-none">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Search by Bill ID, Customer Name or Product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-5 py-5 text-slate-800 text-lg font-medium outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200"
            />
          </div>

          {/* Filter Select */}
          <div className="relative group">
            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors duration-200 z-10 pointer-events-none">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="appearance-none w-full bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-14 py-5 text-slate-800 text-lg font-medium outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 cursor-pointer"
            >
              <option value="All">All Status</option>
              <option value="Delivered">Delivered</option>
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
            </select>
            <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none z-10">
              <ChevronDown className="w-5 h-5 group-hover:text-slate-600 transition-colors duration-200" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchFilter;