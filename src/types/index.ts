export interface User {
  id: string
  name: string
  email: string
  role: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthResponse {
  access_token: string
  refresh_token?: string
  token_type: string
  user: User
}

export interface Patient {
  id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  date_of_birth: string
  gender: 'male' | 'female' | 'other'
  address: string
  blood_type?: string
  medical_record_number?: string
  created_at: string
  updated_at: string
}

export type PatientInput = Omit<Patient, 'id' | 'medical_record_number' | 'created_at' | 'updated_at'>

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  per_page: number
  total_pages: number
}

export interface PatientListParams {
  page?: number
  per_page?: number
  search?: string
}

export type AppointmentStatus = 'scheduled' | 'confirmed' | 'cancelled' | 'completed' | 'no_show'

export interface Appointment {
  id: string
  patient_id: string
  patient_name?: string
  doctor_id: string
  doctor_name?: string
  date: string
  time: string
  duration: number
  status: AppointmentStatus
  type: string
  notes?: string
  created_at: string
  updated_at: string
}

export type AppointmentInput = Omit<Appointment, 'id' | 'patient_name' | 'doctor_name' | 'created_at' | 'updated_at'>

export interface AppointmentListParams {
  page?: number
  per_page?: number
  status?: AppointmentStatus
  date?: string
  doctor_id?: string
  patient_id?: string
}

export interface DashboardStats {
  total_patients: number
  todays_appointments: number
  pending_reports: number
  active_staff: number
}

export interface TodayAppointment {
  id: string
  patient_name: string
  doctor_name: string
  time: string
  status: AppointmentStatus
  type: string
}
