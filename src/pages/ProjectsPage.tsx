import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getProjects, createProject, deleteProject } from '@/api/projects'
import { ProjectCreate } from '@/types/project'
import ProjectList from '@/components/projects/ProjectList'
import ProjectForm from '@/components/projects/ProjectForm'
import Modal from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Plus } from 'lucide-react'

export default function ProjectsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(null)
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: getProjects,
  })

  const createMutation = useMutation({
    mutationFn: createProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      setIsModalOpen(false)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteProject,
    onMutate: (projectId: string) => {
      setDeletingProjectId(projectId)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
    },
    onSettled: () => {
      setDeletingProjectId(null)
    },
  })

  const handleSubmit = (data: ProjectCreate) => {
    createMutation.mutate(data)
  }

  const projects = data ?? []

  const handleDelete = (projectId: string) => {
    const confirmRemoval = window.confirm('Remove this project? This cannot be undone.')
    if (!confirmRemoval) return
    deleteMutation.mutate(projectId)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">
            Manage your GitHub projects and track their analyses
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="w-full gap-2 sm:w-auto">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      <ProjectList
        projects={projects}
        isLoading={isLoading}
        onDeleteProject={handleDelete}
        deletingProjectId={deletingProjectId}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Project"
      >
        <ProjectForm
          onSubmit={handleSubmit}
          isLoading={createMutation.isPending}
          error={createMutation.error as Error | null}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  )
}

