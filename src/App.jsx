import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useHeroLayered } from './hooks/useHeroLayered'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import HeroContent from './components/hero/HeroContent'
import HeroSequence from './components/hero/HeroSequence'
import { heroExitTween } from './components/hero/heroExit'
import StickyNav from './components/layout/StickyNav'
import About from './components/cv/About'
import Timeline from './components/cv/Timeline'
import Languages from './components/cv/Languages'
import Projects from './components/cv/Projects'
import Skills from './components/cv/Skills'
import Footer from './components/cv/Footer'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function Hero2D() {
  const ref = useRef()
  useGSAP(() => heroExitTween(ref.current), { scope: ref })
  return (
    <div ref={ref} className="origin-top">
      <HeroContent variant="stacked" />
    </div>
  )
}

export default function App() {
  const layered = useHeroLayered()
  const main = useRef()
  useSmoothScroll()

  // Microanimaciones de aparición para todo lo marcado con data-reveal.
  // IntersectionObserver no depende de las medidas del tramo fijado, así que funciona
  // aunque se salte de golpe a una sección (p. ej. al pulsar un enlace del menú).
  useGSAP(
    () => {
      const els = gsap.utils.toArray('[data-reveal]')
      gsap.set(els, { autoAlpha: 0, y: 28 })
      let queue = []
      const flush = () => {
        gsap.to(queue, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, overwrite: true })
        queue = []
      }
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting || e.boundingClientRect.top < 0) {
              queue.push(e.target)
              io.unobserve(e.target)
            }
          })
          if (queue.length) flush()
        },
        { rootMargin: '0px 0px -10% 0px' },
      )
      els.forEach((el) => io.observe(el))

      // Recalcula los triggers (línea de tiempo, barra fija) cuando cargan imágenes y fuentes
      const refresh = () => ScrollTrigger.refresh()
      window.addEventListener('load', refresh)
      document.fonts?.ready.then(refresh)
      return () => {
        io.disconnect()
        window.removeEventListener('load', refresh)
      }
    },
    { scope: main, dependencies: [layered] },
  )

  return (
    <div ref={main} id="top">
      {/* Pantallas grandes: secuencia del escritorio controlada por el scroll.
          Móvil y tablet en vertical: sin animación, se empieza directamente en la portada con la acreditación
          (así tampoco se descargan los fotogramas). */}
      {layered ? <HeroSequence layered /> : <Hero2D />}

      <StickyNav />

      <div className="bg-night">
        <main id="cv" className="relative z-10 bg-night">
          <div className="mx-auto max-w-6xl px-6 pb-24 pt-20 md:px-10 md:pt-28">
            {/* Presentación arriba del todo */}
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
              <div className="lg:col-span-6">
                <About />
              </div>
              <div className="lg:col-span-6">
                <Timeline />
                <div className="mt-12">
                  <Languages />
                </div>
              </div>
            </div>

            {/* Proyectos: lo principal del portafolio */}
            <div className="mt-28 border-t border-line pt-24">
              <Projects />
            </div>
            <div className="mt-24">
              <Skills />
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  )
}
