import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useLang } from '../../i18n/LangContext'
import TiltCard from './TiltCard'
import { Icon, SectionLabel } from './ui'

function LinkButton({ href, children, primary, small }) {
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-11 items-center gap-2 rounded-full ${small ? 'px-4 py-2' : 'px-5 py-2.5'} text-sm font-semibold transition-colors ${
        primary ? 'bg-text text-night hover:bg-accent' : 'border border-line bg-card text-text hover:border-text/40'
      }`}
    >
      {children}
    </a>
  )
}

function Stack({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li key={s} className="rounded-md border border-line bg-night px-2.5 py-1 font-mono text-[11px] text-muted">
          {s}
        </li>
      ))}
    </ul>
  )
}

function Links({ project, small }) {
  const { t } = useLang()
  return (
    <div className="flex flex-wrap items-center gap-3">
      <LinkButton href={project.demo} primary small={small}>
        {t('projects.demo')} <Icon.arrow className="h-3.5 w-3.5" />
      </LinkButton>
      <LinkButton href={project.github} primary={!project.demo} small={small}>
        <Icon.github className="h-4 w-4" /> {small ? 'GitHub' : t('projects.code')}
      </LinkButton>
      {!project.github && <span className="font-mono text-xs text-muted">{t('projects.private')}</span>}
    </div>
  )
}

/* ---------- Vista "Tarjetas": cuadrícula ---------- */
function ProjectCard({ project }) {
  return (
    <TiltCard className="group h-full rounded-2xl border border-line bg-card transition-[border-color,box-shadow] duration-300 hover:border-text/20 hover:shadow-[0_24px_50px_-30px_rgba(17,17,19,0.45)]">
      <div className="flex h-full flex-col">
        <div className="aspect-[16/10] overflow-hidden rounded-t-2xl border-b border-line">
          <img
            src={project.image}
            alt={`Vista de ${project.title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{project.type}</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-text">{project.title}</h3>
          <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{project.text}</p>
          <div className="mt-4">
            <Stack items={project.stack} />
          </div>
          <div className="mt-5">
            <Links project={project} small />
          </div>
        </div>
      </div>
    </TiltCard>
  )
}

