import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios'
import { API_BASE_URL, STORAGE_KEYS } from '@/utils/constants'

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add token
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
      localStorage.removeItem(STORAGE_KEYS.USER)
      // Redirect to login will be handled by the route guard
      window.location.href = '/login'
    }
    
    // Enhance error message with backend response details
    if (error.response?.data) {
      const data = error.response.data as any
      if (data.detail) {
        // FastAPI error format
        const detailMessage = typeof data.detail === 'string' 
          ? data.detail 
          : Array.isArray(data.detail) 
            ? data.detail.map((d: any) => d.msg || d.message || JSON.stringify(d)).join(', ')
            : JSON.stringify(data.detail)
        error.message = detailMessage
      } else if (data.message) {
        error.message = data.message
      } else if (data.error) {
        error.message = data.error
      }
    }
    
    return Promise.reject(error)
  }
)

export default apiClient

