import { ArticleLayout } from '../components/Article/ArticleLayout.tsx'
import articleStyles from '../components/Article/ArticleLayout.module.css'
import { RangeChart } from '../components/RangeChart/RangeChart.tsx'
import { PULL_TIMING } from '../data/posts.ts'
import type { RangeRow } from '../data/pull-timing/rows.ts'
import results from '../data/pull-timing/results.json'

const REPO_URL = 'https://github.com/atgko/pull-timing-model'
const MODEL_CARD_URL = `${REPO_URL}/blob/main/docs/model-card.md`
const TEAMS = results.teams as RangeRow[]
const BLUE_JAYS_SEASONS = results.blueJays as RangeRow[]

const madeOn = new Date(`${results.made}T00:00:00`).toLocaleDateString('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
})
const SOURCE = `Data: Retrosheet, regular seasons. Lines show the 95% range. Results from ${madeOn}. Independent analysis, not an official MLB product.`

export function PullTiming() {
  return (
    <ArticleLayout post={PULL_TIMING} repoUrl={REPO_URL}>
      <p>Your starting pitcher has thrown 115 pitches. Do you pull him?</p>
      <p>
        The Blue Jays didn’t. On July 8, Dylan Cease was three outs away from a no-hitter, so he
        went back out for the 9th. He gave up a single and left at 118 pitches.
      </p>
      <p>
        Most of these decisions aren’t so cut and dry. Go online during or after any baseball game
        and you’ll find people complaining that the manager pulled his starter too early, or left
        him in too long. Often analytics gets the blame.
      </p>
      <p>
        I’m a Jays fan, so I wanted to check. Are the Jays any different from everyone else?
      </p>

      <h2>What I compared</h2>
      <p>
        I took about 47,000 MLB starts from 2015 to 2025. For each batter, I estimated how likely
        the average manager was to make a change, given the pitch count, score, inning, runners,
        hitters due up and bullpen. Then I compared that with when the starter really came out.
      </p>
      <p>
        If a team’s starters keep facing fewer batters than expected, that team has a quick hook.
      </p>

      <h2>The Jays are average</h2>
      <p>
        Over those 11 seasons, Jays starters faced almost exactly as many batters as the average
        manager would have allowed. 2026 looks the same.
      </p>
      <RangeChart
        title="Who really has a quick hook?"
        summary="Batters a starter faces compared with what the average manager would allow in the same spots, per start, 2015 to 2025. Nine of 30 teams stand out, one of them a close call. The Rays and Dodgers pull starters soonest, and the White Sox and Nationals leave them in longest. The Blue Jays sit on the average."
        rows={TEAMS}
        span={1.7}
        ticks={[-1, 0, 1]}
        highlight="Blue Jays"
        rowHeading="Team"
        source={SOURCE}
      />
      <p>
        Nine of the 30 teams do stand out. By chance alone, it would be one or two. The Rays and
        Dodgers pull their starters soonest, by about one batter a start. The White Sox and
        Nationals leave theirs in longest. This shows who is different, not who is right.
      </p>
      <RangeChart
        title="The Blue Jays, season by season"
        summary="The same comparison for each Blue Jays season. Only 2019, when starters came out sooner, and 2023, when they stayed in a little longer, fall outside the range. With 12 seasons checked, one could be chance."
        rows={BLUE_JAYS_SEASONS}
        span={2.2}
        ticks={[-2, -1, 0, 1, 2]}
        rowHeading="Season"
        source={SOURCE}
      />

      <h2>But what about all the blown leads?</h2>
      <p>
        This is the fair question. The chart shows when starters came out, not what happened next.
        So I counted that too.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Starter left with a lead, 2015 to 2025</th>
            <th scope="col">League</th>
            <th scope="col">Blue Jays</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Times it happened</th>
            <td>21,374</td>
            <td>722</td>
          </tr>
          <tr>
            <th scope="row">The lead was later lost</th>
            <td>25%</td>
            <td>23%</td>
          </tr>
          <tr>
            <th scope="row">The team lost the game</th>
            <td>16%</td>
            <td>15%</td>
          </tr>
        </tbody>
      </table>
      <p>
        So one time in four, the lead got away after the starter left. That’s a lot of games to be
        angry about.
      </p>
      <p>
        But leaving him in isn’t safe either. I matched each pull with similar moments where the
        starter stayed in: same inning, lead, outs, runners, pitch count range and runs allowed.
        The lead got away 33% of the time either way.
      </p>
      <p>
        That doesn’t prove the pulls were right. Managers tend to leave in the pitchers they trust,
        and I can’t fully account for that. But a blown lead on its own doesn’t show the pull was a
        bad call.
      </p>

      <h2>What happened right after the Jays made the change</h2>
      <p>
        I also looked at the rest of the inning after every Jays pitching change from 2015 to 2025.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">After the starter left</th>
            <th scope="col">Blue Jays</th>
            <th scope="col">League</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              Runner in scoring position, and the reliever got out of it with no more runs
            </th>
            <td>59%</td>
            <td>56%</td>
          </tr>
          <tr>
            <th scope="row">
              Runners on, and the starter was charged with at least one more earned run
            </th>
            <td>32%</td>
            <td>34%</td>
          </tr>
          <tr>
            <th scope="row">Reliever started a fresh inning and went 1-2-3</th>
            <td>34%</td>
            <td>33%</td>
          </tr>
        </tbody>
      </table>
      <p>
        Jays relievers added 236 earned runs to their starters’ lines over 11 seasons. That sounds
        like a lot, but it’s slightly fewer per chance than the rest of the league, and close enough
        to call it average.
      </p>

      <h2>Back to Cease</h2>
      <p>
        With a 10-0 lead, the game wasn’t really at risk. The average manager would have taken him
        out about five batters sooner. Whether a shot at history is worth the extra pitches is a
        question for people, not a model.
      </p>

      <h2>What didn’t work</h2>
      <p>
        <strong>I couldn’t say who was right.</strong> I tried to price each decision in runs. When
        I tested that on simulated seasons with known answers, it mostly picked up which teams had
        better rosters. I dropped the ranking.
      </p>
      <p>
        <strong>My model missed one of its targets.</strong> I set the targets before looking at the
        results. On two seasons it had never seen, it beat simple rules like “pull him at 100
        pitches”, but its predictions were too confident. The team chart doesn’t use that part of
        the model.
      </p>
      <p>
        <strong>I didn’t test whether analytics is to blame.</strong> I can see when a pitcher came
        out, not why.
      </p>

      <h2>How I built it</h2>
      <p>
        I built it with Claude Code. I set the questions and the rules, and it wrote the code. The{' '}
        <a href={REPO_URL}>code</a> is public, and the <a href={MODEL_CARD_URL}>model card</a> lists
        what the model can’t see.
      </p>
      <p className={articleStyles.notice}>
        The information used here was obtained free of charge from and is copyrighted by Retrosheet.
        Interested parties may contact Retrosheet at{' '}
        <a href="https://www.retrosheet.org">www.retrosheet.org</a>.
      </p>
    </ArticleLayout>
  )
}
