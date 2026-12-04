import { lazy, Suspense } from 'react'

const UiShowcase = import.meta.env.DEV ? lazy(() => import('./dev/UiShowcase.jsx')) : null

function App() {
  return (
    <main>
      <h1>Chronos</h1>
      {UiShowcase && (
        <Suspense fallback={null}>
          <UiShowcase />
        </Suspense>
      )}
    </main>
  )
}

export default App
