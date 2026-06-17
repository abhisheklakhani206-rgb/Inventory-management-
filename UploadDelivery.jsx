import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";
import { 
  Truck, 
  FileSpreadsheet, 
  Package, 
  Zap, 
  ShieldCheck, 
  UploadCloud 
} from "lucide-react";

function UploadDelivery() {
  // ================= STATES =================
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // ================= HANDLE FILE =================
  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    
    // Guard against edge cases where file picking window is closed empty
    if (!selectedFile) return;
    
    setFile(selectedFile);
  };

  // ================= UPLOAD FUNCTION =================
  const handleUpload = async (e) => {
    if (e) e.preventDefault();

    // Client Validation Guard
    if (!file) {
      toast.error("Please select an Excel file to upload");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Your validation session has expired. Please log in again.");
        setLoading(false);
        return;
      }

      // ================= API REQUEST =================
      const res = await axios.post(
        "http://localhost:5000/api/deliveries/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Explicit header specification for binary payloads
            Authorization: `Bearer ${token}`
          }
        }
      );

      // Map dynamic success indicators
      toast.success(
        `${res.data.message || "Data parsed successfully!"}\nUploaded: ${res.data.uploadedCount ?? 0} | Skipped: ${res.data.skippedCount ?? 0}`,
        { duration: 5000 }
      );
      
      // Reset input element states to welcome subsequent workbook transfers
      setFile(null);

    } catch (error) {
      console.error("Workbook Data Delivery Upload Error:", error);
      toast.error(
        error.response?.data?.message || "Upload and processing failed. Please check file formatting columns."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Structural Desktop Side Menu Context Anchor */}
      <Sidebar />

      {/* ================= MAIN CONTENT VIEW FRAME ================= */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* ================= HERO CONTROLS PANEL HEADER ================= */}
        <div className="bg-white border-b border-slate-200 px-10 py-6 select-none flex-shrink-0">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            Upload Delivery Data
          </h1>
          <p className="text-slate-500 mt-1.5 font-medium">
            Import delivery records and logistics shipment updates securely using Excel spread templates.
          </p>
        </div>

        {/* ================= MAIN SCROLLABLE INTERFACE WORKSPACE ================= */}
        <div className="flex-1 overflow-y-auto p-10">
          <div className="max-w-4xl mx-auto space-y-8">
            
            {/* Primary Core File Interceptor Processing Card */}
            <div className="bg-white border border-slate-200 rounded-[24px] shadow-xl shadow-slate-100/50 overflow-hidden">
              <div className="px-10 py-8 border-b border-slate-200 bg-slate-50/40 select-none">
                <h2 className="text-xl font-bold text-slate-800 tracking-tight">Delivery Upload Center</h2>
                <p className="text-slate-400 text-sm font-medium mt-0.5">Upload valid workbook rows containing tracking markers to synchronize database clusters.</p>
              </div>

              <div className="p-10">

                {/* Dropzone Graphic Input Workspace Label */}
                <div className="border-2 border-dashed border-slate-200 hover:border-blue-400 focus-within:border-blue-500 rounded-[24px] p-12 bg-slate-50/60 text-center transition-all duration-200 group relative">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 border border-blue-100 shadow-sm select-none">
                    <Truck className="w-10 h-10" />
                  </div>
                  
                  <h3 className="text-2xl font-black text-slate-800 tracking-tight">Upload Logistics Manifest Workbook</h3>
                  <p className="text-slate-400 text-sm font-medium mt-2 max-w-xl mx-auto leading-relaxed">
                    Select a spreadsheet containing target columns. Supported layout formats include standardized <span className="font-bold text-slate-600">.xlsx</span> and legacy <span className="font-bold text-slate-600">.xls</span> binaries.
                  </p>

                  {/* Active Selected File Indicator Asset Tag */}
                  {file && (
                    <div className="mt-8 bg-blue-50 border border-blue-100 text-blue-700 px-5 py-3 rounded-xl inline-flex items-center gap-3 animate-fade-in shadow-sm select-none">
                      <FileSpreadsheet className="w-5 h-5" />
                      <span className="font-bold text-sm tracking-wide break-all">{file.name}</span>
                    </div>
                  )}

                  {/* Hidden Input Click Target Frame */}
                  <div className="mt-8">
                    <label className="inline-flex items-center justify-center bg-white border border-slate-200 hover:bg-slate-50 hover:border-blue-300 hover:text-blue-600 active:scale-[0.99] transition-all text-slate-700 px-6 py-3.5 rounded-xl font-bold text-sm cursor-pointer shadow-md shadow-slate-100/80 focus-within:ring-4 focus-within:ring-blue-100">
                      Choose Excel File
                      <input
                        type="file"
                        accept=".xlsx, .xls"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* Card Submission Actions Layer */}
                <div className="mt-10 flex justify-end">
                  <button
                    type="button"
                    onClick={handleUpload}
                    disabled={loading || !file}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 active:scale-[0.98] transition-all text-white px-10 py-4 rounded-2xl font-bold text-base shadow-xl shadow-blue-500/10 disabled:opacity-40 disabled:pointer-events-none select-none text-center flex items-center gap-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
                  >
                    <UploadCloud className="w-5 h-5" />
                    {loading ? "Uploading Delivery Data..." : "Upload Delivery Matrix"}
                  </button>
                </div>

              </div>
            </div>

            {/* ================= INFO GRID SHORTCUT UTILITY BANNER ================= */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 select-none pointer-events-none">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xl shadow-slate-100/50">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center mb-5">
                  <Package className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 tracking-tight">Fulfillment Sync</h3>
                <p className="text-slate-400 text-sm font-medium mt-2 leading-relaxed">Map dispatch statuses across long-haul pipeline nodes instantly.</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xl shadow-slate-100/50">
                <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 border border-green-100 flex items-center justify-center mb-5">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 tracking-tight">Bulk Thread Pipeline</h3>
                <p className="text-slate-400 text-sm font-medium mt-2 leading-relaxed">Process matrix blocks exceeding 5,000+ entries inside seconds.</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xl shadow-slate-100/50">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 border border-orange-100 flex items-center justify-center mb-5">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 tracking-tight">On-Chain Collision Guard</h3>
                <p className="text-slate-400 text-sm font-medium mt-2 leading-relaxed">Pre-existing tracking identifiers auto-fallback to safe skippings.</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadDelivery;