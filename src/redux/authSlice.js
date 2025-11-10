import { createSlice } from '@reduxjs/toolkit'
import { api } from './apiSlice'

const initialState = {
  user: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action) {
      state.user = action.payload
    },
    clearCredentials(state) {
      state.user = null
    },
  },
})

export const { setCredentials, clearCredentials } = authSlice.actions

// Keep slice minimal; AuthListener component uses getCurrentUser to populate this slice.

export default authSlice.reducer
