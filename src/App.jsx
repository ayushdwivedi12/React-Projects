import React, { useState } from "react";

const App = () => {
  const [todo, setTodo] = useState([]);
  const [addtodo, setAddTodo] = useState("");

  function AddTodo() {
    if (addtodo.trim() === "") return;
    setTodo([...todo, { text: addtodo, completed: false }]);
    setTimeout(() => {
      setAddTodo("");
    }, 1000);
  }

  function ToggleComplete(index) {
    const newTodos = todo.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTodo(newTodos);
  }

  function DeleteTodo(index) {
    const newTodos = todo.filter((task, i) => i !== index);
    setTodo(newTodos);
  }

  return (
    <div>
      <h1>Todo</h1>
      <input
        placeholder="Enter Your Todo:"
        type="text"
        value={addtodo}
        onChange={(e) => setAddTodo(e.target.value)}
        onKeyDown={(e)=>{
          if(e.key === "Enter"
          ){
            AddTodo();
          }
        }}
      />
      <button onClick={AddTodo} >Add Task</button>

      <ul>
        {" "}
        {todo.map((task, index) => (
          <li key={index}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => ToggleComplete(index)}
            />
            <span style={{textDecoration:task.completed ? "line-through":"none"}}>{task.text}</span>{" "}
            <button onClick={() => DeleteTodo(index)} >Delete</button>{" "}
          </li>
        ))}{" "}
      </ul>
    </div>
  );
};

export default App;
