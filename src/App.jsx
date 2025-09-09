import { useState } from 'react'
import './App.css'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  const [todos,setTodos] = useState([])
  const [filter,setFilter] = useState('all')

  const addTodo = (text) => {
    // console.log(text)
    const newTodo = {
      id: Date.now(),
      content: text,
      completed: false,
      createdAt: new Date().toLocaleDateString()
    }
    setTodos([...todos,newTodo])
  }

  const filterTodos = (
    todos.filter(todo => {
      if(filter === 'all'){
        return true
      }else if(filter === 'uncompleted'){
        return !todo.completed
      }else if(filter === 'completed'){
        return todo.completed
      }
    })
  )

  //编辑待办
  const onEdit = (id,content) => {
    setTodos(todos.map(todo => todo.id === id ? {...todo,content} : todo))
  }
  //删除待办
  const onDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }
  //切换待办状态
  const onToggle = (id) => {
    setTodos(todos.map(todo => todo.id === id ? {...todo,completed:!todo.completed} : todo))
  }

  return (
    <div className='app' >
      <header className='app-header'>
        <h1>📝 React 待办事项学习案例</h1>
      </header>

      <main className='app-main'>
        {/* 添加待办项组件 */}
        <TodoForm onAddTodo={addTodo}></TodoForm>

        {/* 过滤按钮组件 */}
        <div className="filter-buttons">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={()=>setFilter('all')}
          >全部</button>
          <button
            className={filter === 'uncompleted' ? 'active' : ''}
            onClick={()=>setFilter('uncompleted')}
          >未完成</button>
          <button
            className={filter === 'completed' ? 'active' : ''}
            onClick={()=>setFilter('completed')}
          >已完成</button>
        </div>

        {/* 展示代办事项组件 */}
        <TodoList todos={filterTodos} onEdit={onEdit} onDelete={onDelete} onToggle={onToggle} />

        {/* 待办事件为空时 */}
        { filterTodos.length === 0 && (
          <div className="empty">暂无匹配的待办事项</div>
        )}
      </main>

      <footer className='app-footer'>
        <div className='todo-count'>
          共{filterTodos.length}项事件
        </div>
      </footer>
    </div>
  )
}

export default App
