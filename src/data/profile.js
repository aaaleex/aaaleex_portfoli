import quotidiaImg from '../assets/projects/quotidia.webp'
import riftImg from '../assets/projects/rift-shooter.webp'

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
  { id: 'estudios', label: 'Estudios' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'proyectos', label: 'Proyectos' },
]

export const about = [
  'Estudio el CFGS de Desarrollo de Aplicaciones Multiplataforma en La Salle Gràcia (Barcelona). Trabajo con Java, Python y SQL, y ahora mismo estoy aprendiendo Kotlin, Swift, PHP y C#.',
  'Fuera de clase construyo proyectos propios centrados en interfaces interactivas: una PWA para organizar el día a día como estudiante y un shooter 3D que corre en el navegador con Three.js. Soy responsable, me adapto rápido y disfruto trabajando en equipo.',
]

// Lenguajes que ya uso con soltura
export const coreSkills = [
  {
    name: 'Java',
    tag: 'Lenguaje principal',
    text: 'Programación orientada a objetos, APIs REST con Spring Boot y tests con JUnit y Mockito.',
    color: '#f97316',
  },
  {
    name: 'Python',
    tag: 'Scripts',
    text: 'Scripts y herramientas propias, como la exportación de modelos 3D con Blender (bpy) de Rift Shooter.',
    color: '#facc15',
  },
  {
    name: 'SQL',
    tag: 'Bases de datos',
    text: 'Diseño de bases de datos relacionales y consultas. También he trabajado con MongoDB.',
    color: '#38bdf8',
  },
]

// Lo que estoy aprendiendo este curso
export const learningSkills = [
  { name: 'Kotlin', text: 'Apps Android con Jetpack Compose', color: '#a78bfa' },
  { name: 'Swift', text: 'Desarrollo para iOS', color: '#fb7185' },
  { name: 'PHP', text: 'Desarrollo web en servidor', color: '#818cf8' },
  { name: 'C#', text: 'Aplicaciones con .NET', color: '#4ade80' },
]

// Herramientas y tecnologías con las que he trabajado
export const tools = [
  'Spring Boot', 'Git', 'GitHub', 'MongoDB', 'Odoo', 'JavaScript', 'HTML5', 'CSS3', 'Three.js',
  'JUnit', 'Mockito', 'Supabase', 'Vercel', 'PWA', 'Trello', 'VS Code',
]

export const languages = [
  { name: 'Castellano', level: 'Nativo' },
  { name: 'Català', level: 'Nativo' },
  { name: 'English', level: 'B1' },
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
    tagline: 'Tu día, en orden',
    text: 'PWA de organización personal y académica: tareas, horario, hábitos y recordatorios. Funciona sin conexión y sin cuenta; con cuenta sincroniza en la nube.',
    stack: ['JavaScript', 'PWA', 'localStorage', 'Supabase', 'Electron'],
    image: quotidiaImg,
    demo: 'https://quotidia.vercel.app',
    github: null, // repositorio privado
  },
  {
    title: 'Rift Shooter',
    tagline: 'Polvo y Plomo',
    text: 'FPS de arenas por rondas ambientado en el Salvaje Oeste, en el navegador. IA de enemigos, sistema de armas y pipeline de assets con Python + Blender.',
    stack: ['Three.js', 'JavaScript', 'WebAudio', 'Python · bpy'],
    image: riftImg,
    demo: null,
    github: 'https://github.com/aaaleex/Rift-Shooter',
  },
  {
    title: 'Python Game',
    tagline: 'Videojuego con Pygame',
    text: 'Videojuego interactivo hecho con Python y Pygame, centrado en el control de eventos y las mecánicas de juego. Proyecto de clase del curso 2025–26.',
    stack: ['Python', 'Pygame'],
    image: null,
    code: 'while running:\n  for event in pygame.event.get():\n    if event.type == pygame.QUIT:\n      running = False\n\n  player.update(keys)\n  screen.fill(BG)\n  pygame.display.flip()',
    demo: null,
    github: 'https://github.com/La-Salle-Gracia-FP/25-26-python-game-alexangulovaldes-del',
  },
  {
    title: 'Joc de Cartes Pokémon',
    tagline: 'POO en Java',
    text: 'Juego de combate por consola con herencia y polimorfismo: una clase abstracta Entitat y sus especializaciones Bulbasaur, Charmander y Squirtle, que suben de nivel.',
    stack: ['Java', 'POO', 'Clases abstractas'],
    image: null,
    code: 'public class Charmander extends Entitat {\n  private int dany = 30;\n\n  @Override\n  public void atacar(Entitat objectiu) {\n    objectiu.rebreDany(dany);\n    if (objectiu.getPuntsVida() == 0)\n      pujarNivell();\n  }\n}',
    demo: null,
    github: 'https://github.com/aaaleex/Joc-Cartes-Pokemon',
  },
]
