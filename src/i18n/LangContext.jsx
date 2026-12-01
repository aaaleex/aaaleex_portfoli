import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as base from '../data/profile'
import { LANGS, T } from './translations'

const STORAGE_KEY = 'portfolio:idioma'
const LangContext = createContext(null)

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (LANGS.some((l) => l.code === saved)) return saved
  } catch {
    /* sin almacenamiento: castellano */
  }
  return 'es'
}

/** Mezcla el contenido base (castellano, data/profile.js) con la traducción del idioma elegido. */
function buildContent(lang) {
  const tr = T[lang] || {}
  return {
    profile: { ...base.profile, role: tr.role || base.profile.role },
    about: tr.about || base.about,
    codeLanguages: base.codeLanguages.map((l) => ({ ...l, text: tr.codeLanguages?.[l.name] || l.text })),
    systems: base.systems.map((s) => ({ ...s, text: tr.systems?.[s.name] || s.text })),
    languages: base.languages.map((l) => ({ ...l, native: l.level === 'Nativo', ...(tr.languages?.[l.code] || {}) })),
    studies: base.studies.map((s, i) => ({ ...s, ...(tr.studies?.[i] || {}) })),
    // id = título original, para que React no vuelva a montar las tarjetas al cambiar de idioma
    projects: base.projects.map((p) => ({ ...p, id: p.title, ...(tr.projects?.[p.title] || {}) })),
    tools: base.tools,
  }
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)

  const value = useMemo(() => {
    const ui = T[lang]?.ui || {}
    const t = (key, vars) => {
      let s = ui[key] ?? T.es.ui[key] ?? key
      if (vars) for (const k in vars) s = s.replace(`{${k}}`, vars[k])
      return s
    }
    const setLang = (code) => {
      setLangState(code)
      try {
        localStorage.setItem(STORAGE_KEY, code)
      } catch {
        /* nada */
      }
    }
    return { lang, setLang, t, ...buildContent(lang) }
  }, [lang])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = value.t('meta.title')
    // los textos cambian de largo: recoloca los puntos de las animaciones por scroll
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [lang, value])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
export { LANGS }
