export type Category = 'AI' | 'Security' | 'Cloud' | 'Frontend' | 'Infra' | 'Other'

export interface NewsItem {
  id: string
  title: string
  url: string
  score: number
  category: Category
  source: string
  publishedAt: string
}

export interface TrendScore {
  category: Category
  totalScore: number
  count: number
}
