import { useEffect, useMemo, useRef, useState } from 'react'
import { codeLanguages, tools } from '../../data/profile'

/* ------------------------------------------------------------------ */
/* Resaltado de sintaxis mínimo (sin librerías)                         */
/* ------------------------------------------------------------------ */
const KEYWORDS = {
  Java: 'public class static void new String int if else return for while private',
  Python: 'def return for in if else print import from class not and or',
  SQL: 'SELECT FROM JOIN ON GROUP BY ORDER DESC ASC AS WHERE COUNT INSERT INTO VALUES',
  Kotlin: 'fun val var class return if else when',
  Swift: 'struct var let some func return import',
  PHP: 'echo function return if else',
  'C#': 'var new foreach in class static void return using',
}

function tokenize(code, lang) {
  const kw = new Set(KEYWORDS[lang].split(' '))
  const comment = lang === 'Python' ? '#.*' : lang === 'SQL' ? '--.*' : '\\/\\/.*'
  const re = new RegExp(
    `(${comment})|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')|(@\\w+|<\\?php)|(\\$\\w+)|(\\b\\d+\\b)|(\\b[A-Za-z_]\\w*\\b)|(\\s+|.)`,
    'g',
  )
  const out = []
  let m
  while ((m = re.exec(code))) {
    const [t, com, str, ann, vari, num, word] = m
    if (com) out.push(['com', t])
    else if (str) out.push(['str', t])
    else if (ann) out.push(['ann', t])
    else if (vari) out.push(['var', t])
    else if (num) out.push(['num', t])
    else if (word) out.push([kw.has(word) ? 'kw' : /^[A-Z]/.test(word) ? 'type' : 'id', t])
    else out.push(['', t])
  }
  return out
}

/** Código que se "escribe" solo al abrir cada archivo. */
function TypedCode({ lang, code }) {
  const [n, setN] = useState(0)
  const tokens = useMemo(() => tokenize(code, lang), [code, lang])
  const lines = code.split('\n').length

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(code.length)
      return
    }
    let raf
    const start = performance.now()
    const perSecond = 320 // caracteres por segundo
    const loop = (now) => {
      const c = Math.min(code.length, Math.floor(((now - start) / 1000) * perSecond))
      setN(c)
      if (c < code.length) raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [code])

  let left = n
  return (
    <div className="editor__code">
      <div className="editor__gutter" aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => (
          <span key={i}>{i + 1}</span>
        ))}
      </div>
      <pre aria-label={`Ejemplo de código en ${lang}`}>
        <code>
          {tokens.map(([cls, text], i) => {
            if (left <= 0) return null
            const shown = text.slice(0, left)
            left -= text.length
            return (
              <span key={i} className={cls ? `tk-${cls}` : undefined}>
                {shown}
              </span>
            )
          })}
          <span className="editor__caret" />
        </code>
      </pre>
    </div>
  )
}

function FileIcon({ lang }) {
  return (
    <span className="file-icon" style={{ '--c': lang.color }}>
      {lang.ext}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Editor con un archivo por lenguaje                                   */
/* ------------------------------------------------------------------ */
const GROUPS = [
  { key: 'uso', label: 'Lo uso' },
  { key: 'aprendiendo', label: 'Aprendiendo' },
]

function Editor() {
  const [index, setIndex] = useState(0)
  const [auto, setAuto] = useState(true)
  const [inView, setInView] = useState(false)
  const root = useRef()
  const current = codeLanguages[index]

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  // Pasa solo al siguiente archivo cada pocos segundos hasta que el visitante elige uno
  useEffect(() => {
    if (!auto || !inView) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % codeLanguages.length), 4500)
    return () => clearTimeout(id)
  }, [index, auto, inView])

  const pick = (i) => {
    setAuto(false)
    setIndex(i)
  }

  const onKey = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const next = (index + (e.key === 'ArrowDown' ? 1 : codeLanguages.length - 1)) % codeLanguages.length
    pick(next)
    root.current.querySelectorAll('.editor__file')[next]?.focus()
  }

  return (
    <div ref={root} className="editor" style={{ '--c': current.color }} data-reveal>
      <div className="editor__bar">
        <span className="editor__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="editor__title">habilidades — ÀA.dev</span>
      </div>

      <div className="editor__body">
        {/* Explorador de archivos */}
        <nav className="editor__side" aria-label="Lenguajes de programación" onKeyDown={onKey}>
          {GROUPS.map((g) => (
            <div key={g.key} className="editor__group">
              <p className="editor__folder">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
                {g.label}
              </p>
              <div className="editor__files">
                {codeLanguages.map((l, i) =>
                  l.status !== g.key ? null : (
                    <button
                      key={l.name}
                      type="button"
                      className={`editor__file ${i === index ? 'is-active' : ''}`}
                      style={{ '--c': l.color }}
                      onClick={() => pick(i)}
                      aria-pressed={i === index}
                    >
                      <FileIcon lang={l} />
                      <span className="editor__fname">{l.name}</span>
                    </button>
                  ),
                )}
              </div>
            </div>
          ))}
        </nav>

        {/* Pestaña + código + descripción */}
        <div className="editor__main">
          <div className="editor__tabs">
            <span className="editor__tab">
              <FileIcon lang={current} />
              {current.file}
              {auto && inView && <span key={index} className="editor__timer" />}
            </span>
          </div>
          <TypedCode key={current.name} lang={current.name} code={current.code} />
          <div className="editor__info">
            <p className="editor__lang">
              {current.name}
              <span className={`editor__badge editor__badge--${current.status}`}>
                {current.status === 'uso' ? 'Lo uso' : 'Aprendiendo este curso'}
              </span>
            </p>
            <p className="editor__desc">{current.text}</p>
          </div>
        </div>
      </div>

      <div className="editor__statusbar">
        <span>
          <b className="editor__dot" /> {current.name}
        </span>
        <span>
          {index + 1}/{codeLanguages.length}
        </span>
      </div>
    </div>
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
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            className="max-w-xl font-display text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl"
            data-reveal
          >
            Mis lenguajes, cada uno en su propio archivo.
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400" data-reveal>
            Java, Python y SQL ya los uso con soltura. Kotlin, Swift, PHP y C# los estoy aprendiendo este curso. Abre
            un archivo para ver un ejemplo.
          </p>
        </div>

        <div className="mt-10">
          <Editor />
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
