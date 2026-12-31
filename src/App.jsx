
import { useState, useEffect } from 'react'
import './App.css'

function App() {

  // Load tasks from Local Storage
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('tasks')
      return savedTasks ? JSON.parse(savedTasks) : []
    } catch {
      return []
    }
  })

  // Other states
  const [taskInput, setTaskInput] = useState('')
  const [priority, setPriority] = useState('low')
  const [filter, setFilter] = useState('all')

  // Save tasks to Local Storage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  // Add task
  function handleAddTask(e) {
    e.preventDefault()

    if (taskInput.trim() === '') {
      alert('Please enter a task')
      return
    }

    const newTask = {
      id: Date.now(),
      text: taskInput.trim(),
      priority: priority,
      completed: false
    }

    setTasks([...tasks, newTask])

    setTaskInput('')
    setPriority('low')
  }

  // Delete task
  function handleDeleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  // Mark task as completed
  function handleToggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') {
      return !task.completed
    }

    if (filter === 'completed') {
      return task.completed
    }

    return true
  })

  return (
    <div className="app">

      <h1>My Task Management App</h1>
      <p>Organize your day, one task at a time.</p>

      {/* Add task form */}
      <form onSubmit={handleAddTask}>

        <input
          type="text"
          placeholder="Enter your task"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>

        <button type="submit">Add Task</button>

      </form>

      {/* Task filters */}
      <div className="filters">

        <button
          type="button"
          onClick={() => setFilter('all')}
        >
          All
        </button>

        <button
          type="button"
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>

        <button
          type="button"
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>

      </div>

      {/* Task list */}
      <div className="task-list">

        {filteredTasks.length === 0 ? (
          <p>No tasks found.</p>
        ) : (

          filteredTasks.map((task) => (

            <div className="task-item" key={task.id}>

              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggleTask(task.id)}
              />

              <span className={task.completed ? 'completed' : ''}>
                {task.text}
              </span>

              <span className={`priority ${task.priority}`}>
                {task.priority}
              </span>

              <button
                type="button"
                onClick={() => handleDeleteTask(task.id)}
              >
                Delete
              </button>

            </div>

          ))

        )}

      </div>

      <p>Total Tasks: {tasks.length}</p>

      <p>
        Completed Tasks: {tasks.filter((task) => task.completed).length}
      </p>

    </div>
  )
}

export default App
