import AppSnackbar from '../components/ui/AppSnackbar';
import { Navigate, Outlet } from 'react-router'
import Button from '../components/ui/Button'
import { getHomePath, useSession } from '../context/SessionContext'

function SessionPending() {
  const { status, sessionError, recuperarSesion } = useSession()

  return (
    <main className="form-page">
      <div className="form-page__content">
        {status === 'error' ? (
          <div className="panel">
            <h1>No pudimos comprobar tu sesión</h1>
            <AppSnackbar severity="error">{sessionError}</AppSnackbar>
            <Button onClick={recuperarSesion}>Reintentar</Button>
          </div>
        ) : <p role="status">Comprobando tu sesión…</p>}
      </div>
    </main>
  )
}

export function RequireSession({ roles }) {
  const { user, role, status } = useSession()
  if (status !== 'ready') return <SessionPending />
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(role)) return <Navigate to={getHomePath(role)} replace />
  return <Outlet />
}

export function GuestOnly() {
  const { user, role, status } = useSession()
  if (status !== 'ready') return <SessionPending />
  if (user) return <Navigate to={getHomePath(role)} replace />
  return <Outlet />
}
