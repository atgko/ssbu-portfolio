import assert from 'node:assert/strict'
import { test } from 'node:test'
import { pickerStep } from '../src/hooks/pickerStep.ts'

test('arrow keys move one item and wrap at both ends', () => {
  assert.equal(pickerStep('ArrowRight', 0, 6), 1)
  assert.equal(pickerStep('ArrowDown', 5, 6), 0)
  assert.equal(pickerStep('ArrowLeft', 0, 6), 5)
  assert.equal(pickerStep('ArrowUp', 3, 6), 2)
})

test('other keys are left alone', () => {
  assert.equal(pickerStep('Enter', 0, 6), null)
  assert.equal(pickerStep('b', 0, 6), null)
})
