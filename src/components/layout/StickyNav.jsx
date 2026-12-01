import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { nav, profile } from '../../data/profile'
import { useLang } from '../../i18n/LangContext'
import LangSwitcher from './LangSwitcher'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Barra oscura fija que aparece en cuanto empieza el cuerpo del CV. */
export default function StickyNav({ triggerId = 'cv' }) {
  const bar = useRef()
  const { t } = useLang()

  useGSAP(() => {
    gsap.set(bar.current, { yPercent: -110 })
    ScrollTrigger.create({
      trigger: `#${triggerId}`,
      start: 'top 80px',
      end: 'max',
      // onToggle se re-evalúa en cada refresh (p. ej. cuando el tramo 3D añade su altura)
      onToggle: (self) =>
        gsap.to(bar.current, {
          yPercent: self.isActive ? 0 : -110,
          duration: self.isActive ? 0.45 : 0.3,
          ease: self.isActive ? 'power3.out' : 'power2.in',
          overwrite: true,
        }),
    })
  })

  return (
    <header ref={bar} className="fixed inset-x-0 top-0 z-50 border-b border-line bg-night/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <a href="#top" className="font-display text-lg font-bold tracking-tight text-text">
          {profile.initials}
          <span className="text-accent">.</span>
        </a>
        <nav className="hidden gap-8 font-mono text-[13px] text-muted md:flex">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="transition-colors hover:text-text">
              {t(`nav.${n.id}`)}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <LangSwitcher />
          <a
          href={profile.cvPdf}
          download
          className="rounded-full border border-accent/40 px-4 py-1.5 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-ink"
        >
          CV.pdf
          </a>
        </div>
      </div>
    </header>
  )
}
