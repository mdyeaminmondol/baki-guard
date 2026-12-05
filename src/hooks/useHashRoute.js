import { useEffect, useState } from 'react'

// Hash routing keeps views linkable without a router dependency.
export function useHashRoute(routes, fallback) {
  const read = () => {
    const h = window.location.hash.slice(1)
    return routes.includes(h) ? h : fallback
  }
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => setRoute(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const go = (r) => { window.location.hash = r; setRoute(r) }
  return [route, go]
}
