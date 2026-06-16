import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import { useAppointmentsList, useDeleteAppointment } from '@/hooks'
import type { AppointmentStatus } from '@/types'

const STATUS_OPTIONS: { value: AppointmentStatus | ''; label: string }[] = [
  { value: '', label: 'All Statuses' },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'no_show', label: 'No Show' },
]

const STATUS_BADGE: Record<string, string> = {
  scheduled: 'bg-blue-100 text-blue-700',
  confirmed: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-red-100 text-red-700',
  completed: 'bg-slate-100 text-slate-700',
  no_show: 'bg-amber-100 text-amber-700',
}

export function AppointmentsListPage() {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState<AppointmentStatus | ''>('')
  const [date, setDate] = useState('')

  const { data, isLoading, isError } = useAppointmentsList({
    page,
    per_page: 20,
    status: status || undefined,
    date: date || undefined,
  })
  const deleteAppointment = useDeleteAppointment()

  const handleDelete = (id: string) => {
    if (!window.confirm('Cancel this appointment? This cannot be undone.')) return
    deleteAppointment.mutate(id)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Appointments</h1>
        <Button onClick={() => navigate('/appointments/new')} size="md">
          Schedule Appointment
        </Button>
      </div>

      <div className="mb-6 flex flex-wrap gap-3">
        <select
          value={status}
          onChange={(e) => { setStatus(e.target.value as AppointmentStatus | ''); setPage(1) }}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => { setDate(e.target.value); setPage(1) }}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />

        {(status || date) && (
          <Button variant="ghost" size="sm" onClick={() => { setStatus(''); setDate(''); setPage(1) }}>
            Clear Filters
          </Button>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        {isLoading ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-12 animate-pulse rounded bg-slate-100" />
            ))}
          </div>
        ) : isError ? (
          <div className="p-6 text-center text-sm text-red-600">
            Failed to load appointments. Please try again.
          </div>
        ) : !data?.data.length ? (
          <div className="p-6 text-center text-sm text-slate-400">No appointments found.</div>
        ) : (
          <>
            <table className="w-full text-sm">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left font-medium text-slate-600">Patient</th>
                  <th className="px-6 py-3 text-left font-medium text-slate-600 hidden md:table-cell">Doctor</th>
                  <th className="px-6 py-3 text-left font-medium text-slate-600">Date & Time</th>
                  <th className="px-6 py-3 text-left font-medium text-slate-600 hidden lg:table-cell">Type</th>
                  <th className="px-6 py-3 text-left font-medium text-slate-600">Status</th>
                  <th className="px-6 py-3 text-right font-medium text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.data.map((appt) => (
                  <tr key={appt.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-800">
                      <Link to={`/appointments/${appt.id}`} className="hover:text-blue-600">
                        {appt.patient_name ?? appt.patient_id}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-slate-600 hidden md:table-cell">
                      {appt.doctor_name ?? appt.doctor_id}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {appt.date} {appt.time}
                    </td>
                    <td className="px-6 py-4 text-slate-600 hidden lg:table-cell">{appt.type}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                          STATUS_BADGE[appt.status] ?? 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {appt.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link to={`/appointments/${appt.id}`} className="text-blue-600 hover:underline text-xs">
                          View
                        </Link>
                        <button
                          onClick={() => handleDelete(appt.id)}
                          className="text-red-600 hover:underline text-xs disabled:opacity-50"
                          disabled={deleteAppointment.isPending}
                        >
                          Cancel
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {(data.total_pages ?? 1) > 1 && (
              <div className="flex items-center justify-between border-t border-slate-200 px-6 py-3">
                <p className="text-sm text-slate-500">
                  Page {data.page} of {data.total_pages} · {data.total} total
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setPage((p) => p - 1)} disabled={page <= 1}>
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => p + 1)}
                    disabled={page >= (data.total_pages ?? 1)}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
