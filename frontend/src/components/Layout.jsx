import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Player from './Player'

function Layout() {
  return (
    <div className="h-screen flex flex-col bg-spotify-black">
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-gradient-to-b from-spotify-gray-dark to-spotify-black pb-24">
          <Outlet />
        </main>
      </div>
      <Player />
    </div>
  )
}

export default Layout
