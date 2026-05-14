import { useState } from 'react'
import './App.css'
import TodoInput from './TodoInput'
import TodoList from './TodoList'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, heading: 'Task 1', text: '', completed: false },
    { id: 2, heading: 'Task 2', text: '', completed: false },
  ])

  const [input, setInput] = useState('')

  const addTodo = () => {
    if (input.trim() === '')
      return
    setTodos([...todos, { 
      id: Date.now(), 
      heading: `Task ${todos.length + 1}`, 
      text: input, 
      completed: false 
    }])
    setInput('')
  }

  const completeTodo = (id) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const editTodo = (id, newText) => {
  setTodos(todos.map((todo) =>
    todo.id === id ? { ...todo, text: newText } : todo
  ))
}

  const editHeading = (id, newHeading) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, heading: newHeading } : todo
    ))
  }

  return (
    <div className="container">
      <h1>Todo List</h1>
      <TodoInput
        input={input}
        onInputChange={setInput}
        onAdd={addTodo}
      />
      <TodoList
        todos={todos}
        onComplete={completeTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
        onEditHeading={editHeading}
      />
    </div>
  )
}

export default App