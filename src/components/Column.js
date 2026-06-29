import { Droppable } from 'react-beautiful-dnd'
import TaskCard from './TaskCard'

function Column({ status, title, tasks, onAddTask, onEditTask, onDeleteTask }) {
  return (
    <div className="column">
      <div className="column-header">
        <h2>{title}</h2>
        <span className="task-count">{tasks.length}</span>
      </div>

      <button className="add-task-btn" onClick={() => onAddTask(status)}>
        + Add Task
      </button>

      <Droppable droppableId={status}>
        {(provided) => (
          <div
            className="task-list"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
              />
            ))}

            {tasks.length === 0 && <p className="empty-text">No tasks here yet.</p>}

            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}

export default Column
