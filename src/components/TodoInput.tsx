import { useState, useRef, type KeyboardEvent } from 'react'
import type { Priority } from '../types'

interface Props {
  onAdd: (text: string, priority: Priority, dueDate: string | null) => void
}

const PRIORITY_STYLES: Record<Priority, string> = {
  high: 'bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/30',
  low: 'bg-blue-500/20 text-blue-400 border-blue-500/30 hover:bg-blue-500/30',
}

const PRIORITY_LABELS: Record<Priority, string> = {
  high: '高',
  medium: '中',
  low: '低',
}

export function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState('')
  const [expanded, setExpanded] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = () => {
    if (!text.trim()) return
    onAdd(text, priority, dueDate || null)
    setText('')
    setDueDate('')
    setPriority('medium')
    setExpanded(false)
    inputRef.current?.focus()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit()
    if (e.key === 'Escape') {
      setText('')
      setExpanded(false)
      inputRef.current?.blur()
    }
  }

  return (
    <div className="mb-6">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            if (e.target.value && !expanded) setExpanded(true)
          }}
          onFocus={() => text && setExpanded(true)}
          onKeyDown={handleKeyDown}
          placeholder="新しいタスクを追加... (Enter で追加)"
          className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
        />
        <button
          onClick={handleSubmit}
          disabled={!text.trim()}
          className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-xl font-medium transition-colors"
        >
          追加
        </button>
      </div>

      {expanded && (
        <div className="mt-3 flex flex-wrap gap-3 items-center animate-slide-in">
          <div className="flex gap-1">
            <span className="text-xs text-gray-500 self-center mr-1">優先度:</span>
            {(['high', 'medium', 'low'] as Priority[]).map((p) => (
              <button
                key={p}
                onClick={() => setPriority(p)}
                className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${PRIORITY_STYLES[p]} ${
                  priority === p ? 'ring-1 ring-offset-1 ring-offset-gray-900' : ''
                }`}
              >
                {PRIORITY_LABELS[p]}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">期日:</span>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-xs text-gray-300 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>
      )}
    </div>
  )
}
