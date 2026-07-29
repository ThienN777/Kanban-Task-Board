/*
Header Component that will contain Title, Functions, Settings, etc.
*/
import { useState } from 'react'

function Header({ addTask }) {

    const today = new Date();
    const [isOpen, modalState] = useState(false);
    const [text, setText] = useState("");
    const [error, setError] = useState(false);

    function submit() {
        if (text.trim() === "") {
            setError(true);
            return;
        }

        addTask("todo", text);
        setText("");
        setError(false);
        modalState(false);
    }    

    return (
        <>
            <div className="header">
                <div className="titleContainer">
                    <h1>Kanban Style Task-Board</h1>
                    <p className="creatorLine">By: Thien Nguyen</p>
                </div>
                
                <div className="headerRight">
                    <p className="dateDisplay">📅: {today.getMonth() + 1}/{today.getDate()}/{today.getFullYear()}</p>
                    <button onClick={() => modalState(true)}>Add Task</button>
                </div>
            </div>
            

            {isOpen && (
                <div className="modalPopUp">
                    <div className="modalContent">
                        <button className="closeButton" onClick={() => {
                            setText("");
                            setError(false);
                            modalState(false);
                        }}>X</button>
                        <div>
                            {error && <p className="errorText">Cannot finish without anything!</p>}
                            <input placeholder="Task name here..." value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => {if (e.key === "Enter") submit(); }}/>
                        </div>
                        <button className="submitButton" onClick={submit}>Done</button>
                    </div>
                </div>
            )}
        </>
        
    );
}

export default Header;