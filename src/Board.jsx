/*
Task Board Component
*/
import Column from './Column.jsx'

function Board({ board, deleteTask, editTask, moveTask, setDraggedTask, draggedTask }) {
    

    return (
        <div className = "board">
        {/* Turns board object into an array of [columnID, column] pairs, then maps each pair into a column div */}
        {Object.entries(board).map(([columnID, column]) => ( 
            <Column draggedTask={draggedTask} setDraggedTask={setDraggedTask} key={columnID} column={column} columnID={columnID} deleteTask={deleteTask} editTask={editTask} moveTask={moveTask}/>
        ))}
        </div>
    );
}

export default Board;