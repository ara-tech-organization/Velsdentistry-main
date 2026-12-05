import { navigate } from './lib/nav.js'
import { withBase } from './lib/base.js'

export function Link({ to, children, onClick, ...rest }) {
  const handle = (e) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return <a href={withBase(to)} onClick={handle} {...rest}>{children}</a>
}
