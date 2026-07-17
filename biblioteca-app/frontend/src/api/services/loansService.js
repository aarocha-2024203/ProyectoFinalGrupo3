import { libraryClient } from '../axiosClient'

export const getLoans = (params) =>
  libraryClient.get('/loans', { params })

export const createLoan = (data) =>
  libraryClient.post('/loans', data)

export const getLoanById = (id) =>
  libraryClient.get(`/loans/${id}`)