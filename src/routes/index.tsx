import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider, Navigate, useLocation } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import { AuthLayout } from '@/layouts/AuthLayout'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { useAuthStore } from '@/store/authStore'

const HomePage = lazy(() => import('@/pages/HomePage').then((m) => ({ default: m.HomePage })))
const DashboardPage = lazy(() => import('@/pages/DashboardPage').then((m) => ({ default: m.DashboardPage })))
const LoginPage = lazy(() => import('@/pages/LoginPage').then((m) => ({ default: m.LoginPage })))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))
const PatientsListPage = lazy(() => import('@/pages/PatientsListPage').then((m) => ({ default: m.PatientsListPage })))
const PatientCreatePage = lazy(() => import('@/pages/PatientCreatePage').then((m) => ({ default: m.PatientCreatePage })))
const PatientDetailPage = lazy(() => import('@/pages/PatientDetailPage').then((m) => ({ default: m.PatientDetailPage })))
const AppointmentsListPage = lazy(() => import('@/pages/AppointmentsListPage').then((m) => ({ default: m.AppointmentsListPage })))
const AppointmentCreatePage = lazy(() => import('@/pages/AppointmentCreatePage').then((m) => ({ default: m.AppointmentCreatePage })))
const AppointmentDetailPage = lazy(() => import('@/pages/AppointmentDetailPage').then((m) => ({ default: m.AppointmentDetailPage })))

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
  </div>
)

function RequireAuth({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <>{children}</>
}

function lazy_page(node: React.ReactNode) {
  return (
    <Suspense fallback={<PageLoader />}>
      {node}
    </Suspense>
  )
}

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: lazy_page(<HomePage />),
      },
      {
        path: '/dashboard',
        element: <RequireAuth>{lazy_page(<DashboardPage />)}</RequireAuth>,
      },
      {
        path: '/patients',
        element: <RequireAuth>{lazy_page(<PatientsListPage />)}</RequireAuth>,
      },
      {
        path: '/patients/new',
        element: <RequireAuth>{lazy_page(<PatientCreatePage />)}</RequireAuth>,
      },
      {
        path: '/patients/:id',
        element: <RequireAuth>{lazy_page(<PatientDetailPage />)}</RequireAuth>,
      },
      {
        path: '/appointments',
        element: <RequireAuth>{lazy_page(<AppointmentsListPage />)}</RequireAuth>,
      },
      {
        path: '/appointments/new',
        element: <RequireAuth>{lazy_page(<AppointmentCreatePage />)}</RequireAuth>,
      },
      {
        path: '/appointments/:id',
        element: <RequireAuth>{lazy_page(<AppointmentDetailPage />)}</RequireAuth>,
      },
      {
        path: '*',
        element: lazy_page(<NotFoundPage />),
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: '/login',
        element: lazy_page(<LoginPage />),
      },
    ],
  },
])

export function AppRouter() {
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  )
}
