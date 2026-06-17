import { useEffect, useState, useRef } from "react";
import axios from "axios";
import toast from "react-hot-toast"; // Ensure you have this imported for alerts
import * as XLSX from "xlsx"; // New Excel System

// Shared ERP Workspace Layout Components
import Sidebar from "../components/Sidebar";
import DashboardCards from "../components/DashboardCards";
import ChartsSection from "../components/ChartsSection";
import SearchFilter from "../components/SearchFilter";
import BillsTable from "../components/BillsTable";
import { UploadCloud, DownloadCloud } from "lucide-react"; // Added Icons

function ComparePage() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // Reference for the hidden file input
  const fileInputRef = useRef(null);

  // ================= LOAD DATA CONTROL TIMELINE =================
  useEffect(() => {
    fetchComparison();
  }, []);

  const fetchComparison = async () => {
    try {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Your operational session has expired. Please log in again.");
        setLoading(false);
        return;
      }

      const res = await axios.get("http://localhost:5000/api/deliveries/compare", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setData(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Comparison Data Extraction Error:", error);
      setError(
        error.response?.data?.message || "Failed to load warehouse comparison reports."
      );
    } finally {
      setLoading(false);
    }
  };

  // ================= EXCEL DATA IMPORT (UPLOAD) =================
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const arrayBuffer = event.target.result;
        const workbook = XLSX.read(arrayBuffer, { type: "array" });
        
        // Grab the first sheet
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        
        // Convert sheet to JSON
        const importedJsonData = XLSX.utils.sheet_to_json(worksheet);
        
        console.log("Parsed Excel Data:", importedJsonData);
        toast.success(`Successfully parsed ${importedJsonData.length} rows from Excel!`);

        // TODO: Send `importedJsonData` to your backend via axios.post() to save it to MongoDB
        // For now, we will just visually add it to the table
        setData((prev) => [...prev, ...importedJsonData]);

      } catch (err) {
        console.error("Excel Parsing Error:", err);
        toast.error("Failed to read the Excel file. Make sure it's a valid .xlsx format.");
      }
      // Reset the input so the same file can be uploaded again if needed
      e.target.value = null;
    };
    reader.readAsArrayBuffer(file);
  };

  // ================= EXCEL DATA EXPORT (DOWNLOAD) =================
  const exportToExcel = () => {
    try {
      // 1. Format the data for the sheet
      const excelData = filteredData.map((item) => ({
        "Bill ID": item?.billId || "N/A",
        "Customer Entity": item?.customerName || "Counter Sales",
        "Total Valuation (Rs)": Number(item?.amount || 0),
        "Creation Date": item?.date || "-",
        "Delivery Line": item?.deliveryStatus || "Pending",
        "Settlement": item?.paymentStatus || "Unpaid",
        "Outstanding Debt (Rs)": Number(item?.pendingAmount || 0)
      }));

      // 2. Create worksheet and workbook
      const worksheet = XLSX.utils.json_to_sheet(excelData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Reconciliation Report");

      // 3. Trigger download
      XLSX.writeFile(workbook, `Lakhani_ERP_Report_${new Date().toISOString().split("T")[0]}.xlsx`);
      toast.success("Excel report downloaded successfully.");
    } catch (err) {
      console.error("Excel Export Error:", err);
      toast.error("Failed to generate Excel file.");
    }
  };

  // ================= SEARCH + ADVANCED CONDITIONAL FILTERS =================
  const filteredData = data.filter((item) => {
    if (!item) return false;
    
    const normalizedQuery = search.toLowerCase();
    const matchesSearch =
      item.billId?.toString().toLowerCase().includes(normalizedQuery) ||
      item.customerName?.toLowerCase().includes(normalizedQuery);

    const matchesFilter =
      filter === "All" ||
      item.deliveryStatus === filter ||
      item.paymentStatus === filter;

    return matchesSearch && matchesFilter;
  });

  // ================= AGGREGATION METRIC BUILDERS =================
  const totalBills = data.length;
  const deliveredBills = data.filter((item) => item?.deliveryStatus === "Delivered").length;
  const paidBills = data.filter((item) => item?.paymentStatus === "Paid").length;
  const pendingPayments = data.filter((item) => item?.paymentStatus === "Pending").length;
  
  const totalPendingAmount = data.reduce((sum, item) => sum + Number(item?.pendingAmount || 0), 0);
  const totalCollectedAmount = data.reduce((sum, item) => sum + Number(item?.amountReceived || 0), 0);

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Persistent Left Sidebar Workspace Container */}
      <Sidebar />

      {/* ================= MAIN APPLICATION DISPLAY PANEL ================= */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* ================= TOP BRANDING ACTION CONTROL HEADER ================= */}
        <div className="bg-white border-b border-slate-200 px-10 py-6 flex-shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                Compare Reports
              </h1>
              <p className="text-slate-500 mt-1.5 font-medium">
                Analyze bills, logistics fulfillment pipelines, and cash settlement ledgers from a single workspace view.
              </p>
            </div>

            <div className="flex items-center gap-4 flex-shrink-0">
              {/* Hidden File Input for Excel Upload */}
              <input 
                type="file" 
                accept=".xlsx, .xls, .csv" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleFileUpload}
              />
              
              {/* Import Button */}
              <button
                onClick={() => fileInputRef.current.click()}
                className="bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] transition-all text-slate-700 px-6 py-3.5 rounded-2xl font-bold text-sm shadow-sm flex items-center gap-2 outline-none focus-visible:ring-4 focus-visible:ring-slate-100"
              >
                <UploadCloud className="w-5 h-5 text-slate-500" />
                Upload Excel
              </button>

              {/* Export Button */}
              <button
                onClick={exportToExcel}
                disabled={loading || data.length === 0}
                className="bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-all text-white px-6 py-3.5 rounded-2xl font-bold text-sm shadow-xl shadow-blue-500/10 disabled:opacity-40 disabled:pointer-events-none select-none flex items-center gap-2 outline-none focus-visible:ring-4 focus-visible:ring-blue-100"
              >
                <DownloadCloud className="w-5 h-5" />
                Export Data
              </button>
            </div>
          </div>
        </div>

        {/* ================= DATA INTERFACE SCROLL LAYER BODY ================= */}
        <div className="flex-1 overflow-y-auto p-10">
          
          {/* ================= 1. ASYNCHRONOUS INITIAL LOADING RUNTIME MASK ================= */}
          {loading && (
            <div className="bg-white border border-slate-200 rounded-[32px] p-16 text-center shadow-xl shadow-slate-100/50 max-w-6xl mx-auto">
              <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin mx-auto mb-6"></div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">Compiling Enterprise Datasets...</h2>
              <p className="text-slate-400 mt-2 font-medium max-w-md mx-auto leading-relaxed">
                Please wait while your distributor reconciliation parameters load from the server network.
              </p>
            </div>
          )}

          {/* ================= 2. TRACE ERROR ALERTS EXCEPTION WINDOW ================= */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-5 rounded-2xl shadow-md max-w-6xl mx-auto font-bold flex items-center gap-3">
              <span className="text-xl select-none">⚠️</span> {error}
            </div>
          )}

          {/* ================= 3. PRIMARY GRIDS LOGICAL OUTPUT CANVAS ================= */}
          {!loading && !error && (
            <div className="max-w-7xl mx-auto space-y-10 animate-fade-in">
              
              {/* Analytic Aggregate Summary Cards */}
              <DashboardCards
                totalBills={totalBills}
                deliveredBills={deliveredBills}
                paidBills={paidBills}
                pendingPayments={pendingPayments}
                totalPendingAmount={totalPendingAmount}
                totalCollectedAmount={totalCollectedAmount}
              />

              {/* Graphical Trend Performance Visualizer Charts Sections */}
              <ChartsSection
                paidBills={paidBills}
                pendingPayments={pendingPayments}
                deliveredBills={deliveredBills}
                totalBills={totalBills}
              />

              {/* Filtering Controls Interceptors Panel */}
              <SearchFilter
                search={search}
                setSearch={setSearch}
                filter={filter}
                setFilter={setFilter}
              />

              {/* Core Compiled Structural Data Logs Table Output */}
              <BillsTable data={filteredData} />

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default ComparePage;