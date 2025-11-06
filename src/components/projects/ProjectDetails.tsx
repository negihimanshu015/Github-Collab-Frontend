import { useQuery } from '@tanstack/react-query'
import { getProject, getProjectAnalyses } from '@/api/projects'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { formatDate } from '@/utils/helpers'
import { ExternalLink } from 'lucide-react'
import { Analysis } from '@/types/analysis'
import MarkdownRenderer from '@/components/common/MarkdownRenderer'

interface ProjectDetailsProps {
  projectId: string
}

export default function ProjectDetails({ projectId }: ProjectDetailsProps) {
  const { data: project, isLoading: projectLoading } = useQuery({
    queryKey: ['project', projectId],
    queryFn: () => getProject(projectId),
  })

  const { data: analyses, isLoading: analysesLoading } = useQuery({
    queryKey: ['project-analyses', projectId],
    queryFn: () => getProjectAnalyses(projectId),
  })

  if (projectLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!project?.data) {
    return <div className="text-center py-12">Project not found</div>
  }

  const projectData = project.data
  const analysesData = analyses?.data || []

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>{projectData.name}</span>
            <a
              href={projectData.github_repo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline flex items-center gap-1"
            >
              <span>View on GitHub</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </CardTitle>
          {projectData.description && (
            <CardDescription>{projectData.description}</CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-medium">Repository:</span>{' '}
              <a
                href={projectData.github_repo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {projectData.github_repo_url}
              </a>
            </p>
            <p>
              <span className="font-medium">Created:</span> {formatDate(projectData.created_at)}
            </p>
            <p>
              <span className="font-medium">Last Updated:</span>{' '}
              {formatDate(projectData.updated_at)}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Analysis History</CardTitle>
          <CardDescription>
            {analysesData.length} {analysesData.length === 1 ? 'analysis' : 'analyses'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {analysesLoading ? (
            <LoadingSpinner />
          ) : analysesData.length === 0 ? (
            <p className="text-muted-foreground">No analyses yet. Create one from the Analysis page.</p>
          ) : (
            <div className="space-y-4">
              {analysesData.map((analysis: Analysis) => (
                <Card key={analysis.id} className="bg-muted/50">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {analysis.analysis_type.replace('_', ' ').toUpperCase()}
                    </CardTitle>
                    <CardDescription>{formatDate(analysis.created_at)}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <MarkdownRenderer content={analysis.result} />
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

