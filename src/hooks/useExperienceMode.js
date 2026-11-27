import { useEffect, useState } from 'react'

// Decide si se monta la experiencia 3D o se pasa directamente a la vista 2D.
// 3D solo con: pantalla ancha, puntero fino (ratón), sin "reducir movimiento" y con WebGL disponible.
const QUERY = '(min-width: 1024px) and (min-height: 560px) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export function getMode() {
  if (typeof window === 'undefined') return '2d'
  return window.matchMedia(QUERY).matches && hasWebGL() ? '3d' : '2d'
}

export function useExperienceMode() {
  const [mode, setMode] = useState(getMode)

  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const onChange = () => setMode(getMode())
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return mode
}
