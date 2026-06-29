import { useState, useEffect } from 'react'
import Board from './components/Board'
import TaskForm from './components/TaskForm'

const STORAGE_KEY = 'kanban-tasks'

function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    return JSON.parse(saved)
  }
  return []
}

function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [formStatus, setFormStatus] = useState('todo')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  function openAddForm(status) {
    setEditingTask(null)
    setFormStatus(status)
    setShowForm(true)
  }

  function openEditForm(task) {
    setEditingTask(task)
    setFormStatus(task.status)
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditingTask(null)
  }

  function saveTask(title, description) {
    if (editingTask) {
      // update an existing task
      setTasks(
        tasks.map((task) => {
          if (task.id === editingTask.id) {
            return { ...task, title: title, description: description }
          }
          return task
        })
      )
    } else {
      // create a new task
      const newTask = {
        id: Date.now(),
        title: title,
        description: description,
        status: formStatus,
      }
      setTasks([...tasks, newTask])
    }
    closeForm()
  }

  function deleteTask(id) {
    const confirmed = window.confirm('Delete this task?')
    if (!confirmed) return
    setTasks(tasks.filter((task) => task.id !== id))
  }

  function handleDragEnd(result) {
    const { source, destination, draggableId } = result

    if (!destination) return

    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return
    }

    const taskId = Number(draggableId)
    const updatedTasks = [...tasks]

    const taskIndex = updatedTasks.findIndex((task) => task.id === taskId)
    const [draggedTask] = updatedTasks.splice(taskIndex, 1)

    draggedTask.status = destination.droppableId

    const tasksInDestinationColumn = updatedTasks.filter(
      (task) => task.status === destination.droppableId
    )

    if (destination.index >= tasksInDestinationColumn.length) {
      const lastTask = tasksInDestinationColumn[tasksInDestinationColumn.length - 1]
      const lastTaskIndex = lastTask ? updatedTasks.indexOf(lastTask) : -1
      updatedTasks.splice(lastTaskIndex + 1, 0, draggedTask)
    } else {
      // dropped above the task that's currently at that position
      const taskAtPosition = tasksInDestinationColumn[destination.index]
      const positionIndex = updatedTasks.indexOf(taskAtPosition)
      updatedTasks.splice(positionIndex, 0, draggedTask)
    }

    setTasks(updatedTasks)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Kanban Board</h1>
      </header>

      <Board
        tasks={tasks}
        onAddTask={openAddForm}
        onEditTask={openEditForm}
        onDeleteTask={deleteTask}
        onDragEnd={handleDragEnd}
      />

      {showForm && (
        <TaskForm
          editingTask={editingTask}
          onSave={saveTask}
          onCancel={closeForm}
        />
      )}
    </div>
  )
}

export default App
