import { useLang } from '../../i18n/LangContext'
import { SectionLabel } from './ui'

export default function About() {
  const { about, t } = useLang()
  return (
    <section id="sobre-mi">
      <SectionLabel index="01">{t('about.label')}</SectionLabel>
      <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-text md:text-4xl" data-reveal>
        {t('about.title')}
      </h2>
      <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-muted">
        {about.map((p, i) => (
          <p key={i} data-reveal>
            {p}
          </p>
        ))}
      </div>

    </section>
  )
}
