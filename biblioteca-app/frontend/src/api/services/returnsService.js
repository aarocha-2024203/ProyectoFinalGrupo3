import { libraryClient } from '../axiosClient'

export const getReturns = (params) =>
  libraryClient.get('/returns', { params })

export const createReturn = (data) =>
  libraryClient.post('/returns', data)