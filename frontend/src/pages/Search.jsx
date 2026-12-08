import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search as SearchIcon } from 'lucide-react'
import SongCard from '../components/SongCard'
import { songsAPI } from '../api/songs'

function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query.trim()) return

    setLoading(true)
    setSearched(true)
    try {
      const songs = await songsAPI.searchSongs(query)
      setResults(songs)
    } catch (error) {
      console.error('Search error:', error)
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
          <SearchIcon size={40} />
          Search
        </h1>
        <p className="text-xl text-spotify-white-secondary mb-8">
          Find your favorite songs and artists
        </p>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="relative max-w-2xl">
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-spotify-white-secondary" size={20} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for songs, artists, or albums..."
              className="w-full pl-12 pr-4 py-4 bg-spotify-gray-medium text-white rounded-full focus:outline-none focus:ring-2 focus:ring-spotify-green text-lg"
            />
          </div>
        </form>

        {/* Results */}
        {loading && (
          <div className="text-center py-12">
            <div className="text-spotify-white-secondary text-lg">Searching...</div>
          </div>
        )}

        {!loading && searched && results.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-spotify-white-secondary text-lg">No results found</p>
          </div>
        )}

        {!loading && results.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">
              Found {results.length} result{results.length !== 1 ? 's' : ''}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {results.map((song, index) => (
                <SongCard key={song.id} song={song} index={index} />
              ))}
            </div>
          </div>
        )}

        {!searched && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎵</div>
            <p className="text-spotify-white-secondary text-lg">
              Start searching for music
            </p>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default Search
