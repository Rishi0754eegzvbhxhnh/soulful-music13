import apiClient from './client'

export const playlistsAPI = {
  getPlaylists: async () => {
    const response = await apiClient.get('/playlists')
    return response.data
  },
  
  getPlaylist: async (id) => {
    const response = await apiClient.get(`/playlists/${id}`)
    return response.data
  },
  
  createPlaylist: async (data) => {
    const response = await apiClient.post('/playlists', data)
    return response.data
  },
  
  updatePlaylist: async (id, data) => {
    const response = await apiClient.put(`/playlists/${id}`, data)
    return response.data
  },
  
  deletePlaylist: async (id) => {
    const response = await apiClient.delete(`/playlists/${id}`)
    return response.data
  },
  
  addSongToPlaylist: async (playlistId, songId) => {
    const response = await apiClient.post(`/playlists/${playlistId}/songs`, { song_id: songId })
    return response.data
  },
  
  removeSongFromPlaylist: async (playlistId, songId) => {
    const response = await apiClient.delete(`/playlists/${playlistId}/songs/${songId}`)
    return response.data
  },
}
