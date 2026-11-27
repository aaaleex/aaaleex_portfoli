import { useLayoutEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, RoundedBox } from '@react-three/drei'
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js'
import HeroContent from '../hero/HeroContent'
import { DISTANCE_FACTOR, SCREEN, SCREEN_PX } from './config'
import { DESK_Y } from './DeskProps'

RectAreaLightUniformsLib.init()

const BEZEL = 0.007
const CHIN = 0.016
const alu = { color: '#a3a8b0', metalness: 1, roughness: 0.28 }

/**
 * Monitor ultrapanorámico con la cabecera HTML real incrustada en la pantalla.
 * `portal`: ref a un contenedor DOM estable donde drei monta el HTML (evita que el
 * nodo se recree cuando el canvas todavía no está insertado en el documento).
 */
export default function Monitor({ portal, badgeActive }) {
  const [x, y, z] = SCREEN.center
  const outerW = SCREEN.width + BEZEL * 2
  const outerH = SCREEN.height + BEZEL + CHIN
  const light = useRef()
  const raster = useRef()
  const bucket = useRef(null)

  // Rendimiento del HTML en 3D: con will-change el navegador NO vuelve a pintar el texto en
  // cada fotograma del zoom (solo mueve una imagen ya pintada en la GPU). Para que no se
  // vea borroso al acercarse, se vuelve a pintar a la resolución nueva cada vez que la
  // cámara se acerca un 25 % más (unas 6 veces en todo el zoom en lugar de ~200).
  useFrame(({ camera }) => {
    const el = raster.current
    if (!el) return
    const d = camera.position.distanceTo({ x, y, z })
    const b = Math.round(Math.log(d) / Math.log(1.25))
    if (b === bucket.current) return
    bucket.current = b
    el.style.willChange = 'auto'
    requestAnimationFrame(() => requestAnimationFrame(() => (el.style.willChange = 'transform')))
  })

  // La pantalla ilumina de verdad el teclado y el escritorio
  useLayoutEffect(() => light.current.lookAt(x, DESK_Y, 0.4), [x])

  return (
    <group>
      {/* Carcasa con bisel fino y barbilla inferior */}
      <RoundedBox
        args={[outerW, outerH, 0.012]}
        radius={0.004}
        smoothness={4}
        position={[x, y - (CHIN - BEZEL) / 2, z - 0.0065]}
        castShadow
      >
        <meshStandardMaterial color="#0c0d10" metalness={0.4} roughness={0.45} />
      </RoundedBox>
      {/* Trasera abombada */}
      <RoundedBox args={[outerW * 0.92, outerH * 0.86, 0.03]} radius={0.012} smoothness={4} position={[x, y, z - 0.024]}>
        <meshStandardMaterial color="#1b1e24" metalness={0.35} roughness={0.6} />
      </RoundedBox>
      <RoundedBox args={[0.2, 0.16, 0.03]} radius={0.01} position={[x, y - 0.01, z - 0.045]}>
        <meshStandardMaterial color="#1b1e24" metalness={0.35} roughness={0.6} />
      </RoundedBox>
      {/* Pie de aluminio */}
      <mesh position={[x, (DESK_Y + y) / 2 - 0.02, z - 0.085]} rotation={[-0.12, 0, 0]} castShadow>
        <boxGeometry args={[0.055, y - DESK_Y + 0.02, 0.012]} />
        <meshStandardMaterial {...alu} />
      </mesh>
      <RoundedBox args={[0.24, 0.008, 0.17]} radius={0.003} smoothness={3} position={[x, DESK_Y + 0.004, z - 0.05]} castShadow receiveShadow>
        <meshStandardMaterial color="#8a9098" metalness={0.9} roughness={0.5} />
      </RoundedBox>

      {/* Panel apagado de respaldo (se ve detrás si el HTML tarda en montar) */}
      <mesh position={[x, y, z - 0.0005]}>
        <planeGeometry args={[SCREEN.width, SCREEN.height]} />
        <meshBasicMaterial color="#0b0f14" />
      </mesh>

      <rectAreaLight
        ref={light}
        position={[x, y, z + 0.01]}
        width={SCREEN.width}
        height={SCREEN.height}
        intensity={1.5}
        color="#b9e6ff"
      />

      {/* Contenido HTML real: texto nítido, no es una textura */}
      <Html
        transform
        portal={portal}
        position={[x, y, z]}
        distanceFactor={DISTANCE_FACTOR}
        zIndexRange={[1, 0]}
        style={{ width: SCREEN_PX.width, height: SCREEN_PX.height, pointerEvents: 'none' }}
      >
        <div ref={raster} style={{ width: SCREEN_PX.width, height: SCREEN_PX.height, willChange: 'transform' }}>
          <HeroContent variant="screen" interactive={false} badgeActive={badgeActive} />
        </div>
      </Html>

      {/* LED de encendido en la barbilla */}
      <mesh position={[x + SCREEN.width / 2 - 0.02, y - SCREEN.height / 2 - CHIN / 2, z + 0.0002]}>
        <circleGeometry args={[0.0016, 16]} />
        <meshBasicMaterial color={[0.4, 2.5, 3]} toneMapped={false} />
      </mesh>
    </group>
  )
}
