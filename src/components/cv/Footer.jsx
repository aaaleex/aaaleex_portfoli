import { useLang } from '../../i18n/LangContext'
import { Icon } from './ui'

export default function Footer() {
  const { profile, t } = useLang()
  const links = [
    { href: `mailto:${profile.email}`, label: profile.email, icon: Icon.mail },
    { href: profile.github, label: `github.com/${profile.githubUser}`, icon: Icon.github },
    { href: profile.linkedin, label: 'LinkedIn', icon: Icon.linkedin },
  ]

  return (
    <footer id="contacto" className="border-t border-line bg-night text-muted">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <div className="grid items-end gap-10 md:grid-cols-[1.4fr_1fr]">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{t('footer.label')}</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-text md:text-5xl">
              {t('footer.title')}
            </h2>
            <a
              href={profile.cvPdf}
              download
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-ink shadow-[0_0_40px_-10px_rgba(245,158,11,0.6)] transition-transform hover:-translate-y-0.5"
            >
              <Icon.download className="h-5 w-5" /> {t('footer.cv')}
            </a>
          </div>
          <ul className="space-y-3" data-reveal>
            {links.map(({ href, label, icon: I }) => (
              <li key={href}>
                <a
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-line px-4 py-3 transition-colors hover:border-accent/60 hover:bg-card hover:text-text"
                >
                  <I className="h-5 w-5 text-accent" />
                  <span className="flex-1 truncate">{label}</span>
                  <Icon.arrow className="h-4 w-4 opacity-40 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-line pt-6 font-mono text-xs text-muted">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  )
}
