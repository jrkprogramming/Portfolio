import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import { APPS } from '../data/apps.ts'

const folder = new URL('../public', import.meta.url).pathname
const screens = APPS.flatMap((app) => app.showcase.screens)

test('every app shows six to eight screens', () => {
  for (const app of APPS) {
    const count = app.showcase.screens.length
    assert.ok(count >= 6 && count <= 8, `${app.name} has ${count}`)
  }
})

test('every screen has its own file, and no file is left over', () => {
  const used = screens.map((screen) => screen.src)
  assert.equal(new Set(used).size, used.length)
  for (const src of used) assert.ok(existsSync(folder + src), src)
  assert.deepEqual(readdirSync(`${folder}/apps`).map((file) => `/apps/${file}`).sort(), [...used].sort())
})
