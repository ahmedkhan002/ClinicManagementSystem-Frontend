import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const baseUrl = import.meta.env.VITE_BACKEND_URL

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl, credentials: 'include' }),
  endpoints: (builder) => ({
    getCurrentUser: builder.query({
      query: () => ({ url: '/auth/is-auth', method: 'GET' }),
      transformResponse: (response) => response,
    }),
    login: builder.mutation({
      query: (credentials) => ({ url: '/auth/login', method: 'POST', body: credentials }),
    }),
    logout: builder.mutation({
      query: () => ({ url: '/user/logout', method: 'POST' }),
    }),
  }),
})

export const { useGetCurrentUserQuery, useLoginMutation, useLogoutMutation } = authApi
