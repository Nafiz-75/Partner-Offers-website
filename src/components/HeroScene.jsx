import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap } from '../lib/scroll'
import { transitionTo } from '../lib/curtain'
import { categories } from '../data/partners'
import { allPhotoIds, photoMeta } from '../data/photos'

// Four lanes of photographs drift past the headline, up on one side, down on
// the other, curved toward the centre. Hover slows a lane, click opens the world.
const LANES = [
  { x: -6.6, z: -2.6, dir: 1, speed: 0.34, rot: 0.42, w: 1.95 },
  { x: -3.9, z: -0.9, dir: -1, speed: 0.26, rot: 0.3, w: 1.8 },
  { x: 3.9, z: -0.9, dir: 1, speed: 0.28, rot: -0.3, w: 1.8 },
  { x: 6.6, z: -2.6, dir: -1, speed: 0.36, rot: -0.42, w: 1.95 },
]
const SLOT = 3.5

const VERT = /* glsl */`
uniform float uTime; uniform float uBend; uniform float uHover;
varying vec2 vUv;
void main(){
  vUv = uv; vec3 p = position;
  float c = uv.x - .5;
  p.z -= c * c * uBend * 1.4;
  p.z += sin(uv.y * 6.2832 + uTime * .8 + uv.x * 2.0) * .025;
  p.z += uHover * .22 * (1.0 - smoothstep(0., .75, length(uv - .5)));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
}`
const FRAG = /* glsl */`
uniform sampler2D uTex; uniform float uHover; uniform float uReveal; uniform float uFade; uniform float uAspect;
varying vec2 vUv;
void main(){
  vec2 uv = (vUv - .5) / (1. + uHover * .035) + .5;
  vec3 col = texture2D(uTex, uv).rgb;
  col *= 1. + uHover * .06;
  vec2 p = (vUv - .5) * vec2(uAspect, 1.); vec2 b = vec2(uAspect, 1.) * .5 - .04;
  float d = length(max(abs(p) - b, 0.)) - .04;
  float a = (1. - smoothstep(-.002, .004, d)) * uReveal * uFade;
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}`

