import { useLayoutEffect, useMemo, useRef } from 'react'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { noise, normalFrom, poster, walnut } from './textures'

export const DESK_Y = 0.775 // superficie del escritorio
const DESK = { w: 2.2, d: 0.78, t: 0.035, z: -0.12 }

const steel = { color: '#15171c', metalness: 0.85, roughness: 0.38 }
const alu = { color: '#9aa0a8', metalness: 1, roughness: 0.32 }

/* ------------------------------------------------------------------ */
/* Escritorio de nogal con estructura de acero                         */
/* ------------------------------------------------------------------ */
export function Desk() {
  const tex = useMemo(() => walnut(), [])
  const legX = DESK.w / 2 - 0.08
  return (
    <group>
      <RoundedBox
        args={[DESK.w, DESK.t, DESK.d]}
        radius={0.006}
        smoothness={3}
        position={[0, DESK_Y - DESK.t / 2, DESK.z]}
        receiveShadow
        castShadow
      >
        <meshPhysicalMaterial
          map={tex.map}
          roughnessMap={tex.roughnessMap}
          normalMap={tex.normalMap}
          normalScale={[0.25, 0.25]}
          roughness={0.55}
          clearcoat={0.35}
          clearcoatRoughness={0.35}
        />
      </RoundedBox>
      {[-legX, legX].map((x) => (
        <group key={x} position={[x, 0, DESK.z]}>
          {[-DESK.d / 2 + 0.06, DESK.d / 2 - 0.06].map((z) => (
            <mesh key={z} position={[0, (DESK_Y - DESK.t) / 2, z]} castShadow>
              <boxGeometry args={[0.035, DESK_Y - DESK.t, 0.035]} />
              <meshStandardMaterial {...steel} />
            </mesh>
          ))}
          <mesh position={[0, DESK_Y - DESK.t - 0.03, 0]}>
            <boxGeometry args={[0.035, 0.05, DESK.d - 0.1]} />
            <meshStandardMaterial {...steel} />
          </mesh>
          <mesh position={[0, 0.015, 0]}>
            <boxGeometry args={[0.05, 0.03, DESK.d - 0.04]} />
            <meshStandardMaterial {...steel} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, DESK_Y - DESK.t - 0.03, DESK.z - DESK.d / 2 + 0.08]}>
        <boxGeometry args={[DESK.w - 0.2, 0.05, 0.03]} />
        <meshStandardMaterial {...steel} />
      </mesh>
    </group>
  )
}

/* Alfombrilla de fieltro con borde cosido */
export function DeskMat() {
  const felt = useMemo(() => noise({ size: 256, base: '#1d2026', spread: 22, seed: 11, repeat: [6, 3] }), [])
  const feltN = useMemo(() => normalFrom(felt.image, { strength: 5, repeat: [6, 3], size: 256 }), [felt])
  return (
    <group position={[0.05, DESK_Y, 0.07]}>
      <RoundedBox args={[0.9, 0.003, 0.34]} radius={0.0015} smoothness={2} position={[0, 0.0015, 0]} receiveShadow>
        <meshStandardMaterial map={felt} normalMap={feltN} normalScale={[0.6, 0.6]} roughness={1} />
      </RoundedBox>
      <RoundedBox args={[0.904, 0.0028, 0.344]} radius={0.0014} smoothness={2} position={[0, 0.0013, 0]}>
        <meshStandardMaterial color="#2b2f37" roughness={0.9} />
      </RoundedBox>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Teclado mecánico 65 % con distribución real                         */
/* ------------------------------------------------------------------ */
const U = 0.019
// [ancho en u, tipo] — a: alfanumérica, m: modificador, x: acento
const LAYOUT = [
  [[1, 'x'], ...Array(13).fill([1, 'a']), [2, 'm'], [1, 'm']],
  [[1.5, 'm'], ...Array(12).fill([1, 'a']), [1.5, 'a'], [1, 'm']],
  [[1.75, 'm'], ...Array(11).fill([1, 'a']), [2.25, 'x'], [1, 'm']],
  [[2.25, 'm'], ...Array(10).fill([1, 'a']), [1.75, 'm'], [1, 'a'], [1, 'm']],
  [[1.25, 'm'], [1.25, 'm'], [1.25, 'm'], [6.25, 'a'], [1, 'm'], [1, 'm'], [1, 'm'], [1, 'a'], [1, 'a'], [1, 'a']],
]
const KEY_COLORS = { a: '#e9e5dc', m: '#5b6170', x: '#22d3ee' }

export function Keyboard() {
  // Agrupa las teclas por ancho: un InstancedMesh (una llamada de dibujo) por tamaño
  const groups = useMemo(() => {
    const byW = new Map()
    LAYOUT.forEach((row, r) => {
      let x = 0
      row.forEach(([w, kind]) => {
        const cx = (x + w / 2) * U - (16 * U) / 2
        const cz = (r - 2) * U
        if (!byW.has(w)) byW.set(w, [])
        byW.get(w).push({ x: cx, z: cz, y: [0.0012, 0.0006, 0, 0.0004, 0.001][r], kind })
        x += w
      })
    })
    return [...byW.entries()].map(([w, keys]) => ({
      w,
      keys,
      geo: new RoundedBoxGeometry(w * U - 0.0032, 0.0085, U - 0.0032, 2, 0.0018),
    }))
  }, [])

  return (
    <group position={[-0.07, DESK_Y + 0.003, 0.07]} rotation={[0.035, 0.03, 0]}>
      {/* Carcasa de aluminio */}
      <RoundedBox args={[16 * U + 0.018, 0.02, 5 * U + 0.018]} radius={0.004} smoothness={3} position={[0, 0.01, 0]} castShadow>
        <meshStandardMaterial color="#2a2e36" metalness={0.75} roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0.0185, 0]}>
        <boxGeometry args={[16 * U + 0.002, 0.002, 5 * U + 0.002]} />
        <meshStandardMaterial color="#0b0d10" emissive="#22d3ee" emissiveIntensity={0.25} />
      </mesh>
      {groups.map((g) => (
        <KeyGroup key={g.w} keys={g.keys} geo={g.geo} />
      ))}
    </group>
  )
}

function KeyGroup({ keys, geo }) {
  const ref = useRef()
  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    const c = new THREE.Color()
    keys.forEach((k, i) => {
      m.makeTranslation(k.x, 0.0245 + k.y, k.z)
      ref.current.setMatrixAt(i, m)
      ref.current.setColorAt(i, c.set(KEY_COLORS[k.kind]))
    })
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.instanceColor.needsUpdate = true
  }, [keys])
  return (
    <instancedMesh ref={ref} args={[geo, null, keys.length]} castShadow>
      <meshStandardMaterial roughness={0.55} />
    </instancedMesh>
  )
}

