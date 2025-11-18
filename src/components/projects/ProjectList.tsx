import { Project } from '@/types/project'
import ProjectCard from './ProjectCard'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { FolderOpen } from 'lucide-react'

interface ProjectListProps {
  projects: Project[]
  isLoading?: boolean
  onDeleteProject?: (projectId: string) => void
  deletingProjectId?: string | null
}

export default function ProjectList({
  projects,
  isLoading,
  onDeleteProject,
  deletingProjectId,
}: ProjectListProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-border/50 bg-card/50 py-16">
        <div className="mb-4 rounded-full bg-muted p-3">
          <FolderOpen className="h-6 w-6 text-muted-foreground" />
        </div>
        <p className="text-muted-foreground">No projects found. Create your first project!</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onDelete={onDeleteProject}
          isDeleting={deletingProjectId === project.id}
        />
      ))}
    </div>
  )
}

