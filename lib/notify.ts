import type { Idea } from './ideas'

/**
 * Email the owner about a new idea. GitHub does not notify you about issues
 * opened with your own token, so without this new ideas arrive silently.
 * Optional: does nothing until both variables are set.
 */
export async function notifyOwner(title: string, idea: Idea, dashboardUrl: string) {
  const key = process.env.RESEND_API_KEY
  const to = process.env.IDEAS_NOTIFY_EMAIL
  if (!key || !to) return
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.IDEAS_NOTIFY_FROM || 'Kai Productions <onboarding@resend.dev>',
      to: [to],
      reply_to: idea.email,
      subject: title,
      text: [
        `From: ${idea.name} <${idea.email}>`,
        ...(idea.company ? [`Company: ${idea.company}`] : []),
        ...(idea.timeline ? [`Timeline: ${idea.timeline}`] : []),
        '',
        idea.idea,
        '',
        `Review it: ${dashboardUrl}`,
      ].join('\n'),
    }),
    signal: AbortSignal.timeout(5000),
  })
  if (!response.ok) throw new Error(`Resend answered ${response.status}`)
}
