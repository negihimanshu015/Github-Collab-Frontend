import apiClient from './client'
import { ApiResponse } from '@/types/api'

export interface CodebaseQueryRequest {
  query: string
  repo_url?: string
  context?: string
}

export interface CodebaseQueryResponse {
  answer: string
  sources?: string[]
}

export const queryCodebase = async (
  data: CodebaseQueryRequest
): Promise<ApiResponse<CodebaseQueryResponse>> => {
  const response = await apiClient.post<ApiResponse<CodebaseQueryResponse>>(
    '/api/v1/query/codebase',
    data
  )
  return response.data
}

