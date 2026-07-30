/*
Task Component
*/

//task has .id and .text

import { useState } from 'react'

function Task({ columnID, task, deleteTask, editTask, moveTask, draggedTask, setDraggedTask }) {

    const [isMenuOpen, menuState] = useState(false);
    const [isEditOpen, editState] = useState(false);
    const [isMoveToOpen, moveToState] = useState(false);
    const [text, setText] = useState(task.text);

    const isDragging = draggedTask?.id === task.id;

    function submit() {
        if (text.trim() === "") {
            setText(task.text);
            editState(false);
            return;
        }

        editTask(columnID, task.id, text);
        editState(false);
    }
    
    const columnNames = {
        todo: "To Do",
        in_progress: "In Progress",
        in_review: "In Review",
        done: "Done",
    };
    const otherColumns = Object.entries(columnNames).filter(([id]) => id !== columnID);


    return (
        <div className="taskContainer">

            <div draggable onDragStart={() => setDraggedTask({id: task.id, fromColumn: columnID})} onDragEnd={() => setDraggedTask(null)} className={`task ${isDragging ? "dragging" : ""}`}>
                {isEditOpen ? (
                    <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") submit(); }} onBlur={submit} autoFocus/>) : (
                    <h3>{task.text}</h3>
                    )}

                <div className="menuWrapper">
                    <button className={`menuButton ${isMenuOpen ? "menuButtonOpen" : ""}`} onClick={() => menuState(!isMenuOpen)}>⌵</button>
                    <div className={`menu ${isMenuOpen ? "menuOpen" : ""}`}>
                        <button onClick={() => {editState(true); menuState(false); }}>Edit</button>

                        <div className="moveToDropdown" onMouseEnter={() => moveToState(true)} onMouseLeave={() => moveToState(false)}>
                        <button>Move To</button>
                        {isMoveToOpen && (
                            <div className={`moveToMenu ${columnID === "done" ? "moveToMenuLeft" : ""}`}>
                            {otherColumns.map(([id, name]) => (
                                <button key={id} onClick={() => moveTask(columnID, id, task.id)}>
                                {name}
                                </button>
                            ))}
                            </div>
                        )}
                        </div>

                        <button className="deleteButton" onClick={() => {
                            deleteTask(columnID, task.id);
                            menuState(false);
                        }}>Delete</button>
                    </div>
                </div>
            </div>
        </div>
            

        
    );
}

export default Task;