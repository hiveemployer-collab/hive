import React, { useState } from 'react';
import Navigation from './Navigation';
import { 
  ArrowLeft, 
  User, 
  Briefcase, 
  Calendar, 
  DollarSign, 
  Star, 
  Clock, 
  CheckCircle,
  XCircle,
  TrendingUp,
  Package,
  MessageSquare
} from 'lucide-react';

export default function Dashboard() {
  const [activeView, setActiveView] = useState('customer'); // 'customer' or 'provider'
  
  // Check if user is logged in
  const isLoggedIn = true; //localStorage.getItem('token');
  const userData = isLoggedIn ? JSON.parse(localStorage.getItem('user') || '{}') : null;
  const userName = userData?.name || 'User';

  // Mock data for customer
  const customerData = {
    postedJobs: [
      {
        id: 1,
        title: 'House Cleaning Needed',
        category: 'Cleaning',
        budget: 5000,
        status: 'pending',
        applicants: 3,
        date: '2025-12-20',
      },
      {
        id: 2,
        title: 'Garden Maintenance',
        category: 'Outdoor Help',
        budget: 8000,
        status: 'confirmed',
        applicants: 1,
        date: '2025-12-22',
      },
    ],
    activeBookings: [
      {
        id: 1,
        service: 'Professional House Cleaning',
        provider: 'Sarah Johnson',
        date: '2025-12-18',
        time: '10:00 AM',
        price: 3500,
        status: 'confirmed',
      },
    ],
    stats: {
      totalJobsPosted: 8,
      activeBookings: 2,
      completedBookings: 5,
      totalSpent: 25000,
    },
  };

  // Mock data for provider
  const providerData = {
    services: [
      {
        id: 1,
        title: 'Professional House Cleaning',
        category: 'Cleaning',
        price: 2500,
        priceType: 'hourly',
        rating: 4.8,
        reviews: 45,
        status: 'active',
      },
      {
        id: 2,
        title: 'Office Cleaning Services',
        category: 'Cleaning',
        price: 3500,
        priceType: 'hourly',
        rating: 4.9,
        reviews: 32,
        status: 'active',
      },
    ],
    jobRequests: [
      {
        id: 1,
        customer: 'Mike Wilson',
        job: 'Deep House Cleaning',
        location: 'Colombo 03',
        date: '2025-12-21',
        budget: 6000,
        status: 'new',
      },
      {
        id: 2,
        customer: 'Emma Brown',
        job: 'Move-out Cleaning',
        location: 'Colombo 07',
        date: '2025-12-23',
        budget: 8000,
        status: 'viewed',
      },
    ],
    stats: {
      totalServices: 2,
      activeJobs: 3,
      completedJobs: 28,
      totalEarnings: 156000,
      averageRating: 4.85,
    },
  };

  const handleBackToHome = () => {
    window.location.href = '/';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
      case 'new':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'confirmed':
      case 'active':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'completed':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'cancelled':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300 py-8 px-4">
      {/* Navigation Bar */}
      <Navigation />
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-green-400/10 rounded-full blur-3xl"></div>
      </div>

      {/* If Not Logged In - Show Sign In Prompt */}
      {!isLoggedIn ? (
        <div className="relative max-w-2xl mx-auto">
          <button
            onClick={handleBackToHome}
            className="mb-6 flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Home</span>
          </button>

          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-12 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full shadow-lg mb-6">
              <User className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-3">
              Sign In to View Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Please sign in to access your customer and provider dashboard
            </p>
            <button
              onClick={() => window.location.href = '/auth'}
              className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-yellow-400/50 transition-all transform hover:scale-105"
            >
              Sign In / Create Account
            </button>
          </div>
        </div>
      ) : (
        // If Logged In - Show Full Dashboard
        <div className="relative max-w-7xl mx-auto pt-20">
          {/* Header */}
          <div className="mb-8">
            <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-6">
              <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2">
                Welcome back, {userName}! 👋
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Manage your jobs, services, and bookings all in one place
              </p>
            </div>
          </div>

          {/* Toggle Tabs */}
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-2 mb-6">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveView('customer')}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-lg transition-all ${
                  activeView === 'customer'
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-lg'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <User className="w-6 h-6" />
                Customer Dashboard
              </button>
              <button
                onClick={() => setActiveView('provider')}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-lg transition-all ${
                  activeView === 'provider'
                    ? 'bg-gradient-to-r from-green-400 to-green-500 text-white shadow-lg'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Briefcase className="w-6 h-6" />
                Provider Dashboard
              </button>
            </div>
          </div>

          {/* Dashboard Content */}
          {activeView === 'customer' ? (
            // CUSTOMER VIEW
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Package className="w-8 h-8 text-yellow-500" />
                    <span className="text-2xl font-black text-gray-900 dark:text-white">
                      {customerData.stats.totalJobsPosted}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                    Jobs Posted
                  </p>
                </div>

                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Clock className="w-8 h-8 text-blue-500" />
                    <span className="text-2xl font-black text-gray-900 dark:text-white">
                      {customerData.stats.activeBookings}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                    Active Bookings
                  </p>
                </div>

                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                    <span className="text-2xl font-black text-gray-900 dark:text-white">
                      {customerData.stats.completedBookings}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                    Completed
                  </p>
                </div>

                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <DollarSign className="w-8 h-8 text-purple-500" />
                    <span className="text-2xl font-black text-gray-900 dark:text-white">
                      LKR {customerData.stats.totalSpent.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                    Total Spent
                  </p>
                </div>
              </div>

              {/* Posted Jobs */}
              <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-black text-gray-900 dark:text-white">
                    My Posted Jobs
                  </h2>
                  <button 
                    onClick={() => window.location.href = '/post-job'}
                    className="px-4 py-2 bg-yellow-500 text-white rounded-xl font-semibold hover:bg-yellow-600 transition-all"
                  >
                    Post New Job
                  </button>
                </div>

                <div className="space-y-4">
                  {customerData.postedJobs.map((job) => (
                    <div
                      key={job.id}
                      className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-5 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                            {job.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {job.category} • {job.date}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-lg text-xs font-bold ${getStatusColor(
                            job.status
                          )}`}
                        >
                          {job.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm">
                          <span className="font-semibold text-gray-900 dark:text-white">
                            Budget: LKR {job.budget.toLocaleString()}
                          </span>
                          <span className="text-gray-600 dark:text-gray-400">
                            {job.applicants} applicants
                          </span>
                        </div>
                        <button className="px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-semibold hover:shadow-md transition-all text-sm">
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Bookings */}
              <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-6">
                <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6">
                  Active Bookings
                </h2>

                <div className="space-y-4">
                  {customerData.activeBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-5 border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                            {booking.service}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Provider: {booking.provider}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-lg text-xs font-bold ${getStatusColor(
                            booking.status
                          )}`}
                        >
                          {booking.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                            <Calendar className="w-4 h-4" />
                            {booking.date} at {booking.time}
                          </span>
                          <span className="font-semibold text-gray-900 dark:text-white">
                            LKR {booking.price.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button className="px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-semibold hover:shadow-md transition-all text-sm">
                            Message
                          </button>
                          <button className="px-4 py-2 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-all text-sm">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            // PROVIDER VIEW
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Briefcase className="w-8 h-8 text-green-500" />
                    <span className="text-2xl font-black text-gray-900 dark:text-white">
                      {providerData.stats.totalServices}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                    Active Services
                  </p>
                </div>

                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Clock className="w-8 h-8 text-blue-500" />
                    <span className="text-2xl font-black text-gray-900 dark:text-white">
                      {providerData.stats.activeJobs}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                    Active Jobs
                  </p>
                </div>

                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <CheckCircle className="w-8 h-8 text-purple-500" />
                    <span className="text-2xl font-black text-gray-900 dark:text-white">
                      {providerData.stats.completedJobs}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                    Completed
                  </p>
                </div>

                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <TrendingUp className="w-8 h-8 text-yellow-500" />
                    <span className="text-2xl font-black text-gray-900 dark:text-white">
                      LKR {providerData.stats.totalEarnings.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                    Total Earnings
                  </p>
                </div>

                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Star className="w-8 h-8 text-orange-500" />
                    <span className="text-2xl font-black text-gray-900 dark:text-white">
                      {providerData.stats.averageRating}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                    Avg Rating
                  </p>
                </div>
              </div>

              {/* My Services */}
              <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-black text-gray-900 dark:text-white">
                    My Services
                  </h2>
                  <button 
                    onClick={() => window.location.href = '/post-service'}
                    className="px-4 py-2 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-all"
                  >
                    Add New Service
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {providerData.services.map((service) => (
                    <div
                      key={service.id}
                      className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-5 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                            {service.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {service.category}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-lg text-xs font-bold ${getStatusColor(
                            service.status
                          )}`}
                        >
                          {service.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="font-bold text-gray-900 dark:text-white">
                          LKR {service.price.toLocaleString()}/{service.priceType}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {service.rating}
                          </span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            ({service.reviews})
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="flex-1 px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-semibold hover:shadow-md transition-all text-sm">
                          Edit
                        </button>
                        <button className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-all text-sm">
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Job Requests */}
              <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-6">
                <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6">
                  Job Requests
                </h2>

                <div className="space-y-4">
                  {providerData.jobRequests.map((request) => (
                    <div
                      key={request.id}
                      className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-5 border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                            {request.job}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Customer: {request.customer} • {request.location}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-lg text-xs font-bold ${getStatusColor(
                            request.status
                          )}`}
                        >
                          {request.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                            <Calendar className="w-4 h-4" />
                            {request.date}
                          </span>
                          <span className="font-semibold text-gray-900 dark:text-white">
                            Budget: LKR {request.budget.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button className="px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-semibold hover:shadow-md transition-all text-sm">
                            Decline
                          </button>
                          <button className="px-4 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-all text-sm">
                            Accept
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
