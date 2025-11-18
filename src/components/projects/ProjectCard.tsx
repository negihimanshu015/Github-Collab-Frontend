import { Link } from 'react-router-dom'
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card'
import { Project } from '@/types/project'
import { ExternalLink, ArrowRight, X, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface ProjectCardProps {
  project: Project
  onDelete?: (projectId: string) => void
  isDeleting?: boolean
}

export default function ProjectCard({ project, onDelete, isDeleting }: ProjectCardProps) {
  const handleDeleteClick = (event: React.MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
    if (!onDelete || isDeleting) return
    onDelete(project.id)
  }

  return (
    <Card className="group relative overflow-hidden border-border/50 bg-gradient-to-br from-card to-card/80 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <CardHeader className="relative z-10 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="line-clamp-1 text-base font-semibold">{project.name}</CardTitle>
          <div className="flex items-center gap-2">
            <a
              href={project.github_repo}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md p-1.5 transition hover:bg-primary/10"
              onClick={(event) => event.stopPropagation()}
            >
              <ExternalLink className="h-4 w-4 text-primary transition group-hover:text-accent" />
            </a>
            {onDelete && (
              <button
                type="button"
                onClick={handleDeleteClick}
                disabled={isDeleting}
                className="rounded-md p-1.5 text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                aria-label="Remove project"
              >
                {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <X className="h-4 w-4" />}
              </button>
            )}
          </div>
        </div>
        {project.description && (
          <CardDescription className="line-clamp-2 text-sm">{project.description}</CardDescription>
        )}
      </CardHeader>      
      <CardFooter className="relative z-10">
        <Link to={`/projects/${project.id}`} className="w-full">
          <Button variant="ghost" size="sm" className="w-full justify-between">
            <span>View Details</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}

