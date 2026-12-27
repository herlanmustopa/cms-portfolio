import { create } from 'zustand'
import { sessionTokens } from '@/lib/sessionTokens'
import type { AuthUser } from '@/types'

interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  setAuth: (user: AuthUser, accessToken: string, refreshToken: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: !!sessionTokens.access(),
  setAuth: (user, accessToken, refreshToken) => {
    sessionTokens.save(accessToken, refreshToken)
    set({ user, isAuthenticated: true })
  },
  logout: () => {
    sessionTokens.clear()
    set({ user: null, isAuthenticated: false })
  },
}))
