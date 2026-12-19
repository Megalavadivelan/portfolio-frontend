import { useEffect } from 'react'

function ProtectedRoute({ authenticated, navigate, children }) {
  useEffect(() => {
    if (!authenticated) navigate('/auth', { replace: true })
  }, [authenticated, navigate])

  return authenticated ? children : null
}

export default ProtectedRoute
