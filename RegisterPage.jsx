import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { 
  ShieldCheck, 
  User, 
  Mail, 
  Lock, 
  ArrowRight 
} from "lucide-react";

function RegisterPage() {
  const navigate = useNavigate();

  // ================= STATES =================
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ================= REGISTER =================
  const handleRegister = async (e) => {
    e.preventDefault(); // Prevents layout refresh during execution

    // Basic Validation Check
    if (!name || !email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // ================= API CALL =================
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
        role: "admin", // Hardcoded to admin since the selector is removed
      });

      toast.success("Registration Successful!");
      
      // Navigate to login after a brief pause for the user to view the toast
      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (error) {
      console.error("Registration Error:", error);
      
      const errMsg = error.response?.data?.message || "Registration Failed";
      setError(errMsg);
      toast.error(errMsg);
      
      // Only release the loading state button block if the submission fails
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-950">
      
      {/* ================= LEFT SECTION ================= */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-16">
        {/* Decorative Glow */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-3xl"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between h-full text-white">
          {/* Logo */}
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-2xl shadow-blue-500/30">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-white">Lakhani ERP</h1>
              <p className="text-slate-300 mt-1">Distributor Management System</p>
            </div>
          </div>

          {/* Hero Text */}
          <div className="max-w-xl">
            <h1 className="text-7xl font-black text-white leading-tight">
              Build Better
              <span className="block text-blue-400">Business Ops</span>
            </h1>
            <p className="text-slate-300 text-2xl mt-8 leading-relaxed">
              Create your account to manage billing, products, deliveries and distributor analytics with a modern ERP platform.
            </p>
          </div>

          {/* Real-time Stats Display */}
          <div className="grid grid-cols-3 gap-5">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
              <p className="text-slate-400 text-sm">Businesses</p>
              <h2 className="text-4xl font-black text-white mt-3">240+</h2>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
              <p className="text-slate-400 text-sm">Transactions</p>
              <h2 className="text-4xl font-black text-white mt-3">18K+</h2>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
              <p className="text-slate-400 text-sm">Reports</p>
              <h2 className="text-4xl font-black text-white mt-3">99%</h2>
            </div>
          </div>
        </div>
      </div>

      {/* ================= RIGHT SECTION ================= */}
      <div className="flex-1 flex items-center justify-center bg-slate-50 px-6 py-10">
        <div className="w-full max-w-xl">
          {/* Form Card */}
          <div className="bg-white border border-slate-200 rounded-[36px] shadow-2xl p-10">
            {/* Header */}
            <div>
              <h1 className="text-5xl font-black text-slate-900">Create Account</h1>
              <p className="text-slate-500 text-lg mt-3">Register a new account to access the ERP dashboard</p>
            </div>

            {/* Error Alert Box */}
            {error && (
              <div className="mt-8 bg-red-50 border border-red-200 text-red-600 px-5 py-4 rounded-2xl font-medium">
                {error}
              </div>
            )}

            {/* Registration Form */}
            <form onSubmit={handleRegister} className="mt-10 space-y-6">
              {/* Full Name Field */}
              <div>
                <label className="text-sm font-bold text-slate-600 uppercase tracking-wide">
                  Full Name
                </label>
                <div className="relative mt-3">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-5 py-5 text-lg outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition"
                    required
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className="text-sm font-bold text-slate-600 uppercase tracking-wide">
                  Email Address
                </label>
                <div className="relative mt-3">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-5 py-5 text-lg outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="text-sm font-bold text-slate-600 uppercase tracking-wide">
                  Password
                </label>
                <div className="relative mt-3">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="password"
                    placeholder="Create password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-5 py-5 text-lg outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition"
                    required
                  />
                </div>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all duration-300 text-white py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-blue-500/20 flex items-center justify-center gap-3 disabled:opacity-50 mt-8"
              >
                {loading ? "Creating Account..." : "Create Account"}
                {!loading && <ArrowRight className="w-5 h-5" />}
              </button>
            </form>
          </div>

          {/* Footer Navigation Link */}
          <div className="text-center mt-10">
            <p className="text-slate-500 text-lg">
              Already have an account?
              <Link
                to="/login"
                className="text-blue-600 font-bold ml-2 hover:text-blue-700 transition"
              >
                Login now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;