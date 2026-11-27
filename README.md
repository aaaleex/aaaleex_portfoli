# Portfolio · Àlex Angulo Valdés

Currículum web interactivo: escritorio 3D → zoom al monitor con el scroll → CV editorial en 2D.

**Stack:** React 19 · Vite · Tailwind CSS v4 · Three.js (@react-three/fiber + drei) · GSAP ScrollTrigger

## Arrancar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build         # genera /dist para desplegar (Vercel, Netlify…)
npm run build:single  # genera dist-single/index.html: un solo archivo con todo dentro
```

Si creas el proyecto desde cero, estas son las dependencias:

```bash
npm create vite@latest portfolio -- --template react
cd portfolio
npm install three @react-three/fiber @react-three/drei gsap @gsap/react \
  @fontsource-variable/inter @fontsource-variable/space-grotesk @fontsource/jetbrains-mono
npm install -D tailwindcss @tailwindcss/vite
```

## Dónde tocar

| Qué | Archivo |
| --- | --- |
| Textos, fechas, proyectos, enlaces, foto | `src/data/profile.js` |
| Foto de la acreditación | `src/assets/badge-photo.webp` |
| Acreditación con cinta | `src/components/hero/Badge.jsx` |
| PDF del CV | `public/cv-alex-angulo.pdf` (sustitúyelo por el tuyo) |
| Capturas de proyectos | `src/assets/projects/` |
| Tamaño del monitor, cámara y fases del scroll | `src/components/intro/config.js` |
| Objetos del escritorio | `src/components/intro/DeskProps.jsx` |

## Cómo funciona

1. **Escena 1** — `Intro3D` fija la sección (`pin: true`) y pinta el escritorio. La cabecera del monitor es HTML real
   (`<Html transform>` de drei) maquetado a 2520×1080 px, por eso el texto se ve nítido. El ratón mueve la cámara (paralaje).
2. **Escena 2** — un timeline de GSAP con `scrub: 1` lleva `progress.p` de 0 a 1; `CameraRig` interpola posición y
   objetivo de la cámara hasta que la pantalla llena el viewport y los marcos quedan fuera.
3. **Escena 3** — se funde con la misma cabecera en 2D (mismas medidas en unidades `cqh`, así coinciden), el canvas
   pasa a `frameloop="never"` y se oculta para liberar GPU, y empieza el cuerpo claro (`#F8F9FA` / `#111827`).

**Móvil / tablet / sin WebGL / "reducir movimiento":** `useExperienceMode` salta el 3D; se muestra la cabecera 2D con una
acreditación y three.js ni siquiera se descarga.

## Créditos

- Logos de lenguajes: [Devicon](https://devicon.dev) (MIT).
- Entorno de iluminación: HDRI «lebombo» de Poly Haven (CC0).
