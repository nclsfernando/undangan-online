import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../lib/auth-context'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <p className="route-loading">Memuat akun...</p>
  if (!user) {
    return <Navigate to={`/auth?redirect=${encodeURIComponent(location.pathname + location.search)}`} replace />
  }

  return children
}
