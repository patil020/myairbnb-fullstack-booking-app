import axios from 'axios'
import { config } from '../config'

// axios instance
const api = axios.create({
  baseURL: config.serverURL,
})

// attach token automatically
api.interceptors.request.use((req) => {
  const token = sessionStorage.getItem('token')
  if (token) {
    req.headers.Authorization = `Bearer ${token}`
  }
  return req
})

//centralized response + error handling
api.interceptors.response.use(
  (response) => {
    const data = response.data

    // our backend error format: { status:'error', error:'...' }
    if (data && data.status === 'error') {
      const err = new Error(data.error || 'Request failed')
      err.backend = data
      throw err
    }
    return response
  },
  (error) => {
    const status = error?.response?.status
    const backendMsg = error?.response?.data?.error

    // auto logout on invalid/expired token
    if (status === 401) {
      sessionStorage.removeItem('firstName')
      sessionStorage.removeItem('lastName')
      sessionStorage.removeItem('token')
      window.location.href = '/'//send to login page okay ji 
    }

    error.message = backendMsg || error.message || 'Server error'
    throw error
  }
)

export default api
