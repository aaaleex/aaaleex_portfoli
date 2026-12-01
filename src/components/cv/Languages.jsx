import { useLang } from '../../i18n/LangContext'

/** Idiomas: tres tarjetas sencillas con la bandera del idioma y el nivel. */
export default function Languages() {
  const { languages, t } = useLang()
  return (
    <div data-reveal>
      <p className="mb-4 font-display text-lg font-semibold text-text">{t('langs.title')}</p>
      <div className="grid grid-cols-3 gap-3">
        {languages.map((l) => {
          const native = l.native
          return (
            <div key={l.code} className={`idioma ${native ? '' : 'idioma--learning'}`}>
              <span className="idioma__flag">
                <img src={l.flag} alt={`${t('langs.flag')} ${l.country}`} draggable="false" />
              </span>
              <p className="mt-4 font-semibold text-text">{l.name}</p>
              <p className="text-sm text-muted">{l.level}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
