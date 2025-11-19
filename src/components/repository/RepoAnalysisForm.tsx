import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { repositoryAnalysisSchema } from '@/utils/validation'
import { RepositoryAnalysisRequest } from '@/types/analysis'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import ErrorMessage from '@/components/common/ErrorMessage'
import { useEffect } from 'react'

interface RepoAnalysisFormProps {
  onSubmit: (data: RepositoryAnalysisRequest) => Promise<void>
  isLoading?: boolean
  error?: Error | null
  defaultRepoUrl?: string
}

export default function RepoAnalysisForm({
  onSubmit,
  isLoading,
  error,
  defaultRepoUrl,
}: RepoAnalysisFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<RepositoryAnalysisRequest>({
    resolver: zodResolver(repositoryAnalysisSchema),
    defaultValues: {
      repo_url: defaultRepoUrl || ""
    }
  })

  useEffect(() => {
    if (defaultRepoUrl) {
      setValue("repo_url", defaultRepoUrl)
    }
  }, [defaultRepoUrl, setValue])

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <ErrorMessage
          message={error instanceof Error ? error.message : 'An error occurred. Please try again.'}
        />
      )}

      <div className="space-y-2">
        <label htmlFor="repo_url" className="text-sm font-medium">
          GitHub Repository URL
        </label>

        <Input
          id="repo_url"
          type="url"
          placeholder="https://github.com/owner/repo"
          {...register('repo_url')}
          className={errors.repo_url ? 'border-destructive' : ''}
        />

        {errors.repo_url && (
          <p className="text-sm text-destructive">{errors.repo_url.message}</p>
        )}
      </div>

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? 'Analyzing Repository...' : 'Analyze Repository'}
      </Button>
    </form>
  )
}
