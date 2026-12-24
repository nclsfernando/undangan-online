import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../lib/auth-context'

export default function ProtectedRoute({ children, roles }) {
  const { user, role, loading } = useAuth()
  const location = useLocation()

  if (loading) return <p className="route-loading">Memuat akun...</p>
  if (!user) {
    return <Navigate to={`/auth?redirect=${encodeURIComponent(location.pathname + location.search)}`} replace />
  }

  if (roles && !roles.includes(role)) {
    return <p className="route-loading">Akun {role} tidak punya akses ke halaman ini. <a href="/dashboard">Ke dashboard</a></p>
  }

  return children
}
