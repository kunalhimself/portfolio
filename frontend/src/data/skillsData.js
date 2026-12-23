import {
  siPython,
  siJavascript,
  siReact,
  siNodedotjs,
  siExpress,
  siPostgresql,
  siMongodb,
  siFlask,
  siFastapi,
  siGit,
  siGithub,
  siPostman,
} from 'simple-icons'

// simple generic database icon (drawn here, no licence needed)
const DATABASE_ICON = {
  path: 'M12 2C7.58 2 4 3.34 4 5s3.58 3 8 3 8-1.34 8-3-3.58-3-8-3zM4 7.5V11c0 1.66 3.58 3 8 3s8-1.34 8-3V7.5C18.3 8.7 15.3 9.5 12 9.5S5.7 8.7 4 7.5zM4 13.5V17c0 1.66 3.58 3 8 3s8-1.34 8-3v-3.5c-1.7 1.2-4.7 2-8 2s-6.3-.8-8-2z',
}

export const SKILLS_LINES = ['Tools I', 'build with']

export const ORBITS = [
  {
    radius: 0.24,
    seconds: 38,
    reverse: false,
    items: [
      { name: 'Python', icon: siPython },
      { name: 'JavaScript', icon: siJavascript },
      { name: 'Java', image: '/logos/java.png' },
      { name: 'SQL', icon: DATABASE_ICON },
    ],
  },
  {
    radius: 0.35,
    seconds: 54,
    reverse: true,
    items: [
      { name: 'React.js', icon: siReact },
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'Express.js', icon: siExpress },
      { name: 'Flask', icon: siFlask },
      { name: 'FastAPI', icon: siFastapi },
    ],
  },
  {
    radius: 0.46,
    seconds: 72,
    reverse: false,
    items: [
      { name: 'PostgreSQL', icon: siPostgresql },
      { name: 'MongoDB', icon: siMongodb },
      { name: 'Postman', icon: siPostman },
      { name: 'Git', icon: siGit },
      { name: 'GitHub', icon: siGithub },
    ],
  },
]

export const CHIP_GROUPS = [
  {
    title: 'AI and LLMs',
    items: [
      'LLMs',
      'Prompt Engineering',
      'AI-Assisted Development (Copilot, ChatGPT, Claude)',
      'YOLO API (Computer Vision)',
      'Machine Learning Fundamentals',
      'Model Training and Evaluation',
      'Error Analysis',
    ],
  },
  {
    title: 'Testing and quality',
    items: [
      'Manual Testing',
      'API Testing (Postman)',
      'Defect Reporting',
      'Debugging',
    ],
  },
  {
    title: 'Concepts and practices',
    items: [
      'Agile Methodology',
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'REST APIs',
    ],
  },
]