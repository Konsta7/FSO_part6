import AnecdoteForm from "./components/AnecdoteForm"
import AnecdoteList from "./components/AnecdoteList"
import Filter from "./components/Filter"
import Notification from "./components/Notification"
import { useEffect } from "react"
import { useAnecdoteActions } from "./store"

const App = () => {

  const initialize = useAnecdoteActions().initialize

  useEffect(() => {
    initialize()
  }, [initialize])

  return (
    <div>
      <Filter />
      <Notification />
      <AnecdoteList/>
      <AnecdoteForm/>
    </div>
  )
}

export default App
