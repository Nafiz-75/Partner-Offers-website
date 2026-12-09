const SKIP = /^(the|and|of|co|centre|center)$/i
export const initials = (name) =>
  name.replace(/[–&.-]/g, ' ').split(/\s+/).filter((w) => w && !SKIP.test(w)).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

// Real partner logo when we have one; otherwise a drawn monogram badge.
export default function LogoTile({ partner, cat, size = 'md', className = '' }) {
  const src = partner.logo ? `${import.meta.env.BASE_URL}${partner.logo}` : null
  return (
    <div className={`logo-tile ${size} ${partner.logoArt ? 'is-art' : partner.logoBg === 'dark' ? 'is-dark' : ''} ${src ? '' : 'is-mono'} ${className}`} style={partner.logoFill ? { background: partner.logoFill } : undefined}>
      {src
        ? <img src={src} alt={`${partner.name} logo`} decoding="async" draggable="false" />
        : (
          <span className="mono" role="img" aria-label={`${partner.name} monogram`}>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="46" fill="none" stroke="#f4b400" strokeWidth="1" strokeDasharray="1 5" strokeLinecap="round" className="mono-ring" />
              <circle cx="50" cy="50" r="38" fill="none" stroke="#f4b400" strokeOpacity=".4" strokeWidth=".8" />
            </svg>
            <i>{initials(partner.name)}</i>
          </span>
        )}
    </div>
  )
}
