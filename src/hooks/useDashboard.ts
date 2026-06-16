import { useQuery } from '@tanstack/react-query'
import api from '@/services/api'
import type { DashboardStats, TodayAppointment } from '@/types'

export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: async () => {
      const { data } = await api.get<DashboardStats>('/dashboard/stats')
      return data
    },
    refetchInterval: 60_000,
  })
}

export function useTodayAppointments() {
  return useQuery({
    queryKey: ['dashboard', 'appointments', 'today'],
    queryFn: async () => {
      const { data } = await api.get<TodayAppointment[]>('/dashboard/appointments/today')
      return data
    },
    refetchInterval: 60_000,
  })
}
