import { useAnecdotes } from './hooks/useAnecdotes'

const App = () => {
  const { anecdotes, isPending, isError, addAnecdote: addAnecdoteToServer, updateAnecdote } = useAnecdotes()

  const addAnecdote = async (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.reset()
    addAnecdoteToServer(content)
  }

  if (isPending) {
    return <div>loading data...</div>
  }

  if(isError) {
    return <div>anecdote service not available due to problems in the server</div>
  }

  return (
    <div>
      <h2>anecdotes app</h2>
      <form onSubmit={addAnecdote}>
        <input name="anecdote" />
        <button type="submit">add</button>
      </form>
      {anecdotes.map((anecdote) => (
        <li key={anecdote.id}>
          <strong>{anecdote.content}</strong> has {anecdote.votes} votes
          <button onClick={() => {
              updateAnecdote({ ...anecdote, votes: anecdote.votes + 1 })}}>
            vote
          </button>
        </li>
      ))}
    </div>
  )
}

export default App