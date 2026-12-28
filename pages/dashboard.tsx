import { useState, type FormEvent } from 'react'
import type { GetServerSideProps } from 'next'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { SESSION_COOKIE, dashboardPassword, sessionIsValid } from '../lib/auth'
import { ideasRepo, listIdeas, type DashboardIdea } from '../lib/github'
import { MOVES, type Stage } from '../lib/ideas'

type Props =
  | { view: 'off' }
  | { view: 'login' }
  | { view: 'error' }
  | { view: 'ideas'; ideas: DashboardIdea[] }

export const getServerSideProps: GetServerSideProps<Props> = async ({ req, res }) => {
  res.setHeader('Cache-Control', 'private, no-store')
  if (!dashboardPassword() || !ideasRepo()) return { props: { view: 'off' } }
  if (!sessionIsValid(req.cookies[SESSION_COOKIE])) return { props: { view: 'login' } }
  try {
    return { props: { view: 'ideas', ideas: await listIdeas() } }
  } catch (error) {
    console.error('Dashboard: could not load ideas.', (error as Error).message)
    return { props: { view: 'error' } }
  }
}

const STAGES: Array<{ id: Stage; label: string; hint: string }> = [
  { id: 'new', label: 'New', hint: 'Waiting for you to read. Agents have not seen these.' },
  { id: 'analyze', label: 'With agents', hint: 'Agents are working out whether and how to build these.' },
  { id: 'review', label: 'Your decision', hint: 'The analysis is ready. Approve the build or pass.' },
  { id: 'build', label: 'Building', hint: 'Approved. Agents can start building these.' },
  { id: 'shipped', label: 'Shipped', hint: 'Built and handed over.' },
  { id: 'declined', label: 'Declined', hint: 'Ideas you passed on. You can bring any of them back.' },
]

function moveLabel(from: Stage, to: Stage): string {
  if (to === 'analyze') return from === 'review' ? 'Analyze again' : 'Send to agents'
  if (to === 'build') return from === 'shipped' ? 'Reopen build' : 'Approve build'
  if (to === 'review') return 'Back to decision'
  if (to === 'new') return from === 'declined' ? 'Bring back' : 'Take back'
  return to === 'shipped' ? 'Mark shipped' : 'Decline'
}

async function send(path: string, method: string, body?: unknown): Promise<string> {
  try {
    const response = await fetch(path, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    })
    if (response.ok) return ''
    return (await response.json().catch(() => null))?.error || 'That did not work. Try again.'
  } catch {
    return 'Could not reach the site. Check your connection and try again.'
  }
}

function Login() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBusy(true)
    const password = new FormData(event.currentTarget).get('password')
    const problem = await send('/api/dashboard/session', 'POST', { password })
    setError(problem)
    if (!problem) await router.replace('/dashboard')
    setBusy(false)
  }

  return (
    <form onSubmit={submit} className="mx-auto mt-24 max-w-sm space-y-4 px-5">
      <h1 className="text-2xl font-semibold">Ideas dashboard</h1>
      <label htmlFor="password" className="monoLabel block">
        Password
      </label>
      <input id="password" name="password" type="password" autoComplete="current-password" required className="ideaInput" />
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="ctaButton w-full disabled:opacity-60">
        {busy ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  )
}

