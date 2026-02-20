import React, { useState } from 'react'
import Todo from './Todo'
import './Home.css'


export default function Home() {
    const [todoList,setTodoList]=useState([]);
    
    const [task,setTask]=useState('');
    function handleOnChange(e)
    {
        setTask(e.target.value);
    }
    function handleOnClick()
    {    
        if(task)
        {
            setTodoList(todoList.concat(task));
            setTask('');
        }
       
    }
    
  return (
    <>
    <div className='home'>
    <h3>My to do list</h3>
    <input 
    type='text' 
    value={task}
    onChange={handleOnChange}></input>
    <button onClick={handleOnClick}>Add Task</button>
    <Todo todoList={todoList}/>
   
    </div>
  
    </>
  )
}
