import type { Category } from '../types'

export const CATEGORIES: Category[] = [
  'AI',
  'Security',
  'Cloud',
  'Frontend',
  'Infra',
  'Other',
]

export const CATEGORY_COLORS: Record<Category, string> = {
  AI:       '#8B5CF6',
  Security: '#EF4444',
  Cloud:    '#3B82F6',
  Frontend: '#10B981',
  Infra:    '#F59E0B',
  Other:    '#6B7280',
}

export const CATEGORY_KEYWORDS: Record<Category, string[]> = {
  AI: [
    'ai', 'llm', 'gpt', 'machine learning', 'deep learning',
    'neural network', 'openai', 'claude', 'gemini', 'mistral',
    'anthropic', 'diffusion', 'transformer', 'rag',
  ],
  Security: [
    'security', 'vulnerability', 'cve', 'exploit', 'breach',
    'malware', 'ransomware', 'phishing', 'zero-day', 'encryption',
    'authentication', 'oauth', 'xss', 'injection',
  ],
  Cloud: [
    'cloud', 'aws', 'azure', 'gcp', 'kubernetes', 'docker',
    'serverless', 'lambda', 's3', 'terraform', 'container',
    'microservice', 'helm',
  ],
  Frontend: [
    'react', 'vue', 'angular', 'svelte', 'nextjs', 'nuxt',
    'typescript', 'javascript', 'css', 'html', 'tailwind',
    'webpack', 'vite', 'ui', 'ux',
  ],
  Infra: [
    'infrastructure', 'devops', 'ci/cd', 'linux', 'database',
    'postgresql', 'mysql', 'redis', 'nginx', 'monitoring',
    'observability', 'prometheus', 'grafana', 'ansible',
  ],
  Other: [
    'open source', 'github', 'programming', 'developer', 'api',
    'sdk', 'cli', 'performance', 'benchmark',
  ],
}
