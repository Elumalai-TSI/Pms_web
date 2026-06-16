import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import { usePatient, useUpdatePatient, useDeletePatient, useErrorMessage } from '@/hooks'
import type { PatientInput } from '@/types'

export function PatientDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)

  const { data: patient, isLoading, isError } = usePatient(id ?? '')
  const updatePatient = useUpdatePatient(id ?? '')
  const deletePatient = useDeletePatient()
  const errorMessage = useErrorMessage(updatePatient.error)

  const [form, setForm] = useState<Partial<PatientInput>>({})

  const startEdit = () => {
    if (!patient) return
    setForm({
      first_name: patient.first_name,
      last_name: patient.last_name,
      email: patient.email,
      phone: patient.phone,
      date_of_birth: patient.date_of_birth,
      gender: patient.gender,
      address: patient.address,
      blood_type: patient.blood_type ?? '',
    })
    setIsEditing(true)
  }

  const cancelEdit = () => {
    setIsEditing(false)
    setForm({})
    updatePatient.reset()
  }

  const handleSave = () => {
    updatePatient.mutate(form, {
      onSuccess: () => setIsEditing(false),
    })
  }

  const handleDelete = () => {
    if (!patient || !window.confirm(`Delete ${patient.first_name} ${patient.last_name}? This cannot be undone.`)) return
    deletePatient.mutate(patient.id, {
      onSuccess: () => navigate('/patients'),
    })
  }

  const set = (field: keyof PatientInput) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }))

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-1/3 rounded bg-slate-200" />
          <div className="h-64 rounded-xl bg-slate-100" />
        </div>
      </div>
    )
  }

  if (isError || !patient) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 text-center text-sm text-red-600">
        Patient not found or failed to load.
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <button onClick={() => navigate('/patients')} className="text-sm text-blue-600 hover:underline mb-2">
            ← Back to Patients
          </button>
          <h1 className="text-2xl font-bold text-slate-800">
            {patient.first_name} {patient.last_name}
          </h1>
          {patient.medical_record_number && (
            <p className="text-sm text-slate-400">MRN: {patient.medical_record_number}</p>
          )}
        </div>
        <div className="flex gap-2">
          {!isEditing && (
            <>
              <Button variant="outline" size="sm" onClick={startEdit}>Edit</Button>
              <Button variant="danger" size="sm" onClick={handleDelete} isLoading={deletePatient.isPending}>
                Delete
              </Button>
            </>
          )}
        </div>
      </div>

      {errorMessage && (
        <div className="mb-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        {isEditing ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="First Name">
                <input value={form.first_name ?? ''} onChange={set('first_name')} className={inputCls} />
              </Field>
              <Field label="Last Name">
                <input value={form.last_name ?? ''} onChange={set('last_name')} className={inputCls} />
              </Field>
            </div>
            <Field label="Email">
              <input type="email" value={form.email ?? ''} onChange={set('email')} className={inputCls} />
            </Field>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Phone">
                <input value={form.phone ?? ''} onChange={set('phone')} className={inputCls} />
              </Field>
              <Field label="Date of Birth">
                <input type="date" value={form.date_of_birth ?? ''} onChange={set('date_of_birth')} className={inputCls} />
              </Field>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Gender">
                <select value={form.gender ?? 'male'} onChange={set('gender')} className={inputCls}>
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
            <Field label="Address">
              <textarea value={form.address ?? ''} onChange={set('address')} rows={2} className={inputCls} />
            </Field>
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="ghost" size="md" onClick={cancelEdit}>Cancel</Button>
              <Button size="md" onClick={handleSave} isLoading={updatePatient.isPending}>Save Changes</Button>
            </div>
          </div>
        ) : (
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InfoRow label="Email" value={patient.email} />
            <InfoRow label="Phone" value={patient.phone} />
            <InfoRow label="Date of Birth" value={patient.date_of_birth} />
            <InfoRow label="Gender" value={patient.gender} />
            <InfoRow label="Blood Type" value={patient.blood_type ?? '—'} />
            <InfoRow label="Address" value={patient.address} span />
            <InfoRow label="Created" value={new Date(patient.created_at).toLocaleDateString()} />
          </dl>
        )}
      </div>
    </div>
  )
}

const inputCls =
  'w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
      {children}
    </div>
  )
}

function InfoRow({ label, value, span }: { label: string; value: string; span?: boolean }) {
  return (
    <div className={span ? 'sm:col-span-2' : ''}>
      <dt className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</dt>
      <dd className="mt-0.5 text-sm text-slate-800">{value}</dd>
    </div>
  )
}
