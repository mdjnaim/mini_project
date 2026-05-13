import { useState } from 'react'
import Display from './Display'
import Control from './Control'
import Setting from './Setting'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [min, setMin] = useState()
  const [max, setMax] = useState()
  const [resetKey, setResetKey] = useState(0)

  const reset = () => {
    setCount(0)
    setMin(0)
    setMax(10)
    setResetKey(prev => prev + 1)
  }

  const increment = () => {
    if (count < max) setCount(count + 1)
  }

  const decrement = () => {
    if (count > min) setCount(count - 1)
  }


  return (
    <div className="container">
      <h1>Counter App</h1>
      <Display count={count} />
      <Control
        count={count}
        min={min}
        max={max}
        onIncrement={increment}
        onDecrement={decrement}
        onReset={reset}
      />
      <Setting
        key={resetKey}
        onMinChange={(value) => {
          setMin(value)
          setCount(value)
        }}
        onMaxChange={setMax}
      />
    </div>
  )
}

export default App