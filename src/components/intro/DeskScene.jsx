import { useLayoutEffect, useMemo, useRef } from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { AccumulativeShadows, Environment, RandomizedLight } from '@react-three/drei'
import { Bloom, EffectComposer, N8AO, Noise, SMAA, ToneMapping, Vignette } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import CameraRig from './CameraRig'
import Monitor from './Monitor'
import { glow, noise, normalFrom } from './textures'
import envUrl from '../../assets/env-apartment.jpg'
import {
  Cables,
  Desk,
  DeskMat,
  DESK_Y,
  Keyboard,
  Lamp,
  Mouse,
  Mug,
  Notebook,
  Phone,
  Plant,
  Speaker,
  WallDecor,
} from './DeskProps'

function Room() {
  const wall = useMemo(() => noise({ size: 512, base: '#171c26', spread: 10, seed: 5, repeat: [4, 2] }), [])
  const wallN = useMemo(() => normalFrom(wall.image, { strength: 3, repeat: [4, 2], size: 512 }), [wall])
  const floor = useMemo(() => noise({ size: 512, base: '#14110f', spread: 16, seed: 9, repeat: [6, 6], streaks: true }), [])
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial map={floor} roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.5, -1.2]} receiveShadow>
        <planeGeometry args={[12, 5]} />
        <meshStandardMaterial map={wall} normalMap={wallN} normalScale={[0.5, 0.5]} roughness={0.95} />
      </mesh>
      <mesh position={[-2.2, 2.5, 1]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6, 5]} />
        <meshStandardMaterial map={wall} roughness={0.95} />
      </mesh>
      {/* Rodapié */}
      <mesh position={[0, 0.04, -1.195]}>
        <boxGeometry args={[12, 0.08, 0.01]} />
        <meshStandardMaterial color="#0e1117" roughness={0.6} />
      </mesh>
    </group>
  )
}

/** Tira LED tras el monitor: barra emisiva, halo en la pared y luz real. */
function BacklightLED() {
  const halo = useMemo(() => glow('#22d3ee'), [])
  const warm = useMemo(() => glow('#f59e0b'), [])
  return (
    <group>
      <mesh position={[0, 1.075, -0.38]}>
        <boxGeometry args={[0.62, 0.004, 0.004]} />
        <meshBasicMaterial color={[0.4, 3, 4]} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.1, -1.195]}>
        <planeGeometry args={[2.4, 1.3]} />
        <meshBasicMaterial map={halo} transparent opacity={0.55} depthWrite={false} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 1.1, -0.8]} intensity={3} distance={2.2} decay={1.5} color="#22d3ee" />
      {/* Tira cálida bajo el escritorio */}
      <mesh position={[0, DESK_Y - 0.04, -0.5]}>
        <boxGeometry args={[1.9, 0.003, 0.003]} />
        <meshBasicMaterial color={[3, 1.6, 0.3]} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.55, -1.195]}>
        <planeGeometry args={[2.6, 0.7]} />
        <meshBasicMaterial map={warm} transparent opacity={0.22} depthWrite={false} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 0.6, -0.9]} intensity={1.2} distance={1.6} decay={1.6} color="#f59e0b" />
    </group>
  )
}

function SceneEnvironment() {
  const tex = useTexture(envUrl)
  tex.mapping = THREE.EquirectangularReflectionMapping
  tex.colorSpace = THREE.SRGBColorSpace
  return <Environment map={tex} environmentIntensity={0.32} environmentRotation={[0, Math.PI * 0.6, 0]} />
}

/** Luz fría de luna desde la izquierda: tiñe la pared y da contraste frío/cálido con la lámpara. */
function MoonLight() {
  const light = useRef()
  useLayoutEffect(() => {
    light.current.target.position.set(0.1, 1.0, -1.15)
    light.current.target.updateMatrixWorld()
  }, [])
  return (
    <spotLight
      ref={light}
      position={[-2.0, 2.3, 0.9]}
      angle={0.5}
      penumbra={0.8}
      intensity={9}
      distance={6}
      decay={1.2}
      color="#9db8ff"
    />
  )
}

export default function DeskScene({ progress, htmlPortal, badgeActive }) {
  return (
    <>
      <color attach="background" args={['#07090d']} />
      <fog attach="fog" args={['#07090d', 3.5, 9]} />

      <ambientLight intensity={0.08} />
      <hemisphereLight args={['#64748b', '#0b0d12', 0.35]} />

      {/* Entorno real (HDRI de interior de Poly Haven pasado a JPEG ligero): reflejos creíbles */}
      <SceneEnvironment />
      <MoonLight />

      <Room />
      <WallDecor />
      <BacklightLED />
      <Desk />

      {/* Sombras suaves de contacto acumuladas (se calculan una vez y quedan fijas) */}
      <AccumulativeShadows
        position={[0, DESK_Y + 0.0006, -0.12]}
        scale={[2.2, 0.78]}
        frames={50}
        temporal={false}
        alphaTest={0.75}
        opacity={0.9}
        color="#000000"
        colorBlend={2}
      >
        <RandomizedLight amount={8} radius={0.6} ambient={0.5} intensity={1.2} position={[0.6, 2, 0.6]} bias={0.001} />
      </AccumulativeShadows>

      <DeskMat />
      <Monitor portal={htmlPortal} badgeActive={badgeActive} />
      <Speaker x={-0.6} />
      <Speaker x={0.6} />
      <Keyboard />
      <Mouse />
      <Mug />
      <Notebook />
      <Phone />
      <Lamp />
      <Plant />
      <Cables />

      <CameraRig progress={progress} />

      <EffectComposer multisampling={0} enableNormalPass={false}>
        <N8AO halfRes quality="performance" aoRadius={0.12} distanceFalloff={0.6} intensity={2.2} color="#000000" />
        <SMAA />
        <Bloom mipmapBlur luminanceThreshold={1} luminanceSmoothing={0.2} intensity={0.7} />
        <Noise opacity={0.025} />
        <Vignette offset={0.25} darkness={0.7} />
        <ToneMapping mode={ToneMappingMode.AGX} />
      </EffectComposer>
    </>
  )
}
