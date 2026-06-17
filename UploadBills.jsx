import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { Upload, FileSpreadsheet, AlertCircle } from "lucide-react";

const UploadBills = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return toast.error("Please select a file first.");

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/api/bills/upload", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success("Sync complete! Bills processed.");
      navigate("/bills");
    } catch (error) {
      toast.error(error.response?.data?.message || "Upload failed. Check file format.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />
      
      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 px-10 py-8">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Data Integration</h1>
          <p className="text-slate-500 mt-2 font-medium">Upload and synchronize your master billing sheets.</p>
        </div>

        <div className="p-10">
          <div className="max-w-2xl mx-auto bg-white rounded-[32px] shadow-xl border border-slate-200 p-10">
            
            <div className="mb-8 p-6 bg-blue-50 rounded-2xl border border-blue-100">
              <h3 className="flex items-center gap-2 font-bold text-blue-900 mb-2">
                <FileSpreadsheet className="w-5 h-5" /> Required Format
              </h3>
              <p className="text-sm text-blue-700/80">
                Ensure your Excel file contains headers: <code className="bg-white px-2 py-0.5 rounded">billId</code>, <code className="bg-white px-2 py-0.5 rounded">customerName</code>, <code className="bg-white px-2 py-0.5 rounded">amount</code>.
              </p>
            </div>

            <div className="border-2 border-dashed border-slate-300 rounded-3xl p-10 text-center hover:border-blue-400 transition-colors">
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <input type="file" onChange={handleFileChange} className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer" />
            </div>

            <button
              onClick={handleUpload}
              disabled={loading}
              className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-blue-600/20 disabled:opacity-50 transition-all"
            >
              {loading ? "Syncing to Database..." : "Upload and Sync"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadBills;