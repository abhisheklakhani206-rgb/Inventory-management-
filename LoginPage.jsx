import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth(); // Import our global auth function

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // API call to the backend
      const response = await axios.post("http://localhost:5000/api/auth/login", formData);

      // Update global context (This saves to localStorage and sets the header)
      login(response.data.user, response.data.token);

      toast.success("Login Successful!");
      
      // Redirect to dashboard
      navigate("/admin-dashboard");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-slate-900 text-white">
      <form 
        onSubmit={handleSubmit} 
        className="w-full max-w-sm rounded-2xl bg-slate-800 p-8 shadow-2xl"
      >
        <h2 className="mb-6 text-2xl font-bold text-center text-blue-400">Lakhani ERP Login</h2>
        
        <div className="mb-4">
          <label className="block mb-2 text-sm">Email Address</label>
          <input
            type="email"
            name="email"
            className="w-full rounded-lg bg-slate-700 p-3 border border-slate-600 focus:border-blue-500 outline-none"
            placeholder="admin@lakhani.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 text-sm">Password</label>
          <input
            type="password"
            name="password"
            className="w-full rounded-lg bg-slate-700 p-3 border border-slate-600 focus:border-blue-500 outline-none"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 p-3 font-semibold hover:bg-blue-500 transition disabled:opacity-50"
        >
          {loading ? "Authenticating..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;