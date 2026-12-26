import { ArticleLayout } from '../components/Article/ArticleLayout.tsx'
import { PULL_TIMING } from '../data/posts.ts'

export function PullTiming() {
  return (
    <ArticleLayout post={PULL_TIMING}>
      <p>{PULL_TIMING.summary}</p>
      <p>
        The model is still being built and tested, so there are no results here yet. The first
        edition will cover the 2026 season, compare all 30 teams, and look closely at the Toronto
        Blue Jays.
      </p>
      <h2>What it will and won’t say</h2>
      <p>
        It judges each decision on what was knowable at the time, never on what happened next.
        Every number will come with a range, and calls inside the margin of error will be labeled as
        close calls. It can’t see injuries, bullpen warm-ups or a manager’s plan, so it won’t say a
        manager was wrong.
      </p>
      <p>This is independent analysis, not an official MLB product.</p>
    </ArticleLayout>
  )
}
