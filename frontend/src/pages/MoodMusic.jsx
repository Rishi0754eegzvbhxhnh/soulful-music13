import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Smile } from 'lucide-react'
import SongCard from '../components/SongCard'
import { recommendationsAPI } from '../api/recommendations'
import toast from 'react-hot-toast'

const moods = [
  { name: 'Happy', emoji: '😊', color: 'from-yellow-400 to-orange-400' },
  { name: 'Sad', emoji: '😢', color: 'from-blue-400 to-blue-600' },
  { name: 'Calm', emoji: '😌', color: 'from-green-400 to-teal-500' },
  { name: 'Energetic', emoji: '⚡', color: 'from-red-400 to-pink-500' },
  { name: 'Romantic', emoji: '💕', color: 'from-pink-400 to-rose-500' },
  { name: 'Motivated', emoji: '💪', color: 'from-purple-400 to-indigo-500' },
  { name: 'Relaxed', emoji: '🌊', color: 'from-cyan-400 to-blue-400' },
  { name: 'Focused', emoji: '🎯', color: 'from-indigo-400 to-purple-500' },
]

function MoodMusic() {
  const [selectedMood, setSelectedMood] = useState(null)
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)

  const handleMoodSelect = async (mood) => {
    setSelectedMood(mood)
    setLoading(true)

    try {
      const response = await recommendationsAPI.getMoodRecommendations(mood.name, 12)
      setRecommendations(response.songs || response)
      toast.success(`Loaded ${mood.name} music!`)
    } catch (error) {
      toast.error('Could not load recommendations')
      console.error(error)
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
          <Smile size={40} />
          Mood-Based Music
        </h1>
        <p className="text-xl text-spotify-white-secondary mb-8">
          How are you feeling today?
        </p>

        {/* Mood Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {moods.map((mood, index) => (
            <motion.button
              key={mood.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleMoodSelect(mood)}
              className={`p-6 rounded-lg transition-all ${
                selectedMood?.name === mood.name
                  ? `bg-gradient-to-br ${mood.color} scale-105`
                  : 'bg-spotify-gray-medium hover:bg-spotify-gray-light hover:scale-105'
              }`}
            >
              <div className="text-5xl mb-2">{mood.emoji}</div>
              <div className="text-lg font-semibold text-white">{mood.name}</div>
            </motion.button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="text-spotify-white-secondary text-lg">
              Loading recommendations...
            </div>
          </div>
        )}

        {/* Recommendations */}
        {!loading && recommendations.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">
              {selectedMood.emoji} {selectedMood.name} Music
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {recommendations.map((song, index) => (
                <SongCard key={song.id} song={song} showScore index={index} />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !selectedMood && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎵</div>
            <p className="text-spotify-white-secondary text-lg">
              Select a mood above to get started
            </p>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default MoodMusic
