import { useEffect, useState } from 'react'
import { stripBase, withBase } from './base.js'

const read = () => stripBase(window.location.pathname) + window.location.hash

export function navigate(to) {
  window.history.pushState({}, '', withBase(to))
  window.dispatchEvent(new Event('app:navigate'))
}

export function useLocation() {
  const [loc, setLoc] = useState(read)
  useEffect(() => {
    const update = () => setLoc(read())
    window.addEventListener('popstate', update)
    window.addEventListener('app:navigate', update)
    return () => {
      window.removeEventListener('popstate', update)
      window.removeEventListener('app:navigate', update)
    }
  }, [])
  return loc
}
