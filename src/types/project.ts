export interface Project {
  id: string
  name: string
  description: string | null
  github_repo: string
  user_id: string
  created_at: string
  updated_at: string
}

export interface ProjectCreate {
  name: string
  description?: string
  github_repo: string
}

