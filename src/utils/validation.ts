import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  github_username: z.string().min(1, 'GitHub username is required'),
})

export const projectSchema = z.object({
  name: z.string().min(1, 'Project name is required'),
  description: z.string().optional(),
  github_repo_url: z
    .string()
    .url('Invalid URL')
    .refine(
      (url) => /^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(url),
      'Must be a valid GitHub repository URL'
    ),
})

export const codeReviewSchema = z.object({
  code_snippet: z.string().min(1, 'Code snippet is required'),
  context: z.string().optional(),
  project_id: z.string().optional(),
})

export const repositoryAnalysisSchema = z.object({
  repo_url: z
    .string()
    .url('Invalid URL')
    .refine(
      (url) => /^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(url),
      'Must be a valid GitHub repository URL'
    ),
})

export const issueSchema = z.object({
  repo_url: z
    .string()
    .url('Invalid URL')
    .refine(
      (url) => /^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(url),
      'Must be a valid GitHub repository URL'
    ),
  title: z.string().min(1, 'Title is required'),
  body: z.string().min(1, 'Body is required'),
  labels: z.array(z.string()).optional(),
})

export const querySchema = z.object({
  query: z.string().min(1, 'Query is required'),
  repo_url: z.string().url('Invalid URL').optional(),
  context: z.string().optional(),
})

