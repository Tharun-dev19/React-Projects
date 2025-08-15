import React from 'react'
import { useState } from 'react';
import './style.css';
export const Counter = () => {
    const [count,setCount]=useState(0);
    const increment = () => {
        return(
            setCount(count+1)
        );
    };
    const decrement = () => {
        return(
            setCount(count-1)
        );
    };
    const neutral = () => {
        return(
            setCount(0)
        )
    }
  return (
    <div className='container'>
       <div>
         <h1 className="number">{count}</h1>
       </div>
       <div className='btns-container'>
        <button onClick={increment} className="increment">+</button>
        <button onClick={neutral} className="neutral">Reset</button>
        <button onClick={decrement} className="decrement">-</button>
        
       </div>
    </div>
  )
}
