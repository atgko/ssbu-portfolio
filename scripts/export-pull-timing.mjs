/**
 * Copies the published figures from the pull-timing model into the site.
 * Only team averages leave the model's data folder; no play-by-play data does.
 *
 * Usage: npm run data:pull-timing -- "C:/data/pull-timing/results/league.json"
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { TEAM_NAMES, toRow } from '../src/data/pull-timing/rows.ts'

const OUTPUT = new URL('../src/data/pull-timing/results.json', import.meta.url)
const FOCUS_TEAM = 'TOR'

const source = process.argv[2]
if (!source) {
  console.error('Give the path to the model’s league.json')
  process.exit(1)
}

const league = JSON.parse(readFileSync(source, 'utf8'))
const teams = league.teams_2015_to_2025
if (teams?.length !== Object.keys(TEAM_NAMES).length) {
  throw new Error(`Expected ${Object.keys(TEAM_NAMES).length} teams, found ${teams?.length}`)
}

const results = {
  made: league.made,
  teams: teams
    .map((t) => toRow(TEAM_NAMES[t.pitteam], t))
    .sort((a, b) => a.batters - b.batters),
  blueJays: league.team_seasons
    .filter((t) => t.pitteam === FOCUS_TEAM)
    .sort((a, b) => a.season - b.season)
    .map((t) => toRow(String(t.season), t)),
}

writeFileSync(OUTPUT, `${JSON.stringify(results, null, 2)}\n`)
console.log(`Wrote ${results.teams.length} teams and ${results.blueJays.length} Blue Jays seasons`)
