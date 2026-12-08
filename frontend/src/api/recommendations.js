import apiClient from './client'

export const recommendationsAPI = {
  getRecommendations: async (params) => {
    const response = await apiClient.post('/recommendations', params)
    return response.data
  },
  
  getWeatherRecommendations: async (location, mood = null, limit = 10) => {
    const response = await apiClient.get(`/recommendations/weather/${location}`, {
      params: { mood, limit }
    })
    return response.data
  },
  
  getMoodRecommendations: async (mood, limit = 10) => {
    const response = await apiClient.get(`/recommendations/mood/${mood}`, {
      params: { limit }
    })
    return response.data
  },
}
