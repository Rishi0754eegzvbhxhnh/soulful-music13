import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Layout from './components/Layout'
import Home from './pages/Home'
import Discover from './pages/Discover'
import Search from './pages/Search'
import WeatherMusic from './pages/WeatherMusic'
import MoodMusic from './pages/MoodMusic'
import Library from './pages/Library'
import Favorites from './pages/Favorites'
import Playlists from './pages/Playlists'
import PlaylistDetails from './pages/PlaylistDetails'
import History from './pages/History'
import Login from './pages/Login'
import Register from './pages/Register'
import { useAuthStore } from './store/authStore'

function PrivateRoute({ children }) {
  const { user } = useAuthStore()
  return user ? children : <Navigate to="/login" />
}

function App() {
  return (
    <Router>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#282828',
            color: '#fff',
            border: '1px solid #3e3e3e',
          },
          success: {
            iconTheme: {
              primary: '#1DB954',
              secondary: '#fff',
            },
          },
        }}
      />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="discover" element={<Discover />} />
          <Route path="search" element={<Search />} />
          <Route path="weather" element={<WeatherMusic />} />
          <Route path="mood" element={<MoodMusic />} />
          
          <Route path="library" element={<PrivateRoute><Library /></PrivateRoute>} />
          <Route path="favorites" element={<PrivateRoute><Favorites /></PrivateRoute>} />
          <Route path="playlists" element={<PrivateRoute><Playlists /></PrivateRoute>} />
          <Route path="playlists/:id" element={<PrivateRoute><PlaylistDetails /></PrivateRoute>} />
          <Route path="history" element={<PrivateRoute><History /></PrivateRoute>} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
