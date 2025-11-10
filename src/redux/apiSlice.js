import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const baseUrl = import.meta.env.VITE_BACKEND_URL;
export const api = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl,
        credentials: 'include',
        prepareHeaders: (headers) => {
            return headers
        },
    }),
    endpoints: (builder) => ({
        getCurrentUser: builder.query({
            query: () => ({
                url: '/auth/is-auth',
                method: 'GET',
            }),
            transformResponse: (response) => response,
        }),
        registerPatient: builder.mutation({
            query: (formData) => ({
                url: '/patient/register',
                method: 'POST',
                body: formData,
            }),
        }),
        registerDoctor: builder.mutation({
            query: (formData) => ({
                url: '/doctor/register',
                method: 'POST',
                body: formData,
            }),
        }),
        registerAdmin: builder.mutation({
            query: (formData) => ({
                url: '/admin/register',
                method: 'POST',
                body: formData,
            }),
        }),
        login: builder.mutation({
            query: (credentials) => ({
                url: '/auth/login',
                method: 'POST',
                body: credentials,
            }),
        }),
        logout: builder.mutation({
            query: () => ({
                url: '/auth/logout',
                method: 'POST',
            }),
        }),
        getData: builder.query({
            query: () => ({
                url: '/patient/get-data',
                method: 'GET',
            }),
            transformResponse: (response) => response,
        }),
    }),
})

export const {
    useGetCurrentUserQuery,
    useRegisterPatientMutation,
    useRegisterDoctorMutation,
    useRegisterAdminMutation,
    useLoginMutation,
    useLogoutMutation,
    useGetDataQuery,
} = api
