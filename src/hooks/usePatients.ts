import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from '@/services/api'
import type { Patient, PatientInput, PatientListParams, PaginatedResponse } from '@/types'

const PATIENTS_KEY = 'patients'

export function usePatientsList(params: PatientListParams = {}) {
  return useQuery({
    queryKey: [PATIENTS_KEY, params],
    queryFn: async () => {
      const { data } = await api.get<PaginatedResponse<Patient>>('/patients', { params })
      return data
    },
  })
}

export function usePatient(id: string) {
  return useQuery({
    queryKey: [PATIENTS_KEY, id],
    queryFn: async () => {
      const { data } = await api.get<Patient>(`/patients/${id}`)
      return data
    },
    enabled: Boolean(id),
  })
}

export function useCreatePatient() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: PatientInput) => {
      const { data } = await api.post<Patient>('/patients', input)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PATIENTS_KEY] })
    },
  })
}

export function useUpdatePatient(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: Partial<PatientInput>) => {
      const { data } = await api.put<Patient>(`/patients/${id}`, input)
      return data
    },
    onSuccess: (updated) => {
      queryClient.setQueryData([PATIENTS_KEY, id], updated)
      queryClient.invalidateQueries({ queryKey: [PATIENTS_KEY] })
    },
  })
}

export function useDeletePatient() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/patients/${id}`)
      return id
    },
    onSuccess: (id) => {
      queryClient.removeQueries({ queryKey: [PATIENTS_KEY, id] })
      queryClient.invalidateQueries({ queryKey: [PATIENTS_KEY] })
    },
  })
}
