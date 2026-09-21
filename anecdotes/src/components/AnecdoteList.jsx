import React from 'react'
import { useAnecdoteActions, useAnecdotes, useFilter } from '../store'

const AnecdoteList = () => {
  const anecdotes = useAnecdotes()
  const filter = useFilter()
  const vote = useAnecdoteActions().vote
  const remove = useAnecdoteActions().remove

  const visibleAnecdotes = anecdotes
    .filter((anecdote) => anecdote.content.toLowerCase().includes(filter.toLowerCase()))
    .toSorted((a, b) => b.votes - a.votes)

  return (
    <div>
      <h2>Anecdotes</h2>
      {visibleAnecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote.id)}>vote</button>
            {anecdote.votes > 0 ? '' : <button onClick={() => remove(anecdote.id)}>delete</button> }
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList
