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
const images = import.meta.glob('../assets/projects/**/*.webp', { eager: true, import: 'default' })
const img = (name) => images[`../assets/projects/${name}.webp`]
const imgs = (folder) =>
  Object.entries(images)
    .filter(([p]) => p.includes(`/projects/${folder}/`))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, v]) => v)

export const PROJECTS = [
  //software
  {
    id: 'vetclinic', name: 'Sistema de gestión veterinaria',
    categories: ['software'], type: ['class'], kinds: ['backend','api'], featured: true,
    tags: ['java', 'mysql', 'springboot'], repo: 'https://github.com/MaoDhell/VetClinic-API.git', demo: null, image: vetClinicImage,
  },
  {
    id: 'zentrix', name: 'Zentrix',
    categories: ['software'], type: ['class','collab'], kinds: ['web', 'fullstack'], featured: true,
    tags: ['react', 'tailwind', 'nodejs', 'firebase'], repo: 'https://github.com/MaoDhell/Zentrix.git', demo: null, image: zentrixImage,
  },
  {
    id: 'salary', name: 'Calculadora de Proyecciones Salariales',
    categories: ['software'], type: ['class'], kinds: ['web'], featured: true,
    tags: ['python', 'streamlit', 'gemini', 'reportlab'], repo: 'https://github.com/MaoDhell/proyeccionSalarial.git', demo: null, image: null,
  },
   {
    id: 'gameVault', name: 'Game Vault',
    categories: ['software'], type: ['class', 'collab'], kinds: ['mobile'], featured: false,
    tags: ['javascript', 'reactnative', 'reactnavigation'], repo: 'https://github.com/MaoDhell/GameVault.git', demo: null, image: null,
  },

  //visual
    { id: 'scarletto', name: 'Scarletto',
    categories: ['visual'], type: ['freelance'], 
    kinds: ['branding', 'characters', 'packaging'], featured: true,
    tags: ['illustrator' , 'photoshop'], 
    repo: 'https://www.behance.net/gallery/250848795/Scarletto-Manual-de-Identidad-Visual',
    image: img('scarletto-cover'), gallery: imgs('scarletto') 
  },
   { id: 'betinto', name: 'Betinto',
    categories: ['visual'], type: ['freelance', "collab"], 
    kinds: ['branding', 'graphics', 'video',],
    tags: ['illustrator', 'capcut'], repo: '#', featured: false,
    image: img('betinto-cover'),
    gallery: imgs('betinto') 
  },
  { id: 'vikingsBarber', name: 'Vikings Barber',
    categories: ['visual'], type: ['freelance'], kinds: ['branding'], 
    tags: ['illustrator'], repo: '#', featured: false,
    image: img('vikings-barber-cover'), gallery: imgs('vikings-barber')
  },
  { id: 'ejerciciosIdentidad', name: 'Ejercicios de identidad',
    categories: ['visual'], type: ['exercise'], kinds: ['branding'],
    tags: ['illustrator'], repo: '#', featured: false,
    image: img('ejercicios-identidad-cover'), gallery: imgs('ejercicios-identidad') 
  },
   { id: 'squarePrime', name: 'Square Prime',
    categories: ['visual'], type: ['exercise'], kinds: ['packaging', '3dmodeling'], featured: true,
    tags: ['blender', 'illustrator'], repo: '#',  featured: false,
    image: img('square-prime-cover'), gallery: imgs('square-prime') 
  },

  { id: 'orangeEve', name: 'Orange Eve',
    categories: ['visual'], type: ['exercise'], kinds: ['packaging', '3dmodeling', 'illustration'],
    tags: ['blender', 'illustrator'], repo: '#', featured: false,
    image: img('orange-eve-cover'), gallery: imgs('orange-eve') 
  },
   { id: 'fundacion', name: 'Comfama',
    categories: ['visual'], type: ['company'], 
    kinds: ['graphics', 'illustration', 'characters'],
    tags: ['illustrator'], repo: '#', featured: false,
    image: img('fundacion-cover'), gallery: imgs('fundacion') 
  },
   { id: 'infografias', name: 'Infografías',
    categories: ['visual'], type: ['company', 'freelance'], kinds: ['graphics'], 
    tags: ['illustrator'], repo: '#', featured: false,
    image: img('infografias-cover'), gallery: imgs('infografias') 
  },
   { id: 'nutriLiso', name: 'Nutri_liso',
    categories: ['visual'], type: ['freelance'], kinds: ['graphics'], 
    tags: ['photoshop', 'illustrator'], repo: '#', featured: false,
    image: img('nutri-liso-cover'), gallery: imgs('nutri-liso') 
  },

  //Ilustraciones
  { id: 'ilustracionDigital', name: 'Ilustración digital',
    categories: ['visual'], type: ['personal'], kinds: ['illustration', 'characters', 'concept'],
    tags: ['photoshop'], repo: '#', featured: true,
    image: img('ilustracion-digital-cover'), gallery: imgs('ilustracion-digital') 
  },

]
