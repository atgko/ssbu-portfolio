import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

const Portfolio = lazy(() =>
  import('./components/Portfolio.tsx').then((module) => ({ default: module.Portfolio })),
)

export function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="*" element={<Portfolio />} />
      </Routes>
    </Suspense>
  )
}
