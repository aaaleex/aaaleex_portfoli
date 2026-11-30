import { projects } from '../../data/profile'
import TiltCard from './TiltCard'
import { Icon, SectionLabel } from './ui'

function LinkButton({ href, children, primary }) {
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
        primary ? 'bg-text text-night hover:bg-accent' : 'border border-line bg-card text-text hover:border-white/30'
      }`}
    >
      {children}
    </a>
  )
}

/** Un proyecto a lo grande: imagen a un lado, qué es y qué hice al otro (alternando lados). */
function FeaturedProject({ project, index }) {
  const flip = index % 2 === 1
  const number = String(index + 1).padStart(2, '0')
  const total = String(projects.length).padStart(2, '0')

  return (
    <article className="project grid items-center gap-8 lg:grid-cols-12 lg:gap-14" data-reveal>
      {/* Imagen */}
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <TiltCard max={4} className="group rounded-[22px] border border-line bg-card p-2 transition-colors duration-300 hover:border-white/15">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
            <img
              src={project.image}
              alt={`Vista de ${project.title}`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
          </div>
        </TiltCard>
      </div>

      {/* Texto */}
      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-muted">
            <span className="text-accent">{number}</span> / {total}
          </span>
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">{project.type}</span>
        </div>
        <h3 className="mt-5 text-3xl font-semibold tracking-tight text-text md:text-4xl">{project.title}</h3>
        <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-accent">{project.tagline}</p>
        <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted">{project.text}</p>

        {project.highlights?.length > 0 && (
          <ul className="mt-6 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-[0.95rem] leading-relaxed text-text/90">
                <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 flex-none text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m3 8.5 3 3 7-7" />
                </svg>
                {h}
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-muted">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <LinkButton href={project.demo} primary>
            Ver demo <Icon.arrow className="h-3.5 w-3.5" />
          </LinkButton>
          <LinkButton href={project.github} primary={!project.demo}>
            <Icon.github className="h-4 w-4" /> Código en GitHub
          </LinkButton>
          {!project.github && <span className="font-mono text-xs text-muted">Código privado</span>}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="proyectos">
      <SectionLabel index="01">Proyectos</SectionLabel>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-tight text-text md:text-5xl" data-reveal>
          Lo que he construido.
        </h2>
        <p className="max-w-sm text-[0.95rem] leading-relaxed text-muted" data-reveal>
          Proyectos personales y de clase: de una PWA para organizar el día a un shooter 3D en el navegador.
        </p>
      </div>

      <div className="mt-16 space-y-24 md:mt-20 md:space-y-32">
        {projects.map((p, i) => (
          <FeaturedProject key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}
