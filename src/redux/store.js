import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import { authApi } from './authApi'
import { patientApi } from './patientApi'
import { doctorApi } from './doctorApi'
import { adminApi } from './adminApi'

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [patientApi.reducerPath]: patientApi.reducer,
    [doctorApi.reducerPath]: doctorApi.reducer,
    [adminApi.reducerPath]: adminApi.reducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      patientApi.middleware,
      doctorApi.middleware,
      adminApi.middleware
    ),
  devTools: import.meta.env.DEV,
})

export default store
