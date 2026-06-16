import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import api from '@/services/api'
import { useAuthStore } from '@/store/authStore'
import type { LoginCredentials, AuthResponse, User } from '@/types'

export function useAuth() {
  const { user, token, isAuthenticated, setUser, clearAuth } = useAuthStore()
  return { user, token, isAuthenticated, setUser, clearAuth }
}

export function useLoginMutation() {
  const { setUser } = useAuthStore()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      const { data } = await api.post<AuthResponse>('/auth/login', credentials)
      return data
    },
    onSuccess: (data) => {
      setUser(data.user, data.access_token, data.refresh_token)
      navigate('/dashboard')
    },
  })
}

export function useLogoutMutation() {
  const { clearAuth } = useAuthStore()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async () => {
      try {
        await api.post('/auth/logout')
      } catch {
        // proceed with local logout regardless
      }
    },
    onSettled: () => {
      clearAuth()
      queryClient.clear()
      navigate('/login')
    },
  })
}

export function useCurrentUser() {
  const { isAuthenticated } = useAuthStore()

  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const { data } = await api.get<User>('/auth/me')
      return data
    },
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 10,
  })
}

export function useRequireAuth() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  if (!isAuthenticated) {
    navigate('/login', { replace: true })
  }

  return isAuthenticated
}

export function useErrorMessage(error: unknown): string {
  if (!error) return ''
  const axiosError = error as { response?: { data?: { message?: string; detail?: string } }; message?: string }
  return (
    axiosError.response?.data?.message ??
    axiosError.response?.data?.detail ??
    axiosError.message ??
    'An unexpected error occurred.'
  )
}
