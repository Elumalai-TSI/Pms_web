export { useAuth, useLoginMutation, useLogoutMutation, useCurrentUser, useErrorMessage } from './useAuth'
export {
  usePatientsList,
  usePatient,
  useCreatePatient,
  useUpdatePatient,
  useDeletePatient,
} from './usePatients'
export {
  useAppointmentsList,
  useAppointment,
  useCreateAppointment,
  useUpdateAppointment,
  useUpdateAppointmentStatus,
  useDeleteAppointment,
} from './useAppointments'
export { useDashboardStats, useTodayAppointments } from './useDashboard'
