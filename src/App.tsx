import { useTodos } from './hooks/useTodos'
import { TodoInput } from './components/TodoInput'
import { TodoFilter } from './components/TodoFilter'
import { TodoList } from './components/TodoList'

export default function App() {
  const {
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
  } = useTodos()

  return (
    <div className="min-h-screen bg-gray-950 flex items-start justify-center px-4 pt-16 pb-16">
      <div className="w-full max-w-xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            <span className="text-indigo-400">✓</span> Todo
          </h1>
          <p className="text-sm text-gray-500 mt-1">タスクを整理して生産性を上げよう</p>
        </div>

        {/* Card */}
        <div className="bg-gray-900/80 border border-gray-700/50 rounded-2xl p-6 shadow-2xl backdrop-blur-sm">
          <TodoInput onAdd={addTodo} />

          <TodoFilter
            filter={filter}
            activeCount={activeCount}
            completedCount={completedCount}
            onFilter={setFilter}
            onClearCompleted={clearCompleted}
          />

          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
            onReorder={reorderTodos}
          />
        </div>

        <p className="text-center text-xs text-gray-700 mt-4">
          ダブルクリックで編集 · ドラッグで並び替え
        </p>
      </div>
    </div>
  )
}
