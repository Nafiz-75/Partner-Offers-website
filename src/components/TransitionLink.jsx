import { useNavigate, useLocation } from 'react-router-dom'
import { transitionTo } from '../lib/curtain'

export default function TransitionLink({ to, color, ink, label, onNavigate, children, ...rest }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const onClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    onNavigate?.()
    if (pathname === to) return
    transitionTo(navigate, to, { color, ink, label })
  }
  return <a href={`#${to}`} onClick={onClick} {...rest}>{children}</a>
}
