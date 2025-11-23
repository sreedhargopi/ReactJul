 import React, { useState } from 'react'
import Taskform from './assets/Compoments/Taskform'
import Tasklist from './assets/Compoments/Tasklist' 
import Progresstracker from './assets/Compoments/Progresstracker'
 
 export default function App() {
 const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
      setTasks(task)
  }
   return (
     <div>
      <header> 
       <h1>TaskBRO</h1>
       <p><i>Your friendly BRO</i></p>
       <Taskform />
       <Tasklist addTask = {addTask}/> 
       <Progresstracker />
       </header>
       <button>Clear all Task</button>
     </div>
   )
 }
 