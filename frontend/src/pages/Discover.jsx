import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Compass } from 'lucide-react'
import SongCard from '../components/SongCard'
import { songsAPI } from '../api/songs'

const genres = ['Pop', 'Rock', 'Jazz', 'Electronic', 'Acoustic', 'Indie', 'Classical', 'Hip-Hop']

function Discover() {
  const [songs, setSongs] = useState([])
  const [selectedGenre, setSelectedGenre] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadSongs()
  }, [selectedGenre])

  const loadSongs = async () => {
    setLoading(true)
    try {
      const params = selectedGenre ? { genre: selectedGenre, limit: 12 } : { limit: 12 }
      const data = await songsAPI.getSongs(params)
      setSongs(data)
    } catch (error) {
      console.error('Error loading songs:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <Compass size={40} />
          Discover Music
        </h1>
        <p className="text-xl text-spotify-white-secondary mb-8">
          Explore new songs and genres
        </p>

        {/* Genre Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedGenre(null)}
            className={`px-4 py-2 rounded-full transition-all ${
              !selectedGenre
                ? 'bg-spotify-green text-black font-semibold'
                : 'bg-spotify-gray-medium text-white hover:bg-spotify-gray-light'
            }`}
          >
            All
          </button>
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-2 rounded-full transition-all ${
                selectedGenre === genre
                  ? 'bg-spotify-green text-black font-semibold'
                  : 'bg-spotify-gray-medium text-white hover:bg-spotify-gray-light'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Songs Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="bg-spotify-gray-medium rounded-lg p-4 animate-pulse">
                <div className="w-full aspect-square bg-spotify-gray-lighter rounded-md mb-4" />
                <div className="h-4 bg-spotify-gray-lighter rounded mb-2" />
                <div className="h-3 bg-spotify-gray-lighter rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {songs.map((song, index) => (
              <SongCard key={song.id} song={song} index={index} />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default Discover
