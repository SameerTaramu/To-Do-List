export function Item({ completed, id, name, toggleTodo, deleteTodo }) {
    return <li>
        <label>
            <input type="checkbox" checked={completed}
                onChange={e => toggleTodo(id, e.target.checked)} />
            {name}
        </label>
        <button onClick={() => deleteTodo(id)}
            className="btn btn-danger">Delete</button>
    </li>
}