import { useState } from 'react'

function TaskForm({ editingTask, onSave, onCancel }) {
  const [title, setTitle] = useState(editingTask ? editingTask.title : '')
  const [description, setDescription] = useState(editingTask ? editingTask.description : '')

  function handleSubmit(e) {
    e.preventDefault()

    if (title.trim() === '') {
      alert('Please enter a title')
      return
    }

    onSave(title, description)
  }

  return (
    <div className="form-overlay">
      <div className="form-box">
        <h2>{editingTask ? 'Edit Task' : 'Add Task'}</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title"
          />

          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Task description"
            rows="4"
          />

          <div className="form-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TaskForm
