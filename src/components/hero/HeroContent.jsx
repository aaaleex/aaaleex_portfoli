import { useLang } from '../../i18n/LangContext'
import Badge from './Badge'

/**
 * Cabecera oscura. Se usa en tres sitios:
 *  - variant="full":    a pantalla completa, debajo de la secuencia del hero (pantallas anchas)
 *  - variant="stacked": apilada, justo después de la secuencia (móvil / vertical)
 */
export default function HeroContent({ variant = 'full', interactive = true, badgeActive = true }) {
  const { profile, t } = useLang()
  const [first, ...rest] = profile.shortName.split(' ')
  const stacked = variant === 'stacked'

  return (
    <div className={`hero ${stacked ? 'hero--stacked' : 'h-full w-full'}`} aria-hidden={!interactive}>
      <div className="hero__grid" />

      <div className="hero__frame">
        {/* Acreditación colgada de una cinta */}
        <Badge interactive={interactive} active={badgeActive} />


        <div className="hero__body">
          <div>
            <div className="hero__avatar">
              <div>{profile.initials}</div>
            </div>
            <p className="hero__eyebrow">// {profile.location}</p>
            <h1 className="hero__title">
              {t('hero.hello')}
              <br />
              {first} <span>{rest.join(' ')}</span>
            </h1>
            <p className="hero__subtitle">{profile.role}</p>
            {/* Llamada a la acción: lo principal son los proyectos */}
            <div className="hero__cta">
              <a href="#proyectos" className="hero__btn hero__btn--primary" tabIndex={interactive ? 0 : -1}>
                {t('hero.cta')}
              </a>
              <a href="#contacto" className="hero__btn" tabIndex={interactive ? 0 : -1}>
                {t('hero.contact')}
              </a>
            </div>
          </div>
        </div>

        <div className="hero__scroll">
          <span className="hero__mouse" />
          {t('hero.scroll')}
        </div>
      </div>
    </div>
  )
}
