import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Trash2 } from 'lucide-react'
import SongCard from '../components/SongCard'
import { playlistsAPI } from '../api/playlists'
import toast from 'react-hot-toast'

function PlaylistDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [playlist, setPlaylist] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPlaylist()
  }, [id])

  const loadPlaylist = async () => {
    try {
      const data = await playlistsAPI.getPlaylist(id)
      setPlaylist(data)
    } catch (error) {
      toast.error('Playlist not found')
      navigate('/playlists')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this playlist?')) return

    try {
      await playlistsAPI.deletePlaylist(id)
      toast.success('Playlist deleted')
      navigate('/playlists')
    } catch (error) {
      toast.error('Failed to delete playlist')
    }
  }

  if (loading) {
    return <div className="p-8 text-white">Loading...</div>
  }

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <button
          onClick={() => navigate('/playlists')}
          className="flex items-center gap-2 text-spotify-white-secondary hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Playlists
        </button>

        <div className="flex items-start gap-6 mb-8">
          <div className="w-48 h-48 bg-gradient-to-br from-spotify-green to-green-600 rounded-lg flex items-center justify-center text-7xl">
            📝
          </div>
          <div className="flex-1">
            <p className="text-spotify-white-secondary text-sm mb-2">PLAYLIST</p>
            <h1 className="text-5xl font-bold text-white mb-4">{playlist.name}</h1>
            <p className="text-spotify-white-secondary">
              {playlist.songs?.length || 0} song{playlist.songs?.length !== 1 ? 's' : ''}
            </p>
            <button
              onClick={handleDelete}
              className="mt-4 flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors"
            >
              <Trash2 size={18} />
              Delete Playlist
            </button>
          </div>
        </div>

        {playlist.songs && playlist.songs.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {playlist.songs.map((song, index) => (
              <SongCard key={song.id} song={song} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎵</div>
            <p className="text-spotify-white-secondary text-lg">
              This playlist is empty. Add some songs!
            </p>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default PlaylistDetails
