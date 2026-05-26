import { useMemo, useState, type ReactNode } from 'react'
import {
  clearSession,
  getSessionUser,
  loginUser,
  registerUser,
  type PublicUser,
} from './storage'
import { AuthContext } from './auth-context'

interface ActionResult {
  ok: boolean
  message?: string
}

interface RegisterInput {
  username: string
  email: string
  password: string
}

interface LoginInput {
  email: string
  password: string
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(() => getSessionUser())

  async function login(input: LoginInput): Promise<ActionResult> {
    const result = await loginUser(input)
    if (!result.ok || !result.user) {
      return { ok: false, message: result.message }
    }

    setUser(result.user)
    return { ok: true }
  }

  async function register(input: RegisterInput): Promise<ActionResult> {
    const result = await registerUser(input)
    if (!result.ok || !result.user) {
      return { ok: false, message: result.message }
    }

    setUser(result.user)
    return { ok: true }
  }

  function logout() {
    clearSession()
    setUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading: false,
      login,
      register,
      logout,
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
