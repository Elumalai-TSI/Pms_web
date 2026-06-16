import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import { env } from '@/utils'

const features = [
  {
    title: 'Patient Records',
    description: 'Manage comprehensive patient profiles, medical history, and demographics.',
    icon: '👤',
  },
  {
    title: 'Appointments',
    description: 'Schedule, track, and manage patient appointments with ease.',
    icon: '📅',
  },
  {
    title: 'Medical Reports',
    description: 'Store and retrieve lab results, diagnoses, and treatment records.',
    icon: '📋',
  },
  {
    title: 'Billing & Payments',
    description: 'Streamline invoicing and payment processing for hospital services.',
    icon: '💳',
  },
]

export function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {env.appName}
          </h1>
          <p className="mt-4 text-xl text-blue-100 max-w-2xl mx-auto">
            A modern, secure platform for managing patients, appointments, and hospital operations
            — all in one place.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={() => navigate('/dashboard')}>
              Go to Dashboard
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              onClick={() => navigate('/login')}
            >
              Sign In
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">
            Everything you need to manage patient care
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ title, description, icon }) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-3">{icon}</div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
                <p className="text-sm text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Ready to get started?</h2>
          <p className="text-slate-500 mb-8">
            Sign in to access the full Patient Management System.
          </p>
          <Button size="lg" onClick={() => navigate('/login')}>
            Sign In Now
          </Button>
        </div>
      </section>
    </div>
  )
}
