import React, { useState, useEffect } from 'react';
import { 
  Search, Wrench, Users, Shield, Star, ArrowRight, Menu, X, 
  MessageSquare, CheckCircle, ChevronDown, Hammer, Zap, 
  Paintbrush, Home, Truck, TreePine, Scissors, Laptop, Moon, Sun
} from 'lucide-react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [userType, setUserType] = useState('customer'); // 'customer' or 'provider'
  const [activeCategory, setActiveCategory] = useState('cleaning'); // Active category for provider cards
  const [viewMode, setViewMode] = useState('seeking'); // 'seeking' (looking for service) or 'offering' (looking to provide service)
  const [theme, setTheme] = useState('light'); // 'light' or 'dark'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Apply theme to document
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const categoryIcons = [
    { id: 'assembly', name: 'Assembly', icon: <Wrench className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600' },
    { id: 'mounting', name: 'Mounting', icon: <Hammer className="w-6 h-6" />, color: 'bg-gray-100 text-gray-600' },
    { id: 'moving', name: 'Moving', icon: <Truck className="w-6 h-6" />, color: 'bg-gray-100 text-gray-600' },
    { id: 'cleaning', name: 'Cleaning', icon: <Zap className="w-6 h-6" />, color: 'bg-gray-100 text-gray-600' },
    { id: 'outdoor', name: 'Outdoor Help', icon: <TreePine className="w-6 h-6" />, color: 'bg-gray-100 text-gray-600' },
    { id: 'repairs', name: 'Home Repairs', icon: <Home className="w-6 h-6" />, color: 'bg-gray-100 text-gray-600' },
    { id: 'painting', name: 'Painting', icon: <Paintbrush className="w-6 h-6" />, color: 'bg-gray-100 text-gray-600' },
  ];

  const serviceCategories = [
    'Home & Construction',
    'IT & Technology',
    'Beauty & Wellness',
    'Repair & Maintenance',
    'Education & Training',
    'Events & Entertainment',
    'Cleaning & Gardening',
    'Transport & Logistics'
  ];

  const features = [
    {
      icon: <Search className="w-8 h-8" />,
      title: 'Find Providers Instantly',
      description: 'Browse verified local service providers and post your service requests'
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: 'Negotiate Directly',
      description: 'Chat with providers and agree on price and schedule that works for you'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure Payments',
      description: 'Pay safely through our platform with transparent pricing and automatic processing'
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: 'Trust & Reviews',
      description: 'Read ratings and reviews from real customers to make informed decisions'
    }
  ];

  const stats = [
    { number: '500+', label: 'Service Providers' },
    { number: '2,000+', label: 'Jobs Completed' },
    { number: '4.8/5', label: 'Average Rating' },
    { number: '24/7', label: 'Support' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      {/* Glassy Navigation */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-lg border-b border-gray-200/50 dark:border-gray-700/50' 
          : 'bg-white/60 dark:bg-gray-900/60 backdrop-blur-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg transform rotate-12">
                <Wrench className="w-6 h-6 text-white -rotate-12" />
              </div>
              <span className="text-2xl font-black bg-gradient-to-r from-yellow-600 to-yellow-500 bg-clip-text text-transparent tracking-tight">
                HIVE
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2.5 bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl hover:bg-gray-200/80 dark:hover:bg-gray-700/80 transition-all"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                ) : (
                  <Sun className="w-5 h-5 text-yellow-500" />
                )}
              </button>

              {/* Post Button with Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setServicesDropdown(!servicesDropdown)}
                  className="flex items-center space-x-2 px-6 py-2.5 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  <span>Post</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${servicesDropdown ? 'rotate-180' : ''}`} />
                </button>
                
                {servicesDropdown && (
                  <div className="absolute top-full right-0 mt-2 w-56 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden z-50">
                    <div className="p-2">
                      <button 
                      onClick={() => window.location.href = '/post-job'}
                      className="w-full text-left px-4 py-3 text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 rounded-xl transition-all font-medium">
                        Post a Job
                      </button>
                      <button
                      onClick={() => window.location.href = '/post-service'}
                      className="w-full text-left px-4 py-3 text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 rounded-xl transition-all font-medium">
                        Post a Service
                      </button>
                    </div>
                  </div>
                )}
              </div>
              {/* Dashboard Button */}
              <button 
              onClick={() => window.location.href = '/dashboard'}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-400 to-blue-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Dashboard
              </button>
              {/* Profile Button */}
              <button 
                onClick={() => window.location.href = '/profile'}
                className="px-6 py-2.5 bg-gradient-to-r from-purple-400 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Profile
              </button>

              {/* Sign In / Login Button */}
              <button 
              onClick={() => window.location.href = '/auth'}
              className="px-6 py-2.5 bg-white/80 backdrop-blur-sm text-gray-900 rounded-xl font-semibold hover:bg-white hover:shadow-lg transition-all border border-gray-200/50">
                Sign In / Login
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 dark:text-gray-300"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-700/50">
            <div className="px-4 pt-4 pb-6 space-y-3">
              {/* Theme Toggle Mobile */}
              <button
                onClick={toggleTheme}
                className="w-full flex items-center justify-between px-4 py-3 bg-gray-100 dark:bg-gray-800 rounded-xl transition-all"
              >
                <span className="font-semibold text-gray-900 dark:text-white">Theme</span>
                <div className="flex items-center space-x-2">
                  {theme === 'light' ? (
                    <>
                      <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Dark</span>
                    </>
                  ) : (
                    <>
                      <Sun className="w-5 h-5 text-yellow-500" />
                      <span className="text-sm text-gray-400">Light</span>
                    </>
                  )}
                </div>
              </button>
              {/* Dashboard Button - Mobile */}
              <button 
              onClick={() => window.location.href = '/dashboard'}
              className="w-full text-left px-4 py-3 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl transition-all font-semibold"
              >
                Dashboard
              </button>

              {/* Post Options */}
              <div className="space-y-2">
                <button className="w-full text-left px-4 py-3 bg-yellow-50 text-yellow-700 hover:bg-yellow-100 rounded-xl transition-all font-semibold">
                  Post a Job
                </button>
                <button className="w-full text-left px-4 py-3 bg-yellow-50 text-yellow-700 hover:bg-yellow-100 rounded-xl transition-all font-semibold">
                  Post a Service
                </button>
              </div>
              <button 
                onClick={() => window.location.href = '/profile'}
                className="w-full text-left px-4 py-3 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/50 rounded-xl transition-all font-semibold flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Profile
              </button>

              {/* Sign In / Login */}
              <button
              onClick={() => window.location.href = '/auth'}
              className="w-full px-4 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all">
                Sign In / Login
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section with Search */}
      <section className="relative pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
        {/* Glassy Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 -left-20 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 -right-20 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-gray-100 dark:via-gray-200 dark:to-gray-100 bg-clip-text text-transparent">
                Book trusted help
              </span>
              <span className="block bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-gray-100 dark:via-gray-200 dark:to-gray-100 bg-clip-text text-transparent">
                for home tasks
              </span>
            </h1>

            {/* View Mode Toggle */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-2 shadow-xl border border-gray-200/50 dark:border-gray-700/50">
                <button
                  onClick={() => setViewMode('seeking')}
                  className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
                    viewMode === 'seeking'
                      ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-lg'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  I'm looking for a service
                </button>
                <button
                  onClick={() => setViewMode('offering')}
                  className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
                    viewMode === 'offering'
                      ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-lg'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  I'm looking to provide a service
                </button>
              </div>
            </div>

            {/* Glassy Search Bar */}
            <div className="max-w-3xl mx-auto mb-12">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-2xl blur-xl opacity-25 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative flex items-center bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden hover:shadow-yellow-200/50 transition-all">
                  <input
                    type="text"
                    placeholder="What do you need help with?"
                    className="flex-1 px-6 py-5 bg-transparent text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 outline-none text-lg"
                  />
                  <button className="m-2 px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white rounded-xl hover:shadow-lg transition-all flex items-center font-semibold">
                    <Search className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Category Icons */}
            <div className="flex items-center justify-center gap-4 overflow-x-auto pb-4 px-4 scrollbar-hide">
              {categoryIcons.map((category, index) => (
                <div
                  key={index}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex flex-col items-center min-w-[80px] cursor-pointer group transition-all ${
                    activeCategory === category.id ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className={`w-14 h-14 ${
                    activeCategory === category.id ? 'bg-blue-100 text-blue-600' : category.color
                  } rounded-xl flex items-center justify-center mb-2 shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all`}>
                    {category.icon}
                  </div>
                  <span className={`text-xs font-semibold ${
                    activeCategory === category.id ? 'text-gray-900' : 'text-gray-600'
                  } group-hover:text-gray-900 transition-colors`}>
                    {category.name}
                  </span>
                  {activeCategory === category.id && (
                    <div className="mt-1 w-8 h-0.5 bg-blue-600 rounded-full"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Provider Cards Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Cleaning Providers */}
          {activeCategory === 'cleaning' && viewMode === 'seeking' && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Cleaning Service Providers</h2>
                <a href="#" className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center">
                  See all <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: 'Sarah Johnson', rating: 4.9, reviews: 127, price: 'LKR 2,500/hr', image: '👩‍💼', specialty: 'Deep Cleaning' },
                  { name: 'Mike Chen', rating: 4.8, reviews: 94, price: 'LKR 2,000/hr', image: '👨‍💼', specialty: 'Office Cleaning' },
                  { name: 'Priya Silva', rating: 5.0, reviews: 156, price: 'LKR 3,000/hr', image: '👩', specialty: 'Home Cleaning' },
                  { name: 'David Kumar', rating: 4.7, reviews: 83, price: 'LKR 2,200/hr', image: '👨', specialty: 'Move-out Cleaning' },
                ].map((provider, index) => (
                  <div 
                    key={index}
                    className="group relative bg-white/60 backdrop-blur-xl rounded-2xl border border-gray-200/50 hover:border-yellow-400/50 transition-all shadow-lg hover:shadow-2xl overflow-hidden cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-yellow-400/0 group-hover:from-yellow-400/5 group-hover:to-yellow-400/10 transition-all"></div>
                    <div className="relative p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center text-3xl shadow-md">
                          {provider.image}
                        </div>
                        <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-full">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                          <span className="text-sm font-bold text-gray-900">{provider.rating}</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{provider.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{provider.specialty}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200/50">
                        <span className="text-xs text-gray-500">{provider.reviews} reviews</span>
                        <span className="text-sm font-bold text-gray-900">{provider.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cleaning Service Requests (Provider View) */}
          {activeCategory === 'cleaning' && viewMode === 'offering' && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Cleaning Service Requests</h2>
                <a href="#" className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center">
                  See all <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: 'John Perera', location: 'Colombo 03', budget: 'LKR 5,000', image: '🏠', service: 'Deep House Cleaning', posted: '2 hours ago' },
                  { name: 'Amara Silva', location: 'Kandy', budget: 'LKR 3,500', image: '🏢', service: 'Office Cleaning', posted: '5 hours ago' },
                  { name: 'Rajith Fernando', location: 'Galle', budget: 'LKR 4,000', image: '🏘️', service: 'Apartment Cleaning', posted: '1 day ago' },
                  { name: 'Nisha Kumar', location: 'Negombo', budget: 'LKR 6,000', image: '🏡', service: 'Move-in Cleaning', posted: '2 days ago' },
                ].map((request, index) => (
                  <div 
                    key={index}
                    className="group relative bg-white/60 backdrop-blur-xl rounded-2xl border border-gray-200/50 hover:border-green-400/50 transition-all shadow-lg hover:shadow-2xl overflow-hidden cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-green-400/0 to-green-400/0 group-hover:from-green-400/5 group-hover:to-green-400/10 transition-all"></div>
                    <div className="relative p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center text-3xl shadow-md">
                          {request.image}
                        </div>
                        <div className="flex items-center bg-green-50 px-3 py-1 rounded-full">
                          <span className="text-xs font-bold text-green-700">{request.posted}</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{request.name}</h3>
                      <p className="text-sm text-gray-600 mb-1">{request.service}</p>
                      <p className="text-xs text-gray-500 mb-3">📍 {request.location}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200/50">
                        <span className="text-xs text-gray-500">Budget</span>
                        <span className="text-sm font-bold text-green-600">{request.budget}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Outdoor Help Providers */}
          {activeCategory === 'outdoor' && viewMode === 'seeking' && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Outdoor Help Providers</h2>
                <a href="#" className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center">
                  See all <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: 'Ravi Perera', rating: 4.9, reviews: 142, price: 'LKR 3,500/day', image: '🧑‍🌾', specialty: 'Gardening & Landscaping' },
                  { name: 'Anjali Fernando', rating: 4.8, reviews: 98, price: 'LKR 3,000/day', image: '👩‍🌾', specialty: 'Tree Trimming' },
                  { name: 'Lakmal Silva', rating: 5.0, reviews: 167, price: 'LKR 4,000/day', image: '👨‍🌾', specialty: 'Lawn Care' },
                  { name: 'Nimal Dias', rating: 4.6, reviews: 71, price: 'LKR 2,800/day', image: '🧑', specialty: 'Pool Maintenance' },
                ].map((provider, index) => (
                  <div 
                    key={index}
                    className="group relative bg-white/60 backdrop-blur-xl rounded-2xl border border-gray-200/50 hover:border-yellow-400/50 transition-all shadow-lg hover:shadow-2xl overflow-hidden cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-yellow-400/0 group-hover:from-yellow-400/5 group-hover:to-yellow-400/10 transition-all"></div>
                    <div className="relative p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center text-3xl shadow-md">
                          {provider.image}
                        </div>
                        <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-full">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                          <span className="text-sm font-bold text-gray-900">{provider.rating}</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{provider.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{provider.specialty}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200/50">
                        <span className="text-xs text-gray-500">{provider.reviews} reviews</span>
                        <span className="text-sm font-bold text-gray-900">{provider.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Outdoor Help Service Requests */}
          {activeCategory === 'outdoor' && viewMode === 'offering' && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Outdoor Help Requests</h2>
                <a href="#" className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center">
                  See all <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: 'Saman Wickrama', location: 'Colombo 07', budget: 'LKR 8,000', image: '🌳', service: 'Tree Trimming', posted: '3 hours ago' },
                  { name: 'Dilini Jayawardena', location: 'Mount Lavinia', budget: 'LKR 5,000', image: '🌿', service: 'Garden Maintenance', posted: '6 hours ago' },
                  { name: 'Kasun Bandara', location: 'Dehiwala', budget: 'LKR 10,000', image: '🏊', service: 'Pool Cleaning', posted: '1 day ago' },
                  { name: 'Malini Perera', location: 'Nugegoda', budget: 'LKR 6,500', image: '🪴', service: 'Landscaping Project', posted: '3 days ago' },
                ].map((request, index) => (
                  <div 
                    key={index}
                    className="group relative bg-white/60 backdrop-blur-xl rounded-2xl border border-gray-200/50 hover:border-green-400/50 transition-all shadow-lg hover:shadow-2xl overflow-hidden cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-green-400/0 to-green-400/0 group-hover:from-green-400/5 group-hover:to-green-400/10 transition-all"></div>
                    <div className="relative p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center text-3xl shadow-md">
                          {request.image}
                        </div>
                        <div className="flex items-center bg-green-50 px-3 py-1 rounded-full">
                          <span className="text-xs font-bold text-green-700">{request.posted}</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{request.name}</h3>
                      <p className="text-sm text-gray-600 mb-1">{request.service}</p>
                      <p className="text-xs text-gray-500 mb-3">📍 {request.location}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200/50">
                        <span className="text-xs text-gray-500">Budget</span>
                        <span className="text-sm font-bold text-green-600">{request.budget}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* Home Repairs Providers */}
          {activeCategory === 'repairs' && viewMode === 'seeking' && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Home Repair Providers</h2>
                <a href="#" className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center">
                  See all <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: 'Kamal Rajapakse', rating: 4.9, reviews: 201, price: 'LKR 4,500/job', image: '👷', specialty: 'Plumbing' },
                  { name: 'Sunil Bandara', rating: 4.8, reviews: 178, price: 'LKR 5,000/job', image: '👷‍♂️', specialty: 'Electrical Work' },
                  { name: 'Chaminda Perera', rating: 5.0, reviews: 245, price: 'LKR 4,000/job', image: '🔧', specialty: 'Carpentry' },
                  { name: 'Rohan Silva', rating: 4.7, reviews: 134, price: 'LKR 3,800/job', image: '👨‍🔧', specialty: 'AC Repair' },
                ].map((provider, index) => (
                  <div 
                    key={index}
                    className="group relative bg-white/60 backdrop-blur-xl rounded-2xl border border-gray-200/50 hover:border-yellow-400/50 transition-all shadow-lg hover:shadow-2xl overflow-hidden cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-yellow-400/0 group-hover:from-yellow-400/5 group-hover:to-yellow-400/10 transition-all"></div>
                    <div className="relative p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl flex items-center justify-center text-3xl shadow-md">
                          {provider.image}
                        </div>
                        <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-full">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                          <span className="text-sm font-bold text-gray-900">{provider.rating}</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{provider.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{provider.specialty}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200/50">
                        <span className="text-xs text-gray-500">{provider.reviews} reviews</span>
                        <span className="text-sm font-bold text-gray-900">{provider.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Home Repairs Service Requests */}
          {activeCategory === 'repairs' && viewMode === 'offering' && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Home Repair Requests</h2>
                <a href="#" className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center">
                  See all <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: 'Tharaka Wickrama', location: 'Colombo 05', budget: 'LKR 7,500', image: '🔌', service: 'Electrical Rewiring', posted: '1 hour ago' },
                  { name: 'Chamari Silva', location: 'Moratuwa', budget: 'LKR 6,000', image: '🚰', service: 'Plumbing Fix', posted: '4 hours ago' },
                  { name: 'Buddhika Perera', location: 'Maharagama', budget: 'LKR 15,000', image: '🪜', service: 'Full Carpentry Work', posted: '2 days ago' },
                  { name: 'Sanduni Fernando', location: 'Battaramulla', budget: 'LKR 5,500', image: '❄️', service: 'AC Installation', posted: '3 days ago' },
                ].map((request, index) => (
                  <div 
                    key={index}
                    className="group relative bg-white/60 backdrop-blur-xl rounded-2xl border border-gray-200/50 hover:border-green-400/50 transition-all shadow-lg hover:shadow-2xl overflow-hidden cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-green-400/0 to-green-400/0 group-hover:from-green-400/5 group-hover:to-green-400/10 transition-all"></div>
                    <div className="relative p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl flex items-center justify-center text-3xl shadow-md">
                          {request.image}
                        </div>
                        <div className="flex items-center bg-green-50 px-3 py-1 rounded-full">
                          <span className="text-xs font-bold text-green-700">{request.posted}</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{request.name}</h3>
                      <p className="text-sm text-gray-600 mb-1">{request.service}</p>
                      <p className="text-xs text-gray-500 mb-3">📍 {request.location}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200/50">
                        <span className="text-xs text-gray-500">Budget</span>
                        <span className="text-sm font-bold text-green-600">{request.budget}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Painting Providers */}
          {activeCategory === 'painting' && viewMode === 'seeking' && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Painting Service Providers</h2>
                <a href="#" className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center">
                  See all <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: 'Arjun Wijesinghe', rating: 4.9, reviews: 189, price: 'LKR 8,000/room', image: '🎨', specialty: 'Interior Painting' },
                  { name: 'Dilshan Fernando', rating: 4.8, reviews: 156, price: 'LKR 12,000/room', image: '👨‍🎨', specialty: 'Exterior Painting' },
                  { name: 'Asanka Silva', rating: 5.0, reviews: 223, price: 'LKR 10,000/room', image: '🖌️', specialty: 'Wall Art & Murals' },
                  { name: 'Gayan Perera', rating: 4.7, reviews: 112, price: 'LKR 7,500/room', image: '👷', specialty: 'Commercial Painting' },
                ].map((provider, index) => (
                  <div 
                    key={index}
                    className="group relative bg-white/60 backdrop-blur-xl rounded-2xl border border-gray-200/50 hover:border-yellow-400/50 transition-all shadow-lg hover:shadow-2xl overflow-hidden cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-yellow-400/0 group-hover:from-yellow-400/5 group-hover:to-yellow-400/10 transition-all"></div>
                    <div className="relative p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center text-3xl shadow-md">
                          {provider.image}
                        </div>
                        <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-full">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                          <span className="text-sm font-bold text-gray-900">{provider.rating}</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{provider.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{provider.specialty}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200/50">
                        <span className="text-xs text-gray-500">{provider.reviews} reviews</span>
                        <span className="text-sm font-bold text-gray-900">{provider.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Painting Service Requests */}
          {activeCategory === 'painting' && viewMode === 'offering' && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Painting Service Requests</h2>
                <a href="#" className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center">
                  See all <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: 'Pradeep Rathnayake', location: 'Colombo 03', budget: 'LKR 25,000', image: '🏠', service: 'Full House Painting', posted: '2 hours ago' },
                  { name: 'Nadeeka Jayasuriya', location: 'Kurunegala', budget: 'LKR 15,000', image: '🎨', service: 'Interior Wall Painting', posted: '5 hours ago' },
                  { name: 'Roshan De Silva', location: 'Kandy', budget: 'LKR 30,000', image: '🏢', service: 'Office Repainting', posted: '1 day ago' },
                  { name: 'Ishara Wickrama', location: 'Panadura', budget: 'LKR 12,000', image: '🖼️', service: 'Bedroom Painting', posted: '2 days ago' },
                ].map((request, index) => (
                  <div 
                    key={index}
                    className="group relative bg-white/60 backdrop-blur-xl rounded-2xl border border-gray-200/50 hover:border-green-400/50 transition-all shadow-lg hover:shadow-2xl overflow-hidden cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-green-400/0 to-green-400/0 group-hover:from-green-400/5 group-hover:to-green-400/10 transition-all"></div>
                    <div className="relative p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center text-3xl shadow-md">
                          {request.image}
                        </div>
                        <div className="flex items-center bg-green-50 px-3 py-1 rounded-full">
                          <span className="text-xs font-bold text-green-700">{request.posted}</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{request.name}</h3>
                      <p className="text-sm text-gray-600 mb-1">{request.service}</p>
                      <p className="text-xs text-gray-500 mb-3">📍 {request.location}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200/50">
                        <span className="text-xs text-gray-500">Budget</span>
                        <span className="text-sm font-bold text-green-600">{request.budget}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Assembly Providers - Placeholder */}
          {activeCategory === 'assembly' && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Assembly Services</h2>
                <a href="#" className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center">
                  See all <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Assembly providers coming soon!</p>
              </div>
            </div>
          )}

          {/* Mounting Providers - Placeholder */}
          {activeCategory === 'mounting' && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Mounting Services</h2>
                <a href="#" className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center">
                  See all <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Mounting providers coming soon!</p>
              </div>
            </div>
          )}

          {/* Moving Providers - Placeholder */}
          {activeCategory === 'moving' && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Moving Services</h2>
                <a href="#" className="text-yellow-600 hover:text-yellow-700 font-semibold flex items-center">
                  See all <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Moving providers coming soon!</p>
              </div>
            </div>
          )}

        </div>
      </section>
      {/* Footer - Glassy */}
      <footer className="relative bg-gray-900/95 backdrop-blur-xl text-white py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg transform rotate-12">
                  <Wrench className="w-6 h-6 text-white -rotate-12" />
                </div>
                <span className="text-2xl font-black">
                  <span className="text-yellow-400">HIVE</span>
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Connecting communities with trusted local services across Sri Lanka.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">For Customers</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Find Services</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Safety</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">For Providers</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Become a Provider</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Resources</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-yellow-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800/50 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 HIVE. All rights reserved. Made in Sri Lanka 🇱🇰</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}
