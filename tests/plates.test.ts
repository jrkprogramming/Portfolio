import assert from 'node:assert/strict'
import { test } from 'node:test'
import { offsetFromCentre, pad2, plateLook, tint } from '../lib/plates.ts'

test('tint turns a hex colour into an rgba string', () => {
  assert.equal(tint('#57483c'), 'rgba(87, 72, 60, 0.09)')
  assert.equal(tint('#0F5E63', 0.2), 'rgba(15, 94, 99, 0.2)')
})

test('tint falls back to ink for a value it cannot read', () => {
  assert.equal(tint('red'), 'rgba(26, 26, 25, 0.09)')
})

test('pad2 pads to two digits', () => {
  assert.equal(pad2(1), '01')
  assert.equal(pad2(12), '12')
})

test('offsetFromCentre is clamped and safe on a zero step', () => {
  assert.equal(offsetFromCentre(100, 100, 50), 0)
  assert.equal(offsetFromCentre(125, 100, 50), 0.5)
  assert.equal(offsetFromCentre(500, 100, 50), 1)
  assert.equal(offsetFromCentre(-500, 100, 50), -1)
  assert.equal(offsetFromCentre(10, 0, 0), 0)
})

test('plateLook keeps the centred plate flat and the far plates tilted', () => {
  assert.deepEqual(plateLook(0), { rotate: -0, scale: 1, opacity: 1, depth: -0 })
  const far = plateLook(1)
  assert.equal(far.rotate, -10)
  assert.equal(far.scale, 0.97)
  assert.ok(Math.abs(far.opacity - 0.88) < 1e-9)
  assert.equal(far.depth, -90)
  assert.equal(plateLook(-1).rotate, 10)
  assert.equal(plateLook(-1).depth, -90)
})