function IdeaCard({ idea }: { idea: DashboardIdea }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const person = idea.submission

  const move = async (to: Stage) => {
    setBusy(true)
    const problem = await send('/api/dashboard/move', 'POST', { number: idea.number, to })
    setError(problem)
    if (!problem) await router.replace('/dashboard', undefined, { scroll: false })
    setBusy(false)
  }

  return (
    <li className="rounded-xl border border-rule bg-paper p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="min-w-0 break-words text-lg font-semibold">{idea.title}</h2>
        <p className="text-sm text-inksoft">
          {new Date(idea.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            timeZone: 'America/Chicago',
          })}
        </p>
      </div>
      {person && (
        <p className="mt-1 break-words text-sm text-inksoft">
          {person.name}
          {person.company && `, ${person.company}`}
          {' · '}
          <a
            href={`mailto:${encodeURIComponent(person.email)}?subject=${encodeURIComponent('Your app idea')}`}
            className="focusRing rounded text-ink underline underline-offset-2"
          >
            {person.email}
          </a>
          {person.timeline && ` · ${person.timeline}`}
        </p>
      )}
      <p className="mt-4 max-w-prose whitespace-pre-wrap break-words text-ink">
        {person ? person.idea : idea.rawBody}
      </p>

      {idea.brief && (
        <details open={idea.stage === 'review'} className="mt-5 rounded-md border border-rule bg-accent/10 p-4">
          <summary className="focusRing cursor-pointer rounded font-semibold text-ink">Agents&#39; brief</summary>
          <p className="mt-3 max-w-prose whitespace-pre-wrap break-words text-sm leading-relaxed text-ink">{idea.brief}</p>
        </details>
      )}
      {idea.stage === 'review' && !idea.brief && (
        <p className="mt-5 text-sm text-inksoft">The agents have not posted a brief on this issue.</p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {MOVES[idea.stage].map((to, index) => (
          <button
            key={to}
            type="button"
            disabled={busy}
            onClick={() => move(to)}
            className={`${index === 0 && to !== 'new' ? 'ctaButton' : 'heroButton'} disabled:opacity-60`}
          >
            {moveLabel(idea.stage, to)}
          </button>
        ))}
        <a href={idea.url} target="_blank" rel="noopener noreferrer" className="navLink text-sm underline underline-offset-2">
          Open on GitHub
        </a>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-danger">
          {error}
        </p>
      )}
    </li>
  )
}

function Ideas({ ideas }: { ideas: DashboardIdea[] }) {
  const router = useRouter()
  const [stage, setStage] = useState<Stage>('new')
  const [signOutError, setSignOutError] = useState('')
  const count = (id: Stage) => ideas.filter((idea) => idea.stage === id).length
  const shown = ideas.filter((idea) => idea.stage === stage)
  const current = STAGES.find((item) => item.id === stage)!

  const signOut = async () => {
    const problem = await send('/api/dashboard/session', 'DELETE')
    setSignOutError(problem)
    if (!problem) await router.replace('/dashboard')
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Ideas</h1>
        <div className="flex gap-5 text-sm">
          <button type="button" onClick={() => router.replace('/dashboard')} className="navLink">
            Refresh
          </button>
          <button type="button" onClick={signOut} className="navLink">
            Sign out
          </button>
        </div>
      </div>
      {signOutError && (
        <p role="alert" className="mt-2 text-sm text-danger">
          {signOutError}
        </p>
      )}

      <div role="group" aria-label="Filter by stage" className="mt-6 flex flex-wrap gap-2">
        {STAGES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={stage === item.id}
            onClick={() => setStage(item.id)}
            className={`focusRing min-h-[44px] rounded-full border px-4 text-sm transition-colors ${
              stage === item.id
                ? 'border-accent bg-accent font-semibold text-paper'
                : 'border-inksoft text-ink hover:border-ink'
            }`}
          >
            {item.label} <span className="tabular-nums">{count(item.id)}</span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-inksoft">{current.hint}</p>

      {shown.length ? (
        <ul className="mt-6 space-y-4">
          {shown.map((idea) => (
            <IdeaCard key={idea.number} idea={idea} />
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-xl border border-dashed border-inksoft px-6 py-12 text-center text-inksoft">
          {ideas.length ? 'Nothing here right now.' : 'No ideas yet. They show up here as soon as someone sends the form.'}
        </p>
      )}
    </div>
  )
}

export default function Dashboard(props: Props) {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Head>
        <title>Ideas | Kai Productions</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      {props.view === 'ideas' && <Ideas ideas={props.ideas} />}
      {props.view === 'login' && <Login />}
      {props.view === 'off' && (
        <p className="px-5 pt-24 text-center text-inksoft">The dashboard is not switched on. See the README for setup.</p>
      )}
      {props.view === 'error' && (
        <p className="px-5 pt-24 text-center text-inksoft">
          Could not load ideas from GitHub. Check that the token still works, then refresh.
        </p>
      )}
    </main>
  )
}
