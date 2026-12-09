import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap, reduced } from '../lib/scroll'
import { transitionTo } from '../lib/curtain'
import { partners, bySlug } from '../data/partners'
import { initials } from './LogoTile'
import LogoTile from './LogoTile'
import Marquee from './Marquee'

const W = 512, H = 700
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath() }
const loadImg = (src) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src })
const wrap = (c, text, maxW) => { const words = text.split(' '), lines = []; let line = ''; for (const w of words) { const t = line ? `${line} ${w}` : w; if (c.measureText(t).width > maxW && line) { lines.push(line); line = w } else line = t } lines.push(line); return lines.slice(0, 2) }

// Each partner becomes a card texture: logo on a plate, name and offer below.
function drawCard(p, cat, logo) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H
  const c = cv.getContext('2d'), dark = p.logoBg === 'dark'
  c.save(); rr(c, 0, 0, W, H, 46); c.clip()
  c.fillStyle = '#14302a'; c.fillRect(0, 0, W, H)
  c.fillStyle = dark ? '#0e211d' : '#ffffff'; c.fillRect(0, 0, W, 410)
  if (logo) {
    const box = 300, s = Math.min(box / logo.width, box / logo.height)
    c.drawImage(logo, (W - logo.width * s) / 2, (410 - logo.height * s) / 2, logo.width * s, logo.height * s)
  } else {
    c.strokeStyle = '#f4b400'; c.lineWidth = 3; c.setLineDash([2, 12]); c.lineCap = 'round'; c.beginPath(); c.arc(W / 2, 205, 118, 0, Math.PI * 2); c.stroke(); c.setLineDash([])
    c.fillStyle = '#f4b400'; c.font = '600 110px Poppins, system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(initials(p.name), W / 2, 212)
  }
  c.textAlign = 'left'; c.textBaseline = 'alphabetic'
  c.fillStyle = '#f4b400'; c.font = '600 21px Poppins, system-ui, sans-serif'
  c.fillText(cat.name.toUpperCase().split('').join(String.fromCharCode(8202)), 40, 462)
  c.fillStyle = '#ffffff'; c.font = '600 40px Poppins, system-ui, sans-serif'
  wrap(c, p.name, W - 80).forEach((l, i) => c.fillText(l, 40, 516 + i * 48))
  const pct = /(\d+%)/.exec(p.teaser)?.[1], label = pct ? `${pct} OFF` : 'VIEW OFFERS'
  c.font = '700 26px Poppins, system-ui, sans-serif'; const tw = c.measureText(label).width + 52
  c.fillStyle = '#f4b400'; rr(c, 40, H - 98, tw, 58, 29); c.fill()
  c.fillStyle = '#0c1a17'; c.fillText(label, 66, H - 59)
  c.restore(); c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 3; rr(c, 1.5, 1.5, W - 3, H - 3, 46); c.stroke()
  return cv
}

