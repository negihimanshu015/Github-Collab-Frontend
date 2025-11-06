import apiClient from './client'
import { ApiResponse } from '@/types/api'
import { Project, ProjectCreate } from '@/types/project'
import { Analysis } from '@/types/analysis'

export const createProject = async (
  data: ProjectCreate
): Promise<ApiResponse<Project>> => {
  const response = await apiClient.post<ApiResponse<Project>>('/api/v1/projects', data)
  return response.data
}

export const getProjects = async (): Promise<ApiResponse<Project[]>> => {
  const response = await apiClient.get<ApiResponse<Project[]>>('/api/v1/projects')
  return response.data
}

export const getProject = async (projectId: string): Promise<ApiResponse<Project>> => {
  const response = await apiClient.get<ApiResponse<Project>>(
    `/api/v1/projects/${projectId}`
  )
  return response.data
}

export const getProjectAnalyses = async (
  projectId: string
): Promise<ApiResponse<Analysis[]>> => {
  const response = await apiClient.get<ApiResponse<Analysis[]>>(
    `/api/v1/projects/${projectId}/analyses`
  )
  return response.data
}

export const deleteProject = async (projectId: string): Promise<void> => {
  await apiClient.delete(`/api/v1/projects/${projectId}`)
}

