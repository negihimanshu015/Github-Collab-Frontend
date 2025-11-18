import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function validateGitHubUrl(url: string): boolean {
  const githubUrlRegex = /^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/
  return githubUrlRegex.test(url)
}

export function extractRepoInfo(url: string): { owner: string; repo: string } | null {
  const match = url.match(/^https:\/\/github\.com\/([\w-]+)\/([\w.-]+)$/)
  if (match) {
    return { owner: match[1], repo: match[2] }
  }
  return null
}

export function toFullName(url: string): string {
  const parts = url.replace(/\/+$/, "").split("/");
  return `${parts[parts.length - 2]}/${parts[parts.length - 1]}`;
}
