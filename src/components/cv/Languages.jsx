import { languages } from '../../data/profile'

const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

/** Idiomas con su nivel en la escala del Marco Común Europeo (A1 → C2). */
export default function Languages() {
  return (
    <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04)]" data-reveal>
        <div className="mb-2 flex items-baseline justify-between">
          <p className="font-display text-lg font-semibold text-text">Idiomas</p>
          <p className="font-mono text-[11px] text-muted">Marco común europeo</p>
        </div>
        {languages.map((l) => (
          <div key={l.name} className="lang-row py-4">
            <div className="mb-3 flex items-baseline justify-between gap-4">
              <div>
                <p className="font-semibold text-text">
                  {l.name}
                  {l.name !== l.native && <span className="ml-2 text-sm font-normal text-muted">{l.native}</span>}
                </p>
                <p className="text-sm text-muted">{l.note}</p>
              </div>
              <span
                className={`shrink-0 rounded-full px-3 py-1 font-mono text-xs font-medium ${
                  l.cefr === 6 ? 'bg-cyan-deep/10 text-cyan-deep' : 'bg-amber-500/10 text-amber-700'
                }`}
              >
                {l.level}
              </span>
            </div>
            <div className="cefr" role="img" aria-label={`Nivel ${l.level}`}>
              {CEFR.map((c, i) => (
                <span key={c} className={i < l.cefr ? 'on' : ''} />
              ))}
            </div>
            <div className="cefr-labels" aria-hidden="true">
              {CEFR.map((c, i) => (
                <span key={c} className={i === l.cefr - 1 ? 'cur' : ''}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
  )
}
