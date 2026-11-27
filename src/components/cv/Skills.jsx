import { coreSkills, learningSkills, tools } from '../../data/profile'

// Foco de luz que sigue al cursor dentro de cada tarjeta (variables CSS --x / --y)
const spotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
}

function CoreCard({ skill }) {
  return (
    <article className="skill-card group" style={{ '--c': skill.color }} onPointerMove={spotlight} data-reveal>
      <div className="skill-card__glow" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between">
          <span className="skill-chip">
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="m3 8.5 3 3 7-7" />
            </svg>
            Lo uso
          </span>
          <span className="font-mono text-[11px] text-slate-500">{skill.tag}</span>
        </div>
        <h3 className="skill-card__name">{skill.name}</h3>
        <p className="mt-auto max-w-sm text-[0.95rem] leading-relaxed text-slate-400">{skill.text}</p>
      </div>
    </article>
  )
}

function LearningCard({ skill }) {
  return (
    <article className="learn-card" style={{ '--c': skill.color }} onPointerMove={spotlight} data-reveal>
      <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
        <span className="learn-dot" />
        Aprendiendo
      </div>
      <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white">{skill.name}</h3>
      <p className="mt-1 text-sm text-slate-400">{skill.text}</p>
      <div className="learn-bar" aria-hidden="true">
        <span />
      </div>
    </article>
  )
}

function Marquee({ items, reverse }) {
  const row = [...items, ...items]
  return (
    <div className="marquee">
      <div className={`marquee__track ${reverse ? 'marquee__track--reverse' : ''}`}>
        {row.map((t, i) => (
          <span key={`${t}-${i}`} className="marquee__item" aria-hidden={i >= items.length}>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const half = Math.ceil(tools.length / 2)
  return (
    <section id="habilidades" className="skills-panel">
      <div className="skills-panel__grid" aria-hidden="true" />
      <div className="relative">
        <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-cyan" data-reveal>
          <span>03</span>
          <span className="h-px w-8 bg-cyan/40" />
          <span>Habilidades</span>
        </div>
        <h2
          className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl"
          data-reveal
        >
          Lo que ya uso a diario y lo que estoy aprendiendo este curso.
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {coreSkills.map((s) => (
            <CoreCard key={s.name} skill={s} />
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {learningSkills.map((s) => (
            <LearningCard key={s.name} skill={s} />
          ))}
        </div>

        <div className="mt-10 space-y-3" data-reveal>
          <p className="font-mono text-xs text-slate-500">Herramientas y tecnologías con las que he trabajado</p>
          <Marquee items={tools.slice(0, half)} />
          <Marquee items={tools.slice(half)} reverse />
        </div>
      </div>
    </section>
  )
}
