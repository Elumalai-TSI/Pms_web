import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import { usePatientsList, useDeletePatient } from '@/hooks'

export function PatientsListPage() {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')

  const { data, isLoading, isError } = usePatientsList({ page, per_page: 20, search })
  const deletePatient = useDeletePatient()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearch(searchInput)
    setPage(1)
  }

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete patient ${name}? This cannot be undone.`)) return
    deletePatient.mutate(id)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Patients</h1>
        <Button onClick={() => navigate('/patients/new')} size="md">
          Add Patient
        </Button>
      </div>

      <form onSubmit={handleSearch} className="mb-6 flex gap-2">
        <input
          type="search"
          placeholder="Search by name, email, or MRN…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="w-full max-w-sm rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <Button type="submit" variant="outline" size="md">
          Search
        </Button>
      </form>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        {isLoading ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-12 animate-pulse rounded bg-slate-100" />
            ))}
          </div>
        ) : isError ? (
          <div className="p-6 text-center text-sm text-red-600">
            Failed to load patients. Please try again.
          </div>
        ) : !data?.data.length ? (
          <div className="p-6 text-center text-sm text-slate-400">
            {search ? `No patients found for "${search}".` : 'No patients yet.'}
          </div>
        ) : (
          <>
            <table className="w-full text-sm">
              <thead className="border-b border-slate-200 bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left font-medium text-slate-600">Name</th>
                  <th className="px-6 py-3 text-left font-medium text-slate-600 hidden md:table-cell">Email</th>
                  <th className="px-6 py-3 text-left font-medium text-slate-600 hidden lg:table-cell">Phone</th>
                  <th className="px-6 py-3 text-left font-medium text-slate-600 hidden lg:table-cell">DOB</th>
                  <th className="px-6 py-3 text-right font-medium text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.data.map((patient) => (
                  <tr key={patient.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-800">
                      <Link to={`/patients/${patient.id}`} className="hover:text-blue-600">
                        {patient.first_name} {patient.last_name}
                      </Link>
                      {patient.medical_record_number && (
                        <span className="ml-2 text-xs text-slate-400">#{patient.medical_record_number}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-600 hidden md:table-cell">{patient.email}</td>
                    <td className="px-6 py-4 text-slate-600 hidden lg:table-cell">{patient.phone}</td>
                    <td className="px-6 py-4 text-slate-600 hidden lg:table-cell">{patient.date_of_birth}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/patients/${patient.id}`}
                          className="text-blue-600 hover:underline text-xs"
                        >
                          View
                        </Link>
                        <button
                          onClick={() =>
                            handleDelete(patient.id, `${patient.first_name} ${patient.last_name}`)
                          }
                          className="text-red-600 hover:underline text-xs disabled:opacity-50"
                          disabled={deletePatient.isPending}
                        >
                          Delete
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
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => p - 1)}
                    disabled={page <= 1}
                  >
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
