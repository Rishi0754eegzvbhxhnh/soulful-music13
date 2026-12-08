import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Cloud, MapPin, Thermometer, Droplets, Search, Smile } from 'lucide-react'
import SongCard from '../components/SongCard'
import { recommendationsAPI } from '../api/recommendations'
import toast from 'react-hot-toast'

function WeatherMusic() {
  const [location, setLocation] = useState('')
  const [recommendations, setRecommendations] = useState([])
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [mood, setMood] = useState('')

  const moods = ['Happy', 'Sad', 'Calm', 'Energetic', 'Romantic', 'Motivated', 'Relaxed']

  const handleGetRecommendations = async (e) => {
    e.preventDefault()
    
    if (!location.trim()) {
      toast.error('Please enter a location')
      return
    }

    setLoading(true)
    try {
      const response = await recommendationsAPI.getWeatherRecommendations(
        location,
        mood || null,
        12
      )
      
      setRecommendations(response.songs)
      setWeatherData(response.weather_data)
      toast.success('Recommendations loaded!')
    } catch (error) {
      toast.error('Could not fetch recommendations. Check your location or API key.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const getWeatherIcon = (condition) => {
    const icons = {
      'Clear': '☀️',
      'Clouds': '☁️',
      'Rain': '🌧️',
      'Drizzle': '🌦️',
      'Thunderstorm': '⛈️',
      'Snow': '❄️',
      'Mist': '🌫️',
      'Fog': '🌫️'
    }
    return icons[condition] || '🌤️'
  }

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <Cloud size={40} />
          Weather-Based Music
        </h1>
        <p className="text-xl text-spotify-white-secondary mb-8">
          Get AI-powered music recommendations based on your local weather
        </p>

        {/* Search Form */}
        <div className="bg-spotify-gray-medium rounded-lg p-6 mb-8">
          <form onSubmit={handleGetRecommendations} className="space-y-4">
            <div>
              <label className="block text-white font-medium mb-2">
                <MapPin size={18} className="inline mr-2" />
                Your Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter city name (e.g., London, New York)"
                className="w-full px-4 py-3 bg-spotify-gray-lighter text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-spotify-green"
              />
            </div>

            <div>
              <label className="block text-white font-medium mb-2">
                <Smile size={18} className="inline mr-2" />
                Current Mood (Optional)
              </label>
              <div className="flex flex-wrap gap-2">
                {moods.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMood(mood === m ? '' : m)}
                    className={`px-4 py-2 rounded-full transition-all ${
                      mood === m
                        ? 'bg-spotify-green text-black font-semibold'
                        : 'bg-spotify-gray-lighter text-white hover:bg-spotify-gray-light'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-spotify-green text-black font-semibold py-3 rounded-full hover:bg-spotify-green-dark transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                'Loading...'
              ) : (
                <>
                  <Search size={20} />
                  Get Recommendations
                </>
              )}
            </button>
          </form>
        </div>

        {/* Weather Info */}
        {weatherData && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg p-6 mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  {weatherData.location}
                </h3>
                <p className="text-xl text-blue-100 capitalize">
                  {weatherData.description}
                </p>
              </div>
              <div className="text-6xl">
                {getWeatherIcon(weatherData.condition)}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-white/10 rounded-lg p-3 backdrop-blur">
                <div className="flex items-center gap-2 text-white mb-1">
                  <Thermometer size={18} />
                  <span className="text-sm">Temperature</span>
                </div>
                <p className="text-2xl font-bold text-white">
                  {Math.round(weatherData.temperature)}°C
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-3 backdrop-blur">
                <div className="flex items-center gap-2 text-white mb-1">
                  <Droplets size={18} />
                  <span className="text-sm">Humidity</span>
                </div>
                <p className="text-2xl font-bold text-white">
                  {weatherData.humidity}%
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-3 backdrop-blur">
                <div className="flex items-center gap-2 text-white mb-1">
                  <Cloud size={18} />
                  <span className="text-sm">Condition</span>
                </div>
                <p className="text-2xl font-bold text-white">
                  {weatherData.condition}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Recommended Songs for You
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {recommendations.map((song, index) => (
                <SongCard key={song.id} song={song} showScore index={index} />
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default WeatherMusic
