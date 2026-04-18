import { useState, useRef, useEffect, type KeyboardEvent } from 'react'
import type { Todo, Priority } from '../types'

interface Props {
  todo: Todo
  index: number
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, text: string, priority: Priority, dueDate: string | null) => void
  onDragStart: (index: number) => void
  onDragOver: (index: number) => void
  onDrop: () => void
}

const PRIORITY_BADGE: Record<Priority, string> = {
  high: 'bg-red-500/20 text-red-400 border border-red-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  low: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
}

const PRIORITY_LABEL: Record<Priority, string> = {
  high: '高',
  medium: '中',
  low: '低',
}

const PRIORITY_STYLES_EDIT: Record<Priority, string> = {
  high: 'bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/30',
  low: 'bg-blue-500/20 text-blue-400 border-blue-500/30 hover:bg-blue-500/30',
}

function formatDate(dateStr: string | null): string | null {
  if (!dateStr) return null
  const [year, month, day] = dateStr.split('-')
  return `${year}/${month}/${day}`
}

function isOverdue(dateStr: string | null): boolean {
  if (!dateStr) return false
  return dateStr < new Date().toISOString().slice(0, 10)
}

export function TodoItem({ todo, index, onToggle, onDelete, onUpdate, onDragStart, onDragOver, onDrop }: Props) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority)
  const [editDueDate, setEditDueDate] = useState(todo.dueDate ?? '')
  const [removing, setRemoving] = useState(false)
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  const startEdit = () => {
    setEditText(todo.text)
    setEditPriority(todo.priority)
    setEditDueDate(todo.dueDate ?? '')
    setEditing(true)
  }

  const commitEdit = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText, editPriority, editDueDate || null)
    }
    setEditing(false)
  }

  const cancelEdit = () => {
    setEditing(false)
    setEditText(todo.text)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commitEdit()
    if (e.key === 'Escape') cancelEdit()
  }

  const handleDelete = () => {
    setRemoving(true)
    setTimeout(() => onDelete(todo.id), 180)
  }

  const overdue = isOverdue(todo.dueDate) && !todo.completed

  return (
    <div
      draggable
      onDragStart={() => { setDragging(true); onDragStart(index) }}
      onDragEnd={() => setDragging(false)}
      onDragOver={(e) => { e.preventDefault(); onDragOver(index) }}
      onDrop={onDrop}
      className={`group flex items-start gap-3 p-4 bg-gray-800/60 border border-gray-700/50 rounded-xl mb-2 transition-all duration-200 animate-slide-in ${
        removing ? 'animate-fade-out' : ''
      } ${dragging ? 'opacity-40 scale-95' : 'hover:border-gray-600'}`}
    >
      {/* Drag handle */}
      <div className="mt-0.5 cursor-grab active:cursor-grabbing text-gray-600 hover:text-gray-400 transition-colors opacity-0 group-hover:opacity-100">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
          <circle cx="4" cy="3" r="1.2" /><circle cx="10" cy="3" r="1.2" />
          <circle cx="4" cy="7" r="1.2" /><circle cx="10" cy="7" r="1.2" />
          <circle cx="4" cy="11" r="1.2" /><circle cx="10" cy="11" r="1.2" />
        </svg>
      </div>

      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 transition-all duration-200 flex items-center justify-center ${
          todo.completed
            ? 'bg-indigo-600 border-indigo-600'
            : 'border-gray-600 hover:border-indigo-500'
        }`}
      >
        {todo.completed && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {editing ? (
          <div className="space-y-2">
            <input
              ref={inputRef}
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-1.5 text-sm text-gray-100 focus:outline-none focus:border-indigo-500"
            />
            <div className="flex flex-wrap gap-2 items-center">
              <div className="flex gap-1">
                {(['high', 'medium', 'low'] as Priority[]).map((p) => (
                  <button
                    key={p}
                    onClick={() => setEditPriority(p)}
                    className={`px-2 py-0.5 rounded-md text-xs font-medium border transition-colors ${PRIORITY_STYLES_EDIT[p]} ${
                      editPriority === p ? 'ring-1 ring-offset-1 ring-offset-gray-800' : ''
                    }`}
                  >
                    {PRIORITY_LABEL[p]}
                  </button>
                ))}
              </div>
              <input
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
                className="bg-gray-700 border border-gray-600 rounded-md px-2 py-0.5 text-xs text-gray-300 focus:outline-none focus:border-indigo-500"
              />
              <div className="flex gap-1 ml-auto">
                <button onClick={commitEdit} className="px-3 py-1 text-xs bg-indigo-600 hover:bg-indigo-500 text-white rounded-md transition-colors">
                  保存
                </button>
                <button onClick={cancelEdit} className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-md transition-colors">
                  キャンセル
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <p
              onDoubleClick={startEdit}
              className={`text-sm leading-relaxed break-words ${
                todo.completed ? 'line-through text-gray-500' : 'text-gray-100'
              }`}
            >
              {todo.text}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-1.5">
              <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${PRIORITY_BADGE[todo.priority]}`}>
                {PRIORITY_LABEL[todo.priority]}
              </span>
              {todo.dueDate && (
                <span className={`text-xs flex items-center gap-1 ${overdue ? 'text-red-400' : 'text-gray-500'}`}>
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M6 0a6 6 0 110 12A6 6 0 016 0zm0 1a5 5 0 100 10A5 5 0 006 1zm.5 2.5v3.25l2.25 1.3-.5.87-2.75-1.58V3.5h1z" />
                  </svg>
                  {overdue ? '期限切れ: ' : ''}{formatDate(todo.dueDate)}
                </span>
              )}
            </div>
          </>
        )}
      </div>

      {/* Actions */}
      {!editing && (
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity mt-0.5">
          <button
            onClick={startEdit}
            className="p-1.5 text-gray-500 hover:text-gray-300 hover:bg-gray-700 rounded-lg transition-colors"
            title="編集"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M11.013 1.427a1.75 1.75 0 012.474 0l1.086 1.086a1.75 1.75 0 010 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 01-.927-.928l.929-3.25c.081-.286.235-.547.445-.758l8.61-8.61zm1.414 1.06a.25.25 0 00-.354 0L10.811 3.75l1.439 1.44 1.263-1.263a.25.25 0 000-.354l-1.086-1.086zM11.189 6.25L9.75 4.81l-6.286 6.287a.25.25 0 00-.064.108l-.558 1.953 1.953-.558a.249.249 0 00.108-.064l6.286-6.286z" />
            </svg>
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
            title="削除"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M11 1.75V3h2.25a.75.75 0 010 1.5H2.75a.75.75 0 010-1.5H5V1.75C5 .784 5.784 0 6.75 0h2.5C10.216 0 11 .784 11 1.75zM4.496 6.675l.66 6.6a.25.25 0 00.249.225h5.19a.25.25 0 00.249-.225l.66-6.6a.75.75 0 011.492.149l-.66 6.6A1.748 1.748 0 0110.595 15h-5.19a1.75 1.75 0 01-1.741-1.575l-.66-6.6a.75.75 0 111.492-.15z" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
