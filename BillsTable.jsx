import React from "react";

function BillsTable({ data = [] }) {
  // Helper to safely format currency
  const formatCurrency = (val) => {
    const num = Number(val) || 0;
    return `₹ ${num.toLocaleString("en-IN")}`;
  };

  return (
    <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
      
      {/* Top Header */}
      <div className="flex justify-between items-center px-8 py-5 bg-gradient-to-r from-blue-700 to-blue-500">
        <div>
          <h2 className="text-2xl font-bold text-white">Bills & Payment Records</h2>
          <p className="text-blue-100 mt-1">Manage all distributor billing records</p>
        </div>
        <div className="bg-white/20 px-5 py-2 rounded-2xl text-white font-semibold">
          Total Records: {data.length}
        </div>
      </div>

      {/* Table Workspace */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1200px]">
          <thead className="bg-gray-100 sticky top-0 z-10">
            <tr>
              {["Bill ID", "Customer", "Amount", "Date", "Delivery", "Payment", "Type", "Received", "Pending"].map((head) => (
                <th key={head} className="p-5 text-left text-gray-700 font-bold uppercase text-xs tracking-wider">
                  {head}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((item, index) => {
                const pending = Number(item.pendingAmount || 0);
                
                return (
                  <tr
                    key={item.billId || index}
                    className={`transition duration-300 hover:bg-blue-50/50 ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="p-5 font-bold text-blue-700">#{item.billId}</td>
                    
                    <td className="p-5">
                      <p className="font-semibold text-gray-800">{item.customerName}</p>
                      <p className="text-sm text-gray-400">Distributor Customer</p>
                    </td>

                    <td className="p-5">
                      <span className="bg-green-100 text-green-700 px-4 py-2 rounded-xl font-bold">
                        {formatCurrency(item.amount)}
                      </span>
                    </td>

                    <td className="p-5 text-gray-600">{item.date || "-"}</td>

                    <td className="p-5">
                      <span className={`px-4 py-2 rounded-full text-white text-sm font-bold ${
                        item.deliveryStatus === "Delivered" ? "bg-green-600" : "bg-red-500"
                      }`}>
                        {item.deliveryStatus}
                      </span>
                    </td>

                    <td className="p-5">
                      <span className={`px-4 py-2 rounded-full text-white text-sm font-bold ${
                        item.isInvalidPayment ? "bg-red-900" : 
                        item.paymentStatus === "Paid" ? "bg-blue-600" : "bg-yellow-500"
                      }`}>
                        {item.isInvalidPayment ? "Invalid" : item.paymentStatus}
                      </span>
                    </td>

                    <td className="p-5">
                      <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-lg text-sm font-semibold">
                        {item.paymentType || "Cash"}
                      </span>
                    </td>

                    <td className="p-5 font-bold text-blue-700 text-lg">
                      {formatCurrency(item.amountReceived)}
                    </td>

                    <td className="p-5">
                      <div className={`font-bold text-lg ${pending > 0 ? "text-red-600" : "text-green-600"}`}>
                        {formatCurrency(pending)}
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="9" className="p-16 text-center text-gray-500">
                  <div className="text-7xl mb-4">📄</div>
                  <h2 className="text-2xl font-bold text-gray-700">No Records Found</h2>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BillsTable;