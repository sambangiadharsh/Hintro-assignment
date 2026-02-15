import { describe, it, expect } from 'vitest'
import { COLUMNS, PRIORITIES } from './constants'

describe('constants', () => {
  it('COLUMNS has todo, doing, done', () => {
    expect(COLUMNS).toHaveLength(3)
    expect(COLUMNS.map((c) => c.id)).toEqual(['todo', 'doing', 'done'])
    expect(COLUMNS.map((c) => c.label)).toEqual(['Todo', 'Doing', 'Done'])
  })

  it('PRIORITIES has low, medium, high', () => {
    expect(PRIORITIES).toEqual(['low', 'medium', 'high'])
  })
})
