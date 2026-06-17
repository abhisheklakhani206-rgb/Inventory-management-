import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // Use AuthContext for reactivity
import {
  LayoutDashboard, Receipt, Package, BarChart3, 
  PlusCircle, FilePlus2, Upload, Truck, LogOut, ShieldCheck
} from "lucide-react";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth(); // Access user state and logout function

  const handleLogout = () => {
    logout(); // This clears context and localStorage
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  // Safe fallback for role if user object is not yet loaded
  const role = user?.role || "admin";

  const menuItems = [
    { title: "Dashboard", path: role === "owner" ? "/owner-dashboard" : "/admin-dashboard", icon: LayoutDashboard },
    { title: "Bills", path: "/bills", icon: Receipt },
    { title: "Products", path: "/products", icon: Package },
    { title: "Compare Reports", path: "/compare", icon: BarChart3 }
  ];

  const adminMenu = [
    { title: "Add Product", path: "/add-product", icon: PlusCircle },
    { title: "Create Bill", path: "/create-bill", icon: FilePlus2 },
    { title: "Upload Bills", path: "/upload-bills", icon: Upload },
    { title: "Upload Delivery", path: "/upload-delivery", icon: Truck }
  ];

  return (
    <div className="w-[310px] h-screen sticky top-0 bg-slate-950 border-r border-slate-800 flex flex-col relative overflow-hidden select-none">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-20 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header Brand */}
      <div className="relative z-10 px-8 py-8 border-b border-slate-800">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-2xl shadow-blue-500/30">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight">Lakhani ERP</h1>
            <p className="text-slate-400 text-sm mt-1">Enterprise Dashboard</p>
          </div>
        </div>
      </div>

      {/* User Identity */}
      <div className="relative z-10 px-6 py-6 border-b border-slate-800">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-5 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-lg">
              {user?.name?.charAt(0) || "A"}
            </div>
            <div>
              <h3 className="text-white font-bold text-lg capitalize">{user?.name || "User"}</h3>
              <p className="text-slate-400 text-sm font-medium">{role}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="relative z-10 flex-1 overflow-y-auto px-5 py-6 space-y-9 custom-scrollbar">
        <div>
          <p className="text-slate-500 uppercase text-xs font-bold tracking-[3px] px-4 mb-5">Main Navigation</p>
          <ul className="space-y-2.5">
            {menuItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <li className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${isActive(item.path) ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" : "hover:bg-white/5 text-slate-400"}`}>
                  <item.icon className="w-5 h-5" />
                  <span className="font-semibold">{item.title}</span>
                </li>
              </Link>
            ))}
          </ul>
        </div>

        {role === "admin" && (
          <div>
            <p className="text-slate-500 uppercase text-xs font-bold tracking-[3px] px-4 mb-5">Admin Controls</p>
            <ul className="space-y-2.5">
              {adminMenu.map((item) => (
                <Link key={item.path} to={item.path}>
                  <li className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${isActive(item.path) ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20" : "hover:bg-white/5 text-slate-400"}`}>
                    <item.icon className="w-5 h-5" />
                    <span className="font-semibold">{item.title}</span>
                  </li>
                </Link>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Logout */}
      <div className="relative z-10 px-6 py-6 border-t border-slate-800 bg-slate-950/40 backdrop-blur-md">
        <button onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all">
          <LogOut className="w-5 h-5" /> Logout From ERP
        </button>
      </div>
    </div>
  );
}

export default Sidebar;