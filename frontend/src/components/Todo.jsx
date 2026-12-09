import { useState, useEffect } from 'react'
import '../App.css'

function Todo() {
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState({ title: '', description: '' })
  const [editingTodo, setEditingTodo] = useState(null)
  const [loading, setLoading] = useState(false)

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const token = localStorage.getItem('token')

  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    try {
      const response = await fetch(`${API_URL}/api/todos`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })
      const data = await response.json()
      if (response.ok) {
        setTodos(data.todos)
      }
    } catch (error) {
      console.error('Error fetching todos:', error)
    }
  }

  const handleAddTodo = async (e) => {
    e.preventDefault()
    if (!newTodo.title.trim()) return

    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/api/todos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(newTodo),
      })
      const data = await response.json()
      if (response.ok) {
        setNewTodo({ title: '' })
        fetchTodos()
      }
    } catch (error) {
      console.error('Error adding todo:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateTodo = async (id, updates) => {
    try {
      const response = await fetch(`${API_URL}/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updates),
      })
      if (response.ok) {
        fetchTodos()
        setEditingTodo(null)
      }
    } catch (error) {
      console.error('Error updating todo:', error)
    }
  }

  const handleDeleteTodo = async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/todos/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })
      if (response.ok) {
        fetchTodos()
      }
    } catch (error) {
      console.error('Error deleting todo:', error)
    }
  }

  const toggleStatus = (todo) => {
    const newStatus = todo.status === 'pending' ? 'completed' : 'pending'
    handleUpdateTodo(todo._id, { status: newStatus })
  }

  return (
    <div className="todo-container">
      <h2>Todo List</h2>

      <form onSubmit={handleAddTodo} className="todo-form">
        <input
          type="text"
          placeholder="Todo title"
          value={newTodo.title}
          onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
          className="todo-input"
        />
        <button type="submit" className="todo-add-btn" disabled={loading}>
          {loading ? 'Adding...' : 'Add Todo'}
        </button>
      </form>

      <div className="todo-list">
        {todos.length === 0 ? (
          <p className="no-todos">No todos yet. Add one above!</p>
        ) : (
          todos.map((todo) => (
            <div key={todo._id} className={`todo-item ${todo.status}`}>
              {editingTodo === todo._id ? (
                <div className="todo-edit-form">
                  <input
                    type="text"
                    defaultValue={todo.title}
                    onBlur={(e) => handleUpdateTodo(todo._id, { title: e.target.value })}
                    className="todo-edit-input"
                  />
                  <button
                    onClick={() => setEditingTodo(null)}
                    className="todo-save-btn"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div className="todo-content">
                  <div className="todo-header">
                    <h3 className={todo.status === 'completed' ? 'completed' : ''}>
                      {todo.title}
                    </h3>
                    <span className={`todo-status ${todo.status}`}>
                      {todo.status}
                    </span>
                  </div>
                  <div className="todo-actions">
                    <button
                      onClick={() => toggleStatus(todo)}
                      className="todo-action-btn status-btn"
                    >
                      {todo.status === 'pending' ? 'Mark Complete' : 'Mark Pending'}
                    </button>
                    <button
                      onClick={() => setEditingTodo(todo._id)}
                      className="todo-action-btn edit-btn"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteTodo(todo._id)}
                      className="todo-action-btn delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Todo
