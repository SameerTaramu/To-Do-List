import { useState } from "react";
export function Form({ onSubmit }){
        const [task, setTask] = useState('');
     function handleItem(e){
        e.preventDefault(); 
        if(task === "") return
        onSubmit(task)
        setTask('');
    }
    return <form onSubmit={handleItem} className="new-item-form">
            <div className="form-row">
                <label htmlFor="item">Task</label><br />
                <input value={task} onChange={e => setTask(e.target.value)} 
                type= "text" id="item"/>
            </div>
            <button className="btn">Add</button>
        </form>
}