import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { formatBatters, standingOf, toPercent, toRow, type RangeRow } from '../src/data/pull-timing/rows.ts'

const results = JSON.parse(
  readFileSync(new URL('../src/data/pull-timing/results.json', import.meta.url), 'utf8'),
) as { teams: RangeRow[]; blueJays: RangeRow[] }

test('a range that reaches zero counts as average', () => {
  assert.equal(standingOf(0.3, 0.3), 'average')
  assert.equal(standingOf(-0.1, 0.4), 'average')
})

test('only just clearing the range is a close call, on either side', () => {
  assert.equal(standingOf(-0.43, 0.42), 'close-call')
  assert.equal(standingOf(0.43, 0.42), 'close-call')
  assert.equal(standingOf(-1.09, 0.47), 'stands-out')
})

test('standing is decided before figures are rounded', () => {
  const row = toRow('Test', { batters_longer: 0.50004, batters_longer_margin: 0.5 })
  assert.equal(row.batters, row.margin)
  assert.equal(row.standing, 'close-call')
})

test('missing figures stop the export', () => {
  assert.throws(() => toRow('Test', { batters_longer: NaN, batters_longer_margin: 1 }))
  assert.throws(() => toRow(undefined, { batters_longer: 1, batters_longer_margin: 1 }))
})

test('figures read with a sign, and zero has none', () => {
  assert.equal(formatBatters(-1.09), '−1.09')
  assert.equal(formatBatters(0.5, 1), '+0.5')
  assert.equal(formatBatters(-0.001), '0.00')
})

test('the axis is centered on average and never leaves the chart', () => {
  assert.equal(toPercent(0, 2), 50)
  assert.equal(toPercent(-2, 2), 0)
  assert.equal(toPercent(9, 2), 100)
})

test('the article’s claims match the results file', () => {
  const different = results.teams.filter((t) => t.standing !== 'average')
  assert.equal(results.teams.length, 30)
  assert.equal(different.length, 9)
  assert.deepEqual(results.teams.slice(0, 2).map((t) => t.name), ['Rays', 'Dodgers'])
  assert.deepEqual(results.teams.slice(-2).map((t) => t.name), ['Nationals', 'White Sox'])
  assert.equal(results.teams.find((t) => t.name === 'Blue Jays')?.standing, 'average')
  assert.deepEqual(
    results.blueJays.filter((s) => s.standing !== 'average').map((s) => s.name),
    ['2019', '2023'],
  )
})
