import { Outlet, Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks'
import { env } from '@/utils'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
]

export function MainLayout() {
  const { isAuthenticated } = useAuth()
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center gap-2">
                <span className="text-xl font-bold text-blue-600">PMS</span>
                <span className="hidden text-sm text-slate-500 sm:block">
                  {env.appName}
                </span>
              </Link>
              <nav className="hidden gap-4 sm:flex">
                {navItems.map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    className={[
                      'text-sm font-medium transition-colors hover:text-blue-600',
                      pathname === to ? 'text-blue-600' : 'text-slate-600',
                    ].join(' ')}
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              {isAuthenticated ? (
                <Link
                  to="/profile"
                  className="text-sm font-medium text-slate-600 hover:text-blue-600"
                >
                  Profile
                </Link>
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
