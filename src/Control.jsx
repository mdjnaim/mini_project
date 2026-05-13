function Control({ onIncrement, onDecrement, onReset, count, min, max }) {
  return (
    <div className="buttons">
      <button onClick={onDecrement} disabled={count <= min}>Decrement</button>
      <button onClick={onReset}>Reset</button>
      <button onClick={onIncrement} disabled={count >= max}>Increment</button>
    </div>
  )
}

export default Control