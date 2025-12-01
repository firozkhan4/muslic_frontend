// pages/admin/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import {
  FaMusic,
  FaUsers,
  FaPlayCircle,
  FaChartLine,
  FaCalendarAlt,
  FaEye,
  FaDownload,
  FaArrowUp,
  FaArrowDown,
  FaUpload
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalSongs: 0,
    totalUsers: 0,
    totalPlays: 0,
    storageUsed: '0 GB'
  });
  const [recentSongs, setRecentSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch songs
      const songsResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/songs`);
      const jsonData = await songsResponse.json();
      const songs = jsonData.songs || []

      // You'll need to implement these endpoints
      // const usersResponse = await axios.get('/api/v1/users/count');
      // const playsResponse = await axios.get('/api/v1/analytics/plays');

      setStats({
        totalSongs: songs.length,
        totalUsers: 1234, // Replace with actual data
        totalPlays: 45678, // Replace with actual data
        storageUsed: '2.5 GB' // Replace with actual data
      });

      // Get recent songs
      const recent = songs.slice(0, 5).map(song => ({
        ...song,
        uploadDate: new Date(song.createdAt).toLocaleDateString(),
        plays: Math.floor(Math.random() * 1000) // Replace with actual play count
      }));
      setRecentSongs(recent);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      label: 'Total Songs',
      value: stats.totalSongs,
      icon: <FaMusic />,
      color: 'bg-blue-500',
      change: '+12%'
    },
    {
      label: 'Total Users',
      value: stats.totalUsers.toLocaleString(),
      icon: <FaUsers />,
      color: 'bg-green-500',
      change: '+8%'
    },
    {
      label: 'Total Plays',
      value: stats.totalPlays.toLocaleString(),
      icon: <FaPlayCircle />,
      color: 'bg-purple-500',
      change: '+15%'
    },
    {
      label: 'Storage Used',
      value: stats.storageUsed,
      icon: <FaChartLine />,
      color: 'bg-yellow-500',
      change: '+5%'
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard Overview</h1>
        <div className="text-sm text-gray-500">
          Last updated: {new Date().toLocaleDateString()}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-full text-white`}>
                {stat.icon}
              </div>
              <div className={`flex items-center ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                {stat.change.startsWith('+') ? <FaArrowUp /> : <FaArrowDown />}
                <span className="ml-1 text-sm font-medium">{stat.change}</span>
              </div>
            </div>
            <div>
              <p className="text-gray-500 text-sm">{stat.label}</p>
              <p className="text-3xl font-bold mt-2">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Uploads */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Recent Uploads</h2>
              <p className="text-gray-500 text-sm mt-1">Latest songs uploaded</p>
            </div>
            <Link to="/admin/songs" className="text-blue-600 hover:text-blue-800 text-sm">
              View All →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                  <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase">Plays</th>
                  <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentSongs.map((song) => (
                  <tr key={song._id} className="hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <FaMusic className="text-gray-400 mr-3" />
                        <div>
                          <span className="font-medium block">{song.title}</span>
                          <span className="text-sm text-gray-500">{song.artist}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <FaPlayCircle className="text-gray-400 mr-2" />
                        {song.plays.toLocaleString()}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <FaCalendarAlt className="text-gray-400 mr-2" />
                        {song.uploadDate}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex space-x-2">
                        <button
                          className="p-1 text-blue-600 hover:text-blue-800"
                          title="View"
                          onClick={() => window.open(`/api/v1/song/download/${song.song}`, '_blank')}
                        >
                          <FaEye />
                        </button>
                        <button
                          className="p-1 text-green-600 hover:text-green-800"
                          title="Download"
                          onClick={() => window.open(`/api/v1/song/download/${song.song}`, '_blank')}
                        >
                          <FaDownload />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-800">Quick Actions</h2>
            <p className="text-gray-500 text-sm mt-1">Common admin tasks</p>
          </div>

          <div className="p-6 space-y-4">
            <Link
              to="/admin/upload"
              className="flex items-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <FaUpload className="text-blue-600 text-xl" />
              <div className="ml-4">
                <h3 className="font-medium text-gray-800">Upload New Song</h3>
                <p className="text-sm text-gray-500">Add new music to the platform</p>
              </div>
            </Link>

            <Link
              to="/admin/songs"
              className="flex items-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
            >
              <FaMusic className="text-green-600 text-xl" />
              <div className="ml-4">
                <h3 className="font-medium text-gray-800">Manage Songs</h3>
                <p className="text-sm text-gray-500">Edit or delete existing songs</p>
              </div>
            </Link>

            <div className="flex items-center p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors cursor-pointer">
              <FaUsers className="text-yellow-600 text-xl" />
              <div className="ml-4">
                <h3 className="font-medium text-gray-800">Manage Users</h3>
                <p className="text-sm text-gray-500">View and manage user accounts</p>
              </div>
            </div>

            <div className="flex items-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors cursor-pointer">
              <FaChartLine className="text-purple-600 text-xl" />
              <div className="ml-4">
                <h3 className="font-medium text-gray-800">View Analytics</h3>
                <p className="text-sm text-gray-500">Platform usage statistics</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Storage Usage */}
      <div className="mt-6 bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Storage Usage</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">Audio Files</span>
              <span className="text-sm font-medium text-gray-700">1.8 GB / 10 GB</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">Images</span>
              <span className="text-sm font-medium text-gray-700">0.4 GB / 10 GB</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '30%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">Database</span>
              <span className="text-sm font-medium text-gray-700">0.3 GB / 10 GB</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '20%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
