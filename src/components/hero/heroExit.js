import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Mientras la hoja del CV sube, la cabecera se queda atrás (parallax),
 * se encoge un poco y se apaga. Ligado al scroll, así que es reversible.
 */
export function heroExitTween(el) {
  return gsap.fromTo(
    el,
    { yPercent: 0, scale: 1, autoAlpha: 1 },
    {
      yPercent: 28,
      scale: 0.92,
      autoAlpha: 0.15,
      ease: 'none',
      // elemento (no selector): dentro de un useGSAP con scope, '#cv' no se encontraría
      scrollTrigger: { trigger: document.getElementById('cv'), start: 'top bottom', end: 'top 15%', scrub: true },
    },
  )
}
