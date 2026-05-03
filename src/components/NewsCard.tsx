import type { NewsItem } from '../types'
import { CATEGORY_COLORS } from '../constants/categories'

interface Props {
  item: NewsItem
}

function formatDate(iso: string): string {
  const date = new Date(iso)
  return date.toLocaleDateString('ja-JP', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function NewsCard({ item }: Props) {
  const badgeColor = CATEGORY_COLORS[item.category]

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-xl border border-[#1e2a45] bg-[#0d1424] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2e3f65] hover:bg-[#111827] hover:shadow-lg hover:shadow-black/40"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="flex-1 text-sm font-medium leading-snug text-slate-100 line-clamp-2">
          {item.title}
        </h3>
        <span
          className="mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
          style={{ backgroundColor: `${badgeColor}26`, color: badgeColor }}
        >
          {item.category}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <svg className="size-3.5 shrink-0" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 1.5a.75.75 0 0 1 .694.462l1.34 3.17 3.45.3a.75.75 0 0 1 .427 1.316l-2.61 2.26.79 3.37a.75.75 0 0 1-1.118.813L8 11.02l-2.973 1.771a.75.75 0 0 1-1.118-.813l.79-3.37-2.61-2.26a.75.75 0 0 1 .427-1.316l3.45-.3 1.34-3.17A.75.75 0 0 1 8 1.5Z" />
          </svg>
          {item.score}
        </span>

        {item.source && (
          <>
            <span aria-hidden="true">·</span>
            <span className="truncate max-w-[120px]">{item.source}</span>
          </>
        )}

        <span aria-hidden="true">·</span>
        <span className="shrink-0">{formatDate(item.publishedAt)}</span>
      </div>
    </a>
  )
}
