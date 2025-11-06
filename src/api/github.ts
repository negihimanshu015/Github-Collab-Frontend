import apiClient from './client'
import { ApiResponse } from '@/types/api'

export interface CreateIssueRequest {
  repo_url: string
  title: string
  body: string
  labels?: string[]
}

export interface GitHubIssue {
  id: number
  number: number
  title: string
  body: string
  state: string
  html_url: string
}

export const createIssue = async (
  data: CreateIssueRequest
): Promise<ApiResponse<GitHubIssue>> => {
  const response = await apiClient.post<ApiResponse<GitHubIssue>>(
    '/api/v1/issues/create',
    data
  )
  return response.data
}

