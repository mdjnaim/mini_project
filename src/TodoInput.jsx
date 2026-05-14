function TodoInput({ input, onInputChange, onAdd}) {
    return (
        <div className="input-box">
            <input type="text"
             placeholder="Add a new task"
             value={input}
             onChange={(e) => onInputChange(e.target.value)}
            />
            <button onClick={onAdd}>Add</button>
        </div>
    )
} 

export default TodoInput