import axios from 'axios'
import { env } from '@/utils/env'

const api = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeout,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(env.authTokenKey)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(env.authTokenKey)
      localStorage.removeItem(env.refreshTokenKey)
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
