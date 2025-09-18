export type LoginResponse = {
  token: string // JWT
  exp?: number // seconds since epoch, UTC (from JWT)
  expiresAt?: string // legacy naive string: 'YYYY-MM-DD HH:mm:ss' (server UTC, no tz)
  serverNow: string // ISO string with 'Z' (e.g., '2025-09-11T12:00:00Z')
}
