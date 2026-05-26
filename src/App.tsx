import { Link, Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './auth/useAuth'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AuthPage } from './pages/AuthPage'
import { HomePage } from './pages/HomePage'
import { ProfilePage } from './pages/ProfilePage'
import './App.css'

function App() {
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand" aria-label="Ir al inicio">
          twt-lite
        </Link>

        <nav className="topbar-nav" aria-label="Navegacion principal">
          <Link to="/">Inicio</Link>
          {isAuthenticated ? <Link to="/profile">Perfil</Link> : null}
        </nav>

        <div className="topbar-actions">
          {isAuthenticated && user ? (
            <>
              <span className="user-pill">@{user.username}</span>
              <button type="button" onClick={logout} className="ghost-btn">
                Cerrar sesion
              </button>
            </>
          ) : (
            <Link to="/auth" className="solid-btn">
              Entrar
            </Link>
          )}
        </div>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/auth"
            element={isAuthenticated ? <Navigate to="/profile" replace /> : <AuthPage />}
          />
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
