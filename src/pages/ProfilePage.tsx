import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { getRegisteredUsersCount } from '../auth/storage'

export function ProfilePage() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || !user) {
    return <Navigate to="/auth" replace />
  }

  return (
    <section className="panel profile-card">
      <p className="eyebrow">Ruta protegida</p>
      <h1>Perfil</h1>

      <div className="profile-grid">
        <div>
          <h2>Usuario</h2>
          <p>@{user.username}</p>
        </div>
        <div>
          <h2>Correo</h2>
          <p>{user.email}</p>
        </div>
        <div>
          <h2>Miembro desde</h2>
          <p>{new Date(user.createdAt).toLocaleDateString('es-MX')}</p>
        </div>
        <div>
          <h2>Cuentas registradas</h2>
          <p>{getRegisteredUsersCount()}</p>
        </div>
      </div>
    </section>
  )
}
