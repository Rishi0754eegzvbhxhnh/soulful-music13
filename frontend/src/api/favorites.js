import apiClient from './client'

export const favoritesAPI = {
  getFavorites: async () => {
    const response = await apiClient.get('/favorites')
    return response.data
  },
  
  addFavorite: async (songId) => {
    const response = await apiClient.post(`/favorites/${songId}`)
    return response.data
  },
  
  removeFavorite: async (songId) => {
    const response = await apiClient.delete(`/favorites/${songId}`)
    return response.data
  },
  
  checkFavorite: async (songId) => {
    const response = await apiClient.get(`/favorites/check/${songId}`)
    return response.data
  },
}
