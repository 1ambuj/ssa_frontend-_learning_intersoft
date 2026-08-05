import { Navigate, Outlet, useLocation } from 'react-router-dom'
import LoadingState from '../common/LoadingState'
import { useAuth } from '../../context/AuthContext'

export default function ProtectedRoute({ roles }) {
  const { isAuthenticated, bootstrapping, user } = useAuth()
  const location = useLocation()

  if (bootstrapping) {
    return (
      <div className="flex min-h-full items-center justify-center bg-surface p-6">
        <LoadingState label="Checking your session..." />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (roles && !roles.includes(user.role)) {
    const fallback = user.role === 'admin' ? '/admin/course-categories' : '/employee/dashboard'
    return <Navigate to={fallback} replace />
  }

  return <Outlet />
}
