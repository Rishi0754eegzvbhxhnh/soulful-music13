import React from 'react'
import { Play, Heart, Plus, MoreVertical } from 'lucide-react'
import { motion } from 'framer-motion'
import { usePlayerStore } from '../store/playerStore'

function SongCard({ song, showScore = false, index = 0 }) {
  const { playSong, currentSong, isPlaying } = usePlayerStore()
  const isCurrentSong = currentSong?.id === song.id

  const handlePlay = () => {
    playSong(song)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group bg-spotify-gray-medium hover:bg-spotify-gray-light rounded-lg p-4 transition-all cursor-pointer"
      onClick={handlePlay}
    >
      <div className="relative mb-4">
        <div className="w-full aspect-square bg-spotify-gray-lighter rounded-md flex items-center justify-center text-5xl">
          🎵
        </div>
        
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          className="absolute bottom-2 right-2 bg-spotify-green rounded-full p-3 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.stopPropagation()
            handlePlay()
          }}
        >
          <Play size={20} fill="black" stroke="black" />
        </motion.button>
      </div>

      <div className="mb-1">
        <h3 className="text-white font-semibold truncate">
          {song.title}
        </h3>
        <p className="text-spotify-white-secondary text-sm truncate">
          {song.artist}
        </p>
      </div>

      {showScore && song.score !== undefined && (
        <div className="mt-2">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-spotify-white-secondary">Match</span>
            <span className="text-spotify-green font-semibold">{Math.round(song.score)}%</span>
          </div>
          <div className="h-1 bg-spotify-gray-lighter rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${song.score}%` }}
              transition={{ delay: index * 0.05 + 0.2, duration: 0.5 }}
              className="h-full bg-spotify-green"
            />
          </div>
          {song.reason && (
            <p className="text-spotify-white-secondary text-xs mt-1 line-clamp-2">
              {song.reason}
            </p>
          )}
        </div>
      )}

      <div className="flex items-center gap-1 mt-2 text-xs text-spotify-white-secondary">
        <span className="px-2 py-1 bg-spotify-gray-lighter rounded">
          {song.genre}
        </span>
        <span className="px-2 py-1 bg-spotify-gray-lighter rounded">
          {song.mood}
        </span>
      </div>
    </motion.div>
  )
}

export default SongCard
