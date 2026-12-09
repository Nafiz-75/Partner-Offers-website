import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap, reduced } from '../lib/scroll'
import { transitionTo } from '../lib/curtain'
import { partners, bySlug } from '../data/partners'
import LogoTile, { initials } from './LogoTile'
import Marquee from './Marquee'

const S = 640, PAD = 64, PLATE = S - PAD * 2
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath() }
const loadImg = (src) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src })

// Logo only: a soft-shadowed plate with the partner's mark (or monogram).
function drawLogo(p, logo) {
  const cv = document.createElement('canvas'); cv.width = cv.height = S
  const c = cv.getContext('2d'), dark = p.logoBg === 'dark'
  c.save(); c.shadowColor = 'rgba(0,0,0,.42)'; c.shadowBlur = 38; c.shadowOffsetY = 16
  c.fillStyle = p.logoFill || (p.logoArt ? '#ffffff' : dark ? '#0e211d' : '#ffffff'); rr(c, PAD, PAD, PLATE, PLATE, 92); c.fill(); c.restore()
  if (logo && p.logoArt) {
    c.save(); rr(c, PAD, PAD, PLATE, PLATE, 92); c.clip()
    const fit = p.logoFill ? Math.min(PLATE / logo.width, PLATE / logo.height) : Math.max(PLATE / logo.width, PLATE / logo.height)
    c.drawImage(logo, S / 2 - (logo.width * fit) / 2, S / 2 - (logo.height * fit) / 2, logo.width * fit, logo.height * fit); c.restore()
    c.strokeStyle = 'rgba(12,26,23,.12)'; c.lineWidth = 3; rr(c, PAD + 1.5, PAD + 1.5, PLATE - 3, PLATE - 3, 90); c.stroke()
  } else if (logo) {
    c.strokeStyle = dark ? 'rgba(233,240,237,.2)' : 'rgba(12,26,23,.1)'; c.lineWidth = 3; rr(c, PAD + 1.5, PAD + 1.5, PLATE - 3, PLATE - 3, 90); c.stroke()
    const box = PLATE * 0.64, s = Math.min(box / logo.width, box / logo.height)
    c.drawImage(logo, S / 2 - (logo.width * s) / 2, S / 2 - (logo.height * s) / 2, logo.width * s, logo.height * s)
  } else {
    c.strokeStyle = '#f4b400'; c.lineWidth = 4; c.setLineDash([2, 14]); c.lineCap = 'round'; c.beginPath(); c.arc(S / 2, S / 2, PLATE * 0.34, 0, Math.PI * 2); c.stroke(); c.setLineDash([])
    c.fillStyle = '#f4b400'; c.font = '600 150px Poppins, system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(initials(p.name), S / 2, S / 2 + 8)
  }
  return cv
}

