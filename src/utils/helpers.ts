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

/** 
 * Normalizes any GitHub-like input to a proper full URL:
 * - github.com/a/b  → https://github.com/a/b
 * - https:/github.com/a/b → https://github.com/a/b
 * - owner/repo → https://github.com/owner/repo
 */
export function normalizeGithubUrl(input: string): string {
  let url = input.trim()

  // Convert any http to https
  url = url.replace(/^http:\/\//, "https://")

  // Fix cases like https:/github.com
  url = url.replace(/^https:\/*/, "https://")

  // Fix triple slash issues like https:///github.com
  url = url.replace(/^https:\/{3,}/, "https://")

  // owner/repo → full URL
  if (!url.startsWith("http")) {
    const parts = url.split("/")
    if (parts.length === 2) {
      return `https://github.com/${parts[0]}/${parts[1]}`
    }
  }

  return url.replace(/\/+$/, "")
}