import { useCounterControls } from './store'

const Buttons = () => {

  const { like, dislike, neutral } = useCounterControls()
  return (
    <div>
      <h2>give feedback</h2>
      <button onClick={() => { like(); console.log("moro"); }}>good</button>
      <button onClick={() => { neutral(); console.log("moro"); }}>neutral</button>
      <button onClick={() => { dislike(); console.log("moro"); }}>bad</button>
    </div>
  )
}

export default Buttons
