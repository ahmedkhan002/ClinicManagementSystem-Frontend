import React from 'react'
import { Navigate } from 'react-router'
import { useGetCurrentUserQuery } from '../redux/apiSlice'

const ProtectedRoute = ({ children }) => {
  const { data, isLoading, isError } = useGetCurrentUserQuery()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-purple-600 text-lg">
        Loading...
      </div>
    )
  }

  const authenticated = data?.success === true

  if (!authenticated) return <Navigate to="/login" replace />

  return children
}

export default ProtectedRoute