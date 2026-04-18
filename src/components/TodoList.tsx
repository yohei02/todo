import { useRef } from 'react'
import type { Todo, Priority } from '../types'
import { TodoItem } from './TodoItem'

interface Props {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, text: string, priority: Priority, dueDate: string | null) => void
  onReorder: (from: number, to: number) => void
}

export function TodoList({ todos, onToggle, onDelete, onUpdate, onReorder }: Props) {
  const dragIndex = useRef<number | null>(null)
  const overIndex = useRef<number | null>(null)

  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-600">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mb-3 opacity-40">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="text-sm">タスクがありません</p>
      </div>
    )
  }

  return (
    <div className="scrollbar-thin overflow-y-auto max-h-[60vh]">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          index={index}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
          onDragStart={(i) => { dragIndex.current = i }}
          onDragOver={(i) => { overIndex.current = i }}
          onDrop={() => {
            if (dragIndex.current !== null && overIndex.current !== null && dragIndex.current !== overIndex.current) {
              onReorder(dragIndex.current, overIndex.current)
            }
            dragIndex.current = null
            overIndex.current = null
          }}
        />
      ))}
    </div>
  )
}
