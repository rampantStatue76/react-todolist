import { useState } from "react";



function TodoForm({onAddTodo}) {
  const [inputValue,setInputValue] = useState('')

  const handleSubmit = (e)=>{
    e.preventDefault()
    if(inputValue.trim()){
      onAddTodo(inputValue)
      setInputValue('')
    }
  }

  return(
    <form className="todo-form" onSubmit={handleSubmit}
    >
      <input 
        placeholder="请输入新的待办事项"
        className="todo-input"
        value={inputValue}
        onChange={(e)=>setInputValue(e.target.value)}
        type="text" 
      />
      <button type="submit" className="add-button">
        + 添加
      </button>
    </form>
  )
}

export default TodoForm