import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card'
import { Project } from '@/types/project'
import { formatDate } from '@/utils/helpers'
import { ExternalLink } from 'lucide-react'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{project.name}</span>
          <a
            href={project.github_repo_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </CardTitle>
        {project.description && <CardDescription>{project.description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Created: {formatDate(project.created_at)}
        </p>
      </CardContent>
      <CardFooter>
        <Link to={`/projects/${project.id}`} className="text-sm text-primary hover:underline">
          View Details →
        </Link>
      </CardFooter>
    </Card>
  )
}

