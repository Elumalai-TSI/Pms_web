import { Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks'

export function AuthLayout() {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <Outlet />
      </div>
    </div>
  )
}
