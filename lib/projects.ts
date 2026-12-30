// Enable the public link only after the custom domain has passed its live checks.
const tourismUrl = process.env.NEXT_PUBLIC_TOURISM_LIVE === '1'
  ? 'https://penyengat.meykyajmariadi.xyz/'
  : process.env.NODE_ENV === 'development' ? 'http://127.0.0.1:8787/' : null

export const projects = [
  {
    id: 'nalara',
    title: 'Nalara',
    category: 'Web & Android',
    description: 'Find research papers, take a course and test what you remember with flashcards.',
    tags: ['Flutter', 'Dart', 'Supabase'],
    icon: '/projects/nalara/icon.webp',
    url: 'https://nalara.web.id/',
    action: 'Open Nalara',
  },
  {
    id: 'scretor',
    title: 'Scretor',
    category: 'Screen translator for Android',
    description: 'Translate a speech bubble without leaving the comic. Listen to a word, check its meaning or see how to pronounce it.',
    tags: ['Kotlin', 'Compose', 'ML Kit'],
    icon: '/projects/previews/scretor-icon.webp',
    url: 'https://scretor.xyz',
    action: 'Visit Scretor',
  },
  {
    id: 'flipbook',
    title: 'Digital Flipbook',
    category: 'Design',
    description: 'Forest Motion is an illustrated exercise guide. Flip through the pages for agility drills, exercise cards and training instructions.',
    tags: ['Canva', 'Layout', 'Typography', 'Visual Design'],
    url: '/documents/flipbook.pdf',
    action: 'View Flipbook',
  },
  {
    id: 'tourism',
    title: 'Smart Tourism',
    category: 'Web & GIS',
    description: 'Explore Pulau Penyengat on an interactive map, plan a route between landmarks and ask Pak Cik about local history and food.',
    tags: ['React', 'Leaflet', 'Node.js', 'Gemini'],
    screenshot: {
      src: '/projects/tourism.webp',
      width: 1728,
      height: 1080,
      alt: 'Explore Penyengat with an interactive island map and suggested destinations',
    },
    url: tourismUrl,
    action: 'Open Smart Tourism',
  },
  {
    id: 'aerocity',
    title: 'AeroCity',
    category: 'Isometric city simulation',
    description: 'Pick two streets in a coastal city and watch A* find the shortest route. Follow your car through traffic and across bridges as the sun sets.',
    tags: ['Python', 'Pygame CE', 'A*'],
    icon: '/projects/aerocity/icon.webp',
    url: 'https://github.com/ajmaaaa/aerocity',
    action: 'View on GitHub',
  },
] as const
