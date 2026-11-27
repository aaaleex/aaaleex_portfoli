import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import HeroContent from './HeroContent'
import { heroExitTween } from './heroExit'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const FRAME_COUNT = 151
const frameUrl = (i) => `${import.meta.env.BASE_URL}assets/hero/frame_${String(i + 1).padStart(4, '0')}.webp`

// Último tramo del scroll (85 % → 100 %): el canvas se amplía y se funde para dar paso al contenido real
const FADE_START = 0.85

/**
 * Hero cinematográfico "estilo Apple": 151 fotogramas dibujados en un <canvas> fijado (pin)
 * y controlados por el scroll. Al bajar avanza la secuencia; al subir rebobina.
 *
 * - layered = true (pantallas anchas): la cabecera real (nombre, acreditación…) está debajo del
 *   canvas y aparece cuando el canvas se funde, como si entraras en la pantalla del monitor.
 * - layered = false (móvil/vertical): la secuencia se funde al fondo oscuro y la cabecera
 *   apilada va justo después, en el flujo normal de la página.
 */
export default function HeroSequence({ layered }) {
  const section = useRef()
  const canvas = useRef()
  const exitLayer = useRef()
  const images = useRef([])
  const state = useRef({ frame: 0, drawn: -1 })
  const [loaded, setLoaded] = useState(0)
  const [revealed, setRevealed] = useState(false)

  /* Dibuja un fotograma con comportamiento "object-fit: cover" */
  const draw = (index, force = false) => {
    const cv = canvas.current
    if (!cv) return
    // si ese fotograma aún no ha llegado, usa el anterior más cercano que sí esté cargado
    let i = index
    while (i > 0 && !images.current[i]?.ready) i--
    const img = images.current[i]
    if (!img?.ready || (!force && i === state.current.drawn)) return
    const ctx = cv.getContext('2d')
    const cw = cv.width
    const ch = cv.height
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
    const w = img.naturalWidth * scale
    const h = img.naturalHeight * scale
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
    state.current.drawn = i
  }

  /* Ajusta la resolución interna del canvas a la pantalla (nítido en retina, máx. 2×) */
  useEffect(() => {
    const resize = () => {
      const cv = canvas.current
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = Math.round(cv.clientWidth * dpr)
      cv.height = Math.round(cv.clientHeight * dpr)
      const ctx = cv.getContext('2d')
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      draw(Math.round(state.current.frame), true)
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  /* Precarga: primero el fotograma 1 (se pinta en cuanto llega), después el resto */
  useEffect(() => {
    let cancelled = false
    let count = 0
    const load = (i) =>
      new Promise((resolve) => {
        const img = new Image()
        img.decoding = 'async'
        img.src = frameUrl(i)
        const done = () => {
          if (cancelled) return resolve()
          img.ready = img.naturalWidth > 0
          images.current[i] = img
          count++
          setLoaded(count)
          // si el fotograma que toca ahora acaba de llegar, píntalo
          if (Math.round(state.current.frame) >= i) draw(Math.round(state.current.frame), true)
          resolve()
        }
        // decode() evita que el navegador descomprima la imagen justo al dibujarla (tirones)
        img.onload = () => (img.decode ? img.decode().catch(() => {}).then(done) : done())
        img.onerror = done
      })

    load(0).then(() => {
      if (cancelled) return
      for (let i = 1; i < FRAME_COUNT; i++) load(i)
    })
    return () => {
      cancelled = true
    }
  }, [])

  /* Scroll → fotograma */
  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: 0.5, // suaviza el avance y el rebobinado
          anticipatePin: 1,
          refreshPriority: 1, // se calcula antes que los triggers del CV, que dependen de su altura
        },
        onUpdate: () => setRevealed(tl.progress() >= FADE_START),
      })

      tl.to(state.current, {
        frame: FRAME_COUNT - 1,
        duration: 1,
        onUpdate: () => draw(Math.round(state.current.frame)),
      })
      tl.fromTo(
        canvas.current,
        { scale: 1, autoAlpha: 1 },
        { scale: 1.15, autoAlpha: 0, duration: 1 - FADE_START, ease: 'power1.in' },
        FADE_START,
      )

      if (layered) heroExitTween(exitLayer.current)

      // El tramo fijado añade altura a la página: recalcula el resto de triggers
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    },
    { scope: section, dependencies: [layered], revertOnUpdate: true },
  )

  const progress = Math.round((loaded / FRAME_COUNT) * 100)

  return (
    <section ref={section} className="relative h-[100svh] w-full overflow-hidden bg-night">
      {layered && (
        <div ref={exitLayer} className="absolute inset-0 origin-top">
          <HeroContent variant="full" interactive={revealed} badgeActive={revealed} />
        </div>
      )}

      <canvas
        ref={canvas}
        className="absolute inset-0 z-10 h-full w-full will-change-transform"
        aria-label="Escritorio de noche: la cámara se acerca a la pantalla del monitor"
        role="img"
      />

      {/* Indicador de carga discreto mientras llegan los fotogramas */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-2 transition-opacity duration-700 ${
          loaded >= FRAME_COUNT ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden={loaded >= FRAME_COUNT}
      >
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/15">
          <div className="h-full bg-cyan transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>
        <span className="font-mono text-[11px] tracking-widest text-slate-400">CARGANDO {progress}%</span>
      </div>
    </section>
  )
}
