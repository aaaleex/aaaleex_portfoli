import { languages } from '../../data/profile'

/** Idiomas: tres tarjetas sencillas con la bandera del idioma y el nivel. */
export default function Languages() {
  return (
    <div data-reveal>
      <p className="mb-4 font-display text-lg font-semibold text-text">Idiomas</p>
      <div className="grid grid-cols-3 gap-3">
        {languages.map((l) => {
          const native = l.level === 'Nativo'
          return (
            <div key={l.code} className={`idioma ${native ? '' : 'idioma--learning'}`}>
              <span className="idioma__flag">
                <img src={l.flag} alt={`Bandera de ${l.country}`} draggable="false" />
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
