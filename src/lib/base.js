// "/" locally, "/Velsdentistry-main/" on GitHub Pages
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
export const withBase = (path) => (path.startsWith('/') ? BASE + path : path)
export const stripBase = (path) => (BASE && path.startsWith(BASE) ? path.slice(BASE.length) || '/' : path)
