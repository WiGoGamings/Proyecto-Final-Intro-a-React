import { createContext } from 'react'
import type { PublicUser } from './storage'

export interface ActionResult {
  ok: boolean
  message?: string
}

export interface RegisterInput {
  username: string
  email: string
  password: string
}

export interface LoginInput {
  email: string
  password: string
}

export interface AuthContextValue {
  user: PublicUser | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (input: LoginInput) => Promise<ActionResult>
  register: (input: RegisterInput) => Promise<ActionResult>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
