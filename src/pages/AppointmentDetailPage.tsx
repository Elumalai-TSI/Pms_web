import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import {
  useAppointment,
  useUpdateAppointment,
  useUpdateAppointmentStatus,
  useDeleteAppointment,
  useErrorMessage,
} from '@/hooks'
import type { AppointmentStatus } from '@/types'

const STATUS_BADGE: Record<string, string> = {
  scheduled: 'bg-blue-100 text-blue-700',
  confirmed: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-red-100 text-red-700',
  completed: 'bg-slate-100 text-slate-700',
  no_show: 'bg-amber-100 text-amber-700',
}

const STATUS_TRANSITIONS: Record<AppointmentStatus, AppointmentStatus[]> = {
  scheduled: ['confirmed', 'cancelled'],
  confirmed: ['completed', 'no_show', 'cancelled'],
  cancelled: [],
  completed: [],
  no_show: [],
}

export function AppointmentDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)

  const { data: appt, isLoading, isError } = useAppointment(id ?? '')
  const updateAppt = useUpdateAppointment(id ?? '')
  const updateStatus = useUpdateAppointmentStatus(id ?? '')
  const deleteAppt = useDeleteAppointment()
  const errorMessage = useErrorMessage(updateAppt.error ?? updateStatus.error)

  const [notes, setNotes] = useState('')

  const startEdit = () => {
    setNotes(appt?.notes ?? '')
    setIsEditing(true)
  }

  const cancelEdit = () => {
    setIsEditing(false)
    updateAppt.reset()
  }

  const handleSave = () => {
    updateAppt.mutate({ notes }, { onSuccess: () => setIsEditing(false) })
  }

  const handleStatusChange = (newStatus: AppointmentStatus) => {
    if (!window.confirm(`Change status to "${newStatus.replace('_', ' ')}"?`)) return
    updateStatus.mutate(newStatus)
  }

  const handleDelete = () => {
    if (!window.confirm('Delete this appointment? This cannot be undone.')) return
    deleteAppt.mutate(id!, { onSuccess: () => navigate('/appointments') })
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-1/2 rounded bg-slate-200" />
          <div className="h-64 rounded-xl bg-slate-100" />
        </div>
      </div>
    )
  }

  if (isError || !appt) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 text-center text-sm text-red-600">
        Appointment not found or failed to load.
      </div>
    )
  }

  const nextStatuses = STATUS_TRANSITIONS[appt.status] ?? []

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <button onClick={() => navigate('/appointments')} className="text-sm text-blue-600 hover:underline mb-2">
            ← Back to Appointments
          </button>
          <h1 className="text-2xl font-bold text-slate-800">
            {appt.patient_name ?? 'Appointment'}
          </h1>
          <span
            className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
              STATUS_BADGE[appt.status] ?? 'bg-slate-100 text-slate-700'
            }`}
          >
            {appt.status.replace('_', ' ')}
          </span>
        </div>
        <div className="flex gap-2">
          {!isEditing && (
            <>
              <Button variant="outline" size="sm" onClick={startEdit}>Edit Notes</Button>
              <Button variant="danger" size="sm" onClick={handleDelete} isLoading={deleteAppt.isPending}>
                Delete
              </Button>
            </>
          )}
        </div>
      </div>

      {errorMessage && (
        <div className="mb-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InfoRow label="Patient" value={appt.patient_name ?? appt.patient_id} />
          <InfoRow label="Doctor" value={appt.doctor_name ?? appt.doctor_id} />
          <InfoRow label="Date" value={appt.date} />
          <InfoRow label="Time" value={appt.time} />
          <InfoRow label="Duration" value={`${appt.duration} minutes`} />
          <InfoRow label="Type" value={appt.type} />
        </dl>

        {isEditing ? (
          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <div className="flex justify-end gap-3">
              <Button variant="ghost" size="sm" onClick={cancelEdit}>Cancel</Button>
              <Button size="sm" onClick={handleSave} isLoading={updateAppt.isPending}>Save</Button>
            </div>
          </div>
        ) : (
          appt.notes && (
            <div>
              <dt className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Notes</dt>
              <dd className="text-sm text-slate-800 whitespace-pre-wrap">{appt.notes}</dd>
            </div>
          )
        )}

        {nextStatuses.length > 0 && !isEditing && (
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">Update Status</p>
            <div className="flex flex-wrap gap-2">
              {nextStatuses.map((s) => (
                <Button
                  key={s}
                  variant="outline"
                  size="sm"
                  onClick={() => handleStatusChange(s)}
                  isLoading={updateStatus.isPending}
                >
                  Mark as {s.replace('_', ' ')}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</dt>
      <dd className="mt-0.5 text-sm text-slate-800">{value}</dd>
    </div>
  )
}
