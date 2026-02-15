import { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import { COLUMNS } from '../constants'
import { loadBoardState, saveBoardState, clearBoardState } from '../lib/storage'

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

function boardReducer(state, action) {
  switch (action.type) {
    case 'LOAD': {
      return action.payload
    }
    case 'ADD_TASK': {
      const task = {
        id: generateId(),
        title: action.payload.title,
        description: action.payload.description ?? '',
        priority: action.payload.priority ?? 'medium',
        dueDate: action.payload.dueDate ?? '',
        tags: Array.isArray(action.payload.tags) ? action.payload.tags : [],
        createdAt: new Date().toISOString(),
        columnId: action.payload.columnId ?? 'todo',
      }
      const activity = {
        id: generateId(),
        type: 'created',
        taskTitle: task.title,
        timestamp: new Date().toISOString(),
      }
      const next = {
        tasks: [...state.tasks, task],
        activities: [activity, ...state.activities].slice(0, 50),
      }
      return next
    }
    case 'UPDATE_TASK': {
      const { id, ...updates } = action.payload
      const task = state.tasks.find((t) => t.id === id)
      if (!task) return state
      const updated = { ...task, ...updates }
      const activity = {
        id: generateId(),
        type: 'edited',
        taskTitle: updated.title,
        timestamp: new Date().toISOString(),
      }
      const next = {
        tasks: state.tasks.map((t) => (t.id === id ? updated : t)),
        activities: [activity, ...state.activities].slice(0, 50),
      }
      return next
    }
    case 'MOVE_TASK': {
      const { id, columnId } = action.payload
      const task = state.tasks.find((t) => t.id === id)
      if (!task || task.columnId === columnId) return state
      const activity = {
        id: generateId(),
        type: 'moved',
        taskTitle: task.title,
        timestamp: new Date().toISOString(),
        details: `${task.columnId} → ${columnId}`,
      }
      const next = {
        tasks: state.tasks.map((t) => (t.id === id ? { ...t, columnId } : t)),
        activities: [activity, ...state.activities].slice(0, 50),
      }
      return next
    }
    case 'DELETE_TASK': {
      const task = state.tasks.find((t) => t.id === action.payload)
      if (!task) return state
      const activity = {
        id: generateId(),
        type: 'deleted',
        taskTitle: task.title,
        timestamp: new Date().toISOString(),
      }
      const next = {
        tasks: state.tasks.filter((t) => t.id !== action.payload),
        activities: [activity, ...state.activities].slice(0, 50),
      }
      return next
    }
    case 'RESET_BOARD': {
      return { tasks: [], activities: [] }
    }
    default:
      return state
  }
}

const BoardContext = createContext(null)

function getInitialState() {
  if (typeof window === 'undefined') return { tasks: [], activities: [] }
  return loadBoardState()
}

export function BoardProvider({ children }) {
  const [state, dispatch] = useReducer(boardReducer, undefined, getInitialState)

  useEffect(() => {
    saveBoardState(state)
  }, [state])

  const addTask = useCallback((payload) => dispatch({ type: 'ADD_TASK', payload }), [])
  const updateTask = useCallback((payload) => dispatch({ type: 'UPDATE_TASK', payload }), [])
  const moveTask = useCallback((id, columnId) => dispatch({ type: 'MOVE_TASK', payload: { id, columnId } }), [])
  const deleteTask = useCallback((id) => dispatch({ type: 'DELETE_TASK', payload: id }), [])

  const resetBoard = useCallback(() => {
    clearBoardState()
    dispatch({ type: 'RESET_BOARD' })
  }, [])

  const value = {
    tasks: state.tasks,
    activities: state.activities,
    columns: COLUMNS,
    addTask,
    updateTask,
    moveTask,
    deleteTask,
    resetBoard,
  }
  return <BoardContext.Provider value={value}>{children}</BoardContext.Provider>
}

export function useBoard() {
  const ctx = useContext(BoardContext)
  if (!ctx) throw new Error('useBoard must be used within BoardProvider')
  return ctx
}
