import quotidiaImg from '../assets/projects/quotidia.webp'
import riftImg from '../assets/projects/rift-shooter.webp'
// Logos: Devicon (MIT) · SQL: icono propio
import javaLogo from '../assets/logos/java.svg'
import pythonLogo from '../assets/logos/python.svg'
import sqlLogo from '../assets/logos/sql.svg'
import kotlinLogo from '../assets/logos/kotlin.svg'
import swiftLogo from '../assets/logos/swift.svg'
import phpLogo from '../assets/logos/php.svg'
import csharpLogo from '../assets/logos/csharp.svg'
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
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'proyectos', label: 'Proyectos' },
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
  { name: 'Kotlin', logo: kotlinLogo, status: 'aprendiendo', color: '#8b5cf6', text: 'Android con Jetpack Compose' },
  { name: 'Swift', logo: swiftLogo, status: 'aprendiendo', color: '#f05138', text: 'Apps para iOS' },
  { name: 'PHP', logo: phpLogo, status: 'aprendiendo', color: '#6366f1', text: 'Web en el servidor' },
  { name: 'C#', logo: csharpLogo, status: 'aprendiendo', color: '#9b4f96', text: 'Aplicaciones con .NET' },
]

// Herramientas y tecnologías con las que he trabajado
export const tools = [
  'Spring Boot', 'Git', 'GitHub', 'MongoDB', 'Odoo', 'JavaScript', 'HTML5', 'CSS3', 'Three.js',
  'JUnit', 'Mockito', 'Supabase', 'Vercel', 'PWA', 'Trello', 'VS Code',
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
