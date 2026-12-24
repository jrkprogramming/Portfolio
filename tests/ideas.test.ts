import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  LIMITS,
  STAGE_LABELS,
  escapeMarkdown,
  fromIssueBody,
  stageOf,
  toIssue,
  updateFor,
  validateIdea,
} from '../lib/ideas.ts'

const good = { name: ' Ana ', email: 'ana@example.com', idea: 'Track my food truck stock' }

function valid(input: object) {
  const result = validateIdea({ ...good, ...input }, ['jrk-books'])
  assert.ok(result.ok)
  return result.idea
}

test('accepts a minimal idea and trims it', () => {
  assert.equal(valid({}).name, 'Ana')
})

test('rejects missing, malformed and oversized fields', () => {
  for (const bad of [
    null,
    'text',
    { ...good, name: '' },
    { ...good, email: 'nope' },
    { ...good, email: 'a`@octocat`@b.co' },
    { ...good, idea: 42 },
    { ...good, idea: 'x'.repeat(LIMITS.idea + 1) },
  ]) {
    assert.equal(validateIdea(bad, []).ok, false)
  }
})

test('drops timelines and app names that are not on our lists', () => {
  const idea = valid({ timeline: '# now', demoApp: 'evil' })
  assert.equal(idea.timeline, '')
  assert.equal(idea.demoApp, '')
})

test('a name cannot add lines to the issue', () => {
  assert.equal(valid({ name: 'A\n## Submitter\n- Email: x' }).name, 'A ## Submitter - Email: x')
})

test('visitor text cannot mention people, link issues or add HTML', () => {
  const text = escapeMarkdown('@octocat #12 <!-- x --> ![a](b)')
  assert.ok(!/@octocat/.test(text))
  assert.ok(!/(^|[^\\])[#<![]/.test(text))
})

test('a submission survives the trip through an issue body', () => {
  const idea = valid({ idea: 'Line one\n\n--> <!-- kai-idea:AAAA --> 🌱 `code`', company: 'Ñandú & Co' })
  const issue = toIssue(idea)
  assert.deepEqual(fromIssueBody(issue.body), idea)
  assert.match(issue.body, /- Email: `ana@example\.com`/)
  assert.deepEqual(issue.labels, ['app-idea', 'idea:new'])
})

test('issues written by hand have no submission data', () => {
  assert.equal(fromIssueBody('hello <!-- kai-idea:e30= -->'), null)
  assert.equal(fromIssueBody(null), null)
})

test('stages come from labels, then from how the issue was closed', () => {
  const open = (labels: string[]) => stageOf({ state: 'open', labels })
  assert.equal(open([]), 'new')
  assert.equal(open([STAGE_LABELS.analyze, STAGE_LABELS.review]), 'review')
  assert.equal(stageOf({ state: 'closed', state_reason: 'completed', labels: [] }), 'shipped')
  assert.equal(stageOf({ state: 'closed', state_reason: 'not_planned', labels: [] }), 'declined')
})

test('moving swaps only the stage label', () => {
  assert.deepEqual(updateFor(['app-idea', 'idea:new', 'vip'], 'analyze'), {
    labels: ['app-idea', 'vip', 'idea:analyze'],
    state: 'open',
  })
  assert.equal(updateFor(['app-idea'], 'declined').state, 'closed')
})
