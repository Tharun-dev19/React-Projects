import React from 'react'
import { useState } from 'react'


export const Todo = () => {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState("")
  return <div className="container">
    <input type="text" placeholder='New Todo' value={input} />
  </div>
};
