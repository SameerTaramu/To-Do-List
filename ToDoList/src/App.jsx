import { useEffect, useState } from "react"
import "./index.css"
import { Form } from "./Form";
import { List } from "./List";
function App(){
    const [todos, setTodo] = useState(() => {
      const localValue = localStorage.getItem("Items")
      if(localValue == null) return []
      return JSON.parse(localValue)
    });

    useEffect(()=>{
      localStorage.setItem("Items", JSON.stringify(todos))
    }, [todos]);
    function addTodo(name){
         setTodo( currentTodo =>{
            return [...currentTodo, {id: crypto.randomUUID(), name, completed: false},]
        }
        )
    }
    function toggleTodo(id, completed){
        setTodo(currentTodo =>{
            return currentTodo.map(todo => {
                if(todo.id === id){
                    return {...todo, completed}
                }
                return todo
            })
        })
    }
    function deleteTodo(id){
        setTodo(currentTodo =>{
            return currentTodo.filter(todo => todo.id !== id)
        })
    }
    return (
        <>
        <Form onSubmit={addTodo}/>
        <h1 className="header">List</h1>
        <List todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo}/>
        </>
    )
}

export default App