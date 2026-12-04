import { useAnecdotes } from './hooks/useAnecdotes'
import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import useNotify from './hooks/useNotify'

const App = () => {
  const { anecdotes, isPending, isError, addAnecdote: addAnecdoteToServer, updateAnecdote } = useAnecdotes()
  const { showNotification } = useNotify()

  if (isPending) {
    return <div>loading data...</div>
  }

  if(isError) {
    return <div>anecdote service not available due to problems in server</div>
  }

  return (
    <div>
      <h1>Anecdote App</h1>
      <Notification />
      <AnecdoteForm addAnecdote={addAnecdoteToServer} />
      {anecdotes.map((anecdote) => (
        <li key={anecdote.id}>
          <strong>{anecdote.content}</strong> has {anecdote.votes} votes
          <button onClick={() => {
              updateAnecdote({ ...anecdote, votes: anecdote.votes + 1 })
              showNotification(`anecdote '${anecdote.content}' voted`)}}>
            vote
          </button>
        </li>
      ))}
    </div>
  )
}

export default App