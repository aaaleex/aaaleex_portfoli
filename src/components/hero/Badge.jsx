import { useEffect, useRef } from 'react'
import { profile } from '../../data/profile'
import photo from '../../assets/badge-photo.webp'
import qr from '../../assets/qr-github.svg'

const DEG = Math.PI / 180

// Líneas onduladas de la cabecera de la acreditación
const WAVES = Array.from({ length: 14 }, (_, i) => {
  let d = ''
  for (let x = 0; x <= 200; x += 5) {
    const y = 40 + i * 2.2 + Math.sin(x * 0.045 + i * 0.35) * (10 + i * 0.6) + Math.sin(x * 0.11 + i) * 3
    d += `${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)} `
  }
  return d
})

/**
 * Acreditación colgada de una cinta.
 * - El balanceo en reposo depende solo del reloj, así la versión del monitor 3D y la
 *   versión 2D se mueven igual y el fundido entre ambas no se nota.
 * - Si `interactive`, se puede agarrar y soltar: vuelve a su sitio con un muelle amortiguado.
 * - `active=false` la deja quieta (p. ej. dentro del monitor mientras la cámara hace zoom:
 *   repintar ese HTML en 3D en cada fotograma es lo que más frena el scroll).
 */
export default function Badge({ interactive = true, active = true }) {
  const stage = useRef()
  const swing = useRef()
  const card = useRef()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let visible = active
    let last = performance.now()
    const s = { off: 0, vel: 0, dragging: false, target: 0 }

    const idle = (t) => (reduce ? 0 : 2.4 * Math.sin(t * 1.05) + 0.7 * Math.sin(t * 2.3 + 1))

    let alive = true
    const tick = (now) => {
      if (!alive || !swing.current || !card.current) return
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const t = now / 1000
      const base = idle(t)
      if (s.dragging) {
        const prev = s.off
        s.off += (s.target - base - s.off) * Math.min(1, dt * 18)
        s.vel = (s.off - prev) / Math.max(dt, 0.001)
      } else {
        // muelle amortiguado hacia el reposo
        s.vel += (-38 * s.off - 3.2 * s.vel) * dt
        s.off += s.vel * dt
      }
      const angle = base + s.off
      const flutter = reduce ? 0 : 10 * Math.sin(t * 0.7) + Math.max(-25, Math.min(25, -s.vel * 0.12))
      swing.current.style.transform = `translateX(-50%) rotate(${angle.toFixed(3)}deg)`
      card.current.style.transform = `rotateY(${flutter.toFixed(2)}deg) rotateX(${(-angle * 0.4).toFixed(2)}deg)`
      if (visible) raf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(([e]) => {
      if (!alive) return
      visible = e.isIntersecting && active
      cancelAnimationFrame(raf)
      if (visible) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(stage.current)
    // un fotograma siempre (pose inicial); el bucle continúo solo si está activa
    raf = requestAnimationFrame(tick)

    // Arrastrar la acreditación
    const el = card.current
    const pivot = () => {
      const r = swing.current.getBoundingClientRect()
      const st = stage.current.getBoundingClientRect()
      return { x: st.left + st.width / 2, y: Math.min(r.top, st.top) }
    }
    const angleTo = (e) => {
      const p = pivot()
      const a = Math.atan2(-(e.clientX - p.x), e.clientY - p.y) / DEG
      return Math.max(-50, Math.min(50, a))
    }
    const down = (e) => {
      if (!interactive) return
      s.dragging = true
      s.target = angleTo(e)
      el.setPointerCapture(e.pointerId)
      el.style.cursor = 'grabbing'
    }
    const move = (e) => {
      if (s.dragging) s.target = angleTo(e)
    }
    const up = () => {
      s.dragging = false
      el.style.cursor = ''
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      io.disconnect()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [interactive, active])

  const [first, ...rest] = profile.shortName.toUpperCase().split(' ')

  return (
    <div ref={stage} className="badge-stage" aria-label={`Acreditación de ${profile.name}`}>
      <div ref={swing} className="badge-swing">
        {/* Cinta: dos tiras que convergen en el mosquetón */}
        <div className="badge-strap badge-strap--back">
          <span>ÀA.DEV · BUILDER · ÀA.DEV · BUILDER</span>
        </div>
        <div className="badge-strap badge-strap--front">
          <span>BUILDER · ÀA.DEV · BUILDER · ÀA.DEV</span>
        </div>

        {/* Mosquetón metálico */}
        <svg className="badge-clip" viewBox="0 0 40 70" aria-hidden="true">
          <defs>
            <linearGradient id="metal" x1="0" x2="1">
              <stop offset="0" stopColor="#6b7280" />
              <stop offset="0.45" stopColor="#f1f5f9" />
              <stop offset="1" stopColor="#4b5563" />
            </linearGradient>
          </defs>
          <rect x="11" y="0" width="18" height="10" rx="2" fill="url(#metal)" />
          <circle cx="20" cy="22" r="9" fill="none" stroke="url(#metal)" strokeWidth="4" />
          <path d="M14 30 L14 54 Q14 62 20 62 Q26 62 26 54 L26 38" fill="none" stroke="url(#metal)" strokeWidth="4" strokeLinecap="round" />
          <rect x="16" y="62" width="8" height="8" rx="1.5" fill="url(#metal)" />
        </svg>

        <div ref={card} className={`badge-card ${interactive ? 'is-interactive' : ''}`}>
          {/* Funda de plástico */}
          <div className="badge-holder">
            <span className="badge-slot" />
            <span className="badge-hole badge-hole--l" />
            <span className="badge-hole badge-hole--r" />

            <div className="badge-inner">
              <div className="badge-top">
                <svg className="badge-waves" viewBox="0 0 200 90" preserveAspectRatio="none" aria-hidden="true">
                  {WAVES.map((d, i) => (
                    <path key={i} d={d} fill="none" stroke={i % 4 === 0 ? '#22d3ee' : '#94a3b8'} strokeOpacity={0.18 + (i % 4) * 0.06} strokeWidth="0.5" />
                  ))}
                </svg>
                <div className="badge-row">
                  <span className="badge-logo">
                    ÀA<b>.</b>DEV
                  </span>
                  <span className="badge-role">BUILDER</span>
                </div>
                <p className="badge-name">
                  {first} {rest.join(' ')}
                </p>
                <p className="badge-title">DEVELOPER</p>
              </div>

              <div className="badge-photo">
                <img src={photo} alt={`Foto de ${profile.name}`} draggable="false" />
              </div>

              <div className="badge-bottom">
                <img className="badge-qr" src={qr} alt="QR a mi GitHub" draggable="false" />
                <span className="badge-chip" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="badge-tech">
                  <em>Java</em>
                  <em>Py</em>
                  <em>SQL</em>
                </span>
              </div>
            </div>
            <span className="badge-glare" />
          </div>
        </div>
      </div>
    </div>
  )
}
