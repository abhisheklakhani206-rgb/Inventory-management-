import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast"; // Ensure toast is imported for notifications
import Sidebar from "../components/Sidebar";
import { 
  Search, 
  Download, 
  Package, 
  IndianRupee, 
  Filter, 
  Loader2, 
  AlertCircle, 
  PackageSearch 
} from "lucide-react";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // ================= FETCH PRODUCTS =================
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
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

      // API Request to Inventory Endpoints
      const res = await axios.get("http://localhost:5000/api/products", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Products Extraction Error:", error);
      const errMsg = error.response?.data?.message || "Failed to retrieve product data catalog lines.";
      setError(errMsg);
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  // ================= SAFE FILTER FILTER PARAMETERS =================
  const filteredProducts = products.filter((product) => {
    if (!product) return false;
    const query = search.toLowerCase();
    
    return (
      product.productName?.toLowerCase().includes(query) ||
      product.customerName?.toLowerCase().includes(query) ||
      product.billId?.toString().toLowerCase().includes(query)
    );
  });

  // ================= AGGREGATE CALCULATIONS =================
  const totalValue = products.reduce((sum, item) => sum + Number(item.price || 0), 0);

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Structural Left Navigation Module */}
      <Sidebar />

      {/* ================= MAIN CONTENT SECTION ================= */}
      <div className="flex-1">
        
        {/* ================= BAR HEADER ================= */}
        <div className="bg-white border-b border-slate-200 px-10 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="select-none">
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                Products Management
              </h1>
              <p className="text-slate-500 mt-1.5 font-medium">
                Manage and monitor all distributor products and associated lines.
              </p>
            </div>

            {/* Real-time Filter Input Box */}
            <div className="bg-slate-100 rounded-2xl px-5 py-4 flex items-center gap-3 w-full sm:w-[350px] border border-transparent focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100 transition-all duration-200">
              <Search className="text-slate-400 w-5 h-5 select-none" />
              <input
                type="text"
                placeholder="Search catalog products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent outline-none w-full text-slate-700 placeholder:text-slate-400 font-medium text-base"
              />
            </div>
          </div>
        </div>

        {/* ================= MAIN VIEW BODY ================= */}
        <div className="p-10">
          
          {/* ================= SCORE SUMMARY CARDS GRID ================= */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 select-none">
            {/* Total Products Volume Card */}
            <div className="bg-white border border-slate-200 rounded-[24px] p-7 shadow-xl shadow-slate-100/50 flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <Package className="w-4 h-4" />
                  </div>
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wide">
                    Total Products
                  </p>
                </div>
                <h1 className="text-5xl font-black text-slate-900 tracking-tight">
                  {loading ? "..." : products.length}
                </h1>
              </div>
            </div>

            {/* Total Asset Pricing Evaluation Card */}
            <div className="bg-white border border-slate-200 rounded-[24px] p-7 shadow-xl shadow-slate-100/50 flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                    <IndianRupee className="w-4 h-4" />
                  </div>
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wide">
                    Gross Value
                  </p>
                </div>
                <h1 className="text-5xl font-black text-slate-900 tracking-tight">
                  ₹ {loading ? "..." : totalValue.toLocaleString("en-IN", { minimumFractionDigits: 0 })}
                </h1>
              </div>
            </div>

            {/* Total Active Matching Logs Card */}
            <div className="bg-white border border-slate-200 rounded-[24px] p-7 shadow-xl shadow-slate-100/50 flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <Filter className="w-4 h-4" />
                  </div>
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wide">
                    Active Results
                  </p>
                </div>
                <h1 className="text-5xl font-black text-slate-900 tracking-tight">
                  {loading ? "..." : filteredProducts.length}
                </h1>
              </div>
            </div>
          </div>

          {/* ================= ASYNCHRONOUS EXCEPTION CENTER ================= */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl mb-8 font-semibold flex items-center gap-3 shadow-sm animate-fade-in">
              <AlertCircle className="w-6 h-6 text-red-600 select-none" /> 
              {error}
            </div>
          )}

          {/* ================= CORE RAW DATA LOG TABLE CARD ================= */}
          <div className="bg-white border border-slate-200 rounded-[32px] shadow-xl shadow-slate-100/50 overflow-hidden">
            {/* Table Branding Meta Strip */}
            <div className="px-8 py-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 select-none">
              <div>
                <h2 className="text-2xl font-black text-slate-800 tracking-tight">Products List</h2>
                <p className="text-slate-500 mt-1 font-medium">All verified business inventory logs currently tracked on-chain.</p>
              </div>
              <button className="bg-white border border-slate-200 hover:border-blue-600 hover:text-blue-600 focus-visible:ring-4 focus-visible:ring-blue-100 active:scale-[0.98] transition-all text-slate-700 px-5 py-3 rounded-xl font-bold shadow-sm text-sm flex items-center gap-2 outline-none">
                <Download className="w-4 h-4" />
                Export Products Log
              </button>
            </div>

            {/* Tabular Execution View Box */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead className="bg-slate-50/50 border-b border-slate-200 select-none">
                  <tr>
                    <th className="px-8 py-5 text-left text-slate-500 font-bold uppercase tracking-wider text-xs">Bill Link ID</th>
                    <th className="px-8 py-5 text-left text-slate-500 font-bold uppercase tracking-wider text-xs">Customer Target Name</th>
                    <th className="px-8 py-5 text-left text-slate-500 font-bold uppercase tracking-wider text-xs">Product Identity Name</th>
                    <th className="px-8 py-5 text-left text-slate-500 font-bold uppercase tracking-wider text-xs">Unit Cost Price</th>
                    <th className="px-8 py-5 text-left text-slate-500 font-bold uppercase tracking-wider text-xs">Operational Status</th>
                  </tr>
                </thead>
                
                <tbody>
                  {loading ? (
                    /* Content Loading Skeleton Indicator Row */
                    <tr>
                      <td colSpan="5" className="py-24 text-center text-slate-400 font-medium text-base">
                        <div className="flex items-center justify-center gap-3">
                          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
                          Parsing System Product Registers...
                        </div>
                      </td>
                    </tr>
                  ) : filteredProducts.length > 0 ? (
                    filteredProducts.map((product, index) => (
                      <tr 
                        key={product._id || index} 
                        className="border-b border-slate-100 hover:bg-slate-50/50 transition duration-150 font-medium"
                      >
                        {/* Bill Code Link */}
                        <td className="px-8 py-5 font-bold text-blue-700 text-base">
                          #{product.billId || "UNASSIGNED"}
                        </td>
                        
                        {/* Target Client Assignment */}
                        <td className="px-8 py-5 text-slate-600 text-base">
                          {product.customerName || "Counter Sales"}
                        </td>
                        
                        {/* Core Item String Label */}
                        <td className="px-8 py-5 text-slate-800 font-bold text-base">
                          {product.productName || "Unnamed Inventory Resource"}
                        </td>
                        
                        {/* Cost Metric Row */}
                        <td className="px-8 py-5 font-black text-green-600 text-base">
                          ₹ {Number(product.price || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                        </td>
                        
                        {/* Active Pill Badge Badge */}
                        <td className="px-8 py-5">
                          <span className="bg-emerald-50 border border-emerald-100 text-emerald-700 px-3.5 py-1.5 rounded-xl text-xs font-bold tracking-wide shadow-sm uppercase select-none">
                            Active
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    /* Empty Index Fallback Structural Card Row Handling */
                    <tr>
                      <td colSpan="5" className="py-24 text-center">
                        <div className="flex flex-col items-center justify-center select-none animate-fade-in">
                          <PackageSearch className="w-16 h-16 text-slate-300 mb-4" />
                          <h2 className="text-2xl font-bold text-slate-700 tracking-tight">No Products Found</h2>
                          <p className="text-slate-400 mt-1.5 font-medium max-w-sm leading-relaxed">
                            No matching stock models or entries found inside your queried filter arrays.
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

export default ProductsPage;