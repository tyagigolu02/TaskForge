import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Navbar({ onLogout, userName = 'John Doe' }) {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Branding */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 3a2 2 0 00-2 2v6h16V5a2 2 0 00-2-2H5z"></path>
                <path fillRule="evenodd" d="M3 11v6a2 2 0 002 2h10a2 2 0 002-2v-6H3z" clipRule="evenodd"></path>
              </svg>
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">TaskForge</h1>
              <p className="text-xs text-slate-400">Enterprise Edition</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Quick Stats */}
            <div className="text-right pr-6 border-r border-slate-700">
              <p className="text-xs text-slate-400">Welcome back</p>
              <p className="text-sm font-semibold text-white">{userName}</p>
            </div>

            {/* User Menu Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-2 text-slate-300 hover:text-white transition-colors">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {userName.charAt(0)}
                </div>
                <svg className="w-4 h-4 group-hover:rotate-180 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
                </svg>
              </button>

              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-48 bg-slate-700 rounded-lg shadow-xl border border-slate-600 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity">
                <div className="px-4 py-3 border-b border-slate-600">
                  <p className="text-sm text-slate-300">{userName}</p>
                  <p className="text-xs text-slate-400">Premium Member</p>
                </div>
                <a href="#" className="block px-4 py-2 text-slate-300 hover:bg-slate-600 hover:text-white transition-colors">
                  Profile
                </a>
                <a href="#" className="block px-4 py-2 text-slate-300 hover:bg-slate-600 hover:text-white transition-colors">
                  Settings
                </a>
                <a href="#" className="block px-4 py-2 text-slate-300 hover:bg-slate-600 hover:text-white transition-colors">
                  Help & Support
                </a>
                <div className="border-t border-slate-600 px-4 py-2">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left text-sm text-red-500 hover:text-red-400 transition-colors font-medium"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-400 hover:text-white focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-700 py-4 space-y-2">
            <a href="#" className="block px-4 py-2 text-slate-300 hover:bg-slate-700 rounded-lg transition-colors">
              Profile
            </a>
            <a href="#" className="block px-4 py-2 text-slate-300 hover:bg-slate-700 rounded-lg transition-colors">
              Settings
            </a>
            <a href="#" className="block px-4 py-2 text-slate-300 hover:bg-slate-700 rounded-lg transition-colors">
              Help & Support
            </a>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-red-500 hover:bg-slate-700 rounded-lg transition-colors font-medium"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
