import { statisticsClient } from '../axiosClient'

export const getSummary = () =>
  statisticsClient.get('/summary')
