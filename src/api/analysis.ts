import apiClient from './client'
import { ApiResponse } from '@/types/api'
import {
  CodeReviewRequest,
  CodeReviewResponse,
  DocumentationRequest,
  DocumentationResponse,
  BugDetectionRequest,
  BugDetectionResponse,
  RepositoryAnalysisRequest,
  RepositoryAnalysisResponse,
} from '@/types/analysis'

export const codeReview = async (data: CodeReviewRequest): Promise<CodeReviewResponse> => {
  const payload = {
    code: data.code_snippet,
    context: data.context,
    project_id: data.project_id ? Number(data.project_id) : undefined,
  }

  const response = await apiClient.post<CodeReviewResponse>('/api/v1/analyze/code-review', payload)
  return response.data
}

export const generateDocumentation = async (
  data: DocumentationRequest
): Promise<DocumentationResponse> => {
  const payload = {
    code: data.code_snippet,
    context: data.context,
    project_id: data.project_id ? Number(data.project_id) : undefined,
  }

  const response = await apiClient.post<DocumentationResponse>(
    '/api/v1/analyze/documentation',
    payload
  )
  return response.data
}


export const detectBugs = async (
  data: BugDetectionRequest
): Promise<BugDetectionResponse> => {
  const payload = {
    code: data.code_snippet,
    context: data.context,
    project_id: data.project_id ? Number(data.project_id) : undefined,
  }

  const response = await apiClient.post<BugDetectionResponse>(
    '/api/v1/analyze/bug-detection',
    payload
  )
  return response.data
}

export const analyzeRepository = async (
  data: RepositoryAnalysisRequest
): Promise<ApiResponse<RepositoryAnalysisResponse>> => {
  const response = await apiClient.post(
    '/api/v1/repo/analyze-complete',
    data
  )

  const payload = response.data as any

  // Normalize backend response to RepositoryAnalysisResponse
  const normalized: RepositoryAnalysisResponse = {
    analysis: payload?.data?.overall_analysis ?? payload?.overall_analysis ?? payload?.data?.analysis ?? payload?.analysis ?? '',
    statistics: ((): RepositoryAnalysisResponse['statistics'] => {
      const filesAnalyzed = payload?.data?.files_analyzed ?? payload?.files_analyzed
      if (typeof filesAnalyzed === 'number') {
        return { total_files: filesAnalyzed, languages: {}, total_lines: 0 }
      }
      return undefined
    })(),
  }

  return { data: normalized }
}

