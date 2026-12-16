import glLogo from './assets/gl-utrecht.png'

// Werkt lokaal ('/') en op GitHub Pages ('/semb5771.github.io/')
const base = import.meta.env.BASE_URL

// ✏️  PAS ALLEEN DIT BESTAND AAN: alle teksten van je portfolio staan hier.

export const profile = {
  name: 'Sem Bune',
  role: 'Creative Software Developer (XR developer)',
  location: 'Utrecht, Nederland',
  headline: 'Ik bouw software die prettig voelt en stevig werkt.',
  intro:
    'Ik ontwerp en ontwikkel XR-applicaties van games tot immersive ervaringen. Schrijf hier in twee zinnen wat jij anders doet dan andere developers.',
  available: 'Niet Beschikbaar voor werk', 
  email: 'sem.thymo.bune@hotmail.com',
  school: { name: 'Grafisch Lyceum Utrecht', logo: glLogo },
  socials: [
    { label: 'GitHub', href: 'https://github.com/semb5771' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/semb5771' },
    { label: 'CV downloaden', href: `${base}cv.pdf` },
  ],
}

// Zet een screenshot in /public/projects/ en vul `image` in, bijvoorbeeld `${base}projects/mijn-app.png`.
// Laat `image` leeg voor een kleurvlak als placeholder. `hue` (0-360) bepaalt de kleur daarvan.
export const projects = [
  {
    title: 'Projectnaam één',
    year: '2026',
    type: 'Webapplicatie',
    description:
      'Beschrijf in twee zinnen welk probleem je oploste en wat het resultaat was. Noem een concreet getal als je dat hebt.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    live: 'https://example.com',
    repo: 'https://github.com/semb5771/project-een',
    image: '',
    hue: 25,
  },
  {
    title: 'Projectnaam twee',
    year: '2025',
    type: 'Mobiele app',
    description:
      'Wat deed je zelf in dit project? Ontwerp, architectuur, de hele build? Maak duidelijk wat jouw aandeel was.',
    stack: ['React Native', 'TypeScript', 'Firebase'],
    live: '',
    repo: 'https://github.com/jouwnaam/project-twee',
    image: '',
    hue: 265,
  },
  {
    title: 'Projectnaam drie',
    year: '2025',
    type: 'Open source tool',
    description:
      'Een tool, library of experiment. Open source werk laat zien hoe je code schrijft als niemand je controleert.',
    stack: ['Rust', 'CLI', 'GitHub Actions'],
    live: '',
    repo: 'https://github.com/jouwnaam/project-drie',
    image: '',
    hue: 190,
  },
]

// Elke laag is een rij in het stack-overzicht.
export const skillLayers = [
  { name: 'Interface', items: ['Tailwind CSS', 'Vite'] },
  { name: 'Logica', items: ['Node.js', 'C#', 'JavaScript', 'Testing'] },
  { name: 'Specialisatie', items: ['Unity', 'Unreal Engine'] },
]

export const experience = [
  {
    period: '2024 tot 2028',
    role: 'Creative Software Developer, XR developer',
    company: 'Grafisch Lyceum Utrecht',
    text: 'Vertel wat je hier leert, bijvoorbeeld welke projecten, stages of opdrachten voor echte klanten je hebt gedaan.',
    logo: glLogo,
  },
  {
    period: '2024 tot nu',
    role: 'Software developer',
    company: 'Bedrijf A',
    text: 'Waar werk je aan en wat heb je bereikt? Hou het bij één of twee zinnen.',
  },
  {
    period: '2022 tot 2024',
    role: 'Frontend developer',
    company: 'Bedrijf B',
    text: 'Noem de technologie en het effect van je werk, bijvoorbeeld snellere laadtijden of meer gebruikers.',
  },
]