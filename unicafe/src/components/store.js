import { create } from 'zustand'

const useCounterStore = create(set => ({
  counters: {
    goodCounter: 0,
    badCounter: 0,
    neutralCounter: 0
  },
  actions: {
    like: () =>set(state => ({ counters: {...state.counters,goodCounter: state.counters.goodCounter + 1 }})),
    dislike: () => set(state => ({ counters: { ...state.counters, badCounter: state.counters.badCounter + 1 }})),
    neutral: () =>set(state => ({ counters: {...state.counters,neutralCounter: state.counters.neutralCounter + 1 }})),
  } 
}))

// the hook functions that are used elsewhere in app

export const useCounter = () => useCounterStore(state => state.counters)
export const useCounterControls = () => useCounterStore(state => state.actions)