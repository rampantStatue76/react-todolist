import TodoItem from './TodoItem.jsx'

function TodoList(props) {
  const {todos,onEdit,onDelete,onToggle} = props

  console.log(todos)
  return (
    <div className="todo-list">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} onEdit={onEdit} onDelete={onDelete} onToggle={onToggle} />
      ))}
    </div>
  )
}

export default TodoList