export default function SCarousel() {
  const host = useRef(null)
  const [mode, setMode] = useState(reduced() ? 'static' : 'gl')
  const [live, setLive] = useState(false)
  const [hot, setHot] = useState(null)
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
      const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80)
      try { await document.fonts.load('600 150px Poppins') } catch {}
      const base = import.meta.env.BASE_URL
      const logos = await Promise.all(partners.map((p) => (p.logo ? loadImg(`${base}${p.logo}`) : null)))
      if (dead) { renderer.dispose(); return }

      const N = partners.length, SP = 2.05, TOTAL = N * SP, PERIOD = 9.2, A = 2.25, HALF = 4.7, SIZE = 1.36 * (S / PLATE)
      // the S itself, drawn as a faint dotted guide
      const pts = []; for (let y = -HALF - 1; y <= HALF + 1; y += 0.08) pts.push(new THREE.Vector3(A * Math.sin((y / PERIOD) * Math.PI * 2), y, -0.05))
      const guide = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({ color: 0xf4b400, dashSize: 0.07, gapSize: 0.14, transparent: true, opacity: 0.45 }))
      guide.computeLineDistances(); scene.add(guide)

      const geo = new THREE.PlaneGeometry(SIZE, SIZE), textures = [], meshes = []
      partners.forEach((p, i) => {
        const tex = new THREE.CanvasTexture(drawLogo(p, logos[i]))
        tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy(); textures.push(tex)
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false }))
        m.userData = { i, p, intro: 0, k: 1 }; scene.add(m); meshes.push(m)
        gsap.to(m.userData, { intro: 1, duration: 1.1, delay: 0.1 + i * 0.045, ease: 'back.out(1.5)' })
      })
      setLive(true)

      const layout = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.position.set(0, 0, w / h < 0.8 ? 17 : 15); camera.updateProjectionMatrix() }
      layout(); const ro = new ResizeObserver(layout); ro.observe(el)

      const ray = new THREE.Raycaster(), ndc = new THREE.Vector2()
      let offset = 0, vel = 0.5, hover = -1, down = false, moved = 0, lastY = 0, visible = true, raf = 0, last = performance.now(), lastScroll = window.scrollY
      const pick = (e) => { const r = el.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(meshes).find((x) => x.object.material.opacity > 0.4); return h ? h.object.userData.i : -1 }
      const setHover = (i) => { if (i === hover) return; hover = i; el.style.cursor = down ? 'grabbing' : i >= 0 ? 'pointer' : 'grab'; setHot(i >= 0 ? partners[i] : null); window.dispatchEvent(new CustomEvent('gl:hover', { detail: i >= 0 ? 'Open' : null })) }
      const onDown = (e) => { down = true; moved = 0; lastY = e.clientY; el.style.cursor = 'grabbing'; el.setPointerCapture?.(e.pointerId) }
      const onMove = (e) => { if (down) { const dy = e.clientY - lastY; lastY = e.clientY; moved += Math.abs(dy); vel = (-dy / el.clientHeight) * 9 * 60 } else if (e.pointerType !== 'touch') setHover(pick(e)) }
      const onUp = (e) => { down = false; el.style.cursor = hover >= 0 ? 'pointer' : 'grab'; if (moved < 8) { const i = pick(e); if (i >= 0) { const p = meshes[i].userData.p; transitionTo(navigate, `/c/${p.category}/${p.slug}`, { label: p.name }) } } }
      const onLeave = () => { if (!down) setHover(-1) }
      el.addEventListener('pointerdown', onDown); el.addEventListener('pointermove', onMove); el.addEventListener('pointerup', onUp); el.addEventListener('pointerleave', onLeave)

      const frame = (now) => {
        raf = 0; if (!visible || document.hidden) { last = now; return }
        const dt = Math.min(0.05, (now - last) / 1000); last = now
        const sy = window.scrollY, sv = (sy - lastScroll) * 0.9; lastScroll = sy
        const auto = hover >= 0 ? 0 : 0.5
        if (down) offset += vel * dt; else { vel += (auto - vel) * Math.min(1, dt * 3.5) + sv * dt * 4; offset += vel * dt }
        if (down) vel *= 0.9
        meshes.forEach((m) => {
          const d = m.userData
          let y = ((((d.i * SP - offset) % TOTAL) + TOTAL * 1.5) % TOTAL) - TOTAL / 2
          const ph = (y / PERIOD) * Math.PI * 2, t = Math.abs(y) / HALF
          const target = hover === d.i ? 1.16 : 1; d.k += (target - d.k) * Math.min(1, dt * 10)
          m.position.set(A * Math.sin(ph), y, Math.cos(ph) * 0.9)
          m.rotation.y = -Math.cos(ph) * 0.55; m.rotation.z = Math.cos(ph) * 0.05
          m.scale.setScalar(Math.max(0.001, d.intro * d.k * (1.08 - Math.min(t, 1) * 0.28)))
          m.material.opacity = Math.max(0, Math.min(1, (1.12 - t) * 4)) * Math.min(1, d.intro * 1.4)
          m.renderOrder = hover === d.i ? 5 : Math.round(m.position.z * 10)
        })
        renderer.render(scene, camera); raf = requestAnimationFrame(frame)
      }
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }); io.observe(el)
      raf = requestAnimationFrame(frame)
      stop = () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); el.removeEventListener('pointerdown', onDown); el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerup', onUp); el.removeEventListener('pointerleave', onLeave); meshes.forEach((m) => { gsap.killTweensOf(m.userData); m.material.dispose() }); textures.forEach((t) => t.dispose()); geo.dispose(); guide.geometry.dispose(); guide.material.dispose(); renderer.dispose(); renderer.forceContextLoss?.(); renderer.domElement.remove(); window.dispatchEvent(new CustomEvent('gl:hover', { detail: null })) }
    }
    start()
    return () => { dead = true; stop() }
  }, [mode])

  if (mode === 'static') return (
    <div className="scar-static"><Marquee speed={50}>{partners.map((p) => <span key={p.slug} className="orbit-chip"><LogoTile partner={p} cat={bySlug(p.category)} size="md" /></span>)}</Marquee></div>
  )
  return (
    <div className="scar-wrap">
      <div ref={host} className={`scar-gl ${live ? 'is-live' : ''}`} role="img" aria-label="Partner logos flowing along an S-shaped path. Drag to scroll, click a logo to open its offers." />
      <p className={`scar-caption ${hot ? 'on' : ''}`} aria-live="polite">{hot && <><b>{hot.name}</b><span>{bySlug(hot.category).name} · {hot.teaser}</span></>}</p>
    </div>
  )
}
