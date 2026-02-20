import React from 'react'
import Completed from './Completed'
import { useState } from 'react';
export default function Todo({todoList}) {
    const [completed,setCompleted]=useState([]);
    function handleOnMark(task)
    {    
        
        setCompleted(completed.concat(task))
    }
  return (
    <div>
        <h3>To do list</h3>
        <ul>
            {todoList.map((task)=> (
                <li>{task} <button onClick={()=>handleOnMark(task)}>Mark completed</button></li>
                
            ))}
        </ul>
        <Completed completed={completed}/>
    </div>
  )
}
