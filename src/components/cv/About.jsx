import { about } from '../../data/profile'
import { SectionLabel } from './ui'

export default function About() {
  return (
    <section id="sobre-mi">
      <SectionLabel index="02">Sobre mí</SectionLabel>
      <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-text md:text-4xl" data-reveal>
        Aprendo construyendo: del backend a interfaces que se sienten vivas.
      </h2>
      <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-muted">
        {about.map((p) => (
          <p key={p.slice(0, 20)} data-reveal>
            {p}
          </p>
        ))}
      </div>

    </section>
  )
}