/* Ratón: cuerpo bajo y alargado, más alto por detrás, con rueda */
export function Mouse() {
  return (
    <group position={[0.33, DESK_Y + 0.003, 0.09]} rotation={[0, -0.12, 0]}>
      <mesh scale={[0.03, 0.017, 0.062]} position={[0, 0, 0.004]} rotation={[-0.08, 0, 0]} castShadow>
        <sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial color="#16181c" roughness={0.62} clearcoat={0.2} clearcoatRoughness={0.5} />
      </mesh>
      <mesh position={[0, 0.0125, -0.03]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.0042, 0.0042, 0.0032, 20]} />
        <meshStandardMaterial color="#0b0c0f" roughness={0.7} />
      </mesh>
    </group>
  )
}

/* Taza de cerámica (perfil torneado con grosor real) */
export function Mug() {
  const geo = useMemo(() => {
    const p = [
      [0, 0],
      [0.034, 0],
      [0.036, 0.004],
      [0.038, 0.09],
      [0.04, 0.095],
      [0.036, 0.095],
      [0.034, 0.09],
      [0.032, 0.008],
      [0, 0.008],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(p, 48)
  }, [])
  return (
    <group position={[-0.47, DESK_Y, 0.08]} rotation={[0, 0.9, 0]}>
      <mesh geometry={geo} castShadow>
        <meshPhysicalMaterial color="#ece8df" roughness={0.25} clearcoat={0.8} clearcoatRoughness={0.15} />
      </mesh>
      <mesh position={[0, 0.074, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.0335, 40]} />
        <meshPhysicalMaterial color="#2a140a" roughness={0.08} clearcoat={1} />
      </mesh>
      <mesh position={[0.042, 0.05, 0]} castShadow>
        <torusGeometry args={[0.02, 0.0055, 16, 32, Math.PI]} />
        <meshPhysicalMaterial color="#ece8df" roughness={0.25} clearcoat={0.8} />
      </mesh>
    </group>
  )
}

/* Libreta abierta con bolígrafo */
export function Notebook() {
  const paper = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 256
    c.height = 360
    const g = c.getContext('2d')
    g.fillStyle = '#efeadf'
    g.fillRect(0, 0, 256, 360)
    g.fillStyle = 'rgba(14,116,144,0.35)'
    for (let y = 40; y < 360; y += 18) g.fillRect(14, y, 228, 1)
    g.strokeStyle = 'rgba(30,41,59,0.7)'
    g.lineWidth = 2
    for (let i = 0; i < 8; i++) {
      g.beginPath()
      const y = 36 + i * 18
      g.moveTo(20, y)
      for (let x = 20; x < 60 + ((i * 53) % 160); x += 6) g.lineTo(x, y - 3 - ((x * 7 + i) % 5))
      g.stroke()
    }
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    return t
  }, [])
  return (
    <group position={[-0.74, DESK_Y, 0.08]} rotation={[0, 0.25, 0]}>
      <RoundedBox args={[0.3, 0.006, 0.21]} radius={0.002} position={[0, 0.003, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#1e3a3f" roughness={0.8} />
      </RoundedBox>
      {[-0.074, 0.074].map((x) => (
        <mesh key={x} position={[x, 0.0062, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[0.142, 0.2]} />
          <meshStandardMaterial map={paper} roughness={0.95} />
        </mesh>
      ))}
      <group position={[0.08, 0.011, 0.01]} rotation={[0, -0.6, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.0045, 0.0045, 0.14, 16]} />
          <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.077, 0]}>
          <coneGeometry args={[0.0045, 0.014, 16]} />
          <meshStandardMaterial {...alu} />
        </mesh>
      </group>
    </group>
  )
}

