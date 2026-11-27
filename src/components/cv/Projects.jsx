import { projects } from '../../data/profile'
import TiltCard from './TiltCard'
import { Icon, SectionLabel } from './ui'

function Preview({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`Captura de ${project.title}`}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
      />
    )
  }
  return (
    <div className="flex h-full w-full items-center overflow-hidden bg-ink p-5">
      <pre className="font-mono text-[11px] leading-relaxed text-slate-300">
        {project.code.split('\n').map((line, i) => (
          <div key={i}>
            <span className="mr-4 select-none text-slate-600">{String(i + 1).padStart(2, '0')}</span>
            <span dangerouslySetInnerHTML={{ __html: highlight(line) }} />
          </div>
        ))}
      </pre>
    </div>
  )
}

// Resaltado mínimo para el snippet de Java
function highlight(line) {
  return line
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\b(public|private|class|extends|void|int|if|return|while|for|in|False|True)\b/g, '<span style="color:#67e8f9">$1</span>')
    .replace(/(@\w+)/g, '<span style="color:#f59e0b">$1</span>')
}

function LinkButton({ href, children, primary }) {
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
        primary ? 'bg-text text-white hover:bg-cyan-deep' : 'border border-line bg-white text-text hover:border-text'
      }`}
    >
      {children}
    </a>
  )
}

export default function Projects() {
  return (
    <section id="proyectos">
      <SectionLabel index="04">Proyectos destacados</SectionLabel>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="max-w-xl font-display text-3xl font-semibold tracking-tight text-text md:text-4xl" data-reveal>
          Cosas que he construido por curiosidad y para usarlas.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <div key={p.title} className="h-full" data-reveal>
            <TiltCard className="group h-full rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(17,24,39,0.04),0_12px_40px_-16px_rgba(17,24,39,0.18)]">
              <div className="flex h-full flex-col">
                <div className="aspect-[16/10] overflow-hidden rounded-t-2xl border-b border-line">
                  <Preview project={p} />
                </div>
                <div className="flex flex-1 flex-col p-6 [transform:translateZ(30px)]">
                  <p className="font-mono text-xs uppercase tracking-wider text-cyan-deep">{p.tagline}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-text">{p.title}</h3>
                  <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{p.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-md bg-paper px-2 py-1 font-mono text-[11px] text-muted">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <LinkButton href={p.demo} primary>
                      Demo <Icon.arrow className="h-3.5 w-3.5" />
                    </LinkButton>
                    <LinkButton href={p.github} primary={!p.demo}>
                      <Icon.github className="h-4 w-4" /> GitHub
                    </LinkButton>
                    {!p.github && <span className="font-mono text-xs text-muted">Código privado</span>}
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        ))}
      </div>
    </section>
  )
}
