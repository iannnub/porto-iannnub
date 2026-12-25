import type { SkillCategory } from './types';

export const skillsData: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Vue.js', 'Tailwind CSS', 'Vite', 'HTML5/CSS'],
  },
  {
    category: 'Backend & AI',
    skills: [
      'Python',
      'FastAPI',
      'Laravel',
      'PHP',
      'RAG & LLM',
      'LangChain',
      'Recommender Systems',
      'REST API',
    ],
  },
  {
    category: 'Database & Cloud',
    skills: ['PostgreSQL', 'Supabase', 'MySQL', 'SQL', 'ChromaDB', 'AWS', 'Google Cloud', 'Docker'],
  },
  {
    category: 'Architecture, QA & SEO',
    skills: [
      'Systems Analysis',
      'RBAC & Security',
      'PHPUnit & Vitest',
      'CI/CD & Git',
      'API Integration',
      'Technical SEO',
      'Operations Management',
    ],
  },
];
