import { useAuth, useDashboardStats, useTodayAppointments } from '@/hooks'

const STATUS_BADGE: Record<string, string> = {
  scheduled: 'bg-blue-100 text-blue-700',
  confirmed: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-red-100 text-red-700',
  completed: 'bg-slate-100 text-slate-700',
  no_show: 'bg-amber-100 text-amber-700',
}

export function DashboardPage() {
  const { user } = useAuth()
  const { data: stats, isLoading: statsLoading } = useDashboardStats()
  const { data: todayAppts, isLoading: apptsLoading } = useTodayAppointments()

  const statCards = [
    { label: 'Total Patients', value: stats?.total_patients, color: 'blue' },
    { label: "Today's Appointments", value: stats?.todays_appointments, color: 'emerald' },
    { label: 'Pending Reports', value: stats?.pending_reports, color: 'amber' },
    { label: 'Active Staff', value: stats?.active_staff, color: 'violet' },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-slate-800 mb-2">Dashboard</h1>
      <p className="text-slate-500 mb-8">
        {user ? `Welcome back, ${user.name}` : 'Overview of hospital operations'}
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {statCards.map(({ label, value, color }) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">{label}</p>
            {statsLoading ? (
              <div className="mt-1 h-9 w-16 animate-pulse rounded bg-slate-200" />
            ) : (
              <p className={`text-3xl font-bold mt-1 text-${color}-600`}>
                {value ?? '—'}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-base font-semibold text-slate-800">Today's Appointments</h2>
        </div>

        {apptsLoading ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-10 animate-pulse rounded bg-slate-100" />
            ))}
          </div>
        ) : !todayAppts?.length ? (
          <div className="px-6 py-10 text-center text-sm text-slate-400">
            No appointments scheduled for today.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {todayAppts.map((appt) => (
              <div key={appt.id} className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="text-sm font-medium text-slate-800">{appt.patient_name}</p>
                  <p className="text-xs text-slate-500">{appt.doctor_name} · {appt.type}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-600">{appt.time}</span>
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                      STATUS_BADGE[appt.status] ?? 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {appt.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
