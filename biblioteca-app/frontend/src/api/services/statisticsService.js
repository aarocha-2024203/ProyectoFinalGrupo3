import { statisticsClient } from '../axiosClient'

export const getStatistics = () =>
  statisticsClient.get('/statistics')

export const getMostLoanedBooks = () =>
  statisticsClient.get('/statistics/most-loaned')

export const getLoansByCategory = () =>
  statisticsClient.get('/statistics/by-category')
