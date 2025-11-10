import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useGetCurrentUserQuery } from '../redux/apiSlice'
import { setCredentials, clearCredentials } from '../redux/authSlice'

const AuthListener = () => {
  const dispatch = useDispatch()
  const { data, isFetching, isSuccess } = useGetCurrentUserQuery()

  useEffect(() => {
    if (isSuccess && data?.success) {
      dispatch(setCredentials(data.user))
    }
    if (!isFetching && data && !data.success) {
      dispatch(clearCredentials())
    }
  }, [data, isFetching, isSuccess, dispatch])

  return null
}

export default AuthListener
