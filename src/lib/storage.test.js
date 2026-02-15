import { describe, it, expect, beforeEach } from 'vitest'
import { loadBoardState, saveBoardState, clearBoardState } from './storage'

describe('storage', () => {
  beforeEach(() => {
    clearBoardState()
  })

  it('loadBoardState returns default when empty', () => {
    const state = loadBoardState()
    expect(state).toEqual({ tasks: [], activities: [] })
    expect(Array.isArray(state.tasks)).toBe(true)
    expect(Array.isArray(state.activities)).toBe(true)
  })

  it('save and load round-trip', () => {
    const state = {
      tasks: [{ id: '1', title: 'Test', columnId: 'todo' }],
      activities: [],
    }
    saveBoardState(state)
    const loaded = loadBoardState()
    expect(loaded.tasks).toHaveLength(1)
    expect(loaded.tasks[0].title).toBe('Test')
  })
})
