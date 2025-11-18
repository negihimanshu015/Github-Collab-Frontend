import apiClient from './client'
import { ApiResponse } from '@/types/api'

export interface GitHubRepo {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
  default_branch: string
}

export interface RepoContent {
  name: string
  path: string
  type: 'file' | 'dir'
  size?: number
  content?: string
  sha: string
  url: string
}

export const getUserRepos = async (
  username: string
): Promise<ApiResponse<GitHubRepo[]>> => {
  const response = await apiClient.get<ApiResponse<GitHubRepo[]>>(
    `/api/v1/user/repos?username=${username}`
  )
  return response.data
}

export const getRepoContent = async (
  repo: string,  
  path: string = ''
): Promise<ApiResponse<RepoContent[]>> => {
  const response = await apiClient.get<ApiResponse<RepoContent[]>>(
    '/api/v1/repo/content',
    {
      params: {
        repo_url: repo,
        path: path || ''
      }
    }
  );

  return response.data;
};

