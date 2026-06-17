import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function AdminDashboard() {
  const navigate = useNavigate();
  // Initialize with all required fields to avoid 'undefined' errors
  const [stats, setStats] = useState({
    totalBills: 0,
    totalRevenue: 0,
    pendingPayments: 0,
    deliveredOrders: 0,
    monthlyRevenue: [0, 0, 0, 0, 0, 0, 0] // New: for chart data
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await axios.get("http://localhost:5000/api/bills/dashboard-stats", {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Assume backend returns: { totalBills, totalRevenue, pendingPayments, deliveredOrders, monthlyRevenue }
      if (res.data) {
        setStats(res.data);
      }
    } catch (error) {
      console.error("Dashboard Metadata Error:", error);
    }
  };

  const dashboardCards = [
    { title: "Total Bills", value: stats.totalBills || 0, color: "from-blue-500 to-blue-700", icon: "📄" },
    { title: "Total Revenue", value: `₹ ${Number(stats.totalRevenue || 0).toLocaleString("en-IN")}`, color: "from-emerald-500 to-emerald-700", icon: "💰" },
    { title: "Pending Payments", value: stats.pendingPayments || 0, color: "from-orange-500 to-orange-700", icon: "⏳" },
    { title: "Delivered Orders", value: stats.deliveredOrders || 0, color: "from-indigo-500 to-indigo-700", icon: "🚚" }
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <div className="flex-1 overflow-y-auto">
        {/* HERO HEADER */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 px-10 py-12 text-white">
          <h1 className="text-5xl font-black tracking-tight">Business Dashboard</h1>
          <p className="text-blue-100/80 text-lg mt-5">Monitor your distributor operations in real-time.</p>
        </div>

        <div className="p-10">
          {/* KPI CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-10">
            {dashboardCards.map((card, index) => (
              <div key={index} className="relative overflow-hidden rounded-[28px] bg-white shadow-xl border border-slate-200 p-8">
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${card.color} opacity-5 rounded-full blur-2xl`}></div>
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center text-3xl shadow-md text-white`}>
                  {card.icon}
                </div>
                <p className="text-slate-400 text-sm font-bold uppercase mt-8">{card.title}</p>
                <h1 className="text-4xl font-black text-slate-800 mt-3">{card.value}</h1>
              </div>
            ))}
          </div>

          {/* CHARTS & ACTIONS */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 bg-white rounded-[32px] border border-slate-200 p-8 shadow-xl">
              <h2 className="text-2xl font-bold mb-10">Revenue Analytics</h2>
              <div className="h-[320px] flex items-end gap-5">
                {stats.monthlyRevenue.map((val, index) => (
                  <div key={index} className="flex-1 rounded-t-xl bg-gradient-to-t from-blue-600 to-indigo-500 transition-all" 
                       style={{ height: `${val}%` }} />
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[32px] border border-slate-200 p-8 shadow-xl flex flex-col justify-between">
              <h2 className="text-2xl font-bold mb-8">Quick Actions</h2>
              <div className="space-y-4">
                <button onClick={() => navigate("/create-bill")} className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold">Create New Bill</button>
                <button onClick={() => navigate("/upload-bills")} className="w-full bg-slate-100 text-slate-700 py-4 rounded-2xl font-semibold">Upload Excel File</button>
                <button onClick={() => navigate("/compare")} className="w-full bg-slate-100 text-slate-700 py-4 rounded-2xl font-semibold">Generate Report</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;