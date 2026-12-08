import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Cloud, Smile, TrendingUp, Music } from 'lucide-react'
import SongCard from '../components/SongCard'
import { songsAPI } from '../api/songs'
import { useAuthStore } from '../store/authStore'

function Home() {
  const { user } = useAuthStore()
  const [trendingSongs, setTrendingSongs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadTrendingSongs()
  }, [])

  const loadTrendingSongs = async () => {
    try {
      const songs = await songsAPI.getTrendingSongs(6)
      setTrendingSongs(songs)
    } catch (error) {
      console.error('Error loading songs:', error)
    } finally {
      setLoading(false)
    }
  }

  const features = [
    {
      icon: Cloud,
      title: 'Weather-Based Music',
      description: 'Get personalized recommendations based on your local weather',
      link: '/weather',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Smile,
      title: 'Mood Playlists',
      description: 'Music that matches your current emotional state',
      link: '/mood',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: TrendingUp,
      title: 'Discover New Music',
      description: 'Explore trending songs and hidden gems',
      link: '/discover',
      color: 'from-orange-500 to-red-500'
    },
  ]

  return (
    <div className="p-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-5xl font-bold text-white mb-4">
          Welcome {user ? user.username : 'to Soulful Music'}
        </h1>
        <p className="text-xl text-spotify-white-secondary">
          AI-powered music recommendations based on weather and mood
        </p>
      </motion.div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link to={feature.link}>
              <div className="bg-spotify-gray-medium hover:bg-spotify-gray-light rounded-lg p-6 transition-all group cursor-pointer h-full">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-spotify-white-secondary">
                  {feature.description}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Trending Songs */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white flex items-center gap-2">
            <Music size={28} />
            Trending Now
          </h2>
          <Link to="/discover" className="text-spotify-green hover:underline">
            See all
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-spotify-gray-medium rounded-lg p-4 animate-pulse">
                <div className="w-full aspect-square bg-spotify-gray-lighter rounded-md mb-4" />
                <div className="h-4 bg-spotify-gray-lighter rounded mb-2" />
                <div className="h-3 bg-spotify-gray-lighter rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {trendingSongs.map((song, index) => (
              <SongCard key={song.id} song={song} index={index} />
            ))}
          </div>
        )}
      </div>

      {/* Call to Action */}
      {!user && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-spotify-green to-green-600 rounded-lg p-8 text-center"
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            Start Your Musical Journey
          </h3>
          <p className="text-white mb-6">
            Sign up now to save favorites, create playlists, and get personalized recommendations
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-black font-semibold px-8 py-3 rounded-full hover:scale-105 transition-transform"
          >
            Sign Up Free
          </Link>
        </motion.div>
      )}
    </div>
  )
}

export default Home
