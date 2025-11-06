import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getProjects, createProject } from '@/api/projects'
import { ProjectCreate } from '@/types/project'
import ProjectList from '@/components/projects/ProjectList'
import ProjectForm from '@/components/projects/ProjectForm'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import { Plus } from 'lucide-react'

export default function ProjectsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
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

  const handleSubmit = (data: ProjectCreate) => {
    createMutation.mutate(data)
  }

  const projects = data?.data || []

  return (
    <div className="container py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground mt-2">
            Manage your GitHub projects and track their analyses
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>

      <ProjectList projects={projects} isLoading={isLoading} />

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

