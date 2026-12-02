import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
  }
}))

import anecdoteService from './services/anecdotes'
import useAnecdoteStore, { useAnecdotes, useAnecdoteActions } from './store'


beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [], filter: '' })
  vi.clearAllMocks()
})

describe('useAnecdoteActions', () => {
  const mockAnecdotes = [{
    "content": "Make it work, then make it fast",
    "id": "5",
    "votes": 0
  },
  {
    "content": "There are two hard things in computer science",
    "id": "4",
    "votes": 3
  },
  {
    "content": "Untested code is broken code",
    "id": "3",
    "votes": 9
  },
  {
    "content": "Simplicity is the ultimate sophistication",
    "id": "2",
    "votes": 5
  },
  {
    "content": "Real artists ship code",
    "id": "1",
    "votes": 12
  }]

  it('initialize anecdotes', async () => {
    const mockAnecdotes = [{
      "content": "Untested code is broken code",
      "id": "1",
      "votes": 3
    }]
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.initialize()
    })

    const { result: anecdoteResult } = renderHook(() => useAnecdotes())
    expect(anecdoteResult.current).toEqual(mockAnecdotes)
  })

  it('filters anecdotes by content', async () => {
    
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.initialize()
    })

    const { result: anecdoteResult } = renderHook(() => useAnecdotes())
    expect(anecdoteResult.current).toHaveLength(5)

    for (let i = 1; i < anecdoteResult.current.length; i++) {
      expect(anecdoteResult.current[i].votes).toBeLessThanOrEqual(anecdoteResult.current[i - 1].votes)
    }
  })

  it('the filtering in the anecdote list works fine', async () => {
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.initialize()
    })

    const { result: anecdoteResult } = renderHook(() => useAnecdotes())

    const filteredAnecdotes = anecdoteResult.current.filter(anecdote =>
      anecdote.content.toLowerCase().includes('is')
    )

    expect(filteredAnecdotes).toHaveLength(3)
  })

  it('verify that voting increases the number of votes', async () => {
    
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)
    anecdoteService.update.mockResolvedValue({
      ...mockAnecdotes.find(anecdote => anecdote.id === '1'),
      votes: 13
    })
    
    const { result: actionResult } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await actionResult.current.initialize()
      await actionResult.current.vote('1')
    })

    const { result } = renderHook(() => useAnecdotes())
    expect(result.current.find(anecdote => anecdote.id === '1').votes).toBe(13)
  })
})