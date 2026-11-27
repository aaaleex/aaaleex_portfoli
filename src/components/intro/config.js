// Medidas de la escena en metros. La pantalla es ultrapanorámica 21:9.
export const SCREEN = {
  width: 0.92,
  height: 0.394,
  center: [0, 1.075, -0.3],
}

// La cabecera HTML se maqueta a este tamaño en px y drei la escala a SCREEN.width.
// Cuanto mayor es, más nítido se ve el texto cuando la cámara está pegada al monitor.
export const SCREEN_PX = { width: 2520, height: 1080 }

// drei <Html transform>: 1 unidad del mundo = 400 / distanceFactor px
export const DISTANCE_FACTOR = (400 * SCREEN.width) / SCREEN_PX.width

export const CAMERA = {
  fov: 35,
  start: { position: [0.36, 1.34, 1.68], target: [0, 1.0, -0.3] },
}

// Reparto del scroll del tramo fijado (0 → 1)
export const PHASES = {
  zoomEnd: 0.84, // la cámara termina de entrar en el monitor
  overlayStart: 0.86, // empieza el fundido a la cabecera 2D (ya alineada píxel a píxel)
  overlayEnd: 0.95,
}
