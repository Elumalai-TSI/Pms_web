import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import { useCreateAppointment, useErrorMessage } from '@/hooks'
import type { AppointmentInput } from '@/types'

const INITIAL: AppointmentInput = {
  patient_id: '',
  doctor_id: '',
  date: '',
  time: '',
  duration: 30,
  status: 'scheduled',
  type: '',
  notes: '',
}

const APPOINTMENT_TYPES = [
  'General Consultation',
  'Follow-up',
  'Specialist Referral',
  'Lab Results',
  'Emergency',
  'Routine Check-up',
  'Procedure',
  'Other',
]

export function AppointmentCreatePage() {
  const navigate = useNavigate()
  const createAppointment = useCreateAppointment()
  const errorMessage = useErrorMessage(createAppointment.error)
  const [form, setForm] = useState<AppointmentInput>(INITIAL)
  const [conflictWarning, setConflictWarning] = useState('')

  const set =
    (field: keyof AppointmentInput) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
      setConflictWarning('')
    }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    createAppointment.mutate(form, {
      onSuccess: (appt) => navigate(`/appointments/${appt.id}`),
      onError: (err) => {
        const axiosErr = err as { response?: { status?: number; data?: { message?: string } } }
        if (axiosErr.response?.status === 409) {
          setConflictWarning(
            axiosErr.response.data?.message ??
              'Scheduling conflict: the doctor already has an appointment at this time.'
          )
        }
      },
    })
  }

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <button onClick={() => navigate('/appointments')} className="text-sm text-blue-600 hover:underline mb-2">
          ← Back to Appointments
        </button>
        <h1 className="text-2xl font-bold text-slate-800">Schedule Appointment</h1>
      </div>

      {conflictWarning && (
        <div className="mb-4 rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-700">
          ⚠ {conflictWarning}
        </div>
      )}

      {errorMessage && !conflictWarning && (
        <div className="mb-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Patient ID" required>
            <input
              required
              value={form.patient_id}
              onChange={set('patient_id')}
              className={inputCls}
              placeholder="patient-uuid"
            />
          </Field>
          <Field label="Doctor ID" required>
            <input
              required
              value={form.doctor_id}
              onChange={set('doctor_id')}
              className={inputCls}
              placeholder="doctor-uuid"
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Date" required>
            <input
              type="date"
              required
              value={form.date}
              onChange={set('date')}
              className={inputCls}
            />
          </Field>
          <Field label="Time" required>
            <input
              type="time"
              required
              value={form.time}
              onChange={set('time')}
              className={inputCls}
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Duration (minutes)" required>
            <select value={form.duration} onChange={set('duration')} className={inputCls}>
              {[15, 30, 45, 60, 90, 120].map((d) => (
                <option key={d} value={d}>{d} min</option>
              ))}
            </select>
          </Field>
          <Field label="Type" required>
            <select required value={form.type} onChange={set('type')} className={inputCls}>
              <option value="">Select type…</option>
              {APPOINTMENT_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Notes">
          <textarea
            value={form.notes ?? ''}
            onChange={set('notes')}
            rows={3}
            className={inputCls}
            placeholder="Any notes or special instructions…"
          />
        </Field>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" size="md" onClick={() => navigate('/appointments')}>
            Cancel
          </Button>
          <Button type="submit" size="md" isLoading={createAppointment.isPending}>
            Schedule
          </Button>
        </div>
      </form>
    </div>
  )
}

const inputCls =
  'w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
    </div>
  )
}
