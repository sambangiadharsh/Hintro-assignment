import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core'
import { useAuth } from '../contexts/AuthContext'
import { useBoard } from '../contexts/BoardContext'
import { COLUMNS, PRIORITIES } from '../constants'
import BoardColumn from '../components/BoardColumn'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import ActivityLog from '../components/ActivityLog'
import ResetBoard from '../components/ResetBoard'

function sortByDueDate(tasks) {
  return [...tasks].sort((a, b) => {
    const aTime = a.dueDate ? new Date(a.dueDate).getTime() : Infinity
    const bTime = b.dueDate ? new Date(b.dueDate).getTime() : Infinity
    return aTime - bTime
  })
}

export default function Board() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { tasks, activities, columns, addTask, updateTask, moveTask, deleteTask, resetBoard } = useBoard()
  const [search, setSearch] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('')
  const [modal, setModal] = useState(null) // null | 'create' | { task }
  const [activeId, setActiveId] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  )

  const filteredTasks = useMemo(() => {
    let list = tasks
    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter((t) => t.title.toLowerCase().includes(q))
    }
    if (priorityFilter) {
      list = list.filter((t) => t.priority === priorityFilter)
    }
    return sortByDueDate(list)
  }, [tasks, search, priorityFilter])

  const tasksByColumn = useMemo(() => {
    const map = { todo: [], doing: [], done: [] }
    filteredTasks.forEach((t) => {
      if (map[t.columnId]) map[t.columnId].push(t)
    })
    return map
  }, [filteredTasks])

  const activeTask = activeId ? tasks.find((t) => t.id === activeId) : null

  const handleDragStart = (e) => setActiveId(e.active.id)
  const resolveColumnId = (overId) => {
    const col = COLUMNS.find((c) => c.id === overId)
    if (col) return col.id
    const task = tasks.find((t) => t.id === overId)
    return task ? task.columnId : null
  }

  const handleDragEnd = (e) => {
    setActiveId(null)
    const { active, over } = e
    if (!over) return
    const columnId = resolveColumnId(over.id)
    if (columnId) moveTask(active.id, columnId)
  }
  const handleDragOver = (e) => {
    const { active, over } = e
    if (!over) return
    const columnId = resolveColumnId(over.id)
    if (columnId) {
      const task = tasks.find((t) => t.id === active.id)
      if (task && task.columnId !== columnId) moveTask(active.id, columnId)
    }
  }

  const handleCreate = (payload) => {
    addTask({ ...payload, columnId: 'todo' })
    setModal(null)
  }
  const handleUpdate = (payload) => {
    updateTask(payload)
    setModal(null)
  }
  const handleDelete = (id) => {
    deleteTask(id)
    setModal(null)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="shrink-0 border-b border-slate-200 bg-white px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
        <h1 className="text-xl font-semibold text-slate-800">Task Board</h1>
        <div className="flex items-center gap-3 flex-wrap">
          <input
            type="search"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm w-48 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All priorities</option>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setModal('create')}
            className="rounded-lg bg-indigo-600 text-white px-4 py-2 text-sm font-medium hover:bg-indigo-700"
          >
            Add Task
          </button>
          <ResetBoard onReset={resetBoard} />
          <span className="text-slate-500 text-sm">{user?.email}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 flex gap-4 overflow-x-auto">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragOver={handleDragOver}
        >
          {columns.map((col) => (
            <BoardColumn
              key={col.id}
              columnId={col.id}
              label={col.label}
              tasks={tasksByColumn[col.id] ?? []}
              onEdit={(task) => setModal({ task })}
              onDelete={deleteTask}
            />
          ))}

          <DragOverlay>
            {activeTask ? (
              <div className="w-72">
                <TaskCard
                  task={activeTask}
                  onEdit={() => {}}
                  onDelete={() => {}}
                />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>

      <aside className="shrink-0 p-4 border-t border-slate-200 bg-white">
        <div className="max-w-2xl mx-auto">
          <ActivityLog activities={activities} />
        </div>
      </aside>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              {modal === 'create' ? 'New Task' : 'Edit Task'}
            </h2>
            <TaskForm
              task={modal === 'create' ? null : modal.task}
              onSubmit={modal === 'create' ? handleCreate : handleUpdate}
              onCancel={() => setModal(null)}
            />
          </div>
        </div>
      )}
    </div>
  )
}
