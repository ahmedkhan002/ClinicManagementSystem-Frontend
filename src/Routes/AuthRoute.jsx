import React from 'react'
import { Navigate } from 'react-router'
import { useGetCurrentUserQuery } from '../redux/apiSlice'

const AuthRoute = ({ children }) => {
  const { data, isLoading } = useGetCurrentUserQuery()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-purple-600 text-lg">
        Loading...
      </div>
    )
  }

  const authenticated = data?.success === true

  return authenticated ? <Navigate to="/" replace /> : children
}

export default AuthRoute