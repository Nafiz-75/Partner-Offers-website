import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap } from '../lib/scroll'
import { transitionTo } from '../lib/curtain'
import { categories } from '../data/partners'
import { photoFor, photoMeta } from '../data/photos'

// A real 3D field of photographs: curved planes floating at different depths,
// drifting, reacting to the pointer, and flying past the camera as you scroll.
// [x, y, z, rotationY, width]
const SPOTS = [
  [-5.7, 1.9, -1.0, 0.30, 3.0], [5.6, 2.3, -2.4, -0.32, 2.8], [-6.9, -1.9, -3.4, 0.38, 2.6],
  [6.3, -1.7, -0.6, -0.26, 3.1], [-2.9, -3.4, -5.4, 0.12, 2.4], [3.3, -3.2, -4.4, -0.16, 2.5],
  [-4.7, 3.7, -6.6, 0.16, 2.2], [4.5, 3.9, -7.6, -0.12, 2.3], [-9.2, 0.2, -6.2, 0.5, 2.6],
  [9.4, 0.5, -6.8, -0.5, 2.7], [0.1, -4.5, -9.6, 0, 2.6], [-1.6, 5.4, -10.6, 0, 2.8],
]

const VERT = /* glsl */`
uniform float uTime; uniform float uBend; uniform float uHover;
varying vec2 vUv; varying float vDepth;
void main(){
  vUv = uv; vec3 p = position;
  float c = uv.x - .5;
  p.z -= c * c * uBend * 1.6;
  p.z += sin(uv.y * 6.2832 + uTime * .7 + uv.x * 2.0) * .03;
  p.z += uHover * .2 * (1.0 - smoothstep(0., .75, length(uv - .5)));
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  vDepth = -mv.z; gl_Position = projectionMatrix * mv;
}`
const FRAG = /* glsl */`
uniform sampler2D uTex; uniform float uHover; uniform float uReveal; uniform float uAspect; uniform vec3 uBg;
varying vec2 vUv; varying float vDepth;
void main(){
  vec2 uv = (vUv - .5) / (1. + uHover * .035) + .5;
  float sh = uHover * .0016;
  vec3 col = vec3(texture2D(uTex, uv + vec2(sh, 0.)).r, texture2D(uTex, uv).g, texture2D(uTex, uv - vec2(sh, 0.)).b);
  col *= 1. + uHover * .06;
  col = mix(col, uBg, smoothstep(22., 34., vDepth) * .35);
  vec2 p = (vUv - .5) * vec2(uAspect, 1.); vec2 b = vec2(uAspect, 1.) * .5 - .03;
  float d = length(max(abs(p) - b, 0.)) - .03;
  float a = (1. - smoothstep(-.002, .004, d)) * uReveal;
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
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setClearColor(0x000000, 0)
      el.appendChild(renderer.domElement)

      const scene = new THREE.Scene(), group = new THREE.Group(); scene.add(group)
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60)
      const geo = new THREE.PlaneGeometry(1, 1, 28, 28)
      const bg = new THREE.Color('#0a1a17')
      const loader = new THREE.TextureLoader()
      const base = import.meta.env.BASE_URL
      const meshes = [], textures = []
      let narrow = false, liveSent = false

      SPOTS.forEach((s, i) => {
        const cat = categories[i % 6], id = photoFor(cat.slug, i < 6 ? 0 : 1), ratio = photoMeta(id)?.ratio || 0.67
        const h = Math.min(s[4] * ratio, 4.2), w = h / ratio
        const mat = new THREE.ShaderMaterial({
          vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
          uniforms: { uTex: { value: null }, uTime: { value: 0 }, uHover: { value: 0 }, uReveal: { value: 0 }, uBend: { value: 0.5 + (i % 3) * 0.25 }, uAspect: { value: w / h }, uBg: { value: bg } },
        })
        const mesh = new THREE.Mesh(geo, mat)
        mesh.scale.set(w, h, 1); mesh.rotation.y = s[3]
        mesh.userData = { i, slug: cat.slug, name: cat.name, spot: s, w, h, phase: i * 1.7, baseX: s[0], baseY: s[1] }
        group.add(mesh); meshes.push(mesh)
        loader.load(`${base}img/${id}-1600.webp`, (tex) => {
          if (dead) { tex.dispose(); return }
          tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy(); tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; textures.push(tex)
          mat.uniforms.uTex.value = tex
          gsap.to(mat.uniforms.uReveal, { value: 1, duration: 1.8, ease: 'power2.out', delay: i * 0.12 })
          if (!liveSent) { liveSent = true; setLive(true) }
        })
      })

      const layout = () => {
        const w = el.clientWidth, h = el.clientHeight
        renderer.setSize(w, h); camera.aspect = w / h; narrow = w / h < 0.95
        camera.position.z = narrow ? 15 : 11; camera.updateProjectionMatrix()
        const sx = narrow ? 0.5 : 1, sy = narrow ? 1.12 : 1
        meshes.forEach((m) => { m.userData.baseX = m.userData.spot[0] * sx; m.userData.baseY = m.userData.spot[1] * sy; m.scale.set(m.userData.w * (narrow ? 0.6 : 1), m.userData.h * (narrow ? 0.6 : 1), 1) })
      }
      layout()
      const ro = new ResizeObserver(layout); ro.observe(el)

      const ray = new THREE.Raycaster(), ndc = new THREE.Vector2()
      let mx = 0, my = 0, tx = 0, ty = 0, hover = -1, focus = null, visible = true, raf = 0, downX = 0, downY = 0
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
        const hit = ray.intersectObjects(meshes).find((h) => h.object.material.uniforms.uReveal.value > 0.5)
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
      const frame = () => {
        raf = 0
        if (!visible || document.hidden) return
        const t = clock.getElapsedTime()
        tx += (mx - tx) * 0.045; ty += (my - ty) * 0.045
        const p = Math.min(Math.max(window.scrollY / el.clientHeight, 0), 1)
        group.rotation.y = tx * 0.12; group.rotation.x = -ty * 0.06
        camera.position.x = tx * 0.45; camera.position.y = -ty * 0.28
        camera.position.z = (narrow ? 15 : 11) - p * 6.5
        camera.lookAt(0, 0, 0)
        meshes.forEach((m, i) => {
          const u = m.material.uniforms, d = m.userData
          const target = hover === i || (focus && focus === d.slug) ? 1 : 0
          u.uHover.value += (target - u.uHover.value) * 0.08
          u.uTime.value = t
          m.position.set(d.baseX, d.baseY + Math.sin(t * 0.5 + d.phase) * 0.14, d.spot[2])
          m.rotation.z = Math.sin(t * 0.33 + d.phase) * 0.014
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
    const t = setTimeout(start, 450) // let the headline paint first
    return () => { dead = true; clearTimeout(t); stop() }
  }, [])

  return <div ref={host} className={`hero-gl ${live ? 'is-live' : ''}`} aria-hidden="true" />
}
