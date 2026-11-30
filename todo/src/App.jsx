
import React from "react";
import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Add task
  function addTask() {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    setTodos([...todos, {
      id: Date.now(),
      text: task,
      completed: false
    }]);

    setTask("");
  }

  // Delete task
  function deleteTask(id) {
    setTodos(todos.filter((item) => item.id !== id));
  }

  // Mark task completed
  function completeTask(id) {
    setTodos(
      todos.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  return (
    <div>
      <h1>Todo List</h1>

      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {todos.map((item) => (
          <li key={item.id}>
            <span
              onClick={() => completeTask(item.id)}
              style={{
                textDecoration: item.completed
                  ? "line-through"
                  : "none"
              }}
            >
              {item.text}
            </span>

            <button onClick={() => deleteTask(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
