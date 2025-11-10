import React from 'react'
import { Navigate } from 'react-router'
import { useGetCurrentUserQuery } from '../redux/apiSlice'

const RoleProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { data, isLoading } = useGetCurrentUserQuery()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-purple-600 text-lg">
        Loading...
      </div>
    )
  }

  const authenticated = data?.success === true
  const user = data?.user
  const role = user?.role

  if (!authenticated) return <Navigate to="/login" replace />

  // If allowedRoles is empty, allow any authenticated user
  if (!allowedRoles || allowedRoles.length === 0) return children

  // normalize allowedRoles to array
  const allowed = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles]

  if (allowed.includes(role)) return children

  // If authenticated but not authorized, redirect to their dashboard
  switch (role) {
    case 'patient':
      return <Navigate to={`/user/${user?.fullname || 'patient'}`} replace />
    case 'doctor':
      return <Navigate to={`/dashboard/${user?.fullname || 'doctor'}`} replace />
    case 'admin':
      return <Navigate to={`/admin/${user?.fullname || 'admin'}`} replace />
    default:
      return <Navigate to="/" replace />
  }
}

export default RoleProtectedRoute
