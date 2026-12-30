import axios from 'axios'

export const api = axios.create({ baseURL: '/api' })

// Adds the login token to every request, so the backend knows who is asking.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})