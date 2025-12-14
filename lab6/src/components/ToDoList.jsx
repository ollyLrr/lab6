import { useState } from "react";
import useLocalStorageArray from "./useLocalStorageArray";

function ToDoList() {
    const [input, setInput] = useState("");
    const [todos, addTodo, removeTodo] = useLocalStorageArray("todos", []);

    const handleAdd = () => {
        if (input.trim() !== "") {
            addTodo(input.trim());
            setInput("");
        }
    };

    return (
        <div>
            <h2>Список задач</h2>
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Нова задача"
            />
            <button onClick={handleAdd}>Додати</button>
            <ul>
                {todos.map((todo, idx) => (
                    <li key={idx}>
                        {todo} <button onClick={() => removeTodo(idx)}>Видалити</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ToDoList;