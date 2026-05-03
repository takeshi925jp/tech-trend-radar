import { describe, it, expect } from 'vitest'
import { calculateTrendScores } from './trendScore'
import { CATEGORIES } from '../constants/categories'
import type { NewsItem, Category } from '../types'

function makeItem(overrides: Partial<NewsItem> & { category: Category }): NewsItem {
  return {
    id: String(Math.random()),
    title: 'Test article',
    url: 'https://example.com',
    score: 100,
    source: 'example.com',
    publishedAt: new Date().toISOString(),
    ...overrides,
  }
}

describe('calculateTrendScores', () => {
  describe('空配列', () => {
    it('全カテゴリ分の結果を返す', () => {
      const result = calculateTrendScores([])
      expect(result).toHaveLength(CATEGORIES.length)
      expect(result.map((r) => r.category)).toEqual(CATEGORIES)
    })

    it('全カテゴリのスコアが 0 になる', () => {
      const result = calculateTrendScores([])
      for (const r of result) {
        expect(r.totalScore).toBe(0)
        expect(r.normalizedScore).toBe(0)
        expect(r.count).toBe(0)
      }
    })
  })

  describe('カテゴリ集計', () => {
    it('AI カテゴリの記事が多いとき AI の normalizedScore が最も高い', () => {
      const items: NewsItem[] = [
        makeItem({ category: 'AI', score: 500 }),
        makeItem({ category: 'AI', score: 400 }),
        makeItem({ category: 'AI', score: 300 }),
        makeItem({ category: 'Security', score: 100 }),
        makeItem({ category: 'Cloud', score: 50 }),
      ]
      const result = calculateTrendScores(items)
      const ai = result.find((r) => r.category === 'AI')!
      const others = result.filter((r) => r.category !== 'AI')

      for (const other of others) {
        expect(ai.normalizedScore).toBeGreaterThan(other.normalizedScore)
      }
    })

    it('スコアが最大のカテゴリの normalizedScore が 100 になる', () => {
      const items: NewsItem[] = [
        makeItem({ category: 'AI',       score: 1000 }),
        makeItem({ category: 'Security', score: 200 }),
      ]
      const result = calculateTrendScores(items)
      const ai = result.find((r) => r.category === 'AI')!
      expect(ai.normalizedScore).toBe(100)
    })

    it('count がカテゴリ内の記事数と一致する', () => {
      const items: NewsItem[] = [
        makeItem({ category: 'Frontend', score: 100 }),
        makeItem({ category: 'Frontend', score: 200 }),
        makeItem({ category: 'Infra',    score: 300 }),
      ]
      const result = calculateTrendScores(items)
      expect(result.find((r) => r.category === 'Frontend')!.count).toBe(2)
      expect(result.find((r) => r.category === 'Infra')!.count).toBe(1)
      expect(result.find((r) => r.category === 'AI')!.count).toBe(0)
    })

    it('totalScore が count × 平均スコアと一致する', () => {
      const items: NewsItem[] = [
        makeItem({ category: 'Cloud', score: 100 }),
        makeItem({ category: 'Cloud', score: 300 }),
      ]
      // 平均 200、count 2 → totalScore = 400
      const result = calculateTrendScores(items)
      const cloud = result.find((r) => r.category === 'Cloud')!
      expect(cloud.totalScore).toBeCloseTo(400)
    })
  })

  describe('normalizedScore の範囲', () => {
    it('全スコアが 0〜100 の範囲に収まる', () => {
      const items: NewsItem[] = [
        makeItem({ category: 'AI',       score: 999 }),
        makeItem({ category: 'Security', score: 1 }),
        makeItem({ category: 'Cloud',    score: 500 }),
        makeItem({ category: 'Frontend', score: 250 }),
      ]
      const result = calculateTrendScores(items)
      for (const r of result) {
        expect(r.normalizedScore).toBeGreaterThanOrEqual(0)
        expect(r.normalizedScore).toBeLessThanOrEqual(100)
      }
    })

    it('記事が 1 件だけでも normalizedScore が 100 になる', () => {
      const items = [makeItem({ category: 'Infra', score: 42 })]
      const result = calculateTrendScores(items)
      expect(result.find((r) => r.category === 'Infra')!.normalizedScore).toBe(100)
    })

    it('全カテゴリのスコアが同じとき全て 100 になる', () => {
      const items: NewsItem[] = CATEGORIES.map((cat) =>
        makeItem({ category: cat, score: 200 }),
      )
      const result = calculateTrendScores(items)
      for (const r of result) {
        expect(r.normalizedScore).toBe(100)
      }
    })
  })
})
