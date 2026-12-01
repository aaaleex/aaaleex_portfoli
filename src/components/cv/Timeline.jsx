import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useLang } from '../../i18n/LangContext'
import { SectionLabel } from './ui'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function Track({ id, index, label, items }) {
  const root = useRef()

  useGSAP(
    () => {
      // La línea se rellena con el scroll…
      gsap.fromTo(
        '.tl-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 60%', scrub: 0.6 },
        },
      )
      // …y cada nodo se ilumina al cruzar el 65 % de la pantalla
      gsap.utils.toArray('.tl-item').forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 65%', toggleClass: 'is-lit' })
      })
    },
    { scope: root },
  )

  return (
    <section id={id} ref={root}>
      <SectionLabel index={index}>{label}</SectionLabel>
      <ol className="relative ml-2">
        <span className="absolute left-0 top-2 bottom-2 w-px bg-line" aria-hidden="true" />
        <span className="tl-fill absolute left-0 top-2 bottom-2 w-px origin-top bg-accent" aria-hidden="true" />
        {items.map((item) => (
          <li key={item.title} className="tl-item relative pb-10 pl-9 last:pb-0">
            <span className="tl-node absolute -left-[7px] top-1.5 h-[15px] w-[15px] rounded-full border-2 border-line-strong bg-night" />
            <div className="tl-content">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">{item.period}</p>
              <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-text">{item.title}</h3>
              <p className="text-sm font-medium text-muted">{item.place}</p>
              <p className="mt-2 max-w-prose leading-relaxed text-muted">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function Timeline() {
  const { studies, t } = useLang()
  return <Track id="estudios" index="02" label={t('studies.label')} items={studies} />
}
