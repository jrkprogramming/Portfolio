import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'
import { SESSION_SECONDS, createSession, passwordMatches, sessionIsValid } from '../lib/auth.ts'

beforeEach(() => {
  process.env.DASHBOARD_PASSWORD = 'a long enough password'
})

test('only the exact password matches', () => {
  assert.ok(passwordMatches('a long enough password'))
  assert.ok(!passwordMatches('a long enough passwor'))
  assert.ok(!passwordMatches(undefined))
})

test('a missing or short password keeps the dashboard shut', () => {
  for (const password of ['', 'short']) {
    process.env.DASHBOARD_PASSWORD = password
    assert.ok(!passwordMatches(password))
    assert.throws(() => createSession())
  }
})

test('sessions expire and cannot be extended or forged', () => {
  const now = Date.now()
  const session = createSession(now)
  assert.ok(sessionIsValid(session, now))
  assert.ok(!sessionIsValid(session, now + SESSION_SECONDS * 1000 + 1))
  const [expires, signature] = session.split('.')
  assert.ok(!sessionIsValid(`${Number(expires) + 1}.${signature}`, now))
  assert.ok(!sessionIsValid(undefined, now))
})

test('changing the password signs everyone out', () => {
  const session = createSession()
  process.env.DASHBOARD_PASSWORD = 'a different long password'
  assert.ok(!sessionIsValid(session))
})
