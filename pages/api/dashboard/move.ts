import type { NextApiRequest, NextApiResponse } from 'next'
import { SESSION_COOKIE, isSameOrigin, sessionIsValid } from '../../../lib/auth'
import { moveIdea } from '../../../lib/github'
import { isStage } from '../../../lib/ideas'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }
  if (!isSameOrigin(req)) return res.status(403).json({ error: 'Request blocked.' })
  if (!sessionIsValid(req.cookies[SESSION_COOKIE])) {
    return res.status(401).json({ error: 'Please sign in again.' })
  }

  const { number, to } = req.body ?? {}
  if (!Number.isSafeInteger(number) || number < 1 || !isStage(to)) {
    return res.status(400).json({ error: 'That is not a valid move.' })
  }
  try {
    if (!(await moveIdea(number, to))) {
      return res.status(409).json({ error: 'This idea has moved since you loaded the page. Refresh to see it.' })
    }
    return res.status(200).json({ ok: true })
  } catch (error) {
    console.error('Dashboard: move failed.', (error as Error).message)
    return res.status(502).json({ error: 'GitHub did not accept the change. Try again in a moment.' })
  }
}
