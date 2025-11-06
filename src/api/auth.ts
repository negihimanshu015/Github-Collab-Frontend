import apiClient from './client'
import { ApiResponse } from '@/types/api'
import { User, UserCreate, UserLogin, Token } from '@/types/auth'

// Backend response format
interface BackendAuthResponse {
  access_token: string
  token_type: string
  user_id: number
  email: string
  github_username?: string
}

export const register = async (data: UserCreate): Promise<ApiResponse<User & Token>> => {
  const response = await apiClient.post<BackendAuthResponse>(
    '/api/v1/auth/register',
    data
  )
  
  // Transform backend response to frontend format
  const backendData = response.data
  const frontendData: User & Token = {
    id: String(backendData.user_id),
    email: backendData.email,
    github_username: backendData.github_username || '',
    created_at: new Date().toISOString(),
    access_token: backendData.access_token,
    token_type: backendData.token_type,
  }
  
  return { data: frontendData }
}

export const login = async (data: UserLogin): Promise<ApiResponse<User & Token>> => {
  const response = await apiClient.post<BackendAuthResponse>(
    '/api/v1/auth/login',
    data
  )
  
  // Transform backend response to frontend format
  const backendData = response.data
  const frontendData: User & Token = {
    id: String(backendData.user_id),
    email: backendData.email,
    github_username: backendData.github_username || '',
    created_at: new Date().toISOString(),
    access_token: backendData.access_token,
    token_type: backendData.token_type,
  }
  
  return { data: frontendData }
}

