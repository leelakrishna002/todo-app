import { useState } from 'react'
import './App.css'
import TaskItem from './Components/TaskItem'

function App() {
  const [newTask, setNewTask] = useState("");
  const [myTasks, setMyTasks] = useState(["Creating Projects","NPTEL","GATE 2026"])
  const [completedTasks, setCompletedTasks] = useState([]);

  function handleInput(e)
  {
    let newValue = e.target.value;
    setNewTask(newValue);
  }

  function addTask()
  {
    setMyTasks(prev => [...prev, newTask])
    console.log(myTasks);
    setNewTask("")
  }

  function deleteTask(taskName)
  {
    let afterDeletionTasks = myTasks.filter(x=>x!=taskName)
    setMyTasks(afterDeletionTasks)
  }

  function deleteCompletedTask(taskName) {
  let afterDeletionTasks = completedTasks.filter(x => x !== taskName)
  setCompletedTasks(afterDeletionTasks)
}
  function completeTask(taskName)
  {
    let completedTask = myTasks.filter(x => x == taskName)
    let afterFiltering = myTasks.filter(x => x != taskName)
    setMyTasks(afterFiltering)
    setCompletedTasks(prev=>[...prev,completedTask[0]]);
    console.log("Completed Task:", completedTasks);
  }
  return (
    <div className='main-body d-flex justify-content-center align-items-center'>
      <div className="todo-list-maindiv">
        <h3>My To do List</h3>

        <div>
          <div className='todo-input-div'>
            <div className="form-floating w-75">
            <input
              type="text"
              className="form-control"
              id="floatingInput"
              placeholder="Enter the Task"
              onChange={(e)=>{
                handleInput(e)
              }} value={newTask}
            />
            <label htmlFor="floatingInput">Todo Task</label>
          </div>
          <button className='btn btn-primary' id='add-button' onClick={()=>{addTask()}}>+</button>
          </div>
        </div>
        <h6>To be Completed</h6>
        <ul className='tasks-list'>
          {
            myTasks.map((task, index)=>
              <TaskItem taskName={task} key={index} deleteTask={deleteTask} completeTask={completeTask}/>
            )
          }
        </ul>
        <hr />
        <br />
        <h6>Completed Tasks</h6>
        <ul className='tasks-list'>
          {
            completedTasks.map((task, index)=>
              <TaskItem taskName={task} key={index} deleteTask={deleteCompletedTask} completeTask={completeTask}/>
            )
          }
        </ul>
      </div>
    </div>
  )
}

export default App