/* Móvil bocabajo */
export function Phone() {
  return (
    <group position={[0.66, DESK_Y, 0.1]} rotation={[0, 0.35, 0]}>
      <RoundedBox args={[0.072, 0.008, 0.148]} radius={0.0035} smoothness={4} position={[0, 0.004, 0]} castShadow>
        <meshPhysicalMaterial color="#2c2f36" metalness={0.3} roughness={0.2} clearcoat={1} />
      </RoundedBox>
      <RoundedBox args={[0.03, 0.003, 0.03]} radius={0.001} position={[-0.014, 0.0092, -0.048]}>
        <meshStandardMaterial color="#1a1c20" metalness={0.5} roughness={0.3} />
      </RoundedBox>
    </group>
  )
}

/* Altavoces de estudio */
export function Speaker({ x }) {
  const fabric = useMemo(() => noise({ size: 128, base: '#16181d', spread: 14, seed: 19, repeat: [2, 3] }), [])
  const fabricN = useMemo(() => normalFrom(fabric.image, { strength: 6, repeat: [2, 3], size: 128 }), [fabric])
  return (
    <group position={[x, DESK_Y, -0.33]} rotation={[0, x > 0 ? -0.22 : 0.22, 0]}>
      <RoundedBox args={[0.12, 0.2, 0.14]} radius={0.008} smoothness={3} position={[0, 0.1, 0]} castShadow>
        <meshStandardMaterial map={fabric} normalMap={fabricN} roughness={0.9} />
      </RoundedBox>
      <group position={[0, 0.075, 0.0705]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[0.042, 0.042, 0.003, 40]} />
          <meshStandardMaterial color="#0b0c0f" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.002, 0]}>
          <cylinderGeometry args={[0.034, 0.03, 0.004, 40]} />
          <meshStandardMaterial color="#26292f" roughness={0.4} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.004, 0]}>
          <sphereGeometry args={[0.012, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial {...alu} />
        </mesh>
      </group>
      <mesh position={[0, 0.16, 0.0715]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.014, 0.014, 0.004, 32]} />
        <meshStandardMaterial {...alu} />
      </mesh>
      <mesh position={[0.04, 0.02, 0.0712]}>
        <circleGeometry args={[0.0025, 16]} />
        <meshBasicMaterial color={[3, 1.6, 0.2]} toneMapped={false} />
      </mesh>
    </group>
  )
}

