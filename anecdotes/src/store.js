
import { create } from 'zustand'
import anecdoteService from './services/anecdotes'

const getId = () => (100000 * Math.random()).toFixed(0)
const sortByVotes = anecdotes =>
  [...anecdotes].sort((a, b) => b.votes - a.votes)

const useAnecdoteStore = create((set) => ({
  notification: '',
  anecdotes: [],
  filter: '',
  actions: {
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set(() => ({ anecdotes: sortByVotes(anecdotes) }))
    },
    vote: async (id) => {
      const anecdote = useAnecdoteStore.getState().anecdotes.find(n => n.id === id)
      if (!anecdote) return

      const updated = await anecdoteService.update(
        id, { ...anecdote, votes: anecdote.votes + 1 }
      )

      set(state => ({
        anecdotes: sortByVotes(state.anecdotes.map(n => n.id === id ? updated : n)),
        notification: `you voted '${anecdote.content}'`
      }))

      setTimeout(() => {
        set(() => ({ notification: '' }))
      }, 5000)
    },
    add: async (content) => {
      const newAnecdote = await anecdoteService.createNew(content)
      set(state => ({ 
        anecdotes: sortByVotes(state.anecdotes.concat(newAnecdote)),
        notification: `a new anecdote was succesfully created: '${newAnecdote.content}'`
      }))

      setTimeout(() => {
        set(() => ({ notification: '' }))
      }, 5000)
    },
    setFilter: value => set(() => ({ filter: value })),
    remove: async (id) => {
      await anecdoteService.remove(id)
      set(state => ({
        anecdotes: state.anecdotes.filter(anecdote => anecdote.id !== id)
      }))
    }
  },
}))

export const useAnecdotes = () => useAnecdoteStore((state) => state.anecdotes)
export const useFilter = () => useAnecdoteStore((state) => state.filter)
export const useNotification = () => useAnecdoteStore((state) => state.notification)
export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)
export { getId }

export default useAnecdoteStore