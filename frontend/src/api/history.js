import apiClient from './client'

export const historyAPI = {
  getHistory: async (limit = 50) => {
    const response = await apiClient.get('/history', { params: { limit } })
    return response.data
  },
  
  addToHistory: async (songId, durationPlayed = 0, context = '') => {
    const response = await apiClient.post(`/history/${songId}`, {
      duration_played: durationPlayed,
      context
    })
    return response.data
  },
}
