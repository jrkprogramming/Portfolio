import type { NextApiRequest, NextApiResponse } from 'next'
import https from 'https'

type IdeaPayload = {
  name?: string
  email?: string
  company?: string
  idea?: string
  timeline?: string
  /** Honeypot field name bots tend to fill; must arrive empty from real users. */
  website?: string
}

type ResponseBody = { ok: true } | { error: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Keep payloads small: an idea blurb plus contact fields never needs more.
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10kb',
    },
  },
}

// Minimal GitHub "create an issue" call over the https module so the route
// works on any Node runtime without extra dependencies. The token is read
// from the environment at call time and never logged or returned.
function createIssue(
  token: string,
  repo: string,
  payload: { title: string; body: string; labels: string[] }
): Promise<number> {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(payload)
    const request = https.request(
      {
        hostname: 'api.github.com',
        path: `/repos/${repo}/issues`,
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28',
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(data),
          'User-Agent': 'kai-productions-idea-form',
        },
        timeout: 15000,
      },
      (response) => {
        const status = response.statusCode ?? 502
        response.resume() // drain the body so the socket can close
        resolve(status)
      }
    )
    request.on('error', reject)
    request.on('timeout', () => {
      request.destroy(new Error('GitHub API request timed out'))
    })
    request.write(data)
    request.end()
  })
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseBody>
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const body = (req.body ?? {}) as IdeaPayload
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const company = typeof body.company === 'string' ? body.company.trim() : ''
  const idea = typeof body.idea === 'string' ? body.idea.trim() : ''
  const timeline = typeof body.timeline === 'string' ? body.timeline.trim() : ''
  const website = typeof body.website === 'string' ? body.website : ''

  // Honeypot: real users never see this field. A filled value means a bot —
  // reject with 400 and do not create anything.
  if (website !== '') {
    return res.status(400).json({ error: 'Submission rejected.' })
  }

  if (!name || !email || !idea) {
    return res.status(400).json({ error: 'Name, email and idea are required.' })
  }
  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' })
  }

  const token = process.env.IDEAS_TOKEN
  const repo = process.env.IDEAS_REPO
  if (!token || !repo || !/^[^/\s]+\/[^/\s]+$/.test(repo)) {
    // Graceful degradation: the form shows a friendly error instead of
    // leaking configuration details or falling back to mailto.
    return res.status(503).json({
      error: 'The idea form is not configured yet. Please try again later.',
    })
  }

  // Title: one-line summary of the idea, capped for readability.
  const summary = idea.split('\n')[0].slice(0, 70).trim() || 'New app idea'

  const issueBody = [
    '## Idea',
    idea,
    '',
    '## Submitter',
    `- Name: ${name}`,
    `- Email: ${email}`,
    ...(company ? [`- Company: ${company}`] : []),
    ...(timeline ? [`- Timeline: ${timeline}`] : []),
    '',
    '---',
    'Submitted via the Kai Productions website idea form.',
  ].join('\n')

  try {
    const status = await createIssue(token, repo, {
      title: `App idea: ${summary}`,
      body: issueBody,
      labels: ['app-idea'],
    })
    if (status < 200 || status >= 300) {
      return res.status(502).json({
        error: 'We could not save your idea just now. Please try again in a moment.',
      })
    }
    return res.status(201).json({ ok: true })
  } catch {
    return res.status(502).json({
      error: 'We could not save your idea just now. Please try again in a moment.',
    })
  }
}