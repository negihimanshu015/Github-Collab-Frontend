import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { codeReviewSchema } from '@/utils/validation'
import { DocumentationRequest } from '@/types/analysis'
import { useQuery } from '@tanstack/react-query'
import { getProjects } from '@/api/projects'
import CodeEditor from './CodeEditor'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import ErrorMessage from '@/components/common/ErrorMessage'
import AnalysisResult from './AnalysisResult'

interface DocumentationFormProps {
  onSubmit: (data: DocumentationRequest) => Promise<void>
  isLoading?: boolean
  error?: Error | null
  result?: string
}

export default function DocumentationForm({
  onSubmit,
  isLoading,
  error,
  result,
}: DocumentationFormProps) {
  const { data: projectsData } = useQuery({
    queryKey: ['projects'],
    queryFn: getProjects,
  })

  const projects = projectsData ?? []

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DocumentationRequest>({
    resolver: zodResolver(codeReviewSchema),
  })

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {error && (
          <ErrorMessage
            message={
              error instanceof Error ? error.message : 'An error occurred. Please try again.'
            }
          />
        )}
        <div className="space-y-2">
          <label htmlFor="project_id" className="text-sm font-medium">
            Project (Optional)
          </label>
          <select
            id="project_id"
            {...register('project_id')}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <option value="">None</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="code_snippet" className="text-sm font-medium">
            Code Snippet
          </label>
          <CodeEditor
            id="code_snippet"
            placeholder="Paste your code here..."
            {...register('code_snippet')}
            className={errors.code_snippet ? 'border-destructive' : ''}
          />
          {errors.code_snippet && (
            <p className="text-sm text-destructive">{errors.code_snippet.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <label htmlFor="context" className="text-sm font-medium">
            Context (Optional)
          </label>
          <Input
            id="context"
            placeholder="Additional context about the code..."
            {...register('context')}
          />
        </div>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Generating...' : 'Generate Documentation'}
        </Button>
      </form>

      {result && (
        <div className="mt-6">
          <AnalysisResult result={result} type="documentation" />
        </div>
      )}
    </div>
  )
}

