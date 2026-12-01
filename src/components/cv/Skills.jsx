import { tools } from '../../data/profile'
import { useLang } from '../../i18n/LangContext'
import { SectionLabel } from './ui'

/** Tira infinita de herramientas: dos copias seguidas que se desplazan en bucle (solo CSS). */
function ToolStrip() {
  const row = [...tools, ...tools]
  return (
    <div className="strip" data-reveal>
      <div className="strip__band">
        <div className="strip__track">
          {row.map((t, i) => (
            <span key={`${t.name}-${i}`} className="strip__item" aria-hidden={i >= tools.length}>
              {t.logo ? <img src={t.logo} alt="" draggable="false" /> : <span className="strip__dot" />}
              {t.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function Tile({ lang, big }) {
  return (
    <div className={`tile ${big ? 'tile--big' : ''}`} style={{ '--c': lang.color }} data-reveal>
      <span className="tile__logo">
        <img src={lang.logo} alt="" draggable="false" />
      </span>
      <div className="min-w-0">
        <p className="tile__name">{lang.name}</p>
        <p className="tile__text">{lang.text}</p>
      </div>
    </div>
  )
}

export default function Skills() {
  const { codeLanguages, systems, t } = useLang()
  const using = codeLanguages.filter((l) => l.status === 'uso')
  const learning = codeLanguages.filter((l) => l.status === 'aprendiendo')

  return (
    <section id="habilidades">
      <SectionLabel index="04">{t('skills.label')}</SectionLabel>
      <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-text md:text-4xl" data-reveal>
        {t('skills.title')}
      </h2>

      <p className="skill-group" data-reveal>
        <span className="skill-group__dot skill-group__dot--on" /> {t('skills.using')}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {using.map((l) => (
          <Tile key={l.name} lang={l} big />
        ))}
      </div>

      <p className="skill-group" data-reveal>
        <span className="skill-group__dot" /> {t('skills.learning')}
      </p>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {learning.map((l) => (
          <Tile key={l.name} lang={l} />
        ))}
      </div>

      <p className="skill-group" data-reveal>
        {t('skills.systems')}
      </p>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {systems.map((l) => (
          <Tile key={l.name} lang={l} />
        ))}
      </div>

      <p className="skill-group" data-reveal>
        {t('skills.tools')}
      </p>
      <ToolStrip />
    </section>
  )
}
