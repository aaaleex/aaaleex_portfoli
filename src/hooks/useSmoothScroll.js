import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scroll con inercia (Lenis) sincronizado con GSAP: un único reloj mueve el scroll,
 * ScrollTrigger y las animaciones, así no hay saltos entre la rueda y el 3D.
 * En táctil se deja el scroll nativo del sistema y con "reducir movimiento" se desactiva.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      // más alto = responde antes a la rueda (menos sensación de retraso), sigue siendo suave
      lerp: 0.14,
      wheelMultiplier: 1,
      smoothWheel: true,
      anchors: { offset: -72, duration: 1.4 },
    })

    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])
}
