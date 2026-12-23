export const DEFAULT_SKILL_CATEGORY_ID = 'programming-languages'

export const SKILL_CATEGORIES = [
  {
    id: 'programming-languages',
    index: '01',
    label: 'Programming Languages',
    shortLabel: 'Languages',
    description:
      'Core languages used for writing application logic, interactive interfaces, and type-safe web code.',
    items: ['JavaScript', 'TypeScript'],
    context: '',
  },
  {
    id: 'frontend-development',
    index: '02',
    label: 'Frontend Development',
    shortLabel: 'Frontend',
    description:
      'Markup, styling, and component-based UI tools used to build responsive browser experiences.',
    items: ['HTML5', 'CSS', 'React', 'Tailwind CSS'],
    context: '',
  },
  {
    id: 'backend-development',
    index: '03',
    label: 'Backend Development',
    shortLabel: 'Backend',
    description:
      'Server-side runtime and web framework used for building APIs and handling application routing.',
    items: ['Node.js', 'Express.js'],
    context: '',
  },
  {
    id: 'databases',
    index: '04',
    label: 'Databases',
    shortLabel: 'Databases',
    description:
      'Document-oriented database used for storing and retrieving structured application data.',
    items: ['MongoDB'],
    context: '',
  },
  {
    id: 'frameworks-and-libraries',
    index: '05',
    label: 'Frameworks & Libraries',
    shortLabel: 'Frameworks',
    description:
      'Application frameworks, routing, form handling, validation, and UI styling libraries used in projects.',
    items: ['Next.js', 'React Router', 'React Hook Form', 'Zod', 'DaisyUI'],
    context: '',
  },
  {
    id: 'tools-and-platforms',
    index: '06',
    label: 'Tools & Platforms',
    shortLabel: 'Tools',
    description:
      'Development environment, build tooling, version control, linting, and media management platforms.',
    items: ['Vite', 'Git', 'GitHub', 'VS Code', 'ESLint', 'Cloudinary'],
    context: '',
  },
]
