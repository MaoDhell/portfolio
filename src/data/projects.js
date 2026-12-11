// category: 'software' | 'visual'
// type (origen): class | personal | freelance | company | collab | opensource | contest
// kinds: claves de projects.types_soft (software) o projects.types_visual (visual)
// tags: claves de projects.tech_soft (software) o projects.tech_visual (visual)
/* 
"types": { "class": "Proyectos de clase", "personal": "Personales", "freelance": "Freelance", "company": "Empresa", "collab": "Colaboración", "opensource": "Open Source", "contest": "Concurso" },
"types_soft": {"web": "Aplicación Web", "mobile": "Aplicación Móvil", "desktop": "Aplicación de Escritorio", "game": "Videojuego", "frontend": "Frontend", "backend": "Backend", "fullstack": "Fullstack"},
"types_visual": {"illustration": "Ilustración", "concept": "Concept", "3dmodeling": "Modelado 3D", "assets": "Assets", "props": "Props", "environments": "Escenarios", "uiux": "UI/UX", "branding": "Branding", "motiongraphics": "Motion Graphics", "postproduction": "Postproducción", "logos": "Logos", "hud": "Hud", "characters": "Personajes"},
"tech_soft": {"react": "React", "tailwind": "Tailwind", "nodejs": "Node.js", "java": "Java", "mysql": "MySQL", "springboot": "Spring Boot", "python": "Python", "blender": "Blender", "r3f": "R3F", "html": "HTML", "css": "CSS", "firebase": "Firebase", "threejs": "Three.js", "unity": "Unity", "unreal": "Unreal", "sqlserver": "SQLServer", "mongodb": "MongoDB", "javascript": "JavaScript"},
*/
import vetClinicImage from '../assets/images/vetClinic.png'
import zentrixImage from '../assets/images/Zentrix.png'
import portfolioImage from '../assets/images/portfolio.png'

export const PROJECTS = [
  {
    id: 'vetclinic', name: 'Sistema de gestión veterinaria',
    category: 'software', type: ['class'], kinds: ['backend','API'], featured: true,
    tags: ['java', 'mysql', 'springboot'], repo: 'https://github.com/MaoDhell/VetClinic-API.git', demo: null, image: vetClinicImage,
  },
  {
    id: 'zentrix', name: 'Zentrix',
    category: 'software', type: ['class','collab'], kinds: ['web', 'fullstack'], featured: true,
    tags: ['react', 'tailwind', 'nodejs', 'firebase'], repo: 'https://github.com/MaoDhell/Zentrix.git', demo: null, image: zentrixImage,
  },
  {
    id: 'salary', name: 'Calculadora de Proyecciones Salariales',
    category: 'software', type: ['class'], kinds: ['web'], featured: true,
    tags: ['python', 'streamlit', 'gemini', 'reportlab'], repo: 'https://github.com/MaoDhell/proyeccionSalarial.git', demo: null, image: null,
  },
   {
    id: 'gameVault', name: 'Game Vault',
    category: 'software', type: ['class', 'collab'], kinds: ['mobile'], featured: false,
    tags: ['javascript', 'reactnative', 'reactnavigation'], repo: 'https://github.com/MaoDhell/GameVault.git', demo: null, image: null,
  },
]
