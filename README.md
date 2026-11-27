# Portfolio · Àlex Angulo Valdés

Currículum web interactivo: secuencia fotorrealista de un escritorio que hace zoom al monitor con el scroll → CV editorial.

**Stack:** React 19 · Vite · Tailwind CSS v4 · GSAP ScrollTrigger · Lenis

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
npm install gsap @gsap/react lenis \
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
| Secuencia del hero (151 fotogramas) | `public/assets/hero/frame_0001.webp` … `frame_0151.webp` |
| Lógica del hero por scroll | `src/components/hero/HeroSequence.jsx` |

## Cómo funciona

1. **Hero** — `HeroSequence` fija la sección (`pin: true`) y dibuja en un `<canvas>` a pantalla completa uno de los
   151 fotogramas según el scroll (GSAP ScrollTrigger con `scrub`). Al bajar avanza y al subir rebobina. Cada
   fotograma se pinta con comportamiento `object-fit: cover`, así que encaja en escritorio y en móvil.
2. **Precarga** — se carga primero `frame_0001.webp` (se pinta al momento) y después el resto, con un indicador de
   progreso discreto. Si aún no ha llegado un fotograma, se muestra el anterior más cercano.
3. **Transición** — del 85 % al 100 % del tramo el canvas se amplía (`scale: 1.15`) y se funde (`opacity: 0`). En
   pantallas anchas aparece debajo la cabecera real; en móvil la cabecera va justo después.

## Créditos

- Logos de lenguajes: [Devicon](https://devicon.dev) (MIT).
