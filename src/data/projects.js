// Each project is a "slot" in the Projects Dial.
export const projects = [
  {
    id: 'memepreneur',
    name: 'Memepreneur',
    icon: '💡',
    pitch: 'AI-powered startup-validation platform that gives founders critical analysis and actionable feedback.',
    stack: ['Next.js', 'Claude API', 'LLM'],
    link: 'https://memepreneur.dev',
    shot: '/shots/memepreneur.png',
    year: '2025',
    impact: [
      'Shipped concept → production in 2 weeks with Cursor + v0.',
      'Pitch-deck analyzer scores decks and generates likely investor questions.',
    ],
  },
  {
    id: 'digital-twin',
    name: 'Hydrometallurgical Digital Twin',
    icon: '⚗️',
    pitch: 'Digital-twin simulator for rare-earth-element processing, blending materials science with AI prediction.',
    stack: ['React', 'Gemini API', 'Materials Science'],
    link: 'https://hdt-v2.vercel.app',
    shot: '/shots/digital-twin.png',
    year: '2025',
    impact: [
      'Gemini API for process prediction & optimization (Industry 4.0).',
      'Presented at Technosearch 2026 technical symposium.',
    ],
  },
  {
    id: 'crewtor',
    name: 'Crewtor',
    icon: '🎓',
    pitch: 'JEE/NEET mentorship platform pairing aspirants with IITian mentors — plus an AI counselling tool.',
    stack: ['React', 'Node.js', 'MongoDB'],
    link: 'https://crewtor.in',
    shot: '/shots/crewtor.png',
    year: '2025 – Present',
    impact: [
      'Co-Founder & Product Lead; grew to 100+ users.',
      'Shipped an AI counselling tool generating a personalized college choice-filling order.',
    ],
  },
]
