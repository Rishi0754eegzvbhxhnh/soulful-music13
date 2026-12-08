import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Library as LibraryIcon, Heart, ListMusic, Clock } from 'lucide-react'

function Library() {
  const sections = [
    {
      title: 'Favorites',
      icon: Heart,
      link: '/favorites',
      color: 'from-red-500 to-pink-500',
      description: 'Songs you love'
    },
    {
      title: 'Playlists',
      icon: ListMusic,
      link: '/playlists',
      color: 'from-green-500 to-emerald-500',
      description: 'Your custom playlists'
    },
    {
      title: 'Recently Played',
      icon: Clock,
      link: '/history',
      color: 'from-blue-500 to-cyan-500',
      description: 'Your listening history'
    },
  ]

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
          <LibraryIcon size={40} />
          Your Library
        </h1>
        <p className="text-xl text-spotify-white-secondary mb-8">
          Access all your music in one place
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={section.link}>
                <div className="bg-spotify-gray-medium hover:bg-spotify-gray-light rounded-lg p-8 transition-all group cursor-pointer h-full">
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${section.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <section.icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    {section.title}
                  </h3>
                  <p className="text-spotify-white-secondary">
                    {section.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Library
