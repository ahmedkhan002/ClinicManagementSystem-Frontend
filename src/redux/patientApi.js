import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const baseUrl = import.meta.env.VITE_BACKEND_URL

export const patientApi = createApi({
  reducerPath: 'patientApi',
  baseQuery: fetchBaseQuery({ baseUrl, credentials: 'include' }),
  endpoints: (builder) => ({
    registerPatient: builder.mutation({
      query: (formData) => ({ url: '/patient/register', method: 'POST', body: formData }),
    }),
    getData: builder.query({
      query: () => ({ url: '/patient/get-data', method: 'GET' }),
      transformResponse: (response) => response,
    }),
    getAppointments: builder.query({
      // expects patientId as the arg
      query: (patientId) => ({ url: '/patient/my-appointment', method: 'POST', body: { patientId } }),
      transformResponse: (response) => response,
    }),
    getCaseHistory: builder.query({
      // patient retrieves their own case history (authenticated)
      query: () => ({ url: '/patient/case-history', method: 'GET' }),
      transformResponse: (response) => response,
    }),
  }),
})

export const { useRegisterPatientMutation, useGetDataQuery, useGetAppointmentsQuery, useGetCaseHistoryQuery } = patientApi
