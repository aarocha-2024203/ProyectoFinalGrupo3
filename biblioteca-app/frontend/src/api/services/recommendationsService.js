import { statisticsClient } from '../axiosClient'

export const getRecommendations = (category) =>
  statisticsClient.get(`/recommendations/${category}`)

export const getCategories = () =>
  statisticsClient.get('/recommendations/categories')