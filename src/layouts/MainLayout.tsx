import { Outlet, Link, useLocation } from 'react-router-dom'
import { useAuth, useLogoutMutation } from '@/hooks'
import { env } from '@/utils'

const NAV_PUBLIC = [{ to: '/', label: 'Home' }]

const NAV_AUTH = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/patients', label: 'Patients' },
  { to: '/appointments', label: 'Appointments' },
]

export function MainLayout() {
  const { isAuthenticated, user } = useAuth()
  const { pathname } = useLocation()
  const logout = useLogoutMutation()

  const navItems = isAuthenticated ? NAV_AUTH : NAV_PUBLIC

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-2">
                <span className="text-xl font-bold text-blue-600">PMS</span>
                <span className="hidden text-sm text-slate-500 sm:block">{env.appName}</span>
              </Link>
              <nav className="hidden gap-4 sm:flex">
                {navItems.map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    className={[
                      'text-sm font-medium transition-colors hover:text-blue-600',
                      pathname === to || (to !== '/' && pathname.startsWith(to))
                        ? 'text-blue-600'
                        : 'text-slate-600',
                    ].join(' ')}
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <>
                  {user && (
                    <span className="hidden text-sm text-slate-600 sm:block">{user.name}</span>
                  )}
                  <button
                    onClick={() => logout.mutate()}
                    disabled={logout.isPending}
                    className="text-sm font-medium text-slate-600 hover:text-red-600 disabled:opacity-50"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t bg-white py-4 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {env.appName} · v{env.appVersion}
      </footer>
    </div>
  )
}
