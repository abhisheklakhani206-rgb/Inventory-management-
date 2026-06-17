import React from "react";
import { FileText, Truck, CreditCard, AlertTriangle, Clock3, Wallet } from "lucide-react";

function DashboardCards({
  totalBills = 0,
  deliveredBills = 0,
  paidBills = 0,
  pendingPayments = 0,
  totalPendingAmount = 0,
  totalCollectedAmount = 0
}) {

  // Configuration for each card
  const cards = [
    { title: "Total Bills", rawValue: totalBills, isCurrency: false, icon: FileText, color: "text-blue-600", iconBg: "bg-blue-600", lightBg: "bg-blue-50/60", border: "border-blue-100", shadow: "shadow-blue-50" },
    { title: "Delivered Bills", rawValue: deliveredBills, isCurrency: false, icon: Truck, color: "text-emerald-600", iconBg: "bg-emerald-600", lightBg: "bg-emerald-50/60", border: "border-emerald-100", shadow: "shadow-emerald-50" },
    { title: "Paid Bills", rawValue: paidBills, isCurrency: false, icon: CreditCard, color: "text-indigo-600", iconBg: "bg-indigo-600", lightBg: "bg-indigo-50/60", border: "border-indigo-100", shadow: "shadow-indigo-50" },
    { title: "Pending Payments", rawValue: pendingPayments, isCurrency: false, icon: AlertTriangle, color: "text-red-600", iconBg: "bg-red-600", lightBg: "bg-red-50/60", border: "border-red-100", shadow: "shadow-red-50" },
    { title: "Pending Collection", rawValue: totalPendingAmount, isCurrency: true, icon: Clock3, color: "text-orange-600", iconBg: "bg-orange-600", lightBg: "bg-orange-50/60", border: "border-orange-100", shadow: "shadow-orange-50" },
    { title: "Collected Amount", rawValue: totalCollectedAmount, isCurrency: true, icon: Wallet, color: "text-teal-600", iconBg: "bg-teal-600", lightBg: "bg-teal-50/60", border: "border-teal-100", shadow: "shadow-teal-50" }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7 mb-10">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const displayValue = card.isCurrency 
          ? `₹ ${Number(card.rawValue || 0).toLocaleString("en-IN")}`
          : Number(card.rawValue || 0).toLocaleString("en-IN");

        return (
          <div
            key={`dashboard-card-${index}`}
            className={`group relative overflow-hidden bg-white border ${card.border} rounded-3xl p-7 shadow-xl ${card.shadow} hover:shadow-2xl hover:-translate-y-1 transition-all duration-300`}
          >
            {/* Background Glow Ring */}
            <div className={`absolute -right-16 -top-16 w-40 h-40 ${card.lightBg} rounded-full blur-3xl opacity-60 pointer-events-none`}></div>

            <div className="relative z-10">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-500 text-sm font-bold uppercase tracking-wide">{card.title}</p>
                  <h1 className={`text-3xl lg:text-4xl font-black mt-5 tracking-tight ${card.color}`}>
                    {displayValue}
                  </h1>
                </div>

                <div className={`${card.iconBg} text-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8" />
                </div>
              </div>

              <div className="my-6 border-t border-slate-100"></div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-xs text-slate-400 font-medium select-none">Live Sync</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DashboardCards;