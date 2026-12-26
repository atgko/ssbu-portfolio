import type { CSSProperties } from 'react'
import { formatBatters, toPercent, type RangeRow, type Standing } from '../../data/pull-timing/rows.ts'
import styles from './RangeChart.module.css'

const STANDING_TEXT: Record<Standing, string> = {
  'stands-out': 'Stands out',
  'close-call': 'Close call',
  average: 'Can’t tell from average',
}

interface Props {
  title: string
  /** What the chart shows, in a sentence or two, for everyone and for screen readers. */
  summary: string
  rows: readonly RangeRow[]
  /** Batters shown on either side of average. */
  span: number
  ticks: readonly number[]
  highlight?: string
  /** First column heading of the data table. */
  rowHeading: string
  source: string
}

function Mark({ row, span }: { row: RangeRow; span: number }) {
  const position = {
    '--from': `${toPercent(row.batters - row.margin, span)}%`,
    '--to': `${100 - toPercent(row.batters + row.margin, span)}%`,
    '--at': `${toPercent(row.batters, span)}%`,
  } as CSSProperties
  return (
    <span className={styles.track} style={position}>
      <i className={styles.range} />
      <i className={styles.dot} />
    </span>
  )
}

/** Dots with 95% ranges against the average manager. The same numbers are in a table below. */
export function RangeChart(props: Props) {
  const { title, summary, rows, span, ticks, highlight, rowHeading, source } = props
  const standings = (Object.keys(STANDING_TEXT) as Standing[]).filter((standing) =>
    rows.some((row) => row.standing === standing && row.name !== highlight),
  )

  return (
    <figure className={styles.figure} data-width="wide">
      <figcaption>
        <h3>{title}</h3>
        <p>{summary}</p>
      </figcaption>

      <div aria-hidden="true">
        <ul className={styles.legend}>
          {standings.map((standing) => (
            <li key={standing} data-standing={standing}>
              <i className={styles.dot} />
              {STANDING_TEXT[standing]}
            </li>
          ))}
          {highlight && (
            <li data-highlight>
              <i className={styles.dot} />
              {highlight}
            </li>
          )}
        </ul>
        <div className={styles.directions}>
          <span>Pulled sooner</span>
          <span>Left in longer</span>
        </div>
        <div className={styles.plot}>
          <div className={styles.grid}>
            {ticks.map((tick) => (
              <i key={tick} data-zero={tick === 0 || undefined} style={{ left: `${toPercent(tick, span)}%` }} />
            ))}
          </div>
          {rows.map((row) => (
            <div
              key={row.name}
              className={styles.row}
              data-standing={row.standing}
              data-highlight={row.name === highlight || undefined}
            >
              <span className={styles.name}>{row.name}</span>
              <Mark row={row} span={span} />
            </div>
          ))}
          <div className={styles.axis}>
            {ticks.map((tick) => (
              <span key={tick} style={{ left: `${toPercent(tick, span)}%` }}>
                {tick === 0 ? 'Average' : formatBatters(tick, 1)}
              </span>
            ))}
          </div>
        </div>
      </div>

      <details className={styles.numbers}>
        <summary>See the numbers</summary>
        <table>
          <thead>
            <tr>
              <th scope="col">{rowHeading}</th>
              <th scope="col">Batters per start</th>
              <th scope="col">Reading</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                <td>
                  {formatBatters(row.batters)} ± {row.margin.toFixed(2)}
                </td>
                <td>{STANDING_TEXT[row.standing]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <p className={styles.source}>{source}</p>
    </figure>
  )
}
