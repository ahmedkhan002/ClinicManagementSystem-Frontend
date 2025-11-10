import React, { useState } from "react";
import { useLoginMutation, useGetCurrentUserQuery } from "../redux/apiSlice";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [login, { isLoading }] = useLoginMutation()
  const { refetch } = useGetCurrentUserQuery(undefined, { skip: true })
  const navigate = useNavigate()
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      const res = await login({ email, password }).unwrap()
      if (res.success) {
        toast.success('Login successful!')
        const r = await refetch()
        const user = r?.data?.user || { role: res.role, username: email }
        if (user.role === 'patient') navigate(`/user/${user.username}`)
        else if (user.role === 'doctor') navigate(`/dashboard/${user.username}`)
        else if (user.role === 'admin') navigate(`/admin/${user.username}`)
        else navigate('/')
      } else {
        setError(res.message || 'Login failed')
        toast.error(res.message || 'Login failed')
      }
    } catch (err) {
      setError(err?.data?.message || err.message || 'Login failed')
      toast.error(err?.data?.message || err.message || 'Login failed')
    }
  }

  return (
    <section className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-white">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-blue-100">
        <h2 className="text-4xl text-center text-blue-600 font-bold mb-8">Log In</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label htmlFor="email" className="block text-blue-600 text-sm mb-2 font-medium">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-blue-600 text-sm mb-2 font-medium">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full px-4 py-2 border border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 cursor-pointer bg-blue-600 hover:bg-blue-700 transition text-white font-semibold rounded-md shadow-md"
          >
            {isLoading ? 'Logging in...' : 'Log In'}
          </button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-6">
          Don’t have an account?{' '}
          <a href="/register" className="text-blue-600 hover:text-blue-800 font-medium">Register here</a>
        </p>
      </div>
    </section>
  )
}

export default Login
