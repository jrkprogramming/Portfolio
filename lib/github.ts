// Server-only access to the private intake repo. The token never leaves here.
import {
  BRIEF_MARKER,
  IDEA_LABEL,
  MOVES,
  fromIssueBody,
  stageOf,
  updateFor,
  type Idea,
  type Stage,
} from './ideas'

const API = process.env.GITHUB_API_URL || 'https://api.github.com'

type GitHubIssue = {
  number: number
  title: string
  body: string | null
  html_url: string
  state: string
  state_reason?: string | null
  created_at: string
  comments: number
  labels: Array<string | { name?: string }>
  pull_request?: unknown
}

export type DashboardIdea = {
  number: number
  title: string
  url: string
  createdAt: string
  stage: Stage
  submission: Idea | null
  /** Shown only when the issue was not written by the form. */
  rawBody: string
  brief: string | null
}

export function ideasRepo(): { token: string; repo: string } | null {
  const token = process.env.IDEAS_TOKEN
  const repo = process.env.IDEAS_REPO
  if (!token || !repo || !/^[\w.-]+\/[\w.-]+$/.test(repo)) return null
  return { token, repo }
}

async function github<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const config = ideasRepo()
  if (!config) throw new Error('Ideas repo is not configured')
  const response = await fetch(`${API}/repos/${config.repo}${path}`, {
    method: init.method ?? 'GET',
    headers: {
      Authorization: `Bearer ${config.token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'idea-form',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  })
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`)
  return (await response.json()) as T
}

const labelNames = (issue: GitHubIssue) =>
  issue.labels.map((label) => (typeof label === 'string' ? label : label.name ?? ''))

export async function createIssue(issue: { title: string; body: string; labels: string[] }) {
  return github<GitHubIssue>('/issues', { method: 'POST', body: issue })
}

async function latestBrief(number: number): Promise<string | null> {
  const comments = await github<Array<{ body?: string | null }>>(
    `/issues/${number}/comments?per_page=100`
  )
  const brief = comments.filter((c) => c.body?.trimStart().startsWith(BRIEF_MARKER)).pop()
  return brief?.body ? brief.body.replace(BRIEF_MARKER, '').trim() : null
}

export async function listIdeas(): Promise<DashboardIdea[]> {
  const issues: GitHubIssue[] = []
  for (let page = 1; page <= 5; page++) {
    const batch = await github<GitHubIssue[]>(
      `/issues?labels=${encodeURIComponent(IDEA_LABEL)}&state=all&per_page=100&page=${page}`
    )
    issues.push(...batch.filter((issue) => !issue.pull_request))
    if (batch.length < 100) break
  }
  return Promise.all(
    issues.map(async (issue) => {
      const submission = fromIssueBody(issue.body)
      const stage = stageOf({ ...issue, labels: labelNames(issue) })
      const wantsBrief = issue.comments > 0 && (stage === 'review' || stage === 'build')
      return {
        number: issue.number,
        title: issue.title,
        url: issue.html_url,
        createdAt: issue.created_at,
        stage,
        submission,
        rawBody: submission ? '' : issue.body ?? '',
        // One unreadable comment thread should not take the whole dashboard down.
        brief: wantsBrief ? await latestBrief(issue.number).catch(() => null) : null,
      }
    })
  )
}

/** Returns false when the move is not allowed from the issue's current stage. */
export async function moveIdea(number: number, to: Stage): Promise<boolean> {
  const issue = await github<GitHubIssue>(`/issues/${number}`)
  const labels = labelNames(issue)
  if (issue.pull_request || !labels.includes(IDEA_LABEL)) return false
  if (!MOVES[stageOf({ ...issue, labels })].includes(to)) return false
  await github(`/issues/${number}`, { method: 'PATCH', body: updateFor(labels, to) })
  return true
}