export default function OrbitScene() {
  const host = useRef(null)
  const [mode, setMode] = useState(reduced() ? 'static' : 'gl')
  const [live, setLive] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (mode !== 'gl') return
    let dead = false, stop = () => {}
    const start = async () => {
      let THREE
      try { THREE = await import('three') } catch { setMode('static'); return }
      if (dead) return
      let renderer
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { setMode('static'); return }
      const el = host.current
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setClearColor(0x000000, 0)
      el.appendChild(renderer.domElement)
      const scene = new THREE.Scene(), ring = new THREE.Group(); scene.add(ring)
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80)
      try { await document.fonts.load('600 40px Poppins') } catch {}
      const base = import.meta.env.BASE_URL
      const logos = await Promise.all(partners.map((p) => (p.logo ? loadImg(`${base}${p.logo}`) : null)))
      if (dead) { renderer.dispose(); return }

      const N = partners.length, CW = 1.7, CH = (CW * H) / W, R = (N * (CW + 0.3)) / (Math.PI * 2)
      const geo = new THREE.PlaneGeometry(CW, CH), textures = [], meshes = []
      partners.forEach((p, i) => {
        const tex = new THREE.CanvasTexture(drawCard(p, bySlug(p.category), logos[i]))
        tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy(); textures.push(tex)
        const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false })
        const m = new THREE.Mesh(geo, mat), a = (i / N) * Math.PI * 2
        m.position.set(Math.sin(a) * R, 0, Math.cos(a) * R); m.rotation.y = a; m.scale.setScalar(0.001)
        m.userData = { i, p, s: 1 }; ring.add(m); meshes.push(m)
        gsap.to(m.userData, { s: 1, duration: 1.2, delay: 0.1 + i * 0.05, ease: 'back.out(1.4)', onUpdate: () => m.scale.setScalar(Math.max(0.001, m.userData.s * (m.userData.hov ? 1.1 : 1))) })
      })
      setLive(true)

      let narrow = false
      const layout = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h); camera.aspect = w / h; narrow = w / h < 1; camera.position.set(0, 0.2, R + (narrow ? 9.5 : 6.3)); camera.lookAt(0, -0.05, R * 0.2); camera.updateProjectionMatrix() }
      layout(); const ro = new ResizeObserver(layout); ro.observe(el)

      const ray = new THREE.Raycaster(), ndc = new THREE.Vector2()
      let rot = 0, vel = 0, hover = -1, down = false, moved = 0, lastX = 0, visible = true, raf = 0, lastScroll = window.scrollY
      const pick = (e) => { const r = el.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(meshes)[0]; return h ? h.object.userData.i : -1 }
      const setHover = (i) => { if (i === hover) return; if (hover >= 0) meshes[hover].userData.hov = false; hover = i; if (i >= 0) meshes[i].userData.hov = true; el.style.cursor = down ? 'grabbing' : i >= 0 ? 'pointer' : 'grab'; window.dispatchEvent(new CustomEvent('gl:hover', { detail: i >= 0 ? 'View offers' : null })) }
      const onDown = (e) => { down = true; moved = 0; lastX = e.clientX; el.style.cursor = 'grabbing'; el.setPointerCapture?.(e.pointerId) }
      const onMove = (e) => { if (down) { const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx); vel = dx * 0.0042 } else if (e.pointerType !== 'touch') setHover(pick(e)) }
      const onUp = (e) => { down = false; el.style.cursor = hover >= 0 ? 'pointer' : 'grab'; if (moved < 8) { const i = pick(e); if (i >= 0) { const p = meshes[i].userData.p; transitionTo(navigate, `/c/${p.category}/${p.slug}`, { label: p.name }) } } }
      const onLeave = () => { if (!down) setHover(-1) }
      el.addEventListener('pointerdown', onDown); el.addEventListener('pointermove', onMove); el.addEventListener('pointerup', onUp); el.addEventListener('pointerleave', onLeave)

      const frame = () => {
        raf = 0; if (!visible || document.hidden) return
        const sy = window.scrollY; const sv = (sy - lastScroll) * 0.00035; lastScroll = sy
        if (!down) { const auto = hover >= 0 ? 0 : -0.0032; vel += (auto - vel) * 0.045 + sv; rot += vel } else rot += vel
        if (down) vel *= 0.9
        ring.rotation.y = rot
        meshes.forEach((m) => { const a = m.userData.i / N * Math.PI * 2 + rot; const front = Math.cos(a); m.material.opacity = 0.35 + 0.65 * Math.max(0, (front + 0.2) / 1.2); const t = m.userData.hov ? 1.1 : 1; m.userData.k = (m.userData.k ?? 1) + (t - (m.userData.k ?? 1)) * 0.12; m.scale.setScalar(Math.max(0.001, m.userData.s * m.userData.k)); m.position.y = m.userData.hov ? 0.12 : 0 })
        renderer.render(scene, camera); raf = requestAnimationFrame(frame)
      }
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame) }); io.observe(el)
      raf = requestAnimationFrame(frame)
      stop = () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); el.removeEventListener('pointerdown', onDown); el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerup', onUp); el.removeEventListener('pointerleave', onLeave); meshes.forEach((m) => { gsap.killTweensOf(m.userData); m.material.dispose() }); textures.forEach((t) => t.dispose()); geo.dispose(); renderer.dispose(); renderer.forceContextLoss?.(); renderer.domElement.remove(); window.dispatchEvent(new CustomEvent('gl:hover', { detail: null })) }
    }
    start()
    return () => { dead = true; stop() }
  }, [mode])

  if (mode === 'static') return (
    <div className="orbit-static"><Marquee speed={50}>{partners.map((p) => <span key={p.slug} className="orbit-chip"><LogoTile partner={p} cat={bySlug(p.category)} size="md" /></span>)}</Marquee></div>
  )
  return <div ref={host} className={`orbit-gl ${live ? 'is-live' : ''}`} role="img" aria-label="A rotating ring of partner cards. Drag to spin, click a card to open its offers." />
}
