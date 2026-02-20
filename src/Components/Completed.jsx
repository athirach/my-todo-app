import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
export default function Completed({completed}) {
  const [completedlist,setCompletedlist]=useState([]);
  useEffect(() => {
    setCompletedlist(completed);
  }, [completed]);
    function handledelete(task)
    {    
        
      const updatedList = completedlist.filter((t) => t !== task);
      setCompletedlist(updatedList);
    }
  return (
    <div>
      <h3>Completed list</h3>
       <ul>
            {completedlist.map((task)=> (
                <li>{task} 
                <button onClick={()=>handledelete(task)}>delete</button>
                </li>
                
            ))}
        </ul>
    </div>
  )
}
