import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { CAMERA, PHASES, SCREEN } from './config'

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/**
 * Mueve la cámara según el progreso del scroll (progress.current.p, 0 → 1)
 * y añade un paralaje suave con el ratón que se apaga al entrar en la pantalla.
 */
export default function CameraRig({ progress }) {
  const { camera, size, invalidate } = useThree()
  const pointer = useRef({ x: 0, y: 0, sx: 0, sy: 0 })

  const v = useMemo(
    () => ({
      startPos: new THREE.Vector3(...CAMERA.start.position),
      startTarget: new THREE.Vector3(...CAMERA.start.target),
      endPos: new THREE.Vector3(),
      endTarget: new THREE.Vector3(...SCREEN.center),
      pos: new THREE.Vector3(),
      target: new THREE.Vector3(),
    }),
    [],
  )

  // Distancia a la que la pantalla CUBRE todo el viewport (los marcos quedan justo fuera).
  // Con alto exacto, la cabecera del monitor coincide con la cabecera 2D al hacer el fundido.
  useEffect(() => {
    const halfTan = Math.tan(THREE.MathUtils.degToRad(CAMERA.fov / 2))
    const aspect = size.width / size.height
    const distForHeight = SCREEN.height / (2 * halfTan)
    const distForWidth = SCREEN.width / (2 * halfTan * aspect)
    const dist = Math.min(distForHeight, distForWidth) * 0.998
    v.endPos.set(SCREEN.center[0], SCREEN.center[1], SCREEN.center[2] + dist)
  }, [size, v])

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
      invalidate() // el canvas solo dibuja cuando algo cambia (frameloop="demand")
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [invalidate])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 1 / 30) // tras un rato sin dibujar, evita saltos
    const raw = THREE.MathUtils.clamp(progress.current.p / PHASES.zoomEnd, 0, 1)
    const t = easeInOut(raw)

    v.pos.lerpVectors(v.startPos, v.endPos, t)
    v.target.lerpVectors(v.startTarget, v.endTarget, t)

    // Paralaje: suavizado y atenuado a medida que la cámara se acerca
    const p = pointer.current
    const k = 1 - Math.exp(-delta * 4)
    p.sx += (p.x - p.sx) * k
    p.sy += (p.y - p.sy) * k
    const amount = (1 - t) * (1 - t)
    // mientras el paralaje no haya llegado a su sitio, pide otro fotograma
    if (Math.abs(p.x - p.sx) > 1e-4 || Math.abs(p.y - p.sy) > 1e-4) invalidate()

    v.pos.x += p.sx * 0.28 * amount
    v.pos.y += -p.sy * 0.12 * amount

    camera.position.copy(v.pos)
    camera.lookAt(v.target)
  })

  return null
}
