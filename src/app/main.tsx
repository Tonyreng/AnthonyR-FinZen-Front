import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'

function App() {
  const [status, setStatus] = useState('Comprobando la conexión con la API…')

  useEffect(() => {
    const request = new AbortController()

    async function checkReadiness() {
      try {
        const response = await fetch('/api/actuator/health/readiness', {
          signal: request.signal,
        })
        const health = await response.json()
        if (!response.ok || health.status !== 'UP') {
          throw new Error('API no disponible')
        }
        setStatus('API conectada a PostgreSQL.')
      } catch {
        if (!request.signal.aborted) {
          setStatus('La API no está disponible. Puedes volver a cargar la página para reintentar.')
        }
      }
    }

    void checkReadiness()
    return () => request.abort()
  }, [])

  return (
    <main>
      <h1>FinZen</h1>
      <p role="status">{status}</p>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
