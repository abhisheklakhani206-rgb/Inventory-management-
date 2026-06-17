import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";
import { User, Package, Hash, PlusCircle, Trash2, ShoppingCart, CheckCircle, FileText } from "lucide-react";

function CreateBillPage() {
  const navigate = useNavigate();

  // ================= STATES =================
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [billItems, setBillItems] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);
  const [customerName, setCustomerName] = useState("");
  
  // Simulated Bill ID for display purposes
  const currentBillId = "INV-2026-001"; 

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const res = await axios.get("http://localhost:5000/api/products", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      toast.error("Failed to load product catalog.");
    }
  };

  const addItemToBill = (e) => {
    if (e) e.preventDefault();
    if (!selectedProduct) return toast.error("Please select a product.");
    const product = products.find((p) => p._id === selectedProduct);
    
    const newItem = {
      productId: product._id,
      productName: product.productName,
      price: Number(product.price),
      quantity: Number(quantity),
      total: Number(product.price) * Number(quantity)
    };

    const updatedItems = [...billItems, newItem];
    setBillItems(updatedItems);
    setGrandTotal(updatedItems.reduce((sum, item) => sum + item.total, 0));
    toast.success("Added to bill");
  };

  const removeItem = (index) => {
    const updatedItems = billItems.filter((_, i) => i !== index);
    setBillItems(updatedItems);
    setGrandTotal(updatedItems.reduce((sum, item) => sum + item.total, 0));
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1">
        
        {/* HEADER WITH BILL TRACKING */}
        <div className="bg-white border-b border-slate-200 px-10 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Create Bill</h1>
            <p className="text-slate-500 mt-1.5 font-medium">Generating Invoice: <span className="text-blue-600 font-bold">{currentBillId}</span></p>
          </div>
          <div className="bg-blue-50 text-blue-700 px-6 py-3 rounded-2xl font-bold border border-blue-100">
            {currentBillId}
          </div>
        </div>

        <div className="p-10 space-y-8">
          {/* CUSTOMER INFO - Single Field */}
          <div className="bg-white border border-slate-200 rounded-[24px] shadow-xl p-8">
            <h2 className="text-xl font-bold mb-6">Customer Information</h2>
            <label className="block text-sm font-bold text-slate-600 uppercase mb-2">Customer Name</label>
            <div className="relative">
              <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Enter customer name (Default: Counter Sales)"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-5 py-4 text-base outline-none focus:ring-4 focus:ring-blue-100 transition-all"
              />
            </div>
          </div>

          {/* ADD PRODUCTS */}
          <div className="bg-white border border-slate-200 rounded-[24px] shadow-xl p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div>
              <label className="block text-sm font-bold text-slate-600 uppercase mb-2">Product</label>
              <select value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-4 focus:ring-blue-100">
                <option value="">Choose Item...</option>
                {products.map(p => <option key={p._id} value={p._id}>{p.productName} (₹{p.price})</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-600 uppercase mb-2">Quantity</label>
              <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-4 focus:ring-blue-100" />
            </div>
            <button onClick={addItemToBill} className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2">
              <PlusCircle className="w-5 h-5" /> Add Item
            </button>
          </div>

          {/* SUMMARY TABLE */}
          <div className="bg-white border border-slate-200 rounded-[24px] shadow-xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-8 py-4 text-left font-bold">Product Name</th>
                  <th className="px-8 py-4 text-left font-bold">Price</th>
                  <th className="px-8 py-4 text-left font-bold">Qty</th>
                  <th className="px-8 py-4 text-left font-bold">Total</th>
                  <th className="px-8 py-4 text-left font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {billItems.map((item, index) => (
                  <tr key={index} className="border-t">
                    <td className="px-8 py-4">{item.productName}</td>
                    <td className="px-8 py-4">₹{item.price.toLocaleString()}</td>
                    <td className="px-8 py-4">{item.quantity}</td>
                    <td className="px-8 py-4 font-bold text-green-600">₹{item.total.toLocaleString()}</td>
                    <td className="px-8 py-4">
                      <button onClick={() => removeItem(index)} className="text-red-500"><Trash2 /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateBillPage;