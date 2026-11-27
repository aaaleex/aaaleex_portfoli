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

// Lenguajes de programación. status: 'uso' (ya lo uso con soltura) | 'aprendiendo' (este curso)
// Cada uno se muestra como un archivo en el editor de la sección Habilidades.
export const codeLanguages = [
  {
    name: 'Java',
    file: 'Hola.java',
    ext: 'JV',
    status: 'uso',
    color: '#f97316',
    text: 'Programación orientada a objetos, APIs REST con Spring Boot y tests con JUnit y Mockito.',
    code: `public class Hola {
  public static void main(String[] args) {
    Scanner scanner = new Scanner(System.in);
    String nombre = scanner.nextLine();
    System.out.println("Hola, " + nombre);
  }
}`,
  },
  {
    name: 'Python',
    file: 'oleada.py',
    ext: 'PY',
    status: 'uso',
    color: '#facc15',
    text: 'Scripts y herramientas propias, un videojuego con Pygame y la exportación de modelos 3D con Blender.',
    code: `def puntuacion(enemigos):
    return sum(e.puntos for e in enemigos if e.derrotado)

# muestra la puntuación de la ronda
print(f"Puntos: {puntuacion(oleada)}")`,
  },
  {
    name: 'SQL',
    file: 'consulta.sql',
    ext: 'SQL',
    status: 'uso',
    color: '#38bdf8',
    text: 'Diseño de bases de datos relacionales y consultas. También he trabajado con MongoDB.',
    code: `SELECT a.nombre, COUNT(m.id) AS modulos
FROM alumnos a
JOIN matriculas m ON m.alumno_id = a.id
GROUP BY a.nombre
ORDER BY modulos DESC;`,
  },
  {
    name: 'Kotlin',
    file: 'Saludo.kt',
    ext: 'KT',
    status: 'aprendiendo',
    color: '#a78bfa',
    text: 'Apps Android con Jetpack Compose en Desarrollo de interfaces.',
    code: `@Composable
fun Saludo(nombre: String) {
    Text(text = "Hola, $nombre!")
}`,
  },
  {
    name: 'Swift',
    file: 'ContentView.swift',
    ext: 'SW',
    status: 'aprendiendo',
    color: '#fb7185',
    text: 'Primeros pasos en desarrollo para iOS con SwiftUI.',
    code: `struct ContentView: View {
    var body: some View {
        Text("Hola, mundo")
    }
}`,
  },
  {
    name: 'PHP',
    file: 'index.php',
    ext: 'PHP',
    status: 'aprendiendo',
    color: '#818cf8',
    text: 'Desarrollo web en el servidor.',
    code: `<?php
$nombre = $_GET['nombre'] ?? 'mundo';
echo "Hola, " . htmlspecialchars($nombre);`,
  },
  {
    name: 'C#',
    file: 'Program.cs',
    ext: 'C#',
    status: 'aprendiendo',
    color: '#4ade80',
    text: 'Aplicaciones de escritorio y consola con .NET.',
    code: `var tareas = new List<string> { "DAM", "Portfolio" };
foreach (var t in tareas)
    Console.WriteLine($"- {t}");`,
  },
]

// Herramientas y tecnologías con las que he trabajado
export const tools = [
  'Spring Boot', 'Git', 'GitHub', 'MongoDB', 'Odoo', 'JavaScript', 'HTML5', 'CSS3', 'Three.js',
  'JUnit', 'Mockito', 'Supabase', 'Vercel', 'PWA', 'Trello', 'VS Code',
]

// Idiomas con su nivel en el Marco Común Europeo (A1 → C2)
export const languages = [
  { name: 'Castellano', native: 'Español', level: 'Nativo', cefr: 6, note: 'Lengua materna' },
  { name: 'Català', native: 'Catalán', level: 'Nativo', cefr: 6, note: 'Lengua materna · estudios en catalán' },
  { name: 'English', native: 'Inglés', level: 'B1', cefr: 3, note: 'Intermedio' },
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
