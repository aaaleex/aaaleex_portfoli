import { useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import DeskScene from './DeskScene'
import HeroContent from '../hero/HeroContent'
import { heroExitTween } from '../hero/heroExit'
import { CAMERA, PHASES } from './config'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Escenas 1 y 2: escritorio 3D fijado (pin) mientras el scroll acerca la cámara al monitor.
 * Al final se funde con la cabecera 2D real y el canvas se congela y oculta para liberar GPU.
 */
export default function Intro3D() {
  const section = useRef()
  const canvasWrap = useRef()
  const overlay = useRef()
  const htmlLayer = useRef()
  const exitLayer = useRef()
  const progress = useRef({ p: 0 })
  const passed = useRef(false)
  const [frozen, setFrozen] = useState(false)
  // Resolución adaptativa: baja sola si el equipo no llega a 60 fps
  const [dpr, setDpr] = useState(Math.min(window.devicePixelRatio, 1.4))

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: '+=260%',
          pin: true,
          scrub: 0.6, // Lenis ya suaviza la rueda: menos retardo y sin efecto «goma»
          anticipatePin: 1,
          refreshPriority: 1, // se calcula antes que los triggers del CV, que dependen de su altura
          // Si se salta de golpe más allá del tramo (menú, recarga a mitad de página),
          // se congela ya sin esperar a que termine el suavizado del scrub
          onLeave: (self) => {
            passed.current = true
            // termina al instante el suavizado pendiente para que no se quede a medias
            self.getTween()?.progress(1)
            gsap.set(overlay.current, { autoAlpha: 1 })
            setFrozen(true)
          },
          onEnterBack: () => {
            passed.current = false
            setFrozen(progress.current.p >= 0.995)
          },
        },
        onUpdate: () => {
          setFrozen(passed.current || progress.current.p >= 0.995)
        },
      })

      tl.to(progress.current, { p: 1, duration: 1 }, 0)
        .fromTo(
          overlay.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: PHASES.overlayEnd - PHASES.overlayStart },
          PHASES.overlayStart,
        )

      heroExitTween(exitLayer.current)

      // El tramo fijado añade altura a la página: recalcula el resto de triggers
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    },
    { scope: section },
  )

  return (
    <section ref={section} className="relative h-screen w-full overflow-hidden bg-night">
      <div ref={canvasWrap} className="absolute inset-0" style={{ visibility: frozen ? 'hidden' : 'visible' }}>
        <Canvas
          frameloop={frozen ? 'never' : 'always'}
          shadows
          flat // el tono (AgX) lo aplica el postprocesado
          dpr={dpr}
          camera={{ fov: CAMERA.fov, position: CAMERA.start.position, near: 0.05, far: 30 }}
          gl={{ antialias: false, powerPreference: 'high-performance', stencil: false }}
        >
          <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.4)} flipflops={3} onFallback={() => setDpr(1)} />
          <DeskScene progress={progress} htmlPortal={htmlLayer} />
        </Canvas>
        {/* Capa donde drei coloca el HTML del monitor (encima del canvas) */}
        <div ref={htmlLayer} className="pointer-events-none absolute inset-0" />
      </div>

      {/* Escena 3: la cabecera ya en 2D, a pantalla completa y nítida */}
      <div ref={overlay} className="invisible absolute inset-0 z-10 opacity-0">
        <div ref={exitLayer} className="h-full w-full origin-top">
          <HeroContent variant="full" interactive={frozen} />
        </div>
      </div>
    </section>
  )
}
