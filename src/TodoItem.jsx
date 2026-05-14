import { useState } from 'react'

function TodoItem({ todo, onComplete, onDelete, onEdit, onEditHeading }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const [isEditingHeading, setIsEditingHeading] = useState(false)
  const [editHeading, setEditHeading] = useState(todo.heading)

  const handleEdit = () => {
    if (editText.trim() === '') return
    onEdit(todo.id, editText)
    setIsEditing(false)
  }

  const handleEditHeading = () => {
    if (editHeading.trim() === '') return
    onEditHeading(todo.id, editHeading)
    setIsEditingHeading(false)
  }

  return (
    <li className="todo-item">

      <div className="todo-heading-box">
        {isEditingHeading ? (
          <input
            type="text"
            value={editHeading}
            onChange={(e) => setEditHeading(e.target.value)}
          />
        ) : (
          <h3 className="todo-heading">{todo.heading}</h3>
        )}
        {isEditingHeading ? (
          <button onClick={handleEditHeading}>Save</button>
        ) : (
          <button onClick={() => setIsEditingHeading(true)}>Edit</button>
        )}
      </div>

      <div className="todo-body">
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
        ) : (
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            {todo.text}
          </span>
        )}
      </div>

      <div className="todo-buttons">
        {isEditing ? (
          <button onClick={handleEdit}>Save</button>
        ) : (
          <button onClick={() => setIsEditing(true)}>Edit</button>
        )}
        <button onClick={() => onComplete(todo.id)}>Complete</button>
        <button onClick={() => onDelete(todo.id)}>Delete</button>
      </div>
    </li>
  )
}

export default TodoItem