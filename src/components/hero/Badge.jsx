import { useEffect, useRef } from 'react'
import { useLang } from '../../i18n/LangContext'
import photo from '../../assets/badge-photo.webp'
import qr from '../../assets/qr-github.svg'

const DEG = Math.PI / 180

/**
 * Acreditación colgada de una cinta.
 * - Péndulo con física real (muelle + amortiguación), integrado a paso fijo para que se
 *   comporte igual a 30, 60 o 144 fps. Se puede agarrar, lanzar y soltar.
 * - El balanceo en reposo depende solo del reloj y se apaga suavemente cuando `active=false`:
 *   así la versión del monitor 3D y la 2D terminan en la misma pose y el fundido no se nota.
 * - Cambiar `active` NO reinicia la física (va por ref), por eso ya no da saltos.
 */
export default function Badge({ interactive = true, active = true }) {
  const stage = useRef()
  const swing = useRef()
  const card = useRef()
  const activeRef = useRef(active)
  const wake = useRef(() => {})

  useEffect(() => {
    activeRef.current = active
    wake.current()
  }, [active])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const STEP = 1 / 240
    const K = 34 // rigidez del muelle (más alto = vuelve antes)
    const C = 2.6 // amortiguación (más bajo = oscila más)
    const s = { off: 0, vel: 0, amp: activeRef.current && !reduce ? 1 : 0, dragging: false, target: 0, acc: 0 }
    let visible = true
    let running = false
    let last = 0
    let alive = true

    const idle = (t) => 2.4 * Math.sin(t * 1.05) + 0.7 * Math.sin(t * 2.3 + 1)

    const render = (t) => {
      const base = idle(t) * s.amp
      const angle = base + s.off
      const flutter = 10 * Math.sin(t * 0.7) * s.amp + Math.max(-22, Math.min(22, -s.vel * 0.1))
      swing.current.style.transform = `translate3d(-50%,0,0) rotate(${angle.toFixed(3)}deg)`
      card.current.style.transform = `rotateY(${flutter.toFixed(2)}deg) rotateX(${(-angle * 0.35).toFixed(2)}deg)`
      return base
    }

    const tick = () => {
      if (!alive || !swing.current) return
      const now = performance.now()
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      const t = now / 1000
      const wantAmp = activeRef.current && !reduce ? 1 : 0
      s.amp += (wantAmp - s.amp) * Math.min(1, dt * 2.5)

      // física a paso fijo
      s.acc += dt
      const base = idle(t) * s.amp
      while (s.acc >= STEP) {
        if (s.dragging) {
          // sigue al cursor con un muelle muy rígido y críticamente amortiguado
          const goal = s.target - base
          s.vel += (420 * (goal - s.off) - 41 * s.vel) * STEP
        } else {
          s.vel += (-K * s.off - C * s.vel) * STEP
        }
        s.off += s.vel * STEP
        s.acc -= STEP
      }
      render(t)

      const settled = !s.dragging && Math.abs(s.off) < 0.01 && Math.abs(s.vel) < 0.01 && s.amp < 0.002
      if (settled) {
        s.amp = 0
        render(t)
      }
      if (visible && (!settled || wantAmp > 0)) requestAnimationFrame(tick)
      else running = false
    }

    const start = () => {
      if (running || !alive || !visible) return
      running = true
      last = performance.now()
      requestAnimationFrame(tick)
    }
    wake.current = start

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
    })
    io.observe(stage.current)
    render(performance.now() / 1000)
    start()

    // Arrastre: el pivote sale del escenario (no de la tarjeta girada) → sin realimentación ni temblores
    const el = card.current
    const angleTo = (e) => {
      const st = stage.current.getBoundingClientRect()
      const px = st.left + st.width / 2
      const py = st.top - st.height * 0.04
      const a = Math.atan2(-(e.clientX - px), Math.max(20, e.clientY - py)) / DEG
      return Math.max(-55, Math.min(55, a))
    }
    const move = (e) => {
      if (s.dragging) s.target = angleTo(e)
    }
    const up = () => {
      if (!s.dragging) return
      s.dragging = false
      el.style.cursor = ''
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
    const down = (e) => {
      if (!interactive) return
      e.preventDefault()
      s.dragging = true
      s.target = angleTo(e)
      el.style.cursor = 'grabbing'
      window.addEventListener('pointermove', move, { passive: true })
      window.addEventListener('pointerup', up)
      window.addEventListener('pointercancel', up)
      start()
    }
    el.addEventListener('pointerdown', down)

    return () => {
      alive = false
      io.disconnect()
      el.removeEventListener('pointerdown', down)
      up()
    }
  }, [interactive])

  const { profile, projects, codeLanguages, t } = useLang()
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
            {/* metal cilíndrico: oscuro en los bordes, brillo estrecho cerca del centro */}
            <linearGradient id="metal" x1="0" x2="1">
              <stop offset="0" stopColor="#5b6068" />
              <stop offset="0.3" stopColor="#c9ced5" />
              <stop offset="0.42" stopColor="#ffffff" />
              <stop offset="0.6" stopColor="#9aa0a8" />
              <stop offset="1" stopColor="#474b52" />
            </linearGradient>
            <linearGradient id="metalV" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e5e8ec" />
              <stop offset="0.5" stopColor="#8d939b" />
              <stop offset="1" stopColor="#5b6068" />
            </linearGradient>
          </defs>
          {/* pieza que sujeta la cinta */}
          <rect x="9" y="0" width="22" height="9" rx="2.5" fill="url(#metalV)" />
          <rect x="9" y="7.5" width="22" height="1.2" fill="#3f434a" opacity="0.5" />
          {/* giratorio */}
          <rect x="17" y="9" width="6" height="5" rx="1" fill="url(#metal)" />
          <circle cx="20" cy="16" r="3" fill="url(#metal)" />
          {/* cuerpo del mosquetón con el gatillo */}
          <path d="M20 19 C 11 20 10 30 11 40 C 12 50 15 55 20 55 C 25 55 28 50 29 40 C 30 30 29 20 20 19 Z" fill="none" stroke="url(#metal)" strokeWidth="3.6" />
          <path d="M26.5 24 L 26.5 36" stroke="#4b5057" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="24.6" y="30" width="3.6" height="4" rx="1" fill="url(#metalV)" />
          {/* argolla que pasa por la ranura de la funda */}
          <ellipse cx="20" cy="61" rx="6.5" ry="5" fill="none" stroke="url(#metal)" strokeWidth="2.6" />
        </svg>

        <div ref={card} className={`badge-card ${interactive ? 'is-interactive' : ''}`}>
          {/* Funda de plástico */}
          <div className="badge-holder">
            <span className="badge-slot" />
            <span className="badge-hole badge-hole--l" />
            <span className="badge-hole badge-hole--r" />

            <div className="badge-inner">
              {/* Cabecera: marca + rol */}
              <div className="badge-head">
                <span className="badge-logo">
                  ÀA<b>.</b>DEV
                </span>
                <span className="badge-role">BUILDER</span>
              </div>

              {/* Identidad: foto pequeña + nombre */}
              <div className="badge-id">
                <div className="badge-photo">
                  <img src={photo} alt={`${t('badge.photo')} ${profile.name}`} draggable="false" />
                </div>
                <div className="min-w-0">
                  <p className="badge-name">
                    {first}
                    <br />
                    {rest.join(' ')}
                  </p>
                  <p className="badge-title">DEVELOPER · DAM</p>
                </div>
              </div>

              {/* Datos rápidos */}
              <div className="badge-stats">
                <span className="badge-stat">
                  <b>{String(projects.length).padStart(2, '0')}</b>
                  <span>{t('badge.projects')}</span>
                </span>
                <span className="badge-stat">
                  <b>{String(codeLanguages.length).padStart(2, '0')}</b>
                  <span>{t('badge.languages')}</span>
                </span>
              </div>

              {/* Pie: QR real a GitHub + chip */}
              <div className="badge-bottom">
                <img className="badge-qr" src={qr} alt={t('badge.qr')} draggable="false" />
                <span className="badge-link">
                  <b>@{profile.githubUser}</b>
                  <span>{t('badge.scan')}</span>
                </span>
                <span className="badge-chip" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <span className="badge-holo" aria-hidden="true" />
            </div>
            <span className="badge-glare" />
          </div>
        </div>
      </div>
    </div>
  )
}
