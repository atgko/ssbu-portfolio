import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

// Split so articles load without the portfolio's code, and the portfolio without article charts.
const Portfolio = lazy(() =>
  import('./components/Portfolio.tsx').then((module) => ({ default: module.Portfolio })),
)
const PullTiming = lazy(() =>
  import('./pages/PullTiming.tsx').then((module) => ({ default: module.PullTiming })),
)

export function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/pull-timing" element={<PullTiming />} />
        <Route path="*" element={<Portfolio />} />
      </Routes>
    </Suspense>
  )
}
