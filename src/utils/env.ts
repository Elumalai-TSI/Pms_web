export const env = {
  appName: import.meta.env.VITE_APP_NAME ?? 'Patient Management System',
  appVersion: import.meta.env.VITE_APP_VERSION ?? '0.1.0',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1',
  apiTimeout: Number(import.meta.env.VITE_API_TIMEOUT ?? 30000),
  authTokenKey: import.meta.env.VITE_AUTH_TOKEN_KEY ?? 'pms_auth_token',
  refreshTokenKey: import.meta.env.VITE_REFRESH_TOKEN_KEY ?? 'pms_refresh_token',
  enableDevtools: import.meta.env.VITE_ENABLE_DEVTOOLS === 'true',
}
