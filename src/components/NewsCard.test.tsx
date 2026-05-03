import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import NewsCard from './NewsCard'
import { CATEGORY_COLORS } from '../constants/categories'
import type { NewsItem } from '../types'

const BASE_ITEM: NewsItem = {
  id: '1',
  title: 'GPT-5 が発表されました',
  url: 'https://example.com/gpt5',
  score: 342,
  category: 'AI',
  source: 'example.com',
  publishedAt: '2026-05-03T09:00:00.000Z',
}

describe('NewsCard', () => {
  it('タイトルが表示される', () => {
    render(<NewsCard item={BASE_ITEM} />)
    expect(screen.getByText('GPT-5 が発表されました')).toBeInTheDocument()
  })

  it('カテゴリバッジが表示される', () => {
    render(<NewsCard item={BASE_ITEM} />)
    expect(screen.getByText('AI')).toBeInTheDocument()
  })

  it('カテゴリバッジにカテゴリ固有の色が適用される', () => {
    render(<NewsCard item={BASE_ITEM} />)
    const badge = screen.getByText('AI')
    expect(badge).toHaveStyle({ color: CATEGORY_COLORS['AI'] })
  })

  it('リンクが正しい URL を持つ', () => {
    render(<NewsCard item={BASE_ITEM} />)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', 'https://example.com/gpt5')
  })

  it('リンクが新しいタブで開く属性を持つ', () => {
    render(<NewsCard item={BASE_ITEM} />)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('スコアが表示される', () => {
    render(<NewsCard item={BASE_ITEM} />)
    expect(screen.getByText('342')).toBeInTheDocument()
  })

  it('ソースが表示される', () => {
    render(<NewsCard item={BASE_ITEM} />)
    expect(screen.getByText('example.com')).toBeInTheDocument()
  })

  it('ソースが空のときソース表示がない', () => {
    render(<NewsCard item={{ ...BASE_ITEM, source: '' }} />)
    expect(screen.queryByText('example.com')).not.toBeInTheDocument()
  })

  it('カテゴリごとに正しい色が使われる', () => {
    const categories = ['Security', 'Cloud', 'Frontend', 'Infra', 'Other'] as const
    for (const category of categories) {
      const { unmount } = render(<NewsCard item={{ ...BASE_ITEM, category }} />)
      const badge = screen.getByText(category)
      expect(badge).toHaveStyle({ color: CATEGORY_COLORS[category] })
      unmount()
    }
  })
})
