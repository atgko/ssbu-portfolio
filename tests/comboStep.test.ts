import assert from 'node:assert/strict'
import { test } from 'node:test'
import { COMBO, comboStep } from '../src/hooks/comboStep.ts'

const enter = (keys: string[]) => keys.reduce(comboStep, 0)

test('L, R, A, Space completes the code, in either case', () => {
  assert.equal(enter(['l', 'r', 'a', ' ']), COMBO.length)
  assert.equal(enter(['L', 'R', 'A', ' ']), COMBO.length)
})

test('a wrong key starts over', () => {
  assert.equal(enter(['l', 'r', 'x', 'a', ' ']), 0)
})

test('a second L counts as a new start', () => {
  assert.equal(enter(['l', 'l', 'r', 'a', ' ']), COMBO.length)
})

test('Shift and similar keys do not break the code', () => {
  assert.equal(enter(['l', 'Shift', 'r', 'a', ' ']), COMBO.length)
})
