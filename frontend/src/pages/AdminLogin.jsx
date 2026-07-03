import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../App';
import { TurfGamieLogo } from '../components/Navbar';
import { Shield, Mail, Lock, ArrowRight, ArrowLeft } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function AdminLogin() {
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error('Please enter both email and password');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      
      if (res.data && res.data.success) {
        if (res.data.role !== 'admin') {
          toast.error('Access Denied: You do not have administrator privileges.');
          setLoading(false);
          return;
        }

        loginUser(res.data, res.data.token);
        toast.success('Welcome to Admin Control Center!');
        navigate('/admin/dashboard');
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Admin login failed. Check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-12 relative bg-slate-50 dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main portal card */}
      <div className="w-full max-w-md glass-card rounded-3xl p-8 relative z-10 transition-colors duration-300">
        
        {/* Shield Icon at top of card */}
        <div className="flex justify-center mb-6">
          <div className="p-3.5 bg-blue-50 dark:bg-slate-800 rounded-full text-blue-600 dark:text-blue-400 border border-blue-100/50 dark:border-slate-700">
            <Shield className="h-6 w-6" />
          </div>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">Admin Login</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-2">
            TurfGamie turf management — staff email and security password
          </p>
        </div>

        <form onSubmit={handleAdminLogin} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
              Email
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Mail size={15} />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@turfgamie.com"
                className="block w-full pl-10 pr-3 py-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Lock size={15} />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your administrator password"
                className="block w-full pl-10 pr-3 py-2.5 bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-semibold"
              />
            </div>
          </div>

          {/* Login Button with brand gradient */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg active:scale-[0.98] transition-premium text-xs mt-6 cursor-pointer uppercase tracking-wider border-0"
          >
            {loading ? 'Signing In...' : (
              <>
                Sign In <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Back Link */}
        <div className="mt-6 border-t border-slate-150 dark:border-slate-800 pt-4 text-center">
          <Link
            to="/"
            className="text-xs text-slate-500 hover:text-emerald-600 dark:text-emerald-450 font-bold transition-all flex items-center justify-center gap-1.5"
          >
            <ArrowLeft size={12} /> Not an admin? Back to booking
          </Link>
        </div>

      </div>
    </div>
  );
}
