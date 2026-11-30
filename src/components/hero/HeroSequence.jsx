import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import HeroContent from './HeroContent'
import { heroExitTween } from './heroExit'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const FRAME_COUNT = 150
// hero-v2: fotogramas de hero/ limpiados (sin rótulo, sin bloques de compresión, más luz)
// y con la pantalla encendida mostrando la web, que al final del zoom cuadra con el héroe real
const frameUrl = (i) => `${import.meta.env.BASE_URL}assets/hero-v2/frame_${String(i + 1).padStart(4, '0')}.webp`

// Último tramo del scroll (75 % → 100 %): el canvas hace un zoom suave y se funde mientras
// aparece desde detrás el primer bloque del contenido (nombre, titular y presentación)
const FADE_START = 0.75

/**
 * Hero cinematográfico "estilo Apple": 150 fotogramas (render de Blender) dibujados en un <canvas> fijado (pin)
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
  const enterLayer = useRef()
  const hint = useRef()
  const stage = useRef()
  const intro = useRef()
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
      // El indicador de scroll desaparece nada más empezar a bajar
      tl.to(hint.current, { autoAlpha: 0, y: 12, duration: 0.03, ease: 'power1.out' }, 0)
      // La presentación del primer fotograma se aparta suavemente al empezar
      tl.to(intro.current, { autoAlpha: 0, y: -28, duration: 0.07, ease: 'power1.in' }, 0)

      // Zoom suave del canvas + fundido progresivo (sin corte seco)
      tl.fromTo(
        stage.current,
        { scale: 1, autoAlpha: 1 },
        { scale: 1.08, autoAlpha: 0, duration: 1 - FADE_START, ease: 'sine.inOut' },
        FADE_START,
      )

      // A la vez, el contenido real entra desde detrás: opacity 0 → 1 y 24 px → 0
      if (layered) {
        tl.fromTo(
          enterLayer.current,
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 1 - FADE_START - 0.04, ease: 'power2.out' },
          FADE_START + 0.04,
        )
      }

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
          <div ref={enterLayer} className="h-full w-full">
            <HeroContent variant="full" interactive={revealed} badgeActive={revealed} />
          </div>
        </div>
      )}

      {/* Escena del vídeo: fondo oscuro propio + canvas; se amplía y se funde junta al final */}
      <div ref={stage} className="absolute inset-0 z-10 bg-video will-change-transform">
        <canvas
          ref={canvas}
          className="absolute inset-0 h-full w-full"
          aria-label="Escritorio de noche: la cámara se acerca a la pantalla del monitor"
          role="img"
        />
      </div>

      {/* Presentación sobre el primer fotograma: texto real (nítido) con un velo para que se lea bien */}
      <div ref={intro} className="pointer-events-none absolute inset-0 z-20">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_100%,rgba(10,10,12,0.78),rgba(10,10,12,0.35)_45%,transparent_70%)]" />
        <div className="absolute bottom-32 left-0 max-w-5xl px-6 sm:bottom-36 md:px-12 lg:px-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-accent-soft sm:text-xs">Portafolio · 2026</p>
          <p className="mt-4 text-[clamp(3rem,9vw,8rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-white [text-shadow:0_4px_40px_rgba(0,0,0,0.5)]">
            Àlex Angulo
          </p>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
            Desarrollador de Aplicaciones Multiplataforma
          </p>
        </div>
      </div>

      {/* Invitación a hacer scroll sobre el primer fotograma */}
      <div
        ref={hint}
        className="pointer-events-none absolute inset-x-0 bottom-16 z-20 flex flex-col items-center gap-3 text-white/80"
      >
        <span className="scroll-hint__mouse" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.3em]">Scroll para entrar</span>
      </div>

      {/* Indicador de carga discreto mientras llegan los fotogramas */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-6 z-20 flex flex-col items-center gap-2 transition-opacity duration-700 ${
          loaded >= FRAME_COUNT ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden={loaded >= FRAME_COUNT}
      >
        <div className="h-px w-32 overflow-hidden rounded-full bg-white/15">
          <div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>
        <span className="font-mono text-[11px] tracking-widest text-white/60">CARGANDO {progress}%</span>
      </div>
    </section>
  )
}
