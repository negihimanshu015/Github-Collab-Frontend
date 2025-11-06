export interface User {
  id: string
  email: string
  github_username: string
  created_at: string
}

export interface Token {
  access_token: string
  token_type: string
}

export interface UserCreate {
  email: string
  password: string
  github_username: string
}

export interface UserLogin {
  email: string
  password: string
}

