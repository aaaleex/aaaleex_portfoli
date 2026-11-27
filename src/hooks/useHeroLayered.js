import { useEffect, useState } from 'react'

// En pantallas anchas la cabecera va debajo de la secuencia del hero y aparece al final del zoom;
// en móvil o en vertical va apilada justo después de la secuencia.
const QUERY = '(min-width: 1024px) and (min-height: 560px)'

export function useHeroLayered() {
  const [layered, setLayered] = useState(() => typeof window !== 'undefined' && window.matchMedia(QUERY).matches)

  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const onChange = () => setLayered(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return layered
}
