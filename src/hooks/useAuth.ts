import { useAuthStore } from '@/store/authStore'

export function useAuth() {
  const { user, token, isAuthenticated, setUser, clearAuth } = useAuthStore()
  return { user, token, isAuthenticated, setUser, clearAuth }
}
