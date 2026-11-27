import { nav, profile } from '../../data/profile'
import Badge from './Badge'

/**
 * Cabecera oscura. Se usa en tres sitios:
 *  - variant="full":    a pantalla completa, debajo de la secuencia del hero (pantallas anchas)
 *  - variant="stacked": apilada, justo después de la secuencia (móvil / vertical)
 */
export default function HeroContent({ variant = 'full', interactive = true, badgeActive = true }) {
  const [first, ...rest] = profile.shortName.split(' ')
  const stacked = variant === 'stacked'

  return (
    <div className={`hero ${stacked ? 'hero--stacked' : 'h-full w-full'}`} aria-hidden={!interactive}>
      <div className="hero__grid" />
      <div className="hero__navline" />

      <div className="hero__frame">
        {/* Acreditación colgada de una cinta (va detrás del menú) */}
        <Badge interactive={interactive} active={badgeActive} />

        <nav className="hero__nav">
          <span className="hero__logo">
            {profile.initials}
            <span className="text-cyan">.</span>
          </span>
          <div className="hero__links">
            {nav.map((item) => (
              <a key={item.id} href={`#${item.id}`} tabIndex={interactive ? 0 : -1}>
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="hero__body">
          <div>
            <div className="hero__avatar">
              <div>{profile.initials}</div>
            </div>
            <p className="hero__eyebrow">// {profile.location}</p>
            <h1 className="hero__title">
              Hola, soy
              <br />
              {first} <span>{rest.join(' ')}</span>
            </h1>
            <p className="hero__subtitle">{profile.role}</p>
          </div>
        </div>

        <div className="hero__scroll">
          <span className="hero__mouse" />
          Scroll para entrar
        </div>
      </div>
    </div>
  )
}
