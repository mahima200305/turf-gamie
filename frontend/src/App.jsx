import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Pages
import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import TurfListings from './pages/TurfListings';
import TurfDetails from './pages/TurfDetails';
import UserBookings from './pages/UserBookings';
import UserProfile from './pages/UserProfile';
import AdminDashboard from './pages/AdminDashboard';
import Policies from './pages/Policies';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Services
import api from './services/api';

// Create Global Contexts
export const AuthContext = createContext(null);
export const ThemeContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function useTheme() {
  return useContext(ThemeContext);
}

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // Initialize Auth State & Theme
  useEffect(() => {
    // 1. Theme initialization
    const localTheme = localStorage.getItem('turfgamie_theme');
    if (localTheme === 'dark' || (!localTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }

    // 2. Auth initialization
    const fetchUser = async () => {
      const token = localStorage.getItem('turfgamie_token');
      if (token) {
        try {
          const res = await api.get('/auth/me');
          if (res.data && res.data.success) {
            setUser(res.data.user);
          } else {
            // Invalid token
            localStorage.removeItem('turfgamie_token');
          }
        } catch (err) {
          console.error('Failed to load profile', err);
          // If offline mock, check local user store
          const localUser = localStorage.getItem('turfgamie_user');
          if (localUser) {
            setUser(JSON.parse(localUser));
          } else {
            localStorage.removeItem('turfgamie_token');
          }
        }
      }
      setLoading(false);
    };

    fetchUser();
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('turfgamie_theme', 'light');
      setDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('turfgamie_theme', 'dark');
      setDarkMode(true);
    }
  };

  const loginUser = (userData, token) => {
    localStorage.setItem('turfgamie_token', token);
    localStorage.setItem('turfgamie_user', JSON.stringify(userData));
    setUser(userData);
  };

  const logoutUser = () => {
    localStorage.removeItem('turfgamie_token');
    localStorage.removeItem('turfgamie_user');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#090d16] transition-colors duration-300">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600"></div>
          <span className="mt-4 text-slate-600 dark:text-slate-400 font-medium">Loading TurfGamie...</span>
        </div>
      </div>
    );
  }

  // Route protectors
  const ProtectedRoute = ({ children }) => {
    if (!user) {
      return <Navigate to="/" replace />;
    }
    return children;
  };

  const AdminRoute = ({ children }) => {
    if (!user || user.role !== 'admin') {
      return <Navigate to="/admin" replace />;
    }
    return children;
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, logoutUser, setUser }}>
      <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
        <Router>
          <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
            {/* Toaster notifications */}
            <Toaster position="top-right" toastOptions={{ duration: 4000 }} />

            <Navbar />

            {/* Main Content */}
            <main className="flex-grow flex flex-col justify-start">
              <Routes>
                {/* Public / Landing Route (User Login if not logged in, otherwise redirect to turfs) */}
                <Route path="/" element={user ? <Navigate to="/turfs" replace /> : <Home />} />
                
                {/* Admin Auth Route */}
                <Route path="/admin" element={user && user.role === 'admin' ? <Navigate to="/admin/dashboard" replace /> : <AdminLogin />} />
                
                {/* Protected User Routes */}
                <Route path="/turfs" element={<ProtectedRoute><TurfListings /></ProtectedRoute>} />
                <Route path="/turfs/:id" element={<ProtectedRoute><TurfDetails /></ProtectedRoute>} />
                <Route path="/bookings" element={<ProtectedRoute><UserBookings /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
                
                {/* Admin Exclusive Route */}
                <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
                
                {/* Static Policy Routes (both public & protected) */}
                <Route path="/terms" element={<Policies page="terms" />} />
                <Route path="/privacy" element={<Policies page="privacy" />} />
                <Route path="/shipping-policy" element={<Policies page="shipping" />} />
                <Route path="/contact" element={<Policies page="contact" />} />
                <Route path="/cancellation-refunds" element={<Policies page="refunds" />} />
                <Route path="/about" element={<Policies page="about" />} />
                <Route path="/pricing-details" element={<Policies page="pricing" />} />
                
                {/* Catch-all */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            <Footer />
          </div>
        </Router>
      </ThemeContext.Provider>
    </AuthContext.Provider>
  );
}

export default App;
