import Board from './Board.jsx'
import Header from './Header.jsx'
import { useState } from 'react'
import { useEffect } from 'react'
import { supabase } from './supabaseClient'


//start
/* To Do List
Add Tasks

☐ Polish UI

☐ Test everything

*/
//supabase.from('tasks').select('*').then(result => console.log(result)); //test

function App() {

  const [board, setBoard] = useState({
    todo: {name: "To Do", tasks: []},
    in_progress: {name: "In Progress", tasks: []},
    in_review: {name: "In Review", tasks: []},
    done: {name: "Done", tasks: []}
  });

  const [draggedTask, setDraggedTask] = useState(null);

  //inital rendering
  useEffect(() => {

    async function fetchData() {
      const { data, error } = await supabase
      .from('tasks')
      .select('*');

    if (error) {console.error(error); return;}

    console.log(data); //test

    //create a new board, translate data from database onto it, then set it to the useState board
    const newBoard = {
      todo: {name: "To Do", tasks: []},
      in_progress: {name: "In Progress", tasks: []},
      in_review: {name: "In Review", tasks: []},
      done: {name: "Done", tasks: []}
    };

    data.forEach(row => {
      const task = { id: row.id, text: row.title};
      newBoard[row.status].tasks.push(task);
    })

    setBoard(newBoard);
    }

    fetchData();
  },[]);

  async function addTask(columnName, text) {
    const { data, error } = await supabase
    .from('tasks')
    .insert({ title: text, status: columnName })
    .select();

    if (error) {console.error(error); return;}

    //console.log(data); //test

    const newTask = { id: data[0].id, text: data[0].title };
    setBoard(board => ({
      ...board,
      [columnName]: {...board[columnName], tasks: [...board[columnName].tasks, newTask]}
    }));
  }

  async function editTask(columnName, id, text) {
    const { error } = await supabase
    .from('tasks')
    .update({ title: text })
    .eq('id', id);

    if (error) {console.error(error); return;}

    setBoard(board => ({
      ...board,
      [columnName]: {...board[columnName], tasks: board[columnName].tasks.map(task => (task.id === id ? {...task, text: text} : task))}
    }));
  }

  async function deleteTask(columnName, id) {
    const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id);

    if (error) {console.error(error); return;}
    
    setBoard(board => ({
      ...board,
      [columnName]: {...board[columnName], tasks: board[columnName].tasks.filter(task => task.id !== id)}
    }));
  }


  async function moveTask(curColumn, toColumn, id) {
    if (curColumn === toColumn) return; //check to make sure they aren't moving to the same one

    const { error } = await supabase
    .from('tasks')
    .update({ status: toColumn })
    .eq('id', id);

    if (error) {console.error(error); return;}

    setBoard(board => {
      const task = board[curColumn].tasks.find(t => t.id === id);
      return {
        ...board,
        [curColumn]: {...board[curColumn], tasks: board[curColumn].tasks.filter(t => t.id !== id)},
        [toColumn]: {...board[toColumn], tasks: [...board[toColumn].tasks, task]}
      };
    });
  }

  return (
    <>
      <Header addTask={addTask}/>
      <Board draggedTask={draggedTask} setDraggedTask={setDraggedTask} board={board} deleteTask={deleteTask} editTask={editTask} moveTask={moveTask}/>
    </>
  );

}


export default App;
