export default function Marquee({ children, speed = 38, reverse = false, className = '' }) {
  return (
    <div className={`marquee ${className}`} style={{ '--speed': `${speed}s`, '--dir': reverse ? 'reverse' : 'normal' }}>
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true" inert="">{children}</div>
      </div>
    </div>
  )
}