export default function HeroScene({ onFail }) {
  const host = useRef(null)
  const [live, setLive] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    let dead = false, stop = () => {}
    const start = async () => {
      let THREE
      try { THREE = await import('three') } catch { onFail?.(); return }
      if (dead) return
      let renderer
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }) } catch { onFail?.(); return }
      const el = host.current
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setClearColor(0x000000, 0)
      el.appendChild(renderer.domElement)

      const scene = new THREE.Scene(), group = new THREE.Group(); scene.add(group)
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60)
      const geo = new THREE.PlaneGeometry(1, 1, 24, 24)
      const loader = new THREE.TextureLoader(), base = import.meta.env.BASE_URL
      const ids = allPhotoIds(), meshes = [], textures = [], lanes = LANES.map(() => [])
      let narrow = false, liveSent = false
      ids.forEach((id, idx) => lanes[idx % 4].push(id))

      lanes.forEach((list, li) => {
        const lane = LANES[li]
        list.forEach((id, k) => {
          const slug = id.replace(/-\d+$/, ''), cat = categories.find((c) => c.slug === slug)
          const ratio = photoMeta(id)?.ratio || 0.67, w = lane.w, h = Math.min(Math.max(w * ratio, w * 0.72), w * 1.28)
          const mat = new THREE.ShaderMaterial({
            vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
            uniforms: { uTex: { value: null }, uTime: { value: 0 }, uHover: { value: 0 }, uReveal: { value: 0 }, uFade: { value: 1 }, uBend: { value: 0.6 + (k % 3) * 0.2 }, uAspect: { value: w / h } },
          })
          const mesh = new THREE.Mesh(geo, mat)
          mesh.rotation.y = lane.rot
          mesh.userData = { lane: li, k, n: list.length, slug, name: cat?.name, w, h, phase: idx(id) * 1.3, i: meshes.length }
          group.add(mesh); meshes.push(mesh)
          loader.load(`${base}img/${id}-800.webp`, (tex) => {
            if (dead) { tex.dispose(); return }
            tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy(); textures.push(tex)
            mat.uniforms.uTex.value = tex
            gsap.to(mat.uniforms.uReveal, { value: 1, duration: 1.6, ease: 'power2.out', delay: li * 0.14 + k * 0.1 })
            if (!liveSent) { liveSent = true; setLive(true) }
          })
        })
      })
      function idx(id) { return ids.indexOf(id) }

      const layout = () => {
        const w = el.clientWidth, h = el.clientHeight
        renderer.setSize(w, h); camera.aspect = w / h; narrow = w / h < 0.95
        camera.position.z = narrow ? 15 : 11; camera.updateProjectionMatrix()
        meshes.forEach((m) => {
          const lane = LANES[m.userData.lane], inner = m.userData.lane === 1 || m.userData.lane === 2
          m.visible = !narrow || inner
          const sc = narrow ? 0.72 : 1
          m.scale.set(m.userData.w * sc, m.userData.h * sc, 1)
          m.userData.px = narrow ? Math.sign(lane.x) * 1.95 : lane.x
        })
      }
      layout()
      const ro = new ResizeObserver(layout); ro.observe(el)

      const ray = new THREE.Raycaster(), ndc = new THREE.Vector2()
      let mx = 0, my = 0, tx = 0, ty = 0, hover = -1, focus = null, visible = true, raf = 0, downX = 0, downY = 0
      let last = performance.now(), lastScroll = window.scrollY
      const laneOff = LANES.map(() => 0), laneSpd = LANES.map(() => 1)
      const setHover = (i) => {
        if (i === hover) return
        hover = i; el.style.cursor = i >= 0 ? 'pointer' : ''
        window.dispatchEvent(new CustomEvent('gl:hover', { detail: i >= 0 ? meshes[i].userData.name : null }))
      }
      const pick = (e) => {
        const r = el.getBoundingClientRect()
        if (e.clientY < r.top || e.clientY > r.bottom || window.scrollY > r.height * 0.7) return -1
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
        ray.setFromCamera(ndc, camera)
        const hit = ray.intersectObjects(meshes.filter((m) => m.visible)).find((h) => h.object.material.uniforms.uReveal.value > 0.5 && h.object.material.uniforms.uFade.value > 0.4)
        return hit ? hit.object.userData.i : -1
      }
      const onMove = (e) => {
        const r = el.getBoundingClientRect()
        mx = ((e.clientX - r.left) / r.width) * 2 - 1; my = ((e.clientY - r.top) / r.height) * 2 - 1
        if (e.pointerType !== 'touch') setHover(e.target.closest?.('a,button') ? -1 : pick(e))
      }
      const onDown = (e) => { downX = e.clientX; downY = e.clientY }
      const onUp = (e) => {
        if (e.target.closest?.('a,button') || Math.hypot(e.clientX - downX, e.clientY - downY) > 8) return
        const i = pick(e)
        if (i >= 0) transitionTo(navigate, `/c/${meshes[i].userData.slug}`, { label: meshes[i].userData.name })
      }
      const onFocus = (e) => { focus = e.detail }
      window.addEventListener('pointermove', onMove); window.addEventListener('pointerdown', onDown); window.addEventListener('pointerup', onUp)
      window.addEventListener('hero:focus', onFocus)

      const clock = new THREE.Clock()
      const HALF = 5.0
      const frame = () => {
        raf = 0
        if (!visible || document.hidden) { clock.getDelta(); return }
        const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime
        const sy = window.scrollY, sv = (sy - lastScroll) * 0.012; lastScroll = sy
        tx += (mx - tx) * 0.045; ty += (my - ty) * 0.045
        const p = Math.min(Math.max(sy / el.clientHeight, 0), 1)
        group.rotation.y = tx * 0.08; group.rotation.x = -ty * 0.04
        camera.position.x = tx * 0.4; camera.position.y = -ty * 0.25
        camera.position.z = (narrow ? 15 : 11) - p * 5.5
        camera.lookAt(0, 0, 0)
        const hoverLane = hover >= 0 ? meshes[hover].userData.lane : -1
        LANES.forEach((lane, li) => {
          laneSpd[li] += ((li === hoverLane ? 0.12 : 1) - laneSpd[li]) * Math.min(1, dt * 4)
          laneOff[li] += lane.dir * (lane.speed * laneSpd[li] * dt + sv * dt * 8 * 0)
          laneOff[li] += lane.dir * sv * 0.05
        })
        meshes.forEach((m) => {
          const u = m.material.uniforms, d = m.userData, lane = LANES[d.lane], L = d.n * SLOT
          const y = ((((d.k * SLOT + laneOff[d.lane]) % L) + L * 2) % L) - L / 2 + (L / 2 > HALF ? 0 : 0)
          const target = hover === d.i || (focus && focus === d.slug) ? 1 : 0
          u.uHover.value += (target - u.uHover.value) * 0.08
          u.uTime.value = t
          u.uFade.value = Math.max(0, Math.min(1, (HALF + 0.4 - Math.abs(y)) * 1.3))
          m.position.set(d.px + Math.sin(t * 0.4 + d.phase) * 0.06, y, lane.z)
          m.rotation.z = Math.sin(t * 0.3 + d.phase) * 0.012
        })
        renderer.render(scene, camera)
        raf = requestAnimationFrame(frame)
      }
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame) }, { threshold: 0 })
      io.observe(el)
      const onVis = () => { if (!document.hidden && visible && !raf) raf = requestAnimationFrame(frame) }
      document.addEventListener('visibilitychange', onVis)
      raf = requestAnimationFrame(frame)

      stop = () => {
        cancelAnimationFrame(raf); io.disconnect(); ro.disconnect()
        window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerdown', onDown); window.removeEventListener('pointerup', onUp)
        window.removeEventListener('hero:focus', onFocus); document.removeEventListener('visibilitychange', onVis)
        meshes.forEach((m) => { gsap.killTweensOf(m.material.uniforms.uReveal); m.material.dispose() })
        textures.forEach((t) => t.dispose()); geo.dispose(); renderer.dispose(); renderer.forceContextLoss?.()
        renderer.domElement.remove(); window.dispatchEvent(new CustomEvent('gl:hover', { detail: null }))
      }
    }
    const t = setTimeout(start, 450)
    return () => { dead = true; clearTimeout(t); stop() }
  }, [])

  return <div ref={host} className={`hero-gl ${live ? 'is-live' : ''}`} aria-hidden="true" />
}
