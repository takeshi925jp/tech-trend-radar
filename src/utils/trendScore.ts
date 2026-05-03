import type { NewsItem, TrendScore, Category } from '../types'
import { CATEGORIES } from '../constants/categories'

export interface NormalizedTrendScore extends TrendScore {
  normalizedScore: number
}

export function calculateTrendScores(items: NewsItem[]): NormalizedTrendScore[] {
  const grouped = new Map<Category, NewsItem[]>()
  for (const category of CATEGORIES) {
    grouped.set(category, [])
  }
  for (const item of items) {
    grouped.get(item.category)?.push(item)
  }

  const scores: TrendScore[] = CATEGORIES.map((category) => {
    const group = grouped.get(category) ?? []
    const count = group.length
    const average = count > 0
      ? group.reduce((sum, item) => sum + item.score, 0) / count
      : 0
    return { category, totalScore: count * average, count }
  })

  const maxScore = Math.max(...scores.map((s) => s.totalScore), 1)

  return scores.map((s) => ({
    ...s,
    normalizedScore: Math.round((s.totalScore / maxScore) * 100),
  }))
}
