import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Shows a page only to a logged-in user with the right role.
export default function ProtectedRoute({ role, children }) {
  const { user, isLoading } = useAuth()

  if (isLoading) return <p>Loading...</p>
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to="/" replace />
  return children
}