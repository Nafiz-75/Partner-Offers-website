import { useEffect, useRef, useState } from 'react'
import photos from '../data/photos.json'

// Responsive AVIF → WebP, blur-up placeholder, reserved aspect ratio (no layout shift).
export default function Photo({ slug, sizes = '100vw', eager = false, className = '', alt = '' }) {
  const p = photos[slug]
  const [ok, setOk] = useState(false)
  const img = useRef(null)
  const b = `${import.meta.env.BASE_URL}img/${slug}`
  useEffect(() => { if (img.current?.complete) setOk(true) }, [])
  return (
    <picture className={`photo ${ok ? 'is-in' : ''} ${className}`} style={{ backgroundImage: `url(${p.lqip})`, backgroundColor: p.avg }}>
      <source type="image/avif" srcSet={`${b}-800.avif 800w, ${b}-1600.avif 1600w`} sizes={sizes} />
      <img
        ref={img} src={`${b}-1600.webp`} srcSet={`${b}-800.webp 800w, ${b}-1600.webp 1600w`} sizes={sizes}
        width={1600} height={Math.round(1600 * p.ratio)} alt={alt}
        loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async"
        onLoad={() => setOk(true)} draggable="false"
      />
    </picture>
  )
}
