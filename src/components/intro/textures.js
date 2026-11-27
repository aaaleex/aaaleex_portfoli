import * as THREE from 'three'

// Texturas generadas por código (sin descargar imágenes): madera, yeso, fieltro y un póster.

function rng(seed = 1) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d')]
}

function toTexture(canvas, { srgb = true, repeat = [1, 1] } = {}) {
  const t = new THREE.CanvasTexture(canvas)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(...repeat)
  t.anisotropy = 8
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  return t
}

/** Nogal: vetas largas onduladas + poros. Devuelve { map, roughnessMap }. */
export function walnut() {
  const W = 2048
  const H = 512
  const [c, g] = makeCanvas(W, H)
  const [r, rg] = makeCanvas(W, H)
  const rand = rng(7)

  const grad = g.createLinearGradient(0, 0, 0, H)
  grad.addColorStop(0, '#4a2f1f')
  grad.addColorStop(0.5, '#5a3925')
  grad.addColorStop(1, '#43291b')
  g.fillStyle = grad
  g.fillRect(0, 0, W, H)
  rg.fillStyle = '#8c8c8c'
  rg.fillRect(0, 0, W, H)

  // Vetas
  for (let i = 0; i < 260; i++) {
    const y0 = rand() * H
    const amp = 4 + rand() * 18
    const freq = 0.002 + rand() * 0.004
    const phase = rand() * Math.PI * 2
    const dark = rand() < 0.6
    g.strokeStyle = dark ? `rgba(30,16,8,${0.12 + rand() * 0.25})` : `rgba(140,95,60,${0.06 + rand() * 0.12})`
    g.lineWidth = 0.6 + rand() * 2.4
    rg.strokeStyle = dark ? 'rgba(200,200,200,0.25)' : 'rgba(90,90,90,0.25)'
    rg.lineWidth = g.lineWidth
    g.beginPath()
    rg.beginPath()
    for (let x = 0; x <= W; x += 8) {
      const y = y0 + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 3.1 + phase) * amp * 0.25
      if (x === 0) {
        g.moveTo(x, y)
        rg.moveTo(x, y)
      } else {
        g.lineTo(x, y)
        rg.lineTo(x, y)
      }
    }
    g.stroke()
    rg.stroke()
  }
  // Poros
  for (let i = 0; i < 9000; i++) {
    const x = rand() * W
    const y = rand() * H
    g.fillStyle = `rgba(20,10,5,${rand() * 0.35})`
    g.fillRect(x, y, 2 + rand() * 6, 1)
  }
  return {
    map: toTexture(c),
    roughnessMap: toTexture(r, { srgb: false }),
    normalMap: normalFrom(c, { strength: 3, size: 1024 }),
  }
}

/** Ruido fino reutilizable (yeso de pared, fieltro, suelo). */
export function noise({ size = 512, base = '#1a1f29', spread = 18, seed = 3, repeat = [1, 1], streaks = false }) {
  const [c, g] = makeCanvas(size, size)
  const img = g.createImageData(size, size)
  const rand = rng(seed)
  const col = new THREE.Color(base)
  for (let i = 0; i < size * size; i++) {
    const n = (rand() - 0.5) * spread
    img.data[i * 4] = THREE.MathUtils.clamp(col.r * 255 + n, 0, 255)
    img.data[i * 4 + 1] = THREE.MathUtils.clamp(col.g * 255 + n, 0, 255)
    img.data[i * 4 + 2] = THREE.MathUtils.clamp(col.b * 255 + n, 0, 255)
    img.data[i * 4 + 3] = 255
  }
  g.putImageData(img, 0, 0)
  if (streaks) {
    for (let i = 0; i < 40; i++) {
      g.fillStyle = `rgba(0,0,0,${rand() * 0.15})`
      g.fillRect(0, rand() * size, size, 1 + rand() * 6)
    }
  }
  return toTexture(c, { repeat })
}

/** Póster abstracto para el cuadro de la pared. */
export function poster() {
  const [c, g] = makeCanvas(600, 800)
  g.fillStyle = '#0d1117'
  g.fillRect(0, 0, 600, 800)
  const sun = g.createRadialGradient(300, 330, 10, 300, 330, 220)
  sun.addColorStop(0, '#fbbf24')
  sun.addColorStop(0.55, '#f97316')
  sun.addColorStop(1, 'rgba(249,115,22,0)')
  g.fillStyle = sun
  g.beginPath()
  g.arc(300, 330, 220, 0, Math.PI * 2)
  g.fill()
  for (let i = 0; i < 14; i++) {
    g.fillStyle = `rgba(13,17,23,${0.5 + i * 0.03})`
    g.fillRect(0, 380 + i * 22, 600, 8 + i * 0.6)
  }
  g.fillStyle = '#22d3ee'
  g.fillRect(60, 700, 120, 4)
  g.fillStyle = '#e2e8f0'
  g.font = '600 34px sans-serif'
  g.fillText('HELLO, WORLD', 60, 680)
  return toTexture(c)
}

/** Halo radial para "lavar" la pared con la luz LED trasera. */
export function glow(color = '#22d3ee') {
  const [c, g] = makeCanvas(256, 256)
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  const col = new THREE.Color(color)
  const rgb = `${Math.round(col.r * 255)},${Math.round(col.g * 255)},${Math.round(col.b * 255)}`
  grd.addColorStop(0, `rgba(${rgb},0.9)`)
  grd.addColorStop(0.4, `rgba(${rgb},0.35)`)
  grd.addColorStop(1, `rgba(${rgb},0)`)
  g.fillStyle = grd
  g.fillRect(0, 0, 256, 256)
  return toTexture(c)
}

/**
 * Mapa de normales a partir de la luminancia de un canvas (relieve de vetas, poros, fibras).
 * Da a la madera, el yeso y el fieltro un relieve que reacciona a la luz.
 */
export function normalFrom(canvas, { strength = 2, repeat = [1, 1], size = 512 } = {}) {
  const [c, g] = makeCanvas(size, size * (canvas.height / canvas.width))
  g.drawImage(canvas, 0, 0, c.width, c.height)
  const { width: w, height: h } = c
  const src = g.getImageData(0, 0, w, h).data
  const out = g.createImageData(w, h)
  const lum = (x, y) => {
    const i = (((y + h) % h) * w + ((x + w) % w)) * 4
    return (src[i] * 0.299 + src[i + 1] * 0.587 + src[i + 2] * 0.114) / 255
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (lum(x + 1, y) - lum(x - 1, y)) * strength
      const dy = (lum(x, y + 1) - lum(x, y - 1)) * strength
      const len = Math.hypot(dx, dy, 1)
      const i = (y * w + x) * 4
      out.data[i] = ((-dx / len) * 0.5 + 0.5) * 255
      out.data[i + 1] = ((dy / len) * 0.5 + 0.5) * 255
      out.data[i + 2] = ((1 / len) * 0.5 + 0.5) * 255
      out.data[i + 3] = 255
    }
  }
  g.putImageData(out, 0, 0)
  return toTexture(c, { srgb: false, repeat })
}
