import { createContext, useState } from 'react'

const CounterContext = createContext()

export default CounterContext

export const CounterContextProvider = (props) => {
    const [notification, setNotification] = useState(null)

    const showNotification = (message) => {
        setNotification(message)
        setTimeout(() => {
            setNotification(null)
        }, 5000)
    }

    return (
        <CounterContext.Provider value={{ notification, showNotification }}>
            {props.children}
        </CounterContext.Provider>
    )
}