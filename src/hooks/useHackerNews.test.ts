import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { http, HttpResponse, delay } from 'msw'
import { server } from '../test/server'
import { useHackerNews } from './useHackerNews'

const BASE_URL = 'https://hacker-news.firebaseio.com/v0'

const HN_STORY = {
  id: 1,
  title: 'GPT-5 Released with New AI Capabilities',
  url: 'https://example.com/gpt5',
  score: 420,
  by: 'testuser',
  time: 1746262800,
  type: 'story',
}

beforeEach(() => {
  localStorage.clear()
})

describe('useHackerNews', () => {
  describe('正常取得', () => {
    it('NewsItem の配列が返る', async () => {
      server.use(
        http.get(`${BASE_URL}/topstories.json`, () => HttpResponse.json([1])),
        http.get(`${BASE_URL}/item/1.json`,     () => HttpResponse.json(HN_STORY)),
      )

      const { result } = renderHook(() => useHackerNews())

      await waitFor(() => expect(result.current.items).toHaveLength(1))

      const item = result.current.items[0]
      expect(item.id).toBe('1')
      expect(item.title).toBe('GPT-5 Released with New AI Capabilities')
      expect(item.score).toBe(420)
      expect(item.url).toBe('https://example.com/gpt5')
      expect(item.category).toBe('AI')
      expect(result.current.error).toBeNull()
    })

    it('url のない記事は HN コメントページ URL にフォールバックする', async () => {
      server.use(
        http.get(`${BASE_URL}/topstories.json`, () => HttpResponse.json([1])),
        http.get(`${BASE_URL}/item/1.json`,     () =>
          HttpResponse.json({ ...HN_STORY, url: undefined }),
        ),
      )

      const { result } = renderHook(() => useHackerNews())

      await waitFor(() => expect(result.current.items).toHaveLength(1))
      expect(result.current.items[0].url).toBe(
        'https://news.ycombinator.com/item?id=1',
      )
    })

    it('type が story でない記事は除外される', async () => {
      server.use(
        http.get(`${BASE_URL}/topstories.json`, () => HttpResponse.json([1, 2])),
        http.get(`${BASE_URL}/item/1.json`,     () => HttpResponse.json(HN_STORY)),
        http.get(`${BASE_URL}/item/2.json`,     () =>
          HttpResponse.json({ ...HN_STORY, id: 2, type: 'job' }),
        ),
      )

      const { result } = renderHook(() => useHackerNews())

      await waitFor(() => expect(result.current.loading).toBe(false))
      expect(result.current.items).toHaveLength(1)
      expect(result.current.items[0].id).toBe('1')
    })
  })

  describe('ローディング状態', () => {
    it('フェッチ中は loading が true になる', async () => {
      server.use(
        http.get(`${BASE_URL}/topstories.json`, async () => {
          await delay(80)
          return HttpResponse.json([1])
        }),
        http.get(`${BASE_URL}/item/1.json`, () => HttpResponse.json(HN_STORY)),
      )

      const { result } = renderHook(() => useHackerNews())

      await waitFor(() => expect(result.current.loading).toBe(true))
      await waitFor(() => expect(result.current.loading).toBe(false))
      expect(result.current.items).toHaveLength(1)
    })
  })

  describe('エラー処理', () => {
    it('topstories API が 500 のとき error が返る', async () => {
      server.use(
        http.get(`${BASE_URL}/topstories.json`, () =>
          new HttpResponse(null, { status: 500 }),
        ),
      )

      const { result } = renderHook(() => useHackerNews())

      await waitFor(() => expect(result.current.error).not.toBeNull())
      expect(result.current.error).toBe('トップストーリーの取得に失敗しました')
      expect(result.current.loading).toBe(false)
    })

    it('個別記事 API が 500 のとき error が返る', async () => {
      server.use(
        http.get(`${BASE_URL}/topstories.json`, () => HttpResponse.json([1])),
        http.get(`${BASE_URL}/item/1.json`, () =>
          new HttpResponse(null, { status: 500 }),
        ),
      )

      const { result } = renderHook(() => useHackerNews())

      await waitFor(() => expect(result.current.error).not.toBeNull())
      expect(result.current.error).toBe('記事 1 の取得に失敗しました')
      expect(result.current.loading).toBe(false)
    })
  })
})
