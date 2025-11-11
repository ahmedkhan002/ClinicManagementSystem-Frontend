import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const baseUrl = import.meta.env.VITE_BACKEND_URL

export const adminApi = createApi({
  reducerPath: 'adminApi',
  baseQuery: fetchBaseQuery({ baseUrl, credentials: 'include' }),
  endpoints: (builder) => ({
    registerAdmin: builder.mutation({
      query: (formData) => ({ url: '/admin/register', method: 'POST', body: formData }),
    }),
    getData: builder.query({
      query: () => ({ url: '/admin/get-data', method: 'GET' }),
      transformResponse: (response) => response,
    }),
    deleteDoctor: builder.mutation({
      query: (doctorId) => ({ url: '/admin/delete-doctor', method: 'POST', body: { doctorId } }),
    }),
    deletePatient: builder.mutation({
      query: (patientId) => ({ url: '/admin/delete-patient', method: 'POST', body: { patientId } }),
    }),
  }),
})

export const { useRegisterAdminMutation, useGetDataQuery, useDeleteDoctorMutation, useDeletePatientMutation } = adminApi
