import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import SongCard from '../components/SongCard'
import { historyAPI } from '../api/history'

function History() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = async () => {
    try {
      const data = await historyAPI.getHistory(20)
      setHistory(data)
    } catch (error) {
      console.error('Error loading history:', error)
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
          <Clock size={40} />
          Recently Played
        </h1>
        <p className="text-xl text-spotify-white-secondary mb-8">
          Your listening history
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
        ) : history.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {history.map((song, index) => (
              <SongCard key={`${song.id}-${index}`} song={song} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎵</div>
            <p className="text-spotify-white-secondary text-lg">
              No listening history yet. Start playing some music!
            </p>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default History
