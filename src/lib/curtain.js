// Imperative page curtain: cover → swap route → reveal.
let api = null
export const registerCurtain = (a) => { api = a }

export async function transitionTo(navigate, to, { color = '#17130F', ink = '#FFF7E8', label = '' } = {}) {
  if (!api) return navigate(to)
  if (api.busy) return
  await api.cover({ color, ink, label })
  navigate(to)
  await new Promise((r) => setTimeout(r, 60))
  await api.reveal()
}

// Run an intro once the page is actually visible (after the curtain lifts).
export function whenReady(cb, extra = 0) {
  let t
  const go = () => { t = setTimeout(cb, extra * 1000) }
  if (!api || !api.busy) { go(); return () => clearTimeout(t) }
  const h = () => go()
  window.addEventListener('curtain:reveal', h, { once: true })
  return () => { window.removeEventListener('curtain:reveal', h); clearTimeout(t) }
}
