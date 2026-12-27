import { Navigate, Outlet, useLocation } from 'react-router-dom'

function ProtectedRoute({
  status,
  redirectTo = '/auth',
  errorMessage = '',
  onRetry,
  children,
}) {
  const location = useLocation()

  if (status === 'checking') {
    return <main className="session-message" role="status">Verifying your session…</main>
  }

  if (status === 'error') {
    return (
      <main className="session-message session-error" role="alert">
        <p>Unable to verify your session. {errorMessage}</p>
        <button type="button" onClick={onRetry}>
          Try again
        </button>
      </main>
    )
  }

  if (status !== 'authenticated') {
    return <Navigate to={redirectTo} replace state={{ from: location }} />
  }

  return children || <Outlet />
}

export default ProtectedRoute
