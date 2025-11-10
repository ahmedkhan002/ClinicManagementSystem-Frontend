import React from 'react'
import { Route, Routes } from 'react-router'
import Roote from './privateRoutes/Roote'
import Login from './pages/Login'
import Register from './pages/Register'
import PatientDashboard from './pages/patient/PatientDashboard'
import DoctorDashboard from './pages/doctor/DoctorDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import RoleProtectedRoute from './Routes/RoleProtectedRoute'
import AuthRoute from './Routes/AuthRoute'
import { Toaster } from 'react-hot-toast';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Roote />} />

        {/* Auth pages - only for unauthenticated users */}
        <Route
          path="/login"
          element={
            <AuthRoute>
              <Login />
            </AuthRoute>
          }
        />
        <Route
          path="/register"
          element={
            <AuthRoute>
              <Register />
            </AuthRoute>
          }
        />

        {/* Role-based protected dashboards */}
        <Route
          path="/user/:username"
          element={
            <RoleProtectedRoute allowedRoles={["patient"]}>
              <PatientDashboard />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/dashboard/:username"
          element={
            <RoleProtectedRoute allowedRoles={["doctor"]}>
              <DoctorDashboard />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/admin/:username"
          element={
            <RoleProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </RoleProtectedRoute>
          }
        />
      </Routes>
      <Toaster />
    </div>
  )
}

export default App
