import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";
import { 
  Search, 
  Download, 
  FileText, 
  IndianRupee, 
  Activity, 
  Loader2, 
  AlertCircle, 
  FileX 
} from "lucide-react";

function BillsPage() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // ================= FETCH BILLS =================
  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("token");

      if (!token) {
        const msg = "Session expired. Please log in again.";
        setError(msg);
        toast.error(msg);
        setLoading(false);
        return;
      }

      const res = await axios.get("http://127.0.0.1:5000/api/bills", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBills(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Fetch Bills Error:", error);
      const errMsg = error.response?.data?.message || "Failed to Fetch Bills";
      setError(errMsg);
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  // ================= STABLE FILTERED BILLS EXECUTION =================
  const filteredBills = bills.filter((bill) => {
    const searchTerm = search.toLowerCase();
    const billIdMatch = bill?.billId?.toString().toLowerCase().includes(searchTerm);
    const customerMatch = bill?.customerName?.toLowerCase().includes(searchTerm);
    return billIdMatch || customerMatch;
  });

  // Calculate Aggregates Safely
  const totalRevenue = bills.reduce((sum, bill) => sum + Number(bill.amount || 0), 0);

  // Robust Target Date Normalization Check
  const todayString = new Date().toISOString().split("T")[0]; // "YYYY-MM-DD"
  const alternativeToday = new Date().toLocaleDateString(); // "MM/DD/YYYY" or "DD/MM/YYYY"
  
  const todaysBillsCount = bills.filter((bill) => {
    if (!bill?.date) return false;
    // Cleans and extracts dates from timestamps if stored as full ISO models
    const parsedBillDate = bill.date.includes("T") ? bill.date.split("T")[0] : bill.date;
    return parsedBillDate === todayString || parsedBillDate === alternativeToday;
  }).length;

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Structural Desktop Navigation Module */}
      <Sidebar />

      {/* ================= MAIN CONTENT VIEW CANVAS ================= */}
      <div className="flex-1">
        
        {/* ================= TOP OPERATIONAL BAR HEADER ================= */}
        <div className="bg-white border-b border-slate-200 px-10 py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="select-none">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
              Bills Management
            </h1>
            <p className="text-slate-500 mt-1.5 font-medium">
              Manage and monitor all distributor bills.
            </p>
          </div>

          {/* Real-time Dynamic Input Action Element */}
          <div className="bg-slate-100 rounded-2xl px-5 py-4 flex items-center gap-3 w-full lg:w-[350px] border border-transparent focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 transition-all duration-200">
            <Search className="text-slate-400 w-5 h-5 select-none" />
            <input
              type="text"
              placeholder="Search bills by ID or Customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none w-full text-slate-700 placeholder:text-slate-400 font-medium text-base"
            />
          </div>
        </div>

        {/* ================= CORE DATA STATS SCORE GRID ================= */}
        <div className="p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 select-none">
            {/* Total Volume Metric Card */}
            <div className="bg-white border border-slate-200 rounded-[24px] p-7 shadow-xl shadow-slate-100/50 flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <FileText className="w-4 h-4" />
                  </div>
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wide">
                    Total Volume
                  </p>
                </div>
                <h1 className="text-5xl font-black text-slate-900 tracking-tight">
                  {bills.length}
                </h1>
              </div>
            </div>

            {/* Total Compiled Revenue Aggregation Card */}
            <div className="bg-white border border-slate-200 rounded-[24px] p-7 shadow-xl shadow-slate-100/50 flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                    <IndianRupee className="w-4 h-4" />
                  </div>
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wide">
                    Total Revenue
                  </p>
                </div>
                <h1 className="text-5xl font-black text-slate-900 tracking-tight">
                  ₹ {totalRevenue.toLocaleString("en-IN", { minimumFractionDigits: 0 })}
                </h1>
              </div>
            </div>

            {/* Timed Operational Entry Volume Card */}
            <div className="bg-white border border-slate-200 rounded-[24px] p-7 shadow-xl shadow-slate-100/50 flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <Activity className="w-4 h-4" />
                  </div>
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wide">
                    Today's Activity
                  </p>
                </div>
                <h1 className="text-5xl font-black text-slate-900 tracking-tight">
                  {todaysBillsCount}
                </h1>
              </div>
            </div>
          </div>

          {/* ================= ASYNCHRONOUS FEEDBACK LAYER CENTER ================= */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl mb-8 font-semibold flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-red-600" /> 
              {error}
            </div>
          )}

          {/* ================= COMPREHENSIVE DATA GRID INDEX WORKSPACE ================= */}
          <div className="bg-white border border-slate-200 rounded-[32px] shadow-xl shadow-slate-100/50 overflow-hidden">
            
            {/* Context Header Panel */}
            <div className="px-8 py-6 border-b border-slate-200 flex items-center justify-between select-none">
              <div>
                <h2 className="text-2xl font-black text-slate-800 tracking-tight">Bills List</h2>
                <p className="text-slate-500 mt-1 font-medium">All distributor billing records indexed inside the database cluster.</p>
              </div>
              <button className="bg-white border border-slate-200 hover:border-blue-600 hover:text-blue-600 focus-visible:ring-4 focus-visible:ring-blue-100 active:scale-[0.98] transition-all text-slate-700 px-5 py-3 rounded-xl font-bold shadow-sm text-sm flex items-center gap-2 outline-none">
                <Download className="w-4 h-4" />
                Export Layout
              </button>
            </div>

            {/* Tabular Responsive Frame Workspace */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead className="bg-slate-50/50 border-b border-slate-200 select-none">
                  <tr>
                    <th className="px-8 py-5 text-left text-slate-500 font-bold uppercase tracking-wider text-xs">Bill ID</th>
                    <th className="px-8 py-5 text-left text-slate-500 font-bold uppercase tracking-wider text-xs">Customer Name</th>
                    <th className="px-8 py-5 text-left text-slate-500 font-bold uppercase tracking-wider text-xs">Amount Valuation</th>
                    <th className="px-8 py-5 text-left text-slate-500 font-bold uppercase tracking-wider text-xs">Creation Date</th>
                    <th className="px-8 py-5 text-left text-slate-500 font-bold uppercase tracking-wider text-xs">Workflow Status</th>
                  </tr>
                </thead>
                
                <tbody>
                  {loading ? (
                    /* Loading State Skeleton Placeholder */
                    <tr>
                      <td colSpan="5" className="py-24 text-center text-slate-400 text-base font-medium">
                        <div className="flex items-center justify-center gap-3">
                          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
                          Parsing Enterprise Databases...
                        </div>
                      </td>
                    </tr>
                  ) : filteredBills.length > 0 ? (
                    filteredBills.map((bill, index) => (
                      <tr
                        key={bill._id || bill.billId || index}
                        className="border-b border-slate-100 hover:bg-slate-50/50 transition duration-150"
                      >
                        {/* Bill Identification Anchor */}
                        <td className="px-8 py-5 font-bold text-blue-700 text-base">
                          #{bill.billId}
                        </td>

                        {/* Customer Identification Target Name */}
                        <td className="px-8 py-5 text-slate-700 font-medium text-base">
                          {bill.customerName || "Anonymous Customer"}
                        </td>

                        {/* Parsed Pricing Matrix Value Column */}
                        <td className="px-8 py-5 font-black text-green-600 text-base">
                          ₹ {Number(bill.amount || 0).toLocaleString("en-IN")}
                        </td>

                        {/* Chronological Creation Time Marker */}
                        <td className="px-8 py-5 text-slate-500 font-medium text-base">
                          {bill.date || "-"}
                        </td>

                        {/* Pipeline Status Progress Pill Badge */}
                        <td className="px-8 py-5">
                          <span className="bg-emerald-50 border border-emerald-100 text-emerald-700 px-3.5 py-1.5 rounded-xl text-xs font-bold tracking-wide shadow-sm uppercase select-none">
                            Completed
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    /* Empty Database Index State Handling */
                    <tr>
                      <td colSpan="5" className="py-24 text-center">
                        <div className="flex flex-col items-center justify-center select-none">
                          <FileX className="w-16 h-16 text-slate-300 mb-4" />
                          <h2 className="text-2xl font-bold text-slate-700 tracking-tight">No Bills Found</h2>
                          <p className="text-slate-400 mt-1.5 font-medium max-w-sm leading-relaxed">
                            No billing records matched your active query workspace parameters.
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default BillsPage;