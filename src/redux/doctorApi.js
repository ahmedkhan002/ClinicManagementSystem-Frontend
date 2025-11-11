import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const baseUrl = import.meta.env.VITE_BACKEND_URL

export const doctorApi = createApi({
  reducerPath: 'doctorApi',
  baseQuery: fetchBaseQuery({ baseUrl, credentials: 'include' }),
  endpoints: (builder) => ({
    registerDoctor: builder.mutation({
      query: (formData) => ({ url: '/doctor/register', method: 'POST', body: formData }),
    }),
    getDoctorProfile: builder.query({
      query: () => ({ url: '/doctor/get-profile', method: 'GET' }),
      transformResponse: (response) => response,
    }),
    getDoctorAppointments: builder.query({
      // doctorId optional; if not provided backend will use authenticated user
      query: (doctorId) => ({ url: '/doctor/my-appointment', method: 'POST', body: { doctorId } }),
      transformResponse: (response) => response,
    }),
    addCaseHistory: builder.mutation({
      query: (payload) => ({ url: '/doctor/add-case-history', method: 'POST', body: payload }),
    }),
  }),
})

export const { useRegisterDoctorMutation, useGetDoctorProfileQuery, useGetDoctorAppointmentsQuery, useAddCaseHistoryMutation } = doctorApi
