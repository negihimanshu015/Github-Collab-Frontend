import { useAuthStore, useIsAuthenticated } from '@/store/authStore'
import { login as loginApi, register as registerApi } from '@/api/auth'
import { UserLogin, UserCreate } from '@/types/auth'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

export const useAuth = () => {
  const { login, logout, user } = useAuthStore()
  const isAuthenticated = useIsAuthenticated()
  const navigate = useNavigate()

  const loginMutation = useMutation({
    mutationFn: (data: UserLogin) => loginApi(data),
    onSuccess: (response) => {
      if (response.data && 'access_token' in response.data) {
        const { access_token, token_type, ...userData } = response.data
        login(userData as any, access_token)
        navigate('/dashboard')
      }
    },
  })

  const registerMutation = useMutation({
    mutationFn: (data: UserCreate) => registerApi(data),
    onSuccess: (response) => {
      if (response.data && 'access_token' in response.data) {
        const { access_token, token_type, ...userData } = response.data
        login(userData as any, access_token)
        navigate('/dashboard')
      }
    },
    onError: (error: any) => {
      console.error('Registration error:', error)
    },
  })

  return {
    user,
    isAuthenticated,
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    logout,
    isLoading: loginMutation.isPending || registerMutation.isPending,
    error: loginMutation.error || registerMutation.error,
  }
}

