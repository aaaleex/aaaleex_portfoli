import quotidiaImg from '../assets/projects/quotidia.webp'
import riftImg from '../assets/projects/rift-shooter.webp'
import pythonGameImg from '../assets/projects/python-game.svg'
import cartesImg from '../assets/projects/joc-cartes.svg'
import jarvisImg from '../assets/projects/jarvis-control.svg'
import gestosImg from '../assets/projects/control-gestos.webp'
import odooImg from '../assets/projects/odoo-biblioteca.svg'
// Logos: Devicon (MIT) · SQL: icono propio
import javaLogo from '../assets/logos/java.svg'
import pythonLogo from '../assets/logos/python.svg'
import sqlLogo from '../assets/logos/sql.svg'
import kotlinLogo from '../assets/logos/kotlin.svg'
import swiftLogo from '../assets/logos/swift.svg'
import phpLogo from '../assets/logos/php.svg'
import csharpLogo from '../assets/logos/csharp.svg'
import htmlLogo from '../assets/logos/html5.svg'
import cssLogo from '../assets/logos/css.svg'
import jsLogo from '../assets/logos/javascript.svg'
import markdownLogo from '../assets/logos/markdown.svg'
import bashLogo from '../assets/logos/bash.svg'
import windowsLogo from '../assets/logos/windows.svg'
import macosLogo from '../assets/logos/macos.svg'
import linuxLogo from '../assets/logos/linux.svg'
import flagES from '../assets/flags/es.svg'
import flagCA from '../assets/flags/ca.svg'
import flagGB from '../assets/flags/gb.svg'

// Todo el contenido del CV vive aquí: cambia textos, fechas o enlaces sin tocar los componentes.

export const profile = {
  name: 'Àlex Angulo Valdés',
  shortName: 'Àlex Angulo',
  initials: 'ÀA',
  role: 'Desarrollador de Aplicaciones Multiplataforma',
  location: 'Castelldefels, Barcelona',
  email: 'alex.angulo.valdes@gmail.com',
  github: 'https://github.com/aaaleex',
  githubUser: 'aaaleex',
  linkedin: 'https://www.linkedin.com/in/%C3%A0lex-angulo-vald%C3%A9s-a45094389/',
  cvPdf: 'cv-alex-angulo.pdf',
}

export const nav = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'contacto', label: 'Contacto' },
]

export const about = [
  'Estudio el CFGS de Desarrollo de Aplicaciones Multiplataforma en La Salle Gràcia (Barcelona). Trabajo con Java, Python y SQL, y ahora mismo estoy aprendiendo Kotlin, Swift, PHP y C#.',
  'Fuera de clase construyo proyectos propios centrados en interfaces interactivas: una PWA para organizar el día a día como estudiante y un shooter 3D que corre en el navegador con Three.js. Soy responsable, me adapto rápido y disfruto trabajando en equipo.',
]

// Lenguajes de programación. status: 'uso' (ya lo uso con soltura) | 'aprendiendo' (este curso)
export const codeLanguages = [
  { name: 'Java', logo: javaLogo, status: 'uso', color: '#f97316', text: 'POO, APIs REST con Spring Boot y tests con JUnit.' },
  { name: 'Python', logo: pythonLogo, status: 'uso', color: '#3b82f6', text: 'Scripts, un juego con Pygame y herramientas para Blender.' },
  { name: 'SQL', logo: sqlLogo, status: 'uso', color: '#0ea5e9', text: 'Bases de datos relacionales y consultas. También MongoDB.' },
  { name: 'HTML5', logo: htmlLogo, status: 'uso', color: '#e34f26', text: 'Estructura de páginas web semánticas.' },
  { name: 'CSS', logo: cssLogo, status: 'uso', color: '#2563eb', text: 'Maquetación, diseño responsive y animaciones.' },
  { name: 'JavaScript', logo: jsLogo, status: 'uso', color: '#eab308', text: 'Webs interactivas y PWAs como Quotidia.' },
  { name: 'Markdown', logo: markdownLogo, status: 'uso', color: '#52525b', text: 'Documentación y READMEs de mis proyectos.' },
  { name: 'Bash', logo: bashLogo, status: 'uso', color: '#16a34a', text: 'Terminal y scripts para automatizar tareas.' },
  { name: 'Kotlin', logo: kotlinLogo, status: 'aprendiendo', color: '#8b5cf6', text: 'Android con Jetpack Compose' },
  { name: 'Swift', logo: swiftLogo, status: 'aprendiendo', color: '#f05138', text: 'Apps para iOS' },
  { name: 'PHP', logo: phpLogo, status: 'aprendiendo', color: '#6366f1', text: 'Web en el servidor' },
  { name: 'C#', logo: csharpLogo, status: 'aprendiendo', color: '#9b4f96', text: 'Aplicaciones con .NET' },
]

