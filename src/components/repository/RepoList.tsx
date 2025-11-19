import { useQuery } from '@tanstack/react-query'
import { getUserRepos, GitHubRepo } from '@/api/repository'
import { useAuthStore } from '@/store/authStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { ExternalLink, Star, GitFork } from 'lucide-react'

interface RepoListProps {
  onSelectRepo?: (repo: GitHubRepo) => void
}

export default function RepoList({ onSelectRepo }: RepoListProps) {
  const { user } = useAuthStore()
  const username = user?.github_username || ''

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['user-repos', username],
    queryFn: () => getUserRepos(username),
    enabled: !!username,
  })

  const repos = data?.data || []

  if (!username) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">
          GitHub username not found. Please log out and log back in, or update your profile.
        </p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="text-center py-12 text-destructive">
        <p>Error loading repositories: {error instanceof Error ? error.message : 'Unknown error'}</p>
      </div>
    )
  }

  if (repos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No repositories found.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {repos.map((repo) => (
        <Card
          key={repo.id}
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => onSelectRepo?.(repo)}
        >
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="truncate">{repo.name}</span>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-primary hover:underline"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </CardTitle>
            {repo.description && <CardDescription>{repo.description}</CardDescription>}
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4" />
                <span>{repo.stargazers_count}</span>
              </div>
              <div className="flex items-center gap-1">
                <GitFork className="h-4 w-4" />
                <span>{repo.forks_count}</span>
              </div>
              {repo.language && <span>{repo.language}</span>}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

