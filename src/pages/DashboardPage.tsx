import { useAuth } from '@/hooks'

export function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-slate-800 mb-2">Dashboard</h1>
      <p className="text-slate-500 mb-8">
        {user ? `Welcome back, ${user.name}` : 'Overview of hospital operations'}
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Patients', value: '—', color: 'blue' },
          { label: "Today's Appointments", value: '—', color: 'emerald' },
          { label: 'Pending Reports', value: '—', color: 'amber' },
          { label: 'Active Staff', value: '—', color: 'violet' },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">{label}</p>
            <p className={`text-3xl font-bold mt-1 text-${color}-600`}>{value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
