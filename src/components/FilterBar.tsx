import { useState, useCallback } from 'react'
import type { Category } from '../types'
import { CATEGORY_COLORS } from '../constants/categories'

export type SortOrder = 'score' | 'date'
export type CategoryFilter = Category | 'All'

export interface FilterState {
  category: CategoryFilter
  keyword: string
  sort: SortOrder
}

interface Props {
  onFilterChange: (filter: FilterState) => void
}

const CATEGORY_BUTTONS: CategoryFilter[] = ['All', 'AI', 'Security', 'Cloud', 'Frontend', 'Infra', 'Other']

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: 'score', label: 'スコア順' },
  { value: 'date',  label: '新着順' },
]

const initialFilter: FilterState = { category: 'All', keyword: '', sort: 'score' }

export function FilterBar({ onFilterChange }: Props) {
  const [filter, setFilter] = useState<FilterState>(initialFilter)

  const update = useCallback(
    (patch: Partial<FilterState>) => {
      setFilter((prev) => {
        const next = { ...prev, ...patch }
        onFilterChange(next)
        return next
      })
    },
    [onFilterChange],
  )

  return (
    <div className="rounded-2xl border border-[#1e2a45] bg-[#0a0e1a] p-4 shadow-xl">
      {/* Category buttons */}
      <div className="flex flex-wrap gap-2">
        {CATEGORY_BUTTONS.map((cat) => {
          const isActive = filter.category === cat
          const color = cat === 'All' ? '#6366f1' : CATEGORY_COLORS[cat as Category]
          return (
            <button
              key={cat}
              type="button"
              onClick={() => update({ category: cat })}
              className="rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-all duration-150"
              style={
                isActive
                  ? { backgroundColor: `${color}33`, color, borderWidth: 1, borderColor: color }
                  : {
                      backgroundColor: 'transparent',
                      color: '#64748b',
                      borderWidth: 1,
                      borderColor: '#1e2a45',
                    }
              }
            >
              {cat === 'All' ? 'すべて' : cat}
            </button>
          )
        })}
      </div>

      {/* Search & Sort row */}
      <div className="mt-3 flex gap-2">
        {/* Keyword input */}
        <div className="relative flex-1">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-500"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M6.5 1a5.5 5.5 0 1 0 3.595 9.713l2.846 2.845a.75.75 0 1 0 1.06-1.06L11.157 9.65A5.5 5.5 0 0 0 6.5 1ZM2.5 6.5a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z" />
          </svg>
          <input
            type="search"
            placeholder="キーワードで検索…"
            value={filter.keyword}
            onChange={(e) => update({ keyword: e.target.value })}
            className="w-full rounded-lg border border-[#1e2a45] bg-[#0d1424] py-1.5 pl-8 pr-3 text-sm text-slate-200 placeholder-slate-600 outline-none transition-colors focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30"
          />
        </div>

        {/* Sort toggle */}
        <div className="flex rounded-lg border border-[#1e2a45] bg-[#0d1424] p-0.5">
          {SORT_OPTIONS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => update({ sort: value })}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-all duration-150 ${
                filter.sort === value
                  ? 'bg-indigo-600/30 text-indigo-300'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
