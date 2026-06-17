import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function OwnerDashboard() {
  const [stats, setStats] = useState({
    totalBills: 0,
    totalAmount: 0
  });
  const [loading, setLoading] = useState(true);

  // ================= FETCH DASHBOARD DATA =================
  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      
      if (!token) return;

      const res = await axios.get(
        "http://localhost:5000/api/bills/dashboard-stats",
        {
          headers: {
            Authorization: `Bearer ${token}` // Added protection middleware token parameter
          }
        }
      );

      if (res.data) {
        setStats(res.data);
      }
    } catch (error) {
      console.error("Owner Dashboard Stats Extraction Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Structural Left Navigation Menu */}
      <Sidebar />

      {/* ================= MAIN DATA CANVAS CONTAINER ================= */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* ================= STYLED HERO HEADER BACKDROP ================= */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 px-10 py-12 flex-shrink-0">
          {/* Ambient Background Spot Glows */}
          <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-300 px-5 py-2 rounded-full text-xs font-bold tracking-wider mb-5 backdrop-blur-md select-none">
                EXECUTIVE ANALYTICS PANEL
              </div>
              <h1 className="text-5xl font-black text-white tracking-tight">
                Owner Dashboard
              </h1>
              <p className="text-blue-100/80 text-lg mt-4 max-w-2xl leading-relaxed">
                Review automated enterprise metrics, distributor payment channels, and overarching revenue streams.
              </p>
            </div>

            {/* Profile Avatar Context Card */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-6 py-4 flex items-center gap-4 self-start xl:self-auto select-none">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-black text-lg shadow-md">
                O
              </div>
              <div>
                <h3 className="text-white font-bold text-base">Welcome, Owner 👋</h3>
                <p className="text-blue-200 text-xs font-medium">System Administrator</p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= WORKSPACE METRIC FEED CORES ================= */}
        <div className="p-10 flex-1 overflow-y-auto space-y-10">
          
          {loading ? (
            /* Loading State Backdrop Skeleton */
            <div className="bg-white border border-slate-200 rounded-[32px] p-16 text-center shadow-xl shadow-slate-100/40">
              <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin mx-auto mb-4"></div>
              <h3 className="text-xl font-bold text-slate-700 tracking-tight">Synchronizing Financial Ledgers...</h3>
            </div>
          ) : (
            /* Core KPI Grid Layout Workspace */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Total Bills Card */}
              <div className="relative overflow-hidden rounded-[28px] bg-white shadow-xl shadow-slate-100 border border-slate-200 p-8 hover:shadow-2xl transition-all duration-300">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-500 to-blue-700 opacity-5 rounded-full blur-2xl pointer-events-none"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-2xl shadow-md text-white select-none">
                    📄
                  </div>
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wide mt-8">
                    Total Bills Generated
                  </p>
                  <h1 className="text-5xl font-black text-blue-700 mt-3 tracking-tight">
                    {stats.totalBills || 0}
                  </h1>
                </div>
              </div>

              {/* Total Revenue Aggregation Card */}
              <div className="relative overflow-hidden rounded-[28px] bg-white shadow-xl shadow-slate-100 border border-slate-200 p-8 hover:shadow-2xl transition-all duration-300">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-emerald-500 to-emerald-700 opacity-5 rounded-full blur-2xl pointer-events-none"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-2xl shadow-md text-white select-none">
                    💰
                  </div>
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wide mt-8">
                    Total Revenue Accrued
                  </p>
                  <h1 className="text-5xl font-black text-emerald-600 mt-3 tracking-tight">
                    ₹ {Number(stats.totalAmount || 0).toLocaleString("en-IN")}
                  </h1>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default OwnerDashboard;