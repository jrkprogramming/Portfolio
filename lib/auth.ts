// One-person login for the dashboard: a password from the environment and a
// signed, expiring cookie. Changing the password signs everyone out.
import { createHash, createHmac, timingSafeEqual } from 'crypto'
import type { IncomingMessage } from 'http'

export const SESSION_COOKIE = 'kai_dashboard'
export const SESSION_SECONDS = 7 * 24 * 60 * 60
const MIN_PASSWORD_LENGTH = 16

const digest = (value: string) => createHash('sha256').update(value).digest()

/** Null when unset or too short to be safe on a public site: the dashboard stays shut. */
export function dashboardPassword(): string | null {
  const password = process.env.DASHBOARD_PASSWORD ?? ''
  return password.length >= MIN_PASSWORD_LENGTH ? password : null
}

export function passwordMatches(attempt: unknown): boolean {
  const password = dashboardPassword()
  if (!password || typeof attempt !== 'string') return false
  return timingSafeEqual(digest(attempt), digest(password))
}

const sign = (expires: string, password: string) =>
  createHmac('sha256', digest(`kai-dashboard-session:${password}`)).update(expires).digest('hex')

export function createSession(now = Date.now()): string {
  const password = dashboardPassword()
  if (!password) throw new Error('Dashboard is not configured')
  const expires = String(now + SESSION_SECONDS * 1000)
  return `${expires}.${sign(expires, password)}`
}

export function sessionIsValid(value: string | undefined, now = Date.now()): boolean {
  const password = dashboardPassword()
  const match = /^(\d{1,16})\.([0-9a-f]{64})$/.exec(value ?? '')
  if (!password || !match) return false
  const expected = Buffer.from(sign(match[1], password), 'hex')
  return timingSafeEqual(Buffer.from(match[2], 'hex'), expected) && Number(match[1]) > now
}

export function sessionCookie(value: string, maxAge: number): string {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : ''
  return `${SESSION_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`
}

/** Blocks other sites from posting with the owner's cookie. */
export function isSameOrigin(req: IncomingMessage): boolean {
  try {
    return new URL(req.headers.origin ?? '').host === req.headers.host
  } catch {
    return false
  }
}