/* Lámpara de brazo */
export function Lamp() {
  const target = useMemo(() => {
    const o = new THREE.Object3D()
    o.position.set(0.4, DESK_Y, 0.0)
    return o
  }, [])
  const armLen = Math.hypot(0.22, 0.08)
  const armRot = Math.atan2(0.22, 0.08)

  return (
    <group>
      <primitive object={target} />
      <group position={[0.84, DESK_Y, -0.4]} rotation={[0, -0.5, 0]}>
        <mesh position={[0, 0.01, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.072, 0.02, 48]} />
          <meshStandardMaterial {...steel} />
        </mesh>
        <mesh position={[0, 0.26, 0]} castShadow>
          <cylinderGeometry args={[0.006, 0.006, 0.5, 16]} />
          <meshStandardMaterial {...alu} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[0.012, 16, 16]} />
          <meshStandardMaterial {...steel} />
        </mesh>
        <mesh position={[-0.11, 0.54, 0]} rotation={[0, 0, armRot]} castShadow>
          <cylinderGeometry args={[0.005, 0.005, armLen, 16]} />
          <meshStandardMaterial {...alu} />
        </mesh>
        <group position={[-0.22, 0.575, 0]} rotation={[0, 0, -0.45]}>
          <mesh castShadow>
            <coneGeometry args={[0.05, 0.08, 48, 1, true]} />
            <meshStandardMaterial {...steel} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, -0.028, 0]}>
            <sphereGeometry args={[0.017, 24, 24]} />
            <meshBasicMaterial color={[4, 3, 2]} toneMapped={false} />
          </mesh>
        </group>
      </group>
      <spotLight
        position={[0.65, DESK_Y + 0.54, -0.51]}
        target={target}
        angle={0.85}
        penumbra={0.9}
        intensity={7}
        distance={2.6}
        decay={1.3}
        color="#ffc98f"
      />
    </group>
  )
}

