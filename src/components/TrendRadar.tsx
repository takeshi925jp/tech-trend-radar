import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import type { NormalizedTrendScore } from '../utils/trendScore'
import { CATEGORY_COLORS } from '../constants/categories'

interface Props {
  scores: NormalizedTrendScore[]
}

interface DataPoint {
  category: string
  normalizedScore: number
  count: number
}

interface TooltipProps {
  active?: boolean
  payload?: Array<{ payload: DataPoint }>
}

function CustomTooltip({ active, payload }: TooltipProps) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="rounded-lg border border-white/10 bg-[#0f1629] px-4 py-3 text-sm shadow-xl">
      <p className="font-semibold text-white">{d.category}</p>
      <p className="text-slate-300">スコア: {d.normalizedScore}</p>
      <p className="text-slate-400">記事数: {d.count}</p>
    </div>
  )
}

export function TrendRadar({ scores }: Props) {
  const data = scores.map((s) => ({
    category: s.category,
    normalizedScore: s.normalizedScore,
    count: s.count,
  }))

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0a0e1a] p-6 shadow-2xl">
      <h2 className="mb-4 text-center text-lg font-semibold tracking-wide text-slate-200">
        Tech Trend Radar
      </h2>
      <ResponsiveContainer width="100%" height={380}>
        <RadarChart data={data} margin={{ top: 10, right: 40, bottom: 10, left: 40 }}>
          <PolarGrid stroke="#1e2a45" strokeWidth={1} />
          <PolarAngleAxis
            dataKey="category"
            tick={({ x, y, payload }) => (
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fill={CATEGORY_COLORS[payload.value as keyof typeof CATEGORY_COLORS] ?? '#94a3b8'}
                fontSize={13}
                fontWeight={600}
              >
                {payload.value}
              </text>
            )}
          />
          <Tooltip content={<CustomTooltip />} />
          <Radar
            name="trend"
            dataKey="normalizedScore"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={0.25}
            strokeWidth={2}
            dot={{ r: 4, fill: '#818cf8', stroke: '#6366f1', strokeWidth: 1 }}
            isAnimationActive={true}
            animationDuration={800}
            animationEasing="ease-out"
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
