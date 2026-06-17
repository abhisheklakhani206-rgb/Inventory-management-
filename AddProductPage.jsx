import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";
import { Package, PlusCircle, DollarSign } from "lucide-react";

function AddProductPage() {
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!productName || !price) return toast.error("Please fill all fields");

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/api/products", 
        { productName, price }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Product added successfully!");
      setProductName("");
      setPrice("");
    } catch (error) {
  // Replace your existing toast with this to see the raw message
        const serverMessage = error.response?.data?.message || "Something went wrong";
        toast.error(serverMessage); 
        console.error("Backend Error:", error.response?.data);
      } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />
      <div className="flex-1 p-10">
        <div className="max-w-2xl mx-auto bg-white rounded-[32px] shadow-xl p-10">
          <h2 className="text-3xl font-black mb-8">Add New Product</h2>
          <form onSubmit={handleAddProduct} className="space-y-6">
            <div>
              <label className="block font-bold mb-2">Product Name *</label>
              <input 
                className="w-full bg-slate-50 border p-4 rounded-2xl"
                value={productName} 
                onChange={(e) => setProductName(e.target.value)} 
                required 
              />
            </div>
            <div>
              <label className="block font-bold mb-2">Price *</label>
              <input 
                type="number"
                className="w-full bg-slate-50 border p-4 rounded-2xl"
                value={price} 
                onChange={(e) => setPrice(e.target.value)} 
                required 
              />
            </div>
            <button disabled={loading} className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold">
              {loading ? "Saving..." : "Save Product"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddProductPage;