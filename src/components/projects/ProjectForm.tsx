import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { projectSchema } from '@/utils/validation'
import { ProjectCreate } from '@/types/project'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import ErrorMessage from '@/components/common/ErrorMessage'

interface ProjectFormProps {
  onSubmit: (data: ProjectCreate) => void
  isLoading?: boolean
  error?: Error | null
  onCancel?: () => void
}

export default function ProjectForm({ onSubmit, isLoading, error, onCancel }: ProjectFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectCreate>({
    resolver: zodResolver(projectSchema),
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <ErrorMessage
          message={
            error instanceof Error ? error.message : 'An error occurred. Please try again.'
          }
        />
      )}

      {/* Name */}
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium">
          Project Name
        </label>
        <Input
          id="name"
          placeholder="My Awesome Project"
          {...register('name')}
          className={errors.name ? 'border-destructive' : ''}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <label htmlFor="description" className="text-sm font-medium">
          Description (Optional)
        </label>
        <Input
          id="description"
          placeholder="A brief description of your project"
          {...register('description')}
        />
      </div>

      {/* GitHub Repo */}
      <div className="space-y-2">
        <label htmlFor="github_repo" className="text-sm font-medium">
          GitHub Repository URL
        </label>
        <Input
          id="github_repo"
          type="url"
          placeholder="https://github.com/owner/repo"
          {...register('github_repo')}
          className={errors.github_repo ? 'border-destructive' : ''}
        />
        {errors.github_repo && (
          <p className="text-sm text-destructive">{errors.github_repo.message}</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <Button type="submit" className="flex-1" disabled={isLoading}>
          {isLoading ? 'Creating...' : 'Create Project'}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}
