import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { env } from '@/utils/env'
import { tokenManager } from '@/store/tokenManager'
import type { User } from '@/types'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  setUser: (user: User, token: string, refreshToken?: string) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      setUser: (user, token, refreshToken) => {
        tokenManager.token = token
        if (refreshToken) {
          tokenManager.refreshToken = refreshToken
          localStorage.setItem(env.refreshTokenKey, refreshToken)
        }
        set({ user, token, isAuthenticated: true })
      },
      clearAuth: () => {
        tokenManager.token = null
        tokenManager.refreshToken = null
        localStorage.removeItem(env.refreshTokenKey)
        set({ user: null, token: null, isAuthenticated: false })
      },
    }),
    {
      name: 'pms_auth_state',
      onRehydrateStorage: () => (state) => {
        if (state?.token) {
          tokenManager.token = state.token
        }
        const refreshToken = localStorage.getItem(env.refreshTokenKey)
        if (refreshToken) {
          tokenManager.refreshToken = refreshToken
        }
      },
    }
  )
)
