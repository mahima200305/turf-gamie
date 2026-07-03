import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth, useTheme } from '../App';
import { Sun, Moon, Menu, X, Calendar, User, Shield, LogOut, FileText } from 'lucide-react';

// TurfGamie Custom SVG Logo
export function TurfGamieLogo({ className = "h-10 w-10" }) {
  return (
    <div className="flex items-center gap-2 select-none group">
      <svg className={`${className} transition-transform duration-300 group-hover:scale-105`} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="5" width="90" height="90" rx="22" fill="url(#logo-grad)" />
        <rect x="15" y="15" width="70" height="70" rx="14" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="3" />
        <circle cx="50" cy="50" r="18" stroke="#ffffff" strokeWidth="4" strokeDasharray="6 4" />
        <path d="M40 35 L62 50 L40 65 Z" fill="#ffffff" />
        <defs>
          <linearGradient id="logo-grad" x1="5" y1="5" x2="95" y2="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-extrabold text-2xl tracking-tight font-sans transition-all duration-300">
        <span className="text-blue-600 dark:text-blue-400">Turf</span>
        <span className="text-emerald-500 dark:text-emerald-400">Gamie</span>
      </span>
    </div>
  );
}

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="sticky top-0 z-40 glass-nav transition-colors duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <TurfGamieLogo className="h-10 w-10" />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {user ? (
              <>
                {user.role !== 'admin' && (
                  <>
                    <Link
                      to="/turfs"
                      className={`text-sm font-semibold flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all duration-200 ${
                        isActive('/turfs')
                          ? 'text-emerald-600 dark:text-emerald-450 bg-emerald-500/10 dark:bg-emerald-500/15'
                          : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <Calendar size={16} /> Book Turf
                    </Link>
                    
                    <Link
                      to="/bookings"
                      className={`text-sm font-semibold flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all duration-200 ${
                        isActive('/bookings')
                          ? 'text-emerald-600 dark:text-emerald-450 bg-emerald-500/10 dark:bg-emerald-500/15'
                          : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <FileText size={16} /> My Bookings
                    </Link>
                  </>
                )}
                
                <Link
                  to="/profile"
                  className={`text-sm font-semibold flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all duration-200 ${
                    isActive('/profile')
                      ? 'text-emerald-600 dark:text-emerald-450 bg-emerald-500/10 dark:bg-emerald-500/15'
                      : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <User size={16} /> Profile
                </Link>

                {user.role === 'admin' && (
                  <Link
                    to="/admin/dashboard"
                    className={`text-sm font-semibold flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all duration-200 ${
                      isActive('/admin/dashboard')
                        ? 'text-blue-650 dark:text-blue-400 bg-blue-500/10 dark:bg-blue-500/15'
                        : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <Shield size={16} /> Admin Panel
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link
                  to="/"
                  className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 px-3 py-2 rounded-xl transition-all"
                >
                  Book Now
                </Link>
              </>
            )}

            {/* Separator */}
            <div className="h-5 w-[1px] bg-slate-200 dark:bg-slate-800"></div>

            {/* Dark Mode toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl text-slate-500 hover:text-emerald-655 dark:text-slate-400 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Profile display / Logout */}
            {user && (
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-450 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                  Hi, {user.name.split(' ')[0]}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 bg-rose-50 hover:bg-rose-105 text-rose-600 dark:bg-rose-500/10 dark:hover:bg-rose-500/20 dark:text-rose-450 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border border-rose-200/40 dark:border-rose-900/20 cursor-pointer"
                >
                  <LogOut size={14} /> Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger menu & theme toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl text-slate-500 hover:text-emerald-655 dark:text-slate-400 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-500 hover:text-emerald-655 dark:text-slate-400 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md transition-all px-4 pt-2 pb-4 space-y-1 shadow-inner">
          {user ? (
            <>
              {user.role !== 'admin' && (
                <>
                  <Link
                    to="/turfs"
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2.5 rounded-xl text-base font-semibold ${
                      isActive('/turfs')
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Book Turf
                  </Link>
                  <Link
                    to="/bookings"
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2.5 rounded-xl text-base font-semibold ${
                      isActive('/bookings')
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    My Bookings
                  </Link>
                </>
              )}
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-base font-semibold ${
                  isActive('/profile')
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Profile
              </Link>
              {user.role === 'admin' && (
                <Link
                  to="/admin/dashboard"
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2.5 rounded-xl text-base font-semibold ${
                    isActive('/admin/dashboard')
                      ? 'bg-blue-500/10 text-blue-650 dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Admin Panel
                </Link>
              )}
              
              <div className="border-t border-slate-200 dark:border-slate-800 my-2 pt-2">
                <span className="block px-3 pb-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                  Logged in as {user.name}
                </span>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-left block px-3 py-2.5 rounded-xl text-base font-bold text-rose-605 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-base font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Book Now
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
