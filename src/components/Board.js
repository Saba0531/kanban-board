import { DragDropContext } from 'react-beautiful-dnd'
import Column from './Column'

const COLUMNS = [
  { id: 'todo', title: 'Todo' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

function Board({ tasks, onAddTask, onEditTask, onDeleteTask, onDragEnd }) {
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="board">
        {COLUMNS.map((column) => {
          const columnTasks = tasks.filter((task) => task.status === column.id)

          return (
            <Column
              key={column.id}
              status={column.id}
              title={column.title}
              tasks={columnTasks}
              onAddTask={onAddTask}
              onEditTask={onEditTask}
              onDeleteTask={onDeleteTask}
            />
          )
        })}
      </div>
    </DragDropContext>
  )
}

export default Board
