import type { NextApiRequest, NextApiResponse } from 'next'
import { APPS } from '../../data/apps'
import { createIssue, ideasRepo } from '../../lib/github'
import { toIssue, validateIdea } from '../../lib/ideas'
import { notifyOwner } from '../../lib/notify'
import { allow, clientIp } from '../../lib/rateLimit'

export const config = { api: { bodyParser: { sizeLimit: '32kb' } } }

const HOUR = 60 * 60 * 1000

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ ok: true } | { error: string }>
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  // Honeypot: people never see this field, so a value means a bot.
  if (req.body?.website) {
    return res.status(400).json({ error: 'Submission rejected.' })
  }

  const result = validateIdea(req.body, APPS.map((app) => app.name))
  if (!result.ok) return res.status(400).json({ error: result.error })

  if (!ideasRepo()) {
    console.error('Idea form: IDEAS_TOKEN or IDEAS_REPO is missing')
    return res.status(503).json({
      error: 'The idea form is not switched on yet. Please try again later.',
    })
  }

  if (!allow(`idea:${clientIp(req)}`, 5, HOUR) || !allow('idea:everyone', 60, HOUR)) {
    return res.status(429).json({
      error: 'We have had a lot of ideas from here in the last hour. Please try again later.',
    })
  }

  const issue = toIssue(result.idea)
  try {
    await createIssue(issue)
  } catch (error) {
    console.error('Idea form: could not create the issue.', (error as Error).message)
    return res.status(502).json({
      error: 'We could not save your idea just now. Please try again in a moment.',
    })
  }

  // The idea is saved. A failed alert must not tell the visitor otherwise.
  try {
    await notifyOwner(issue.title, result.idea, `https://${req.headers.host}/dashboard`)
  } catch (error) {
    console.error('Idea form: saved, but the email alert failed.', (error as Error).message)
  }
  return res.status(201).json({ ok: true })
}