// Sistemas operativos con los que trabajo
export const systems = [
  { name: 'Windows', logo: windowsLogo, color: '#0078d4', text: 'Mi sistema del día a día.' },
  { name: 'macOS', logo: macosLogo, color: '#52525b', text: 'Desarrollo para Apple con Swift.' },
  { name: 'Linux', logo: linuxLogo, color: '#eab308', text: 'Servidores, terminal y Ubuntu.' },
]

// Herramientas y tecnologías con las que he trabajado
// Logos de Devicon; los que no tienen logo se muestran solo con el nombre
const toolLogos = import.meta.glob('../assets/tools/*.svg', { eager: true, import: 'default' })
const tl = (n) => toolLogos[`../assets/tools/${n}.svg`]
export const tools = [
  { name: 'Spring Boot', logo: tl('spring') },
  { name: 'Git', logo: tl('git') },
  { name: 'GitHub', logo: tl('github'), mono: true },
  { name: 'MongoDB', logo: tl('mongodb') },
  { name: 'Odoo' },
  { name: 'JavaScript', logo: tl('javascript') },
  { name: 'HTML5', logo: tl('html5') },
  { name: 'CSS3', logo: tl('css3') },
  { name: 'Three.js', logo: tl('threejs'), mono: true },
  { name: 'JUnit', logo: tl('junit') },
  { name: 'Mockito' },
  { name: 'Supabase', logo: tl('supabase') },
  { name: 'Vercel', logo: tl('vercel'), mono: true },
  { name: 'PWA' },
  { name: 'Trello', logo: tl('trello') },
  { name: 'VS Code', logo: tl('vscode') },
]

// Idiomas
export const languages = [
  { code: 'ES', flag: flagES, country: 'España', name: 'Castellano', level: 'Nativo' },
  { code: 'CA', flag: flagCA, country: 'Cataluña', name: 'Català', level: 'Nativo' },
  { code: 'EN', flag: flagGB, country: 'Reino Unido', name: 'English', level: 'B1 · Intermedio' },
]

export const studies = [
  {
    period: '2025 — actualidad',
    title: 'CFGS Desarrollo de Aplicaciones Multiplataforma',
    place: 'La Salle Gràcia · Barcelona',
    text: 'Programación, bases de datos, desarrollo de interfaces, módulos de Odoo y testing.',
  },
  {
    period: '2023 — 2025',
    title: 'Bachillerato Tecnológico',
    place: 'Sant Gabriel · Viladecans',
    text: 'Itinerario científico-tecnológico.',
  },
]

