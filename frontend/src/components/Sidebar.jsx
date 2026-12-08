import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Compass, Search, Cloud, Smile, Library, Heart, ListMusic, Clock, Settings, LogOut } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import toast from 'react-hot-toast'

function Sidebar() {
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
  }

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Discover', path: '/discover', icon: Compass },
    { name: 'Search', path: '/search', icon: Search },
    { name: 'Weather Music', path: '/weather', icon: Cloud },
    { name: 'Mood Music', path: '/mood', icon: Smile },
  ]

  const libraryItems = user ? [
    { name: 'My Library', path: '/library', icon: Library },
    { name: 'Favorites', path: '/favorites', icon: Heart },
    { name: 'Playlists', path: '/playlists', icon: ListMusic },
    { name: 'Recently Played', path: '/history', icon: Clock },
  ] : []

  return (
    <aside className="w-64 bg-spotify-black flex flex-col border-r border-spotify-gray-light">
      {/* Logo */}
      <div className="p-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <span className="text-spotify-green">🎵</span>
          Soulful Music
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-spotify-gray-light text-white'
                  : 'text-spotify-white-secondary hover:text-white hover:bg-spotify-gray-medium'
              }`
            }
          >
            <item.icon size={22} />
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}

        {user && (
          <>
            <div className="pt-4 pb-2 px-4">
              <h3 className="text-xs font-semibold text-spotify-white-secondary uppercase tracking-wider">
                Your Library
              </h3>
            </div>

            {libraryItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-spotify-gray-light text-white'
                      : 'text-spotify-white-secondary hover:text-white hover:bg-spotify-gray-medium'
                  }`
                }
              >
                <item.icon size={22} />
                <span className="font-medium">{item.name}</span>
              </NavLink>
            ))}
          </>
        )}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-spotify-gray-light">
        {user ? (
          <div className="space-y-2">
            <div className="text-sm text-white font-medium">
              {user.username}
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-spotify-white-secondary hover:text-white transition-colors"
            >
              <LogOut size={18} />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <NavLink
              to="/login"
              className="block w-full text-center py-2 px-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform"
            >
              Log in
            </NavLink>
            <NavLink
              to="/register"
              className="block w-full text-center py-2 px-4 rounded-full border border-spotify-gray-lighter text-white font-semibold hover:border-white transition-colors"
            >
              Sign up
            </NavLink>
          </div>
        )}
      </div>
    </aside>
  )
}

export default Sidebar
