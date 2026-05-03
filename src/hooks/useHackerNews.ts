import { useState, useEffect, useCallback } from 'react'
import type { NewsItem, Category } from '../types'
import { CATEGORY_KEYWORDS } from '../constants/categories'

const BASE_URL = 'https://hacker-news.firebaseio.com/v0'
const CACHE_KEY = 'hn_top_stories'
const FETCH_LIMIT = 30
const REFETCH_INTERVAL = 15 * 60 * 1000

interface HNItem {
  id: number
  title: string
  url?: string
  score: number
  by: string
  time: number
  type: string
}

function classifyCategory(title: string): Category {
  const lower = title.toLowerCase()
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return category as Category
    }
  }
  return 'Other'
}

function extractSource(url?: string): string {
  if (!url) return 'news.ycombinator.com'
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return 'news.ycombinator.com'
  }
}

function mapToNewsItem(item: HNItem): NewsItem {
  return {
    id: String(item.id),
    title: item.title,
    url: item.url ?? `https://news.ycombinator.com/item?id=${item.id}`,
    score: item.score,
    category: classifyCategory(item.title),
    source: extractSource(item.url),
    publishedAt: new Date(item.time * 1000).toISOString(),
  }
}

export interface UseHackerNewsResult {
  items: NewsItem[]
  loading: boolean
  error: string | null
  refresh: () => void
}

export function useHackerNews(): UseHackerNewsResult {
  const [items, setItems] = useState<NewsItem[]>(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY)
      return cached ? (JSON.parse(cached) as NewsItem[]) : []
    } catch {
      return []
    }
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchStories = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${BASE_URL}/topstories.json`)
      if (!res.ok) throw new Error('トップストーリーの取得に失敗しました')
      const ids: number[] = await res.json()

      const stories = await Promise.all(
        ids.slice(0, FETCH_LIMIT).map(async (id) => {
          const r = await fetch(`${BASE_URL}/item/${id}.json`)
          if (!r.ok) throw new Error(`記事 ${id} の取得に失敗しました`)
          return r.json() as Promise<HNItem>
        }),
      )

      const newsItems = stories
        .filter((s) => s?.type === 'story' && s.title)
        .map(mapToNewsItem)

      setItems(newsItems)
      localStorage.setItem(CACHE_KEY, JSON.stringify(newsItems))
    } catch (e) {
      setError(e instanceof Error ? e.message : '不明なエラーが発生しました')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStories()
    const timer = setInterval(fetchStories, REFETCH_INTERVAL)
    return () => clearInterval(timer)
  }, [fetchStories])

  return { items, loading, error, refresh: fetchStories }
}
