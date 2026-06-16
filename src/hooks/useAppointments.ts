import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from '@/services/api'
import type {
  Appointment,
  AppointmentInput,
  AppointmentListParams,
  AppointmentStatus,
  PaginatedResponse,
} from '@/types'

const APPOINTMENTS_KEY = 'appointments'

export function useAppointmentsList(params: AppointmentListParams = {}) {
  return useQuery({
    queryKey: [APPOINTMENTS_KEY, params],
    queryFn: async () => {
      const { data } = await api.get<PaginatedResponse<Appointment>>('/appointments', { params })
      return data
    },
  })
}

export function useAppointment(id: string) {
  return useQuery({
    queryKey: [APPOINTMENTS_KEY, id],
    queryFn: async () => {
      const { data } = await api.get<Appointment>(`/appointments/${id}`)
      return data
    },
    enabled: Boolean(id),
  })
}

export function useCreateAppointment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: AppointmentInput) => {
      const { data } = await api.post<Appointment>('/appointments', input)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [APPOINTMENTS_KEY] })
    },
  })
}

export function useUpdateAppointment(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: Partial<AppointmentInput>) => {
      const { data } = await api.put<Appointment>(`/appointments/${id}`, input)
      return data
    },
    onSuccess: (updated) => {
      queryClient.setQueryData([APPOINTMENTS_KEY, id], updated)
      queryClient.invalidateQueries({ queryKey: [APPOINTMENTS_KEY] })
    },
  })
}

export function useUpdateAppointmentStatus(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (status: AppointmentStatus) => {
      const { data } = await api.patch<Appointment>(`/appointments/${id}/status`, { status })
      return data
    },
    onSuccess: (updated) => {
      queryClient.setQueryData([APPOINTMENTS_KEY, id], updated)
      queryClient.invalidateQueries({ queryKey: [APPOINTMENTS_KEY] })
    },
  })
}

export function useDeleteAppointment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/appointments/${id}`)
      return id
    },
    onSuccess: (id) => {
      queryClient.removeQueries({ queryKey: [APPOINTMENTS_KEY, id] })
      queryClient.invalidateQueries({ queryKey: [APPOINTMENTS_KEY] })
    },
  })
}