export const projects = [
  {
    title: 'Quotidia',
    type: 'Proyecto personal',
    highlights: [
      'Funciona sin conexión: los datos se guardan en el propio dispositivo.',
      'Sincronización opcional en la nube con Supabase.',
      'Instalable como app (PWA) y versión de escritorio con Electron.',
    ],
    tagline: 'Tu día, en orden',
    text: 'PWA de organización personal y académica: tareas, horario, hábitos y recordatorios. Funciona sin conexión y sin cuenta; con cuenta sincroniza en la nube.',
    stack: ['JavaScript', 'PWA', 'localStorage', 'Supabase', 'Electron'],
    image: quotidiaImg,
    demo: 'https://quotidia.vercel.app',
    github: null, // repositorio privado
  },
  {
    title: 'Jarvis Control',
    type: 'Proyecto personal',
    highlights: [
      'App del móvil (PWA) que manda órdenes al PC al instante con Supabase Realtime, sin abrir puertos.',
      'Jarvis del PC en Python: abre apps y webs, coloca ventanas en cada pantalla, escenas, volumen y recordatorios.',
      'IA local opcional con Ollama para entender órdenes en lenguaje natural, y modo con voz y orbe 3D.',
    ],
    tagline: 'Tu PC, desde el móvil',
    text: 'Asistente para Windows que controlas desde el móvil: le escribes «abre Spotify en la pantalla 2» o «modo estudio» y el PC lo hace. La app y el PC se comunican a través de Supabase.',
    stack: ['Python', 'JavaScript', 'PWA', 'Supabase', 'Ollama'],
    image: jarvisImg,
    demo: 'https://jarvis-control-ten.vercel.app',
    github: null, // repositorio privado
  },
  {
    title: 'control-gestos',
    type: 'Proyecto personal',
    highlights: [
      'Reconoce la mano con la webcam (MediaPipe, 21 puntos): poses, secuencias y movimientos como deslizar.',
      'Más de 50 acciones (ventanas, música, volumen, navegador, capturas) y acciones de varios pasos.',
      'Modo pantalla: la mano hace de ratón. Y un asistente para grabar tus propios gestos.',
    ],
    tagline: 'Controla tu PC con la mano',
    text: 'Programa gratuito y de código abierto para Windows: cierras el puño y se esconden las ventanas, subes el volumen o cambias de canción sin tocar el teclado. Todo se procesa en local; nunca se guarda ninguna imagen de la cámara.',
    stack: ['Python', 'MediaPipe', 'PySide6', 'Windows'],
    image: gestosImg,
    demo: 'https://control-gestos.vercel.app',
    github: 'https://github.com/aaaleex/control-gestos',
  },
  {
    title: 'Rift Shooter',
    type: 'Proyecto personal',
    highlights: [
      'Arenas por rondas con IA de enemigos y varias armas.',
      'Render 3D en el navegador con Three.js y sonido con WebAudio.',
      'Pipeline propio: scripts de Python que exportan los modelos desde Blender.',
    ],
    tagline: 'Polvo y Plomo',
    text: 'FPS de arenas por rondas ambientado en el Salvaje Oeste, en el navegador. IA de enemigos, sistema de armas y pipeline de assets con Python + Blender.',
    stack: ['Three.js', 'JavaScript', 'WebAudio', 'Python · bpy'],
    image: riftImg,
    demo: 'https://rift-shooter.vercel.app',
    github: 'https://github.com/aaaleex/Rift-Shooter',
  },
  {
    title: 'Módulo Odoo · Biblioteca',
    type: 'Proyecto de clase · DAM',
    highlights: [
      'Tres modelos relacionados en Python: libros, socios y préstamos (One2many / Many2one).',
      'Validaciones de ISBN, DNI, teléfono y fechas, y claves únicas para no repetir registros.',
      'Vistas en XML, menú propio, permisos de acceso y datos de ejemplo para probarlo al instalar.',
    ],
    tagline: 'ERP a medida',
    text: 'Módulo para Odoo 18 que gestiona una biblioteca: los libros con su género y disponibilidad, los socios y los préstamos con sus fechas de devolución. Se instala como una app más del ERP.',
    stack: ['Odoo', 'Python', 'XML'],
    image: odooImg,
    demo: null,
    github: 'https://github.com/aaaleex/odoo-module',
  },
  {
    title: 'Python Game',
    type: 'Proyecto de clase · 2025–26',
    highlights: [
      'Bucle de juego y control de eventos con Pygame.',
      'Mecánicas de juego programadas desde cero.',
    ],
    tagline: 'Videojuego con Pygame',
    text: 'Videojuego interactivo hecho con Python y Pygame, centrado en el control de eventos y las mecánicas de juego. Proyecto de clase del curso 2025–26.',
    stack: ['Python', 'Pygame'],
    image: pythonGameImg,
    demo: null,
    github: 'https://github.com/aaaleex/python-platformer-game',
  },
  {
    title: 'Joc de Cartes Pokémon',
    type: 'Proyecto de clase',
    highlights: [
      'Clase abstracta Entitat con herencia y polimorfismo.',
      'Tres especializaciones, cada una con su ataque.',
      'Subida de nivel al ganar un combate.',
    ],
    tagline: 'POO en Java',
    text: 'Juego de combate por consola con herencia y polimorfismo: una clase abstracta Entitat y sus especializaciones Bulbasaur, Charmander y Squirtle, que suben de nivel.',
    stack: ['Java', 'POO', 'Clases abstractas'],
    image: cartesImg,
    demo: null,
    github: 'https://github.com/aaaleex/Joc-Cartes-Pokemon',
  },
]