/* Sansevieria en maceta de cerámica */
export function Plant({ position = [-0.98, DESK_Y, -0.36], scale = 1 }) {
  const pot = useMemo(() => {
    const p = [
      [0, 0],
      [0.05, 0],
      [0.062, 0.03],
      [0.066, 0.12],
      [0.06, 0.12],
      [0.058, 0.11],
      [0, 0.11],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(p, 40)
  }, [])
  const leaves = useMemo(() => {
    const r = (i) => (Math.sin(i * 91.7) + 1) / 2
    return Array.from({ length: 11 }, (_, i) => ({
      ry: (i / 11) * Math.PI * 2 + r(i),
      tilt: 0.08 + r(i + 3) * 0.28,
      h: 0.2 + r(i + 7) * 0.16,
      off: 0.012 + r(i + 1) * 0.02,
      c: i % 3 === 0 ? '#2f6b4f' : i % 3 === 1 ? '#245a42' : '#3b7a57',
    }))
  }, [])
  return (
    <group position={position} scale={scale}>
      <mesh geometry={pot} castShadow>
        <meshPhysicalMaterial color="#d9d4ca" roughness={0.6} clearcoat={0.3} />
      </mesh>
      <mesh position={[0, 0.108, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.058, 32]} />
        <meshStandardMaterial color="#2a1d14" roughness={1} />
      </mesh>
      {leaves.map((l, i) => (
        <group key={i} position={[0, 0.105, 0]} rotation={[0, l.ry, 0]}>
          <mesh position={[l.off, l.h / 2, 0]} rotation={[0, 0, -l.tilt]} scale={[1, 1, 0.22]} castShadow>
            <coneGeometry args={[0.018, l.h, 6]} />
            <meshStandardMaterial color={l.c} roughness={0.55} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Pared: estante con libros y cuadro                                  */
/* ------------------------------------------------------------------ */
export function WallDecor() {
  const art = useMemo(() => poster(), [])
  const books = [
    { w: 0.03, h: 0.2, c: '#0e7490' },
    { w: 0.025, h: 0.22, c: '#d6d3d1' },
    { w: 0.035, h: 0.19, c: '#b45309' },
    { w: 0.022, h: 0.21, c: '#1f2937' },
    { w: 0.03, h: 0.18, c: '#334155' },
  ]
  const placed = books.reduce((acc, b) => {
    const prev = acc[acc.length - 1]
    const x = prev ? prev.x + prev.w / 2 + 0.003 + b.w / 2 : -0.22 + b.w / 2
    return [...acc, { ...b, x }]
  }, [])
  return (
    <group>
      {/* Estante flotante */}
      <group position={[-0.8, 1.36, -1.08]}>
        <RoundedBox args={[0.6, 0.025, 0.2]} radius={0.004} castShadow receiveShadow>
          <meshStandardMaterial color="#4a2f1f" roughness={0.6} />
        </RoundedBox>
        {placed.map((b, i) => (
          <RoundedBox key={i} args={[b.w, b.h, 0.15]} radius={0.003} position={[b.x, b.h / 2 + 0.0125, 0]} castShadow>
            <meshStandardMaterial color={b.c} roughness={0.8} />
          </RoundedBox>
        ))}
        <RoundedBox args={[0.035, 0.17, 0.15]} radius={0.003} position={[-0.02, 0.095, 0]} rotation={[0, 0, -0.32]} castShadow>
          <meshStandardMaterial color="#9f1239" roughness={0.8} />
        </RoundedBox>
        <Plant position={[0.18, 0.0125, 0]} scale={0.6} />
      </group>

      {/* Cuadro */}
      <group position={[0.6, 1.64, -1.185]}>
        <RoundedBox args={[0.34, 0.44, 0.02]} radius={0.003} castShadow>
          <meshStandardMaterial color="#0f1115" roughness={0.5} />
        </RoundedBox>
        <mesh position={[0, 0, 0.0105]}>
          <planeGeometry args={[0.3, 0.4]} />
          <meshStandardMaterial color="#f5f1e8" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0, 0.011]}>
          <planeGeometry args={[0.24, 0.32]} />
          <meshStandardMaterial map={art} roughness={0.8} />
        </mesh>
      </group>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* Cables: espiral del teclado y alimentación del monitor              */
/* ------------------------------------------------------------------ */
export function Cables() {
  const { keyboard, coil, power } = useMemo(() => {
    const y = DESK_Y + 0.004
    const keyboard = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.07, y + 0.008, 0.012),
      new THREE.Vector3(-0.08, y, -0.03),
      new THREE.Vector3(-0.15, y, -0.12),
      new THREE.Vector3(-0.2, y, -0.2),
    ])
    // tramo en espiral (cable "coiled" de teclado mecánico)
    const pts = []
    const a = new THREE.Vector3(-0.2, y + 0.006, -0.2)
    const b = new THREE.Vector3(-0.12, y + 0.006, -0.33)
    for (let i = 0; i <= 260; i++) {
      const t = i / 260
      const p = a.clone().lerp(b, t)
      const ang = t * Math.PI * 2 * 22
      pts.push(new THREE.Vector3(p.x + Math.cos(ang) * 0.0055, p.y + Math.sin(ang) * 0.0055, p.z))
    }
    const coil = new THREE.CatmullRomCurve3(pts)
    const power = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, y + 0.004, -0.36),
      new THREE.Vector3(0.05, y, -0.45),
      new THREE.Vector3(0.08, y - 0.01, -0.5),
      new THREE.Vector3(0.1, y - 0.2, -0.53),
      new THREE.Vector3(0.12, 0.1, -0.56),
    ])
    return { keyboard, coil, power }
  }, [])
  const mat = <meshStandardMaterial color="#e9e5dc" roughness={0.6} />
  return (
    <group>
      <mesh castShadow>
        <tubeGeometry args={[keyboard, 40, 0.0022, 8]} />
        {mat}
      </mesh>
      <mesh castShadow>
        <tubeGeometry args={[coil, 900, 0.0016, 6]} />
        {mat}
      </mesh>
      <mesh>
        <tubeGeometry args={[power, 40, 0.0028, 8]} />
        <meshStandardMaterial color="#0d0e11" roughness={0.5} />
      </mesh>
    </group>
  )
}
