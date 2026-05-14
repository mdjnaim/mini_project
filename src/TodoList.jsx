import TodoItem from './TodoItem'

function TodoList({ todos, onComplete, onDelete, onEdit, onEditHeading }) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onComplete={onComplete}
          onDelete={onDelete}
          onEdit={onEdit}
          onEditHeading={onEditHeading}
        />
      ))}
    </ul>
  )
}

export default TodoList