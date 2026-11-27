import { useRef } from 'react'
import gsap from 'gsap'

/** Inclinación 3D suave siguiendo el cursor (solo con ratón). */
export default function TiltCard({ children, className = '', max = 7 }) {
  const card = useRef()
  const glare = useRef()

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = card.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    gsap.to(card.current, { rotateY: px * max * 2, rotateX: -py * max * 2, duration: 0.5, ease: 'power3.out' })
    gsap.to(glare.current, {
      opacity: 1,
      background: `radial-gradient(400px circle at ${(px + 0.5) * 100}% ${(py + 0.5) * 100}%, rgba(255,255,255,0.35), transparent 45%)`,
      duration: 0.4,
    })
  }

  const onLeave = () => {
    gsap.to(card.current, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'elastic.out(1, 0.6)' })
    gsap.to(glare.current, { opacity: 0, duration: 0.4 })
  }

  return (
    <div className="h-full [perspective:1000px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div ref={card} className={`relative [transform-style:preserve-3d] will-change-transform ${className}`}>
        {children}
        <div ref={glare} className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light" />
      </div>
    </div>
  )
}
