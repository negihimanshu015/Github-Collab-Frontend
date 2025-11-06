import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema } from '@/utils/validation'
import { UserCreate } from '@/types/auth'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import ErrorMessage from '@/components/common/ErrorMessage'
import { useAuth } from '@/hooks/useAuth'

export default function RegisterForm() {
  const { register: registerUser, isLoading, error } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserCreate>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = (data: UserCreate) => {
    registerUser(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <ErrorMessage
          message={
            error instanceof Error
              ? error.message || 'An error occurred during registration. Please try again.'
              : typeof error === 'string'
              ? error
              : 'An error occurred during registration. Please try again.'
          }
        />
      )}
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
          {...register('email')}
          className={errors.email ? 'border-destructive' : ''}
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <label htmlFor="password" className="text-sm font-medium">
          Password
        </label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          {...register('password')}
          className={errors.password ? 'border-destructive' : ''}
        />
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <label htmlFor="github_username" className="text-sm font-medium">
          GitHub Username
        </label>
        <Input
          id="github_username"
          type="text"
          placeholder="your-username"
          {...register('github_username')}
          className={errors.github_username ? 'border-destructive' : ''}
        />
        {errors.github_username && (
          <p className="text-sm text-destructive">{errors.github_username.message}</p>
        )}
      </div>
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Registering...' : 'Register'}
      </Button>
    </form>
  )
}

