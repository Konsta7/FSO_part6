import React from 'react'
import useAnecdoteStore, { useAnecdoteActions } from '../store'

const Filter = () => {
  const setFilter = useAnecdoteActions().setFilter
  const filter = useAnecdoteStore(state => state.filter)

  const handleChange = (event) => {
    setFilter(event.target.value)
  }

  const style = {
    marginBottom: 10
  }

  return (
    <div style={style}>
      filter <input onChange={handleChange} data-testid="filter" />
    </div>
  )
}

export default Filter
