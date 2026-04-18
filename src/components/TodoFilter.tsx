import type { Filter } from '../types'

interface Props {
  filter: Filter
  activeCount: number
  completedCount: number
  onFilter: (f: Filter) => void
  onClearCompleted: () => void
}

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'すべて' },
  { key: 'active', label: '未完了' },
  { key: 'completed', label: '完了済み' },
]

export function TodoFilter({ filter, activeCount, completedCount, onFilter, onClearCompleted }: Props) {
  return (
    <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
      <div className="flex gap-1 bg-gray-800/60 rounded-xl p-1 border border-gray-700/50">
        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => onFilter(key)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
              filter === key
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-500">
          残り <span className="text-gray-300 font-medium">{activeCount}</span> 件
        </span>
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-xs text-gray-500 hover:text-red-400 transition-colors"
          >
            完了済みを削除
          </button>
        )}
      </div>
    </div>
  )
}
