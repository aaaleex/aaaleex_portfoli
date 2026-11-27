import { about, languages } from '../../data/profile'
import { SectionLabel } from './ui'

export default function About() {
  return (
    <section id="sobre-mi">
      <SectionLabel index="01">Sobre mí</SectionLabel>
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

      <div className="mt-10" data-reveal>
        <p className="mb-3 text-sm font-semibold text-text">Idiomas</p>
        <div className="grid grid-cols-3 gap-3">
          {languages.map((l) => (
            <div key={l.name} className="rounded-xl border border-line bg-white p-4">
              <p className="text-sm font-semibold text-text">{l.name}</p>
              <p className="font-mono text-xs text-muted">{l.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
