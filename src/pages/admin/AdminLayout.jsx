// pages/admin/AdminLayout.jsx
import React, { useState } from 'react';
import { Outlet, Link, useLocation, Navigate } from 'react-router-dom';
import {
  FaHome,
  FaMusic,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaUser,
  FaChartBar,
  FaHeadphones,
  FaArrowLeft,
  FaUpload
} from 'react-icons/fa';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  // Check if user is admin (you'll need to implement actual auth check)
  const isAdmin = localStorage.getItem('userRole') === 'admin';

  if (!isAdmin) {
    return <Navigate to="/login" />;
  }

  const navItems = [
    { path: '/admin', icon: <FaHome />, label: 'Dashboard' },
    { path: '/admin/songs', icon: <FaMusic />, label: 'Song Management' },
    { path: '/admin/upload', icon: <FaUpload />, label: 'Upload Song' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    window.location.href = '/login';
  };

  return (
    <div className="flex h-screen w-full bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-900 text-white transition-all duration-300 relative`}>
        <div className="p-4 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center">
              <FaHeadphones className="text-2xl text-blue-400 mr-2" />
              <h1 className="text-xl font-bold">Music Admin</h1>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-800"
          >
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        <nav className="mt-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center p-4 hover:bg-gray-800 transition-colors ${location.pathname === item.path ? 'bg-blue-600' : ''
                }`}
            >
              <span className="text-lg">{item.icon}</span>
              {sidebarOpen && <span className="ml-4">{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Back to Main App */}
        <Link
          to="/"
          className="absolute bottom-20 left-0 right-0 mx-4 p-4 hover:bg-gray-800 rounded-lg flex items-center"
        >
          <FaArrowLeft className="text-lg" />
          {sidebarOpen && <span className="ml-4">Back to Music App</span>}
        </Link>

        {/* User Profile Section */}
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-700">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
              <FaUser className="text-white" />
            </div>
            {sidebarOpen && (
              <div className="ml-3">
                <p className="font-medium">Admin</p>
                <p className="text-xs text-gray-400">Administrator</p>
              </div>
            )}
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center mt-4 p-2 hover:bg-gray-800 rounded w-full"
          >
            <FaSignOutAlt />
            {sidebarOpen && <span className="ml-2">Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white shadow-sm p-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                {location.pathname === '/admin' && 'Admin Dashboard'}
                {location.pathname === '/admin/songs' && 'Song Management'}
                {location.pathname === '/admin/upload' && 'Upload Song'}
              </h2>
              <p className="text-gray-500 text-sm">
                {location.pathname === '/admin' && 'Overview and statistics'}
                {location.pathname === '/admin/songs' && 'Manage all songs'}
                {location.pathname === '/admin/upload' && 'Upload new music'}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                  Admin
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
