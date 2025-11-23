import React, { useState } from 'react'

export default function Taskform({addTask}) {
   let[task, setTask] = useState("");
   let[priorty, setPriorty] = useState("Medium");
   let[Category, setCategory] = useState("Genral");

   const handlesumbit = () => {
    addTask({text:task, priorty, Category, completed:false})
   }
  return (
    <div>
      <form className = 'task-form' onSubmit={handlesumbit}>
        <div id='inp'>
            <input type='text' placeholder='Enter the Task' onChange={(e)=>setTask(e.target.value)}/>
            <span><button type='submit'>add task</button></span>
            <h1>{task} {priorty} {Category}</h1>
        </div>
        <div id ='btns'>
            <select onChange={(e)=>setPriorty(e.target.value)}>
                <option value= "high">High</option>
                <option value="Medium">Medium</option>
                <option value= "Low">Low</option>
            </select>

            <select onChange={(e)=>setCategory(e.target.value)}>
                <option value= "General">General</option>
                <option value="Work">Work</option>
                <option value= "Personal">Personal</option>
            </select>
        </div>
      </form>
    </div>
  )
}
