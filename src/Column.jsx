/*
Column Component
*/
import Task from './Task.jsx'

function Column({ columnID, column, deleteTask, editTask, moveTask, draggedTask, setDraggedTask }) {
    return (
        <div className="columnWrapper">
            <div className="columnHeader">
                <h2>{column.name}</h2>
            </div>
            <div 
                onDragOver={(e) => e.preventDefault()} 
                onDrop={() => {
                    if (!draggedTask) return;
                    moveTask(draggedTask.fromColumn, columnID, draggedTask.id);
                    setDraggedTask(null);
                }}
                className="columnBody">
                {column.tasks.map((task) => (
                    <Task key={task.id} task={task} columnID={columnID} deleteTask={deleteTask} editTask={editTask} moveTask={moveTask} draggedTask={draggedTask} setDraggedTask={setDraggedTask}/>
                ))}
            </div>
        </div>
    );
}

export default Column;