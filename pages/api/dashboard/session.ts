import type { NextApiRequest, NextApiResponse } from 'next'
import {
  SESSION_SECONDS,
  createSession,
  isSameOrigin,
  passwordMatches,
  sessionCookie,
} from '../../../lib/auth'
import { allow, clientIp } from '../../../lib/rateLimit'

/** POST signs in, DELETE signs out. */
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST' && req.method !== 'DELETE') {
    res.setHeader('Allow', 'POST, DELETE')
    return res.status(405).json({ error: 'Method not allowed' })
  }
  if (!isSameOrigin(req)) return res.status(403).json({ error: 'Request blocked.' })

  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', sessionCookie('', 0))
    return res.status(200).json({ ok: true })
  }
  if (!allow(`login:${clientIp(req)}`, 10, 15 * 60 * 1000)) {
    return res.status(429).json({ error: 'Too many tries. Wait 15 minutes and try again.' })
  }
  if (!passwordMatches(req.body?.password)) {
    return res.status(401).json({ error: 'That password is not right.' })
  }
  res.setHeader('Set-Cookie', sessionCookie(createSession(), SESSION_SECONDS))
  return res.status(200).json({ ok: true })
}
