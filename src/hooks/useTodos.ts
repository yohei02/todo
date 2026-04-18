import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import type { Todo, Priority, Filter } from '../types'

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function useTodos() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', [])
  const [filter, setFilter] = useLocalStorage<Filter>('filter', 'all')

  const addTodo = useCallback(
    (text: string, priority: Priority, dueDate: string | null) => {
      const trimmed = text.trim()
      if (!trimmed) return
      setTodos((prev) => [
        {
          id: generateId(),
          text: trimmed,
          completed: false,
          priority,
          dueDate,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ])
    },
    [setTodos]
  )

  const toggleTodo = useCallback(
    (id: string) => {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      )
    },
    [setTodos]
  )

  const deleteTodo = useCallback(
    (id: string) => {
      setTodos((prev) => prev.filter((t) => t.id !== id))
    },
    [setTodos]
  )

  const updateTodo = useCallback(
    (id: string, text: string, priority: Priority, dueDate: string | null) => {
      const trimmed = text.trim()
      if (!trimmed) return
      setTodos((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, text: trimmed, priority, dueDate } : t
        )
      )
    },
    [setTodos]
  )

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.completed))
  }, [setTodos])

  const reorderTodos = useCallback(
    (fromIndex: number, toIndex: number) => {
      setTodos((prev) => {
        const result = [...prev]
        const [moved] = result.splice(fromIndex, 1)
        result.splice(toIndex, 0, moved)
        return result
      })
    },
    [setTodos]
  )

  const filteredTodos = todos.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const activeCount = todos.filter((t) => !t.completed).length
  const completedCount = todos.filter((t) => t.completed).length

  return {
    todos,
    filteredTodos,
    filter,
    setFilter,
    activeCount,
    completedCount,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    clearCompleted,
    reorderTodos,
  }
}
