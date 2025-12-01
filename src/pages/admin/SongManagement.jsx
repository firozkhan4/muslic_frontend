// pages/admin/SongManagement.jsx
import React, { useState, useEffect } from 'react';
import {
  FaSearch,
  FaEdit,
  FaTrash,
  FaPlay,
  FaFilter,
  FaSort,
  FaDownload,
  FaMusic,
  FaCalendarAlt,
  FaEye
} from 'react-icons/fa';
import axios from 'axios';

const AdminSongs = () => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSongs, setSelectedSongs] = useState([]);
  const [sortBy, setSortBy] = useState('newest');
  const [filterBy, setFilterBy] = useState('all');

  useEffect(() => {
    fetchSongs();
  }, []);

  const fetchSongs = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/songs`);
      setSongs(response.data.songs || []);
    } catch (error) {
      console.error('Error fetching songs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSong = async (songId, fileId) => {
    if (!window.confirm('Are you sure you want to delete this song? This action cannot be undone.')) {
      return;
    }

    try {
      await fetch(`${import.meta.env.VITE_API_URL}/api/v1/song/delete/${songId}?file=${fileId}`, {
        credentials: "include"
      });
      setSongs(songs.filter(song => song._id !== songId));
      alert('Song deleted successfully');
    } catch (error) {
      console.error('Error deleting song:', error);
      alert('Failed to delete song: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleBulkDelete = async () => {
    if (selectedSongs.length === 0) {
      alert('Please select songs to delete');
      return;
    }

    if (!window.confirm(`Are you sure you want to delete ${selectedSongs.length} song(s)?`)) {
      return;
    }

    try {
      const deletePromises = selectedSongs.map(songId => {
        const song = songs.find(s => s._id === songId);
        return fetch(`${import.meta.env.VITE_API_URL}/api/v1/song/delete/${songId}?file=${song.file}`, {
          credentials: 'include'
        });
      });

      await Promise.all(deletePromises);
      setSongs(songs.filter(song => !selectedSongs.includes(song._id)));
      setSelectedSongs([]);
      alert('Songs deleted successfully');
    } catch (error) {
      console.error('Error deleting songs:', error);
      alert('Failed to delete some songs');
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedSongs(filteredSongs.map(song => song._id));
    } else {
      setSelectedSongs([]);
    }
  };

  const handleSelectSong = (songId) => {
    setSelectedSongs(prev =>
      prev.includes(songId)
        ? prev.filter(id => id !== songId)
        : [...prev, songId]
    );
  };

  const filteredSongs = songs
    .filter(song => {
      const matchesSearch = song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        song.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
        song.album.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesFilter = filterBy === 'all' ||
        (filterBy === 'recent' && isRecent(song.createdAt));

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      } else if (sortBy === 'oldest') {
        return new Date(a.createdAt) - new Date(b.createdAt);
      } else if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

  const isRecent = (date) => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    return new Date(date) > oneWeekAgo;
  };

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
        <h1 className="text-3xl font-bold text-gray-800">Song Management</h1>
        <div className="text-sm text-gray-500">
          {songs.length} total songs
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
          <div className="relative flex-1 max-w-lg">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search songs by title, artist, or album..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex space-x-4">
            <select
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
            >
              <option value="all">All Songs</option>
              <option value="recent">Last 7 Days</option>
            </select>

            <select
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title A-Z</option>
            </select>

            <button
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center"
              onClick={handleBulkDelete}
              disabled={selectedSongs.length === 0}
            >
              <FaTrash className="mr-2" />
              Delete Selected ({selectedSongs.length})
            </button>
          </div>
        </div>
      </div>

      {/* Songs Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-3 px-6 text-left">
                <input
                  type="checkbox"
                  className="rounded"
                  onChange={handleSelectAll}
                  checked={selectedSongs.length === filteredSongs.length && filteredSongs.length > 0}
                />
              </th>
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase">Song</th>
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase">Artist</th>
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase">Album</th>
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase">Upload Date</th>
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredSongs.map((song) => (
              <tr key={song._id} className="hover:bg-gray-50">
                <td className="py-4 px-6">
                  <input
                    type="checkbox"
                    className="rounded"
                    checked={selectedSongs.includes(song._id)}
                    onChange={() => handleSelectSong(song._id)}
                  />
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                      <FaMusic className="text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{song.title}</p>
                      <p className="text-sm text-gray-500 truncate max-w-xs">{song.description}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="font-medium">{song.artist}</span>
                </td>
                <td className="py-4 px-6">
                  <span className="font-medium">{song.album}</span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center">
                    <FaCalendarAlt className="text-gray-400 mr-2" />
                    {new Date(song.createdAt).toLocaleDateString()}
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex space-x-2">
                    <button
                      className="p-2 text-green-600 hover:bg-green-50 rounded"
                      title="Play"
                      onClick={() => window.open(`/api/v1/song/download/${song.song}`, '_blank')}
                    >
                      <FaPlay />
                    </button>
                    <button
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      title="View"
                      onClick={() => window.open(`/api/v1/song/download/${song.song}`, '_blank')}
                    >
                      <FaEye />
                    </button>
                    <button
                      className="p-2 text-purple-600 hover:bg-purple-50 rounded"
                      title="Download"
                      onClick={() => window.open(`/api/v1/song/download/${song.song}`, '_blank')}
                    >
                      <FaDownload />
                    </button>
                    <button
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                      title="Delete"
                      onClick={() => handleDeleteSong(song._id, song.file)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredSongs.length === 0 && (
          <div className="text-center py-12">
            <FaMusic className="text-gray-400 text-4xl mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No songs found</p>
            {searchTerm && (
              <p className="text-gray-400 mt-2">
                Try adjusting your search terms
              </p>
            )}
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="mt-6 flex justify-between items-center">
        <div className="text-sm text-gray-500">
          Showing {filteredSongs.length} of {songs.length} songs
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50">
            Previous
          </button>
          <button className="px-3 py-2 border rounded-lg bg-blue-600 text-white">
            1
          </button>
          <button className="px-3 py-2 border rounded-lg hover:bg-gray-50">
            2
          </button>
          <button className="px-3 py-2 border rounded-lg hover:bg-gray-50">
            3
          </button>
          <button className="px-3 py-2 border rounded-lg hover:bg-gray-50">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSongs;
