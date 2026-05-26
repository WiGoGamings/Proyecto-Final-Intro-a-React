import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'

type Mode = 'login' | 'register'

export function AuthPage() {
  const { login, register } = useAuth()
  const [mode, setMode] = useState<Mode>('login')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    const result =
      mode === 'register'
        ? await register({ username, email, password })
        : await login({ email, password })

    setIsSubmitting(false)

    if (!result.ok) {
      setError(result.message ?? 'No fue posible continuar.')
      return
    }

    navigate(from ?? '/profile', { replace: true })
  }

  return (
    <section className="auth-card">
      <header>
        <p className="eyebrow">Acceso seguro</p>
        <h1>{mode === 'login' ? 'Iniciar sesion' : 'Crear cuenta'}</h1>
        <p>
          {mode === 'login'
            ? 'Ingresa con tu correo y continua en tu timeline.'
            : 'Registrate para publicar y acceder a rutas privadas.'}
        </p>
      </header>

      <form onSubmit={handleSubmit} className="auth-form">
        {mode === 'register' ? (
          <label>
            Nombre de usuario
            <input
              type="text"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              minLength={3}
              required
            />
          </label>
        ) : null}

        <label>
          Correo electronico
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <label>
          Contrasena
          <input
            type="password"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
          />
        </label>

        {error ? <p className="form-error">{error}</p> : null}

        <button type="submit" className="solid-btn" disabled={isSubmitting}>
          {isSubmitting
            ? 'Validando...'
            : mode === 'login'
              ? 'Iniciar sesion'
              : 'Crear y entrar'}
        </button>
      </form>

      <button
        type="button"
        className="ghost-btn switch-mode"
        onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
      >
        {mode === 'login'
          ? 'No tienes cuenta? Registrate'
          : 'Ya tienes cuenta? Inicia sesion'}
      </button>
    </section>
  )
}
