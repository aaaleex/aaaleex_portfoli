import { lazy, Suspense, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useExperienceMode } from './hooks/useExperienceMode'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import HeroContent from './components/hero/HeroContent'
import { heroExitTween } from './components/hero/heroExit'
import StickyNav from './components/layout/StickyNav'
import About from './components/cv/About'
import Timeline from './components/cv/Timeline'
import Languages from './components/cv/Languages'
import Projects from './components/cv/Projects'
import Skills from './components/cv/Skills'
import Footer from './components/cv/Footer'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// El bundle 3D (three + fiber + drei) solo se descarga en escritorio
const Intro3D = lazy(() => import('./components/intro/Intro3D'))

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
  const mode = useExperienceMode()
  const main = useRef()
  useSmoothScroll()

  // Transición cabecera oscura → CV claro: la hoja blanca sube y se ensancha hasta ocupar
  // toda la pantalla (la cabecera se aparta con heroExitTween, en cada versión de la cabecera).
  useGSAP(
    () => {
      gsap.fromTo(
        '#cv',
        { clipPath: 'inset(0% 4% 0% 4% round 48px 48px 0px 0px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
          ease: 'none',
          scrollTrigger: { trigger: '#cv', start: 'top bottom', end: 'top 15%', scrub: true },
        },
      )
    },
    { scope: main },
  )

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
    { scope: main, dependencies: [mode] },
  )

  return (
    <div ref={main} id="top">
      {mode === '3d' ? (
        <Suspense fallback={<Hero2D />}>
          <Intro3D />
        </Suspense>
      ) : (
        <Hero2D />
      )}

      <StickyNav />

      {/* Transición de la cabecera oscura al cuerpo editorial claro */}
      <div className="bg-ink">
        <main id="cv" className="relative z-10 bg-paper will-change-[clip-path]">
          <div className="mx-auto max-w-6xl px-6 pb-24 pt-20 md:px-10 md:pt-28">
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
            <div className="mt-24">
              <Skills />
            </div>
            <div className="mt-28">
              <Projects />
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  )
}
