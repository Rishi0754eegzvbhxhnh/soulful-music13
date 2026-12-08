import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ListMusic, Plus } from 'lucide-react'
import { playlistsAPI } from '../api/playlists'
import toast from 'react-hot-toast'

function Playlists() {
  const [playlists, setPlaylists] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newPlaylistName, setNewPlaylistName] = useState('')

  useEffect(() => {
    loadPlaylists()
  }, [])

  const loadPlaylists = async () => {
    try {
      const data = await playlistsAPI.getPlaylists()
      setPlaylists(data)
    } catch (error) {
      console.error('Error loading playlists:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreatePlaylist = async (e) => {
    e.preventDefault()
    if (!newPlaylistName.trim()) return

    try {
      await playlistsAPI.createPlaylist({ name: newPlaylistName })
      toast.success('Playlist created!')
      setNewPlaylistName('')
      setShowCreateModal(false)
      loadPlaylists()
    } catch (error) {
      toast.error('Failed to create playlist')
    }
  }

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
              <ListMusic size={40} />
              Your Playlists
            </h1>
            <p className="text-xl text-spotify-white-secondary">
              {playlists.length} playlist{playlists.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 bg-spotify-green text-black font-semibold px-6 py-3 rounded-full hover:scale-105 transition-transform"
          >
            <Plus size={20} />
            Create Playlist
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-spotify-gray-medium rounded-lg p-4 animate-pulse">
                <div className="w-full aspect-square bg-spotify-gray-lighter rounded-md mb-4" />
                <div className="h-4 bg-spotify-gray-lighter rounded mb-2" />
                <div className="h-3 bg-spotify-gray-lighter rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : playlists.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {playlists.map((playlist, index) => (
              <motion.div
                key={playlist.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link to={`/playlists/${playlist.id}`}>
                  <div className="group bg-spotify-gray-medium hover:bg-spotify-gray-light rounded-lg p-4 transition-all cursor-pointer">
                    <div className="w-full aspect-square bg-gradient-to-br from-spotify-green to-green-600 rounded-md flex items-center justify-center text-5xl mb-4">
                      📝
                    </div>
                    <h3 className="text-white font-semibold truncate">{playlist.name}</h3>
                    <p className="text-spotify-white-secondary text-sm">
                      {playlist.song_count || 0} song{playlist.song_count !== 1 ? 's' : ''}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📝</div>
            <p className="text-spotify-white-secondary text-lg mb-4">
              No playlists yet. Create your first one!
            </p>
          </div>
        )}

        {/* Create Playlist Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={() => setShowCreateModal(false)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-spotify-gray-medium rounded-lg p-6 w-full max-w-md"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Create Playlist</h2>
              <form onSubmit={handleCreatePlaylist}>
                <input
                  type="text"
                  value={newPlaylistName}
                  onChange={(e) => setNewPlaylistName(e.target.value)}
                  placeholder="Playlist name"
                  className="w-full px-4 py-3 bg-spotify-gray-lighter text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-spotify-green mb-4"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-4 py-2 bg-spotify-gray-lighter text-white rounded-lg hover:bg-spotify-gray-light"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-spotify-green text-black font-semibold rounded-lg hover:bg-spotify-green-dark"
                  >
                    Create
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default Playlists
