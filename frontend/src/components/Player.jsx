import React, { useState, useEffect, useRef } from 'react'
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, Heart } from 'lucide-react'
import { usePlayerStore } from '../store/playerStore'
import { favoritesAPI } from '../api/favorites'
import { useAuthStore } from '../store/authStore'
import toast from 'react-hot-toast'

function Player() {
  const {
    currentSong,
    isPlaying,
    volume,
    currentTime,
    duration,
    shuffle,
    repeat,
    togglePlayPause,
    nextSong,
    previousSong,
    setVolume,
    setCurrentTime,
    setDuration,
    toggleShuffle,
    toggleRepeat,
  } = usePlayerStore()

  const { user } = useAuthStore()
  const [isFavorite, setIsFavorite] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    if (currentSong && user) {
      checkFavoriteStatus()
    }
  }, [currentSong])

  const checkFavoriteStatus = async () => {
    if (!currentSong || !user) return
    try {
      const { is_favorite } = await favoritesAPI.checkFavorite(currentSong.id)
      setIsFavorite(is_favorite)
    } catch (error) {
      console.error('Error checking favorite status:', error)
    }
  }

  const handleToggleFavorite = async () => {
    if (!currentSong || !user) {
      toast.error('Please log in to save favorites')
      return
    }

    try {
      if (isFavorite) {
        await favoritesAPI.removeFavorite(currentSong.id)
        toast.success('Removed from favorites')
      } else {
        await favoritesAPI.addFavorite(currentSong.id)
        toast.success('Added to favorites')
      }
      setIsFavorite(!isFavorite)
    } catch (error) {
      toast.error('Failed to update favorites')
    }
  }

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (!currentSong) {
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-spotify-gray-medium border-t border-spotify-gray-light px-4 py-3">
        <div className="text-center text-spotify-white-secondary text-sm">
          Select a song to start playing
        </div>
      </div>
    )
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-spotify-gray-medium border-t border-spotify-gray-light px-4 py-3">
      <div className="flex items-center justify-between gap-4">
        {/* Song Info */}
        <div className="flex items-center gap-3 w-1/4">
          <div className="w-14 h-14 bg-spotify-gray-light rounded flex items-center justify-center text-2xl">
            🎵
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm font-medium truncate">
              {currentSong.title}
            </div>
            <div className="text-spotify-white-secondary text-xs truncate">
              {currentSong.artist}
            </div>
          </div>
          <button
            onClick={handleToggleFavorite}
            className={`transition-colors ${
              isFavorite ? 'text-spotify-green' : 'text-spotify-white-secondary hover:text-white'
            }`}
          >
            <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center gap-2 w-1/2">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleShuffle}
              className={`transition-colors ${
                shuffle ? 'text-spotify-green' : 'text-spotify-white-secondary hover:text-white'
              }`}
            >
              <Shuffle size={18} />
            </button>

            <button
              onClick={previousSong}
              className="text-spotify-white-secondary hover:text-white transition-colors"
            >
              <SkipBack size={20} />
            </button>

            <button
              onClick={togglePlayPause}
              className="bg-white rounded-full p-2 hover:scale-105 transition-transform"
            >
              {isPlaying ? (
                <Pause size={20} fill="black" stroke="black" />
              ) : (
                <Play size={20} fill="black" stroke="black" />
              )}
            </button>

            <button
              onClick={nextSong}
              className="text-spotify-white-secondary hover:text-white transition-colors"
            >
              <SkipForward size={20} />
            </button>

            <button
              onClick={toggleRepeat}
              className={`transition-colors ${
                repeat !== 'off' ? 'text-spotify-green' : 'text-spotify-white-secondary hover:text-white'
              }`}
            >
              <Repeat size={18} />
              {repeat === 'one' && <span className="text-xs">1</span>}
            </button>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-2 w-full">
            <span className="text-xs text-spotify-white-secondary">
              {formatTime(currentTime)}
            </span>
            <div className="flex-1 h-1 bg-spotify-gray-lighter rounded-full cursor-pointer group">
              <div
                className="h-full bg-white rounded-full group-hover:bg-spotify-green transition-colors"
                style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
              />
            </div>
            <span className="text-xs text-spotify-white-secondary">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Volume Control */}
        <div className="flex items-center gap-2 w-1/4 justify-end">
          <Volume2 size={20} className="text-spotify-white-secondary" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-24 accent-white"
          />
        </div>
      </div>
    </div>
  )
}

export default Player