/* ---------- Vista "Lista": filas compactas, ideal cuando haya muchos proyectos ---------- */
function ProjectRow({ project, index }) {
  return (
    <article className="group grid items-center gap-5 py-6 sm:grid-cols-[180px_minmax(0,1fr)] md:grid-cols-[200px_minmax(0,1fr)_auto] md:gap-8">
      <div className="aspect-[16/10] overflow-hidden rounded-xl border border-line">
        <img
          src={project.image}
          alt={`Vista de ${project.title}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')}</span>
          <h3 className="text-xl font-semibold tracking-tight text-text">{project.title}</h3>
          <span className="font-mono text-[11px] text-muted">{project.type}</span>
        </div>
        <p className="mt-2 line-clamp-2 max-w-2xl text-[0.95rem] leading-relaxed text-muted">{project.text}</p>
        <div className="mt-3">
          <Stack items={project.stack} />
        </div>
      </div>
      <div className="sm:col-span-2 md:col-span-1">
        <Links project={project} small />
      </div>
    </article>
  )
}

/** Un proyecto a lo grande: imagen a un lado, qué es y qué hice al otro (alternando lados). */
function FeaturedProject({ project, index }) {
  const flip = index % 2 === 1
  const number = String(index + 1).padStart(2, '0')
  const { projects } = useLang()
  const total = String(projects.length).padStart(2, '0')

  return (
    <article className="project grid items-center gap-8 lg:grid-cols-12 lg:gap-14" data-side={flip ? 'right' : 'left'}>
      {/* Imagen */}
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`} data-slide="media">
        <TiltCard max={4} className="group rounded-[22px] border border-line bg-card p-2 transition-colors duration-300 hover:border-text/20 hover:shadow-[0_24px_50px_-30px_rgba(17,17,19,0.45)]">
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
      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`} data-slide="text">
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

        <div className="mt-6">
          <Stack items={project.stack} />
        </div>
        <div className="mt-8">
          <Links project={project} />
        </div>
      </div>
    </article>
  )
}

const VIEWS = [
  {
    id: 'destacados',
    label: 'Destacados',
    icon: <path d="M3 4h10v5H3zM3 11h10v1.5H3z" />,
  },
  {
    id: 'tarjetas',
    label: 'Tarjetas',
    icon: <path d="M3 3h4.2v4.2H3zM8.8 3H13v4.2H8.8zM3 8.8h4.2V13H3zM8.8 8.8H13V13H8.8z" />,
  },
  {
    id: 'lista',
    label: 'Lista',
    icon: <path d="M3 4h2v2H3zM7 4.5h6v1H7zM3 7h2v2H3zM7 7.5h6v1H7zM3 10h2v2H3zM7 10.5h6v1H7z" />,
  },
]
const STORAGE_KEY = 'portfolio:vista-proyectos'

/** Selector de vista: se recuerda en el navegador del visitante */
/**
 * Vista «destacados»: cada proyecto entra deslizándose desde su lado mientras haces scroll
 * (la imagen desde fuera de la pantalla y el texto desde el lado contrario).
 * EXPERIMENTO: para quitarlo basta con borrar el useGSAP de aquí; sin él, todo se ve quieto.
 */
function FeaturedList() {
  const list = useRef()
  const { projects } = useLang()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.project', list.current).forEach((article) => {
          const dir = article.dataset.side === 'right' ? 1 : -1
          const media = article.querySelector('[data-slide="media"]')
          const text = article.querySelector('[data-slide="text"]')
          const distance = () => Math.min(window.innerWidth * 0.32, 420)
          const tl = gsap.timeline({
            scrollTrigger: { trigger: article, start: 'top 95%', end: 'top 40%', scrub: 0.6, invalidateOnRefresh: true },
          })
          tl.fromTo(media, { x: () => dir * distance(), rotate: dir * 2.5, scale: 0.94, autoAlpha: 0 },
            { x: 0, rotate: 0, scale: 1, autoAlpha: 1, ease: 'power2.out' }, 0)
          tl.fromTo(text, { x: () => -dir * distance() * 0.45, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, ease: 'power2.out' }, 0.12)
        })
        ScrollTrigger.refresh()
      })
      return () => mm.revert()
    },
    { scope: list },
  )

  return (
    <div ref={list} className="space-y-24 md:space-y-32">
      {projects.map((p, i) => (
        <FeaturedProject key={p.id} project={p} index={i} />
      ))}
    </div>
  )
}

function useProjectView() {
  const [view, setView] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || 'destacados'
    } catch {
      return 'destacados'
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, view)
    } catch {
      /* sin almacenamiento: no pasa nada */
    }
  }, [view])
  return [view, setView]
}

export default function Projects() {
  const [view, setView] = useProjectView()
  const { projects, t } = useLang()

  return (
    <section id="proyectos">
      <SectionLabel index="03">{t('projects.label')}</SectionLabel>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-tight text-text md:text-5xl" data-reveal>
            {t('projects.title')}
          </h2>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted" data-reveal>
            {t('projects.intro', { n: projects.length })}
          </p>
        </div>

        <div role="radiogroup" aria-label={t('projects.views')} className="view-switch" data-reveal>
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              role="radio"
              aria-checked={view === v.id}
              className={`view-switch__btn ${view === v.id ? 'is-active' : ''}`}
              onClick={() => setView(v.id)}
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                {v.icon}
              </svg>
              {t(`projects.view.${v.id}`)}
            </button>
          ))}
        </div>
      </div>

      <div key={view} className="view-enter mt-14 md:mt-16">
        {view === 'destacados' && (
          <FeaturedList />
        )}
        {view === 'tarjetas' && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
        {view === 'lista' && (
          <div className="divide-y divide-line border-y border-line">
            {projects.map((p, i) => (
              <ProjectRow key={p.id} project={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
