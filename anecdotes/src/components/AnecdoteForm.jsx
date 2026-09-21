import React from 'react'
import { useAnecdoteActions } from '../store'
import { getId } from '../store'
import anecdoteService from "../services/anecdotes"

const AnecdoteForm = () => {

  const add = useAnecdoteActions().add

  const addAnecdote = (e) => {
    e.preventDefault()
    const content = e.target.anecdote.value
    add(content)
    e.target.reset()
  }

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={addAnecdote}>
        <div>
          <input data-testid="new" name="anecdote"/>
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm
