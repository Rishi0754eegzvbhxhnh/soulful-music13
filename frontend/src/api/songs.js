import apiClient from './client'

export const songsAPI = {
  getSongs: async (params = {}) => {
    const response = await apiClient.get('/songs', { params })
    return response.data
  },
  
  getSong: async (id) => {
    const response = await apiClient.get(`/songs/${id}`)
    return response.data
  },
  
  searchSongs: async (search) => {
    const response = await apiClient.get('/songs', { params: { search } })
    return response.data
  },
  
  getTrendingSongs: async (limit = 10) => {
    const response = await apiClient.get('/songs/trending', { params: { limit } })
    return response.data
  },
}
