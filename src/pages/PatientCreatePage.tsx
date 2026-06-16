import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import { useCreatePatient, useErrorMessage } from '@/hooks'
import type { PatientInput } from '@/types'

const INITIAL: PatientInput = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  date_of_birth: '',
  gender: 'male',
  address: '',
  blood_type: '',
}

export function PatientCreatePage() {
  const navigate = useNavigate()
  const createPatient = useCreatePatient()
  const errorMessage = useErrorMessage(createPatient.error)
  const [form, setForm] = useState<PatientInput>(INITIAL)

  const set = (field: keyof PatientInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    createPatient.mutate(form, {
      onSuccess: (patient) => navigate(`/patients/${patient.id}`),
    })
  }

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <button onClick={() => navigate('/patients')} className="text-sm text-blue-600 hover:underline mb-2">
          ← Back to Patients
        </button>
        <h1 className="text-2xl font-bold text-slate-800">New Patient</h1>
      </div>

      {errorMessage && (
        <div className="mb-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</div>
      )}

      <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="First Name" required>
            <input
              required
              value={form.first_name}
              onChange={set('first_name')}
              className={inputCls}
              placeholder="Jane"
            />
          </Field>
          <Field label="Last Name" required>
            <input
              required
              value={form.last_name}
              onChange={set('last_name')}
              className={inputCls}
              placeholder="Smith"
            />
          </Field>
        </div>

        <Field label="Email" required>
          <input
            type="email"
            required
            value={form.email}
            onChange={set('email')}
            className={inputCls}
            placeholder="jane@example.com"
          />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Phone" required>
            <input
              required
              value={form.phone}
              onChange={set('phone')}
              className={inputCls}
              placeholder="+1 555 000 0000"
            />
          </Field>
          <Field label="Date of Birth" required>
            <input
              type="date"
              required
              value={form.date_of_birth}
              onChange={set('date_of_birth')}
              className={inputCls}
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Gender" required>
            <select required value={form.gender} onChange={set('gender')} className={inputCls}>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="Blood Type">
            <select value={form.blood_type ?? ''} onChange={set('blood_type')} className={inputCls}>
              <option value="">Unknown</option>
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Address" required>
          <textarea
            required
            value={form.address}
            onChange={set('address')}
            rows={2}
            className={inputCls}
            placeholder="123 Main St, City, State"
          />
        </Field>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" size="md" onClick={() => navigate('/patients')}>
            Cancel
          </Button>
          <Button type="submit" size="md" isLoading={createPatient.isPending}>
            Create Patient
          </Button>
        </div>
      </form>
    </div>
  )
}

const inputCls =
  'w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'

function Field({
  label,
  required,
  children,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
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
