import React from 'react'
import { Navigate } from 'react-router'
import { useGetCurrentUserQuery } from '../redux/apiSlice'

const Roote = () => {
    const { data, isLoading } = useGetCurrentUserQuery()

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen text-purple-600 text-lg">
                Checking authentication...
            </div>
        )
    }

    const authenticated = data?.success === true
    const user = data?.user
    const role = user?.role
    const username = user?.username || user?.email || user?.id

    if (!authenticated) return <Navigate to="/login" replace />

    // Redirect authenticated user to their dashboard according to role
    if (role === 'patient') return <Navigate to={`/user/${username}`} replace />
    if (role === 'doctor') return <Navigate to={`/dashboard/${username}`} replace />
    if (role === 'admin') return <Navigate to={`/admin/${username}`} replace />

    // Fallback
    return <Navigate to="/login" replace />
}

export default Roote
