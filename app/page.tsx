"use client"
import { useEffect, useState } from "react";
import { v4 as uuid} from "uuid";

export default function Home() {
  type todo = {
    id:string;
    text: string;
    complete: boolean
  }

  const data_key = "todo"

  const [todos, settodos] = useState<todo[]>(()=>{
    if(typeof window === "undefined") return [];
    const savedData = localStorage.getItem(data_key)
    return savedData ? (JSON.parse(savedData)) : [];
  })

const [text, settext] = useState<string>("")

  useEffect(() => {
   localStorage.setItem(data_key, JSON.stringify(todos))
  }, [todos])

  const addTodo = ():void =>{
   

    const createtodo = {
      id: uuid(),
      text,
      complete:false,
    }
    settodos(prev => [...prev, createtodo]);
    settext("")

    


   


  }


  const toggletodo = (id:string):void =>{
      settodos(prev =>
        prev.map(todo => {
          if (todo.id === id) {
            return {...todo, complete: !todo.complete}
          }
          return{...todo, complete:false};
        })
        
      )
    }

    const deletetodos = (id:string):void =>{
      settodos(prev => prev.filter(todo => todo.id !== id))
    }
 const total:number = todos.length;
    const complete:number = todos.filter(t => t.complete).length;
    const pending = total - complete

  

  return (
    <main>
      <h1>todo list </h1>
      <input 
  type="text"
  value={text} 
  onChange={(e) => settext(e.target.value)} 
  placeholder="enter the todo here" 
/>
      <button onClick={addTodo}>add here</button>

      <p>total todos {total}</p>
      <p>complete todos {complete}</p>
      
      <p>pending todos {pending}</p>

   <ul>
    {todos.map(todo =>(
      <li key={todo.id}>
        <button onClick={() => toggletodo(todo.id)}>
          {todo.complete ? "right" : "0"}
        </button>
        <span style={{
          marginLeft:8,
          textDecoration: todo.complete ? "line-through" : "none"
        }}>
          {todo.text}
        </span>
        <button onClick={() => deletetodos(todo.id)}>X</button>
      </li>
    ))}
   </ul>


    </main>
    
  );
}
