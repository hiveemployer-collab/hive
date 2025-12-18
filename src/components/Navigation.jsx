import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, ChevronDown, User } from 'lucide-react';

export default function Navigation() {
  const [theme, setTheme] = useState('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [postDropdownOpen, setPostDropdownOpen] = useState(false);

  // Check if user is logged in
  const isLoggedIn = localStorage.getItem('token');
  const userData = isLoggedIn ? JSON.parse(localStorage.getItem('user') || '{}') : null;

  // Load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => window.location.href = '/'}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center transform rotate-12">
              <svg className="w-6 h-6 text-white -rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </div>
            <span className="text-2xl font-black text-gray-900 dark:text-white">HIVE</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              ) : (
                <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              )}
            </button>

            {/* Post Dropdown */}
            <div className="relative">
              <button
                onClick={() => setPostDropdownOpen(!postDropdownOpen)}
                onBlur={() => setTimeout(() => setPostDropdownOpen(false), 200)}
                className="px-6 py-2.5 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2"
              >
                Post
                <ChevronDown className="w-4 h-4" />
              </button>

              {postDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
                  <div className="p-2">
                    <button
                      onClick={() => window.location.href = '/post-job'}
                      className="w-full text-left px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 hover:text-yellow-600 rounded-xl transition-all font-medium"
                    >
                      Post a Job
                    </button>
                    <button
                      onClick={() => window.location.href = '/post-service'}
                      className="w-full text-left px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 hover:text-yellow-600 rounded-xl transition-all font-medium"
                    >
                      Post a Service
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Sign In / User Menu */}
            {isLoggedIn ? (
              <div className="relative group">
                <button className="px-6 py-2.5 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-900 dark:text-white rounded-xl font-semibold hover:bg-white dark:hover:bg-gray-800 hover:shadow-lg transition-all border border-gray-200/50 dark:border-gray-700/50 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {userData?.name?.split(' ')[0] || 'User'}
                  <ChevronDown className="w-4 h-4" />
                </button>
                
                <div className="absolute top-full right-0 mt-2 w-48 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="p-2">
                    <button
                      onClick={() => window.location.href = '/profile'}
                      className="w-full text-left px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all"
                    >
                      Profile Settings
                    </button>
                    <button
                      onClick={() => window.location.href = '/dashboard'}
                      className="w-full text-left px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all"
                    >
                      Dashboard
                    </button>
                    <hr className="border-gray-200 dark:border-gray-700 my-2" />
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all font-semibold"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button
                onClick={() => window.location.href = '/auth'}
                className="px-6 py-2.5 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-900 dark:text-white rounded-xl font-semibold hover:bg-white dark:hover:bg-gray-800 hover:shadow-lg transition-all border border-gray-200/50 dark:border-gray-700/50"
              >
                Sign In / Login
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-gray-200 dark:border-gray-800">
            {/* Theme Toggle - Mobile */}
            <button
              onClick={toggleTheme}
              className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all font-semibold"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-5 h-5" />
                  Dark Mode
                </>
              ) : (
                <>
                  <Sun className="w-5 h-5" />
                  Light Mode
                </>
              )}
            </button>

            {/* Post Job */}
            <button
              onClick={() => window.location.href = '/post-job'}
              className="w-full text-left px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all font-semibold"
            >
              Post a Job
            </button>

            {/* Post Service */}
            <button
              onClick={() => window.location.href = '/post-service'}
              className="w-full text-left px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all font-semibold"
            >
              Post a Service
            </button>

            {/* Sign In / Logout */}
            {isLoggedIn ? (
              <>
                <div className="px-4 py-2">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Signed in as</div>
                  <div className="font-semibold text-gray-900 dark:text-white">{userData?.name}</div>
                </div>
                <button
                  onClick={() => window.location.href = '/profile'}
                  className="w-full text-left px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all font-semibold flex items-center gap-2"
                >
                  <User className="w-5 h-5" />
                  Profile Settings
                </button>
                <button
                  onClick={() => window.location.href = '/dashboard'}
                  className="w-full text-left px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all font-semibold"
                >
                  Dashboard
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-xl transition-all font-semibold"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => window.location.href = '/auth'}
                className="w-full text-left px-4 py-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-900 dark:text-white hover:bg-white dark:hover:bg-gray-800 rounded-xl transition-all font-semibold border border-gray-200/50 dark:border-gray-700/50"
              >
                Sign In / Login
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
