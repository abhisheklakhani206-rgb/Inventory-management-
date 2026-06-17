import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer
} from "recharts";

function ChartsSection({
  paidBills = 0,
  pendingPayments = 0,
  deliveredBills = 0,
  totalBills = 0
}) {

  // ================= ANALYTICS PAYLOAD GENERATION =================
  const paymentData = [
    { name: "Paid", value: Number(paidBills) },
    { name: "Pending", value: Number(pendingPayments) }
  ];

  const deliveryData = [
    { name: "Delivered", count: Number(deliveredBills) },
    { name: "Pending", count: Math.max(0, Number(totalBills) - Number(deliveredBills)) }
  ];

  const COLORS = ["#2563EB", "#F59E0B"]; // Blue, Amber

  // Check if there is actually data to display
  const hasPaymentData = paidBills > 0 || pendingPayments > 0;
  const hasDeliveryData = totalBills > 0;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-10">

      {/* ================= PAYMENT CHART ================= */}
      <div className="relative overflow-hidden bg-white/80 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-2xl p-8 hover:scale-[1.01] transition duration-300">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-200/40 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex justify-between items-center mb-8 relative z-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Payment Analytics</h2>
            <p className="text-gray-500 mt-1">Overview of paid and pending bills</p>
          </div>
          <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-2xl font-bold shadow-sm select-none">
            {paidBills + pendingPayments} Bills
          </div>
        </div>

        <div className="h-[350px] relative z-10 flex items-center justify-center">
          {hasPaymentData ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={120}
                  paddingAngle={5}
                  label
                >
                  {paymentData.map((entry, index) => (
                    <Cell key={`cell-payment-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-400">No payment data available</p>
          )}
        </div>
      </div>

      {/* ================= DELIVERY CHART ================= */}
      <div className="relative overflow-hidden bg-white/80 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-2xl p-8 hover:scale-[1.01] transition duration-300">
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-100/50 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex justify-between items-center mb-8 relative z-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Delivery Performance</h2>
            <p className="text-gray-500 mt-1">Delivered vs pending deliveries</p>
          </div>
          <div className="bg-green-100 text-green-700 px-4 py-2 rounded-2xl font-bold shadow-sm select-none">
            {deliveredBills} Delivered
          </div>
        </div>

        <div className="h-[350px] relative z-10">
          {hasDeliveryData ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deliveryData} barSize={70}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 14, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B' }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#F1F5F9', opacity: 0.5 }} />
                <Legend verticalAlign="bottom" height={36} />
                <Bar dataKey="count" radius={[15, 15, 0, 0]}>
                  {deliveryData.map((entry, index) => (
                    <Cell key={`cell-delivery-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">No delivery data available</div>
          )}
        </div>
      </div>

    </div>
  );
}

export default ChartsSection;