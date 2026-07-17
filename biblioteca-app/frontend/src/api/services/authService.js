import { authClient } from '../axiosClient'

export const login = (credentials) =>
  authClient.post('/auth/login', credentials)

export const register = (data) =>
  authClient.post('/auth/register', data)

export const getProfile = () =>
  authClient.get('/auth/profile')