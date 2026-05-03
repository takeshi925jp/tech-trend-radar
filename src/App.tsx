import { useMemo, useState, useEffect } from 'react'
import { useHackerNews } from './hooks/useHackerNews'
import { calculateTrendScores } from './utils/trendScore'
import { TrendRadar } from './components/TrendRadar'
import { FilterBar } from './components/FilterBar'
import type { FilterState } from './components/FilterBar'
import NewsCard from './components/NewsCard'
import type { NewsItem } from './types'

const DEFAULT_FILTER: FilterState = { category: 'All', keyword: '', sort: 'score' }

function filterAndSort(items: NewsItem[], filter: FilterState): NewsItem[] {
  let result = items

  if (filter.category !== 'All') {
    result = result.filter((item) => item.category === filter.category)
  }

  const kw = filter.keyword.trim().toLowerCase()
  if (kw) {
    result = result.filter((item) => item.title.toLowerCase().includes(kw))
  }

  return [...result].sort((a, b) =>
    filter.sort === 'score'
      ? b.score - a.score
      : new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  )
}

function formatUpdated(date: Date | null): string {
  if (!date) return '—'
  return date.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

function SkeletonCard() {
  return (
    <div className="rounded-xl border border-[#1e2a45] bg-[#0d1424] p-4 animate-pulse">
      <div className="h-4 w-3/4 rounded bg-[#1e2a45]" />
      <div className="mt-2 h-4 w-1/2 rounded bg-[#1e2a45]" />
      <div className="mt-4 flex gap-3">
        <div className="h-3 w-10 rounded-full bg-[#1e2a45]" />
        <div className="h-3 w-20 rounded-full bg-[#1e2a45]" />
        <div className="h-3 w-16 rounded-full bg-[#1e2a45]" />
      </div>
    </div>
  )
}

export default function App() {
  const { items, loading, error, refresh } = useHackerNews()
  const [filter, setFilter] = useState<FilterState>(DEFAULT_FILTER)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  useEffect(() => {
    if (items.length > 0) setLastUpdated(new Date())
  }, [items])

  const scores = useMemo(() => calculateTrendScores(items), [items])
  const filtered = useMemo(() => filterAndSort(items, filter), [items, filter])

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100">
      {/* ── Header ── */}
      <header className="sticky top-0 z-20 border-b border-[#1e2a45] bg-[#070b14]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            {/* Logo mark */}
            <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-400">
              <svg viewBox="0 0 20 20" fill="currentColor" className="size-4" aria-hidden="true">
                <path d="M10 2a8 8 0 1 0 0 16A8 8 0 0 0 10 2Zm0 14a6 6 0 1 1 0-12 6 6 0 0 1 0 12Zm0-9a1 1 0 0 1 1 1v3.586l1.707 1.707a1 1 0 0 1-1.414 1.414l-2-2A1 1 0 0 1 9 12V8a1 1 0 0 1 1-1Z" />
              </svg>
            </span>
            <h1 className="text-base font-bold tracking-tight text-white sm:text-lg">
              Tech Trend Radar
            </h1>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500">
            {lastUpdated && (
              <span>最終更新: {formatUpdated(lastUpdated)}</span>
            )}
            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              className="flex items-center gap-1.5 rounded-lg border border-[#1e2a45] bg-[#0d1424] px-3 py-1.5 text-slate-400 transition-colors hover:border-indigo-500/40 hover:text-indigo-400 disabled:opacity-40"
            >
              <svg
                viewBox="0 0 16 16"
                fill="currentColor"
                className={`size-3.5 ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              >
                <path d="M13.65 2.35A8 8 0 1 0 15 8h-1.5a6.5 6.5 0 1 1-1.1-3.6L10.5 6H15V1.5l-1.35.85Z" />
              </svg>
              更新
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
        {/* ── Error banner ── */}
        {error && (
          <div className="flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            <svg viewBox="0 0 16 16" fill="currentColor" className="size-4 shrink-0" aria-hidden="true">
              <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm-.75 4a.75.75 0 0 1 1.5 0v3a.75.75 0 0 1-1.5 0V5Zm.75 6.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
            </svg>
            {error}
          </div>
        )}

        {/* ── Radar ── */}
        <section aria-label="トレンドレーダー">
          <TrendRadar scores={scores} />
        </section>

        {/* ── Filter ── */}
        <section aria-label="フィルター">
          <FilterBar onFilterChange={setFilter} />
        </section>

        {/* ── News grid ── */}
        <section aria-label="ニュース一覧">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-400">
              {loading && items.length === 0
                ? '読み込み中…'
                : `${filtered.length} 件`}
            </h2>
            {filtered.length === 0 && !loading && (
              <span className="text-xs text-slate-600">条件に一致する記事がありません</span>
            )}
          </div>

          {loading && items.length === 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <NewsCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="mt-16 border-t border-[#1e2a45] py-6 text-center text-xs text-slate-600">
        <p>
          Powered by{' '}
          <a
            href="https://news.ycombinator.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 underline-offset-2 hover:text-slate-300 hover:underline"
          >
            Hacker News API
          </a>
          {' '}· Built with React + Vite + Tailwind CSS
        </p>
      </footer>
    </div>
  )
}
