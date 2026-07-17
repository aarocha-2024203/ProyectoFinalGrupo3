import { libraryClient } from '../axiosClient'

export const getBooks = (params) =>
  libraryClient.get('/books', { params })

export const getBookById = (id) =>
  libraryClient.get(`/books/${id}`)

export const createBook = (data) =>
  libraryClient.post('/books', data)

export const updateBook = (id, data) =>
  libraryClient.put(`/books/${id}`, data)

export const deleteBook = (id) =>
  libraryClient.delete(`/books/${id}`)

export const getAvailableBooks = () =>
  libraryClient.get('/books', { params: { available: true } })