import axios from 'axios'

const authClient = axios.create({
  baseURL: import.meta.env.VITE_AUTH_API,
  headers: {
    'Content-Type': 'application/json',
  },
})

const libraryClient = axios.create({
  baseURL: import.meta.env.VITE_LIBRARY_API,
  headers: {
    'Content-Type': 'application/json',
  },
})

const statisticsClient = axios.create({
  baseURL: import.meta.env.VITE_STATISTICS_API,
  headers: {
    'Content-Type': 'application/json',
  },
})

const addAuthInterceptor = (client) => {
  client.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    },
    (error) => Promise.reject(error)
  )

  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        window.location.href = '/login'
      }
      return Promise.reject(error)
    }
  )
}

addAuthInterceptor(libraryClient)
addAuthInterceptor(statisticsClient)

export { authClient, libraryClient, statisticsClient }