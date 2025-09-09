import { useState } from "react"

function TodoItem(props) {
  const {todo,onEdit,onDelete,onToggle} = props
  const [content, setContent] = useState(todo.content)
  const [ isEdit, setIsEdit ] = useState(false)

  const  handleEdit = () => {
    onEdit(todo.id,content)
    setIsEdit(false)
  }

  const handleKeyDown = (e) => {
    if(e.key === 'Enter') {
      handleEdit()
    }else if(e.key === 'Escapa') {
      setIsEdit(false)
    }
  }

  return (
    <div  className={`todo-item ${todo.completed ? 'todo-completed' : ''}`}>
      <input
        type="checkbox"
        className="checkbox"
        checked={todo.completed}
        onChange={()=>onToggle(todo.id)}
        onKeyDown={(e) => handleKeyDown(e)}
      />
      
      { isEdit ? (
        <input 
        value={content}
        type="text" 
        className="todo-input"
        onChange={(e)=>setContent(e.target.value)}
        autoFocus
        onBlur={handleEdit}
      />
      ) : (
        <span
          className="todo-content"
          onDoubleClick={()=> setIsEdit(true)}
        >{todo.content}</span>
      )}
      <span className="created-at">{todo.createdAt}</span>
      <button className="edit-button" title="编辑" onClick={() => setIsEdit(true)}>
       ✏️
      </button>
      <button className="delete-button" title="删除" onClick={() => onDelete(todo.id)}>
        🗑️ 
      </button>
    </div>
  )
}

export default TodoItem