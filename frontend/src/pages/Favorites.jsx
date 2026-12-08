import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import SongCard from '../components/SongCard'
import { favoritesAPI } from '../api/favorites'

function Favorites() {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadFavorites()
  }, [])

  const loadFavorites = async () => {
    try {
      const data = await favoritesAPI.getFavorites()
      setFavorites(data)
    } catch (error) {
      console.error('Error loading favorites:', error)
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
          <Heart size={40} className="text-spotify-green" />
          Your Favorites
        </h1>
        <p className="text-xl text-spotify-white-secondary mb-8">
          {favorites.length} song{favorites.length !== 1 ? 's' : ''}
        </p>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-spotify-gray-medium rounded-lg p-4 animate-pulse">
                <div className="w-full aspect-square bg-spotify-gray-lighter rounded-md mb-4" />
                <div className="h-4 bg-spotify-gray-lighter rounded mb-2" />
                <div className="h-3 bg-spotify-gray-lighter rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : favorites.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {favorites.map((song, index) => (
              <SongCard key={song.id} song={song} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">❤️</div>
            <p className="text-spotify-white-secondary text-lg">
              No favorites yet. Start adding songs you love!
            </p>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default Favorites
