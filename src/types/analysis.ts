export interface Analysis {
  id: string
  project_id: string
  analysis_type: 'code_review' | 'documentation' | 'bug_detection' | 'repository_analysis'
  code_snippet?: string
  context?: string
  result: string
  created_at: string
}

export interface CodeReviewRequest {
  code_snippet: string
  context?: string
  project_id?: string
}

export interface CodeReviewResponse {
  review: string
  suggestions: string[]
  score?: number
}

export interface DocumentationRequest {
  code_snippet: string
  context?: string
  project_id?: string
}

export interface DocumentationResponse {
  documentation: string
}

export interface BugDetectionRequest {
  code_snippet: string
  context?: string
  project_id?: string
}

export interface BugDetectionResponse {
  bugs: Array<{
    line: number
    severity: 'low' | 'medium' | 'high'
    description: string
    suggestion: string
  }>
  summary: string
}

export interface RepositoryAnalysisRequest {
  repo_url: string
  analysis_options?: {
    include_code_quality?: boolean
    include_security?: boolean
    include_architecture?: boolean
  }
}

export interface RepositoryAnalysisResponse {
  analysis: string
  code_quality?: {
    score: number
    issues: string[]
  }
  security?: {
    vulnerabilities: string[]
    recommendations: string[]
  }
  architecture?: {
    overview: string
    recommendations: string[]
  }
  statistics?: {
    total_files: number
    languages: { [key: string]: number }
    total_lines: number
  }
}

