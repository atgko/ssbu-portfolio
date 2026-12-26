/** How a figure compares with the average manager once its 95% range is considered. */
export type Standing = 'stands-out' | 'close-call' | 'average'

export interface RangeRow {
  name: string
  /** Batters per start against the average manager. Negative means pulled sooner. */
  batters: number
  /** Half the width of the 95% range. */
  margin: number
  standing: Standing
}

/** Same cutoff as the model's own chart: past the range by less than this is a close call. */
const CLOSE_CALL_BATTERS = 0.02
const DECIMALS = 3

export const TEAM_NAMES: Record<string, string> = {
  ANA: 'Angels', ARI: 'Diamondbacks', ATL: 'Braves', BAL: 'Orioles', BOS: 'Red Sox',
  CHA: 'White Sox', CHN: 'Cubs', CIN: 'Reds', CLE: 'Guardians', COL: 'Rockies',
  DET: 'Tigers', HOU: 'Astros', KCA: 'Royals', LAN: 'Dodgers', MIA: 'Marlins',
  MIL: 'Brewers', MIN: 'Twins', NYA: 'Yankees', NYN: 'Mets', OAK: 'Athletics',
  PHI: 'Phillies', PIT: 'Pirates', SDN: 'Padres', SEA: 'Mariners', SFN: 'Giants',
  SLN: 'Cardinals', TBA: 'Rays', TEX: 'Rangers', TOR: 'Blue Jays', WAS: 'Nationals',
}

export function standingOf(batters: number, margin: number): Standing {
  const past = Math.abs(batters) - margin
  if (past <= 0) return 'average'
  return past < CLOSE_CALL_BATTERS ? 'close-call' : 'stands-out'
}

interface ModelRow {
  batters_longer: number
  batters_longer_margin: number
}

/** Standing is worked out before rounding, since a close call can turn on the third decimal. */
export function toRow(name: string | undefined, row: ModelRow): RangeRow {
  const { batters_longer: batters, batters_longer_margin: margin } = row
  if (!name) throw new Error('A team in the results has no name')
  if (!Number.isFinite(batters) || !Number.isFinite(margin)) {
    throw new Error(`${name} has no usable figures`)
  }
  return {
    name,
    batters: Number(batters.toFixed(DECIMALS)),
    margin: Number(margin.toFixed(DECIMALS)),
    standing: standingOf(batters, margin),
  }
}

/** Signed to one or two decimals with a real minus sign, e.g. "−1.09". */
export function formatBatters(batters: number, decimals = 2): string {
  const size = Math.abs(batters).toFixed(decimals)
  if (Number(size) === 0) return size
  return `${batters < 0 ? '−' : '+'}${size}`
}

/** Position on the axis as a percentage, where 50 is average. Clamped so ranges stay on the chart. */
export function toPercent(batters: number, span: number): number {
  return Math.min(100, Math.max(0, 50 + (batters / span) * 50))
}
