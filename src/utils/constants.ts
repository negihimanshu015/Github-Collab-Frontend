export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export const API_ENDPOINTS = {
  // Auth
  REGISTER: '/api/v1/auth/register',
  LOGIN: '/api/v1/auth/login',

  // Projects
  PROJECTS: '/api/v1/projects',
  PROJECT_ANALYSES: (projectId: string) => `/api/v1/projects/${projectId}/analyses`,

  // Analysis
  CODE_REVIEW: '/api/v1/analyze/code-review',
  DOCUMENTATION: '/api/v1/analyze/documentation',
  BUG_DETECTION: '/api/v1/analyze/bug-detection',
  REPOSITORY_ANALYZE: '/api/v1/repo/analyze-complete',

  // Repository
  USER_REPOS: '/api/v1/user/repos',
  REPO_CONTENT: '/api/v1/repo/content',

  // Codebase Query
  CODEBASE_QUERY: '/api/v1/query/codebase',

  // GitHub
  CREATE_ISSUE: '/api/v1/issues/create',
} as const

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'github_collab_access_token',
  USER: 'github_collab_user',
} as const